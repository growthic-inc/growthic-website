import { createHash, timingSafeEqual } from "node:crypto";

export interface SecretCheckResult {
  ok: boolean;
  status: 200 | 401 | 500;
  message: string;
}

/**
 * Verifies the shared WordPress preview / revalidation token fail-closed.
 * Returns 500 when WORDPRESS_PREVIEW_SECRET is unset and 401 on missing/mismatch.
 */
export function verifyPreviewSecret(
  providedSecret: string | null | undefined
): SecretCheckResult {
  const configuredSecret = process.env.WORDPRESS_PREVIEW_SECRET?.trim();
  if (!configuredSecret) {
    return {
      ok: false,
      status: 500,
      message: "Preview secret token is not configured on the server",
    };
  }

  const candidate = typeof providedSecret === "string" ? providedSecret.trim() : "";
  if (!candidate) {
    return {
      ok: false,
      status: 401,
      message: "Invalid preview secret token",
    };
  }

  const expectedDigest = createHash("sha256").update(configuredSecret).digest();
  const actualDigest = createHash("sha256").update(candidate).digest();

  if (!timingSafeEqual(expectedDigest, actualDigest)) {
    return {
      ok: false,
      status: 401,
      message: "Invalid preview secret token",
    };
  }

  return { ok: true, status: 200, message: "Verified" };
}
