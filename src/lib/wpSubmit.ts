export type WpSubmitResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; status: 502 | 503 | 504; message: string };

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

/**
 * Sends a JSON submission to WordPress with a bounded timeout and uniform
 * 502/503/504 error classification (without embedding duplicate fallback emails).
 */
export async function postToWordPressEndpoint(
  endpointPath: string,
  payload: Record<string, unknown>,
  options: { timeoutMs: number; entityLabel: string }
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

  try {
    const wpRes = await fetch(`${baseUrl}${endpointPath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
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
