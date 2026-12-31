export type WpSubmitResult =
  | { ok: true; data: Record<string, unknown> }
  | {
      ok: false;
      status: 400 | 401 | 413 | 422 | 429 | 502 | 503 | 504;
      message: string;
    };

/**
 * Resolves the configured WordPress base URL without trailing slash or /wp-json.
 */
export function resolveWordPressBaseUrl(): string {
  const rawUrl =
    process.env.WORDPRESS_API_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_URL ||
    "";
  return rawUrl.replace(/\/wp-json\/?$/, "").replace(/\/$/, "");
}

function getSubmissionSecret(): string {
  return process.env.WORDPRESS_SUBMISSION_SECRET?.trim() || "";
}

/**
 * Sends a signed JSON submission to WordPress with a bounded timeout and
 * uniform error classification (propagating safe validation/rate-limit statuses).
 */
export async function postToWordPressEndpoint(
  endpointPath: string,
  payload: Record<string, unknown>,
  options: { timeoutMs: number; entityLabel: string; visitorIp?: string }
): Promise<WpSubmitResult> {
  const baseUrl = resolveWordPressBaseUrl();
  if (!baseUrl) {
    return {
      ok: false,
      status: 503,
      message: `This submission service is currently unavailable. Please try again shortly.`,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const secret = getSubmissionSecret();
  if (secret) {
    headers["X-Growthic-Submission-Secret"] = secret;
    if (options.visitorIp) {
      headers["X-Growthic-Visitor-IP"] = options.visitorIp;
    }
  }

  try {
    const wpRes = await fetch(`${baseUrl}${endpointPath}`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const rawText = await wpRes.text();
    let data: Record<string, unknown> = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = {};
    }

    if (wpRes.ok && data.success) {
      return { ok: true, data };
    }

    console.error(`WordPress ${endpointPath} returned non-OK:`, wpRes.status);

    if (wpRes.status === 429) {
      return {
        ok: false,
        status: 429,
        message: "Too many submissions in a short time. Please wait a few minutes and try again.",
      };
    }
    if (wpRes.status === 413) {
      return {
        ok: false,
        status: 413,
        message: "Uploaded file exceeds the maximum allowed size.",
      };
    }
    if (wpRes.status === 400 || wpRes.status === 422) {
      const wpMessage =
        typeof data.message === "string" && data.message.trim().length > 0 && data.message.length <= 240
          ? data.message.trim()
          : `Please check your ${options.entityLabel} details and try again.`;
      return {
        ok: false,
        status: wpRes.status,
        message: wpMessage,
      };
    }

    return {
      ok: false,
      status: 502,
      message: `We could not deliver your ${options.entityLabel} right now. Please try again shortly.`,
    };
  } catch (err) {
    const isTimeout =
      controller.signal.aborted ||
      (err instanceof Error &&
        (err.name === "AbortError" || err.name === "TimeoutError"));

    if (isTimeout) {
      console.error(`WordPress ${endpointPath} timed out after ${options.timeoutMs}ms`);
      return {
        ok: false,
        status: 504,
        message: `Your ${options.entityLabel} could not be confirmed because the server timed out. We may already have received it, so please avoid resending immediately and follow up directly if needed.`,
      };
    }

    console.error(`WordPress ${endpointPath} network error:`, err);
    return {
      ok: false,
      status: 503,
      message: `Unable to reach our server right now. Please try again shortly.`,
    };
  } finally {
    clearTimeout(timer);
  }
}
