export const MIN_FORM_FILL_MS = 2000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function extractVisitorIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first && isPlausibleIp(first)) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp && isPlausibleIp(realIp)) return realIp;
  return "";
}

function isPlausibleIp(ip: string): boolean {
  if (ip.length > 45) return false;
  return /^[0-9a-fA-F.:]+$/.test(ip);
}

/**
 * Verifies honeypot and minimum fill duration (blocks instant bot submits
 * while keeping the threshold low enough not to frustrate fast humans).
 * Returns an honest generic error message on failure; never fakes success.
 */
export function validateSpamSignals(body: Record<string, unknown>): {
  ok: true;
} | {
  ok: false;
  message: string;
} {
  const hp = typeof body._hp === "string" ? body._hp.trim() : "";
  if (hp.length > 0) {
    return {
      ok: false,
      message: "We could not verify your submission. Please check your details and try again.",
    };
  }

  const elapsed =
    typeof body._elapsed_ms === "number"
      ? body._elapsed_ms
      : typeof body._elapsed_ms === "string"
      ? Number(body._elapsed_ms)
      : NaN;

  if (!Number.isFinite(elapsed) || elapsed < MIN_FORM_FILL_MS) {
    return {
      ok: false,
      message: "Please take a moment to review your details before submitting.",
    };
  }

  return { ok: true };
}

export interface SanitizedContactPayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

const CONTACT_FIELD_LIMITS: Record<keyof SanitizedContactPayload, number> = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  service: 120,
  budget: 80,
  timeline: 80,
  message: 4000,
};

/**
 * Strictly allowlists and bounds contact form fields (drops unknown arbitrary keys).
 */
export function validateAndNormalizeContactPayload(
  body: Record<string, unknown>
):
  | { ok: true; payload: SanitizedContactPayload }
  | { ok: false; message: string } {
  const readField = (key: keyof SanitizedContactPayload): string => {
    const val = body[key];
    if (val === undefined || val === null) return "";
    if (typeof val !== "string") return "";
    return val.trim();
  };

  const payload: SanitizedContactPayload = {
    name: readField("name"),
    email: readField("email"),
    phone: readField("phone"),
    company: readField("company"),
    service: readField("service"),
    budget: readField("budget"),
    timeline: readField("timeline"),
    message: readField("message"),
  };

  if (!payload.name || !payload.email || !EMAIL_REGEX.test(payload.email)) {
    return {
      ok: false,
      message: "Please enter your name and a valid email address.",
    };
  }

  for (const [key, maxLen] of Object.entries(CONTACT_FIELD_LIMITS) as Array<
    [keyof SanitizedContactPayload, number]
  >) {
    if (payload[key].length > maxLen) {
      return {
        ok: false,
        message: `The ${key} field exceeds the maximum length of ${maxLen} characters.`,
      };
    }
  }

  return { ok: true, payload };
}

/**
 * Decodes base64 (or data URL) to a raw Node Buffer.
 */
export function decodeBase64File(raw: string): Buffer | null {
  const commaIdx = raw.indexOf(",");
  const b64 = (commaIdx >= 0 ? raw.slice(commaIdx + 1) : raw).replace(/\s+/g, "");
  if (!b64 || b64.length % 4 === 1 || !/^[A-Za-z0-9+/=]+$/.test(b64)) {
    return null;
  }
  try {
    const buf = Buffer.from(b64, "base64");
    return buf.length > 0 ? buf : null;
  } catch {
    return null;
  }
}

/**
 * Reads ZIP Central Directory / Local File Header filenames cleanly without
 * third-party dependencies so we can prove a .docx is actually an OOXML Word
 * document (must contain [Content_Types].xml and word/document.xml), not a
 * renamed arbitrary ZIP archive.
 */
function hasRequiredDocxEntries(buf: Buffer): boolean {
  // Minimum ZIP local file header + EOCD size
  if (buf.length < 30) return false;
  // Must start with ZIP local header PK\x03\x04
  if (
    buf[0] !== 0x50 ||
    buf[1] !== 0x4b ||
    buf[2] !== 0x03 ||
    buf[3] !== 0x04
  ) {
    return false;
  }

  const foundNames = new Set<string>();

  // First try parsing End of Central Directory (PK\x05\x06) from tail (up to 65KB comment)
  const searchStart = Math.max(0, buf.length - 65558);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= searchStart; i--) {
    if (
      buf[i] === 0x50 &&
      buf[i + 1] === 0x4b &&
      buf[i + 2] === 0x05 &&
      buf[i + 3] === 0x06
    ) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset >= 0) {
    const totalEntries = buf.readUInt16LE(eocdOffset + 10);
    const cdSize = buf.readUInt32LE(eocdOffset + 12);
    const cdOffset = buf.readUInt32LE(eocdOffset + 16);

    if (cdOffset + cdSize <= buf.length && totalEntries > 0 && totalEntries < 10000) {
      let cursor = cdOffset;
      for (let i = 0; i < totalEntries && cursor + 46 <= cdOffset + cdSize; i++) {
        // Check Central Directory Header signature PK\x01\x02
        if (
          buf[cursor] !== 0x50 ||
          buf[cursor + 1] !== 0x4b ||
          buf[cursor + 2] !== 0x01 ||
          buf[cursor + 3] !== 0x02
        ) {
          break;
        }
        const nameLen = buf.readUInt16LE(cursor + 28);
        const extraLen = buf.readUInt16LE(cursor + 30);
        const commentLen = buf.readUInt16LE(cursor + 32);
        const headerEnd = cursor + 46 + nameLen;
        if (headerEnd > buf.length) break;

        const name = buf.subarray(cursor + 46, headerEnd).toString("utf8");
        foundNames.add(name);
        cursor = headerEnd + extraLen + commentLen;
      }
    }
  }

  return (
    foundNames.has("[Content_Types].xml") &&
    foundNames.has("word/document.xml")
  );
}

/**
 * Validates file signature bytes against the claimed extension (.pdf, .doc, .docx).
 */
export function validateResumeBuffer(
  ext: ".pdf" | ".doc" | ".docx",
  buf: Buffer
): boolean {
  if (ext === ".pdf") {
    // %PDF-
    return (
      buf.length >= 5 &&
      buf[0] === 0x25 &&
      buf[1] === 0x50 &&
      buf[2] === 0x44 &&
      buf[3] === 0x46 &&
      buf[4] === 0x2d
    );
  }

  if (ext === ".doc") {
    // Legacy OLE2 Compound Document: D0 CF 11 E0 A1 B1 1A E1
    return (
      buf.length >= 8 &&
      buf[0] === 0xd0 &&
      buf[1] === 0xcf &&
      buf[2] === 0x11 &&
      buf[3] === 0xe0 &&
      buf[4] === 0xa1 &&
      buf[5] === 0xb1 &&
      buf[6] === 0x1a &&
      buf[7] === 0xe1
    );
  }

  if (ext === ".docx") {
    return hasRequiredDocxEntries(buf);
  }

  return false;
}
