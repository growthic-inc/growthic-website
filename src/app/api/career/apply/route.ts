import { NextRequest, NextResponse } from "next/server";
import { postToWordPressEndpoint } from "@/lib/wpSubmit";

const MAX_CV_BYTES = 3 * 1024 * 1024; // 3 MB raw file cap (~4 MB base64, safely within Vercel 4.5 MB limit)
const APPLY_TIMEOUT_MS = 25_000;
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);

function estimateBase64Bytes(dataUrlOrBase64: string): number {
  const commaIdx = dataUrlOrBase64.indexOf(",");
  const b64 = (commaIdx >= 0 ? dataUrlOrBase64.slice(commaIdx + 1) : dataUrlOrBase64).replace(
    /\s+/g,
    ""
  );
  if (!b64) return 0;
  let padding = 0;
  if (b64.endsWith("==")) padding = 2;
  else if (b64.endsWith("=")) padding = 1;
  return Math.max(0, Math.floor((b64.length * 3) / 4) - padding);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid application request payload." },
      { status: 400 }
    );
  }

  const {
    name,
    email,
    phone,
    bio,
    portfolio,
    job_id,
    job_slug,
    resume_filename,
    resume_file_base64,
  } = body as Record<string, unknown>;

  const nameStr = typeof name === "string" ? name.trim() : "";
  const emailStr = typeof email === "string" ? email.trim() : "";

  if (!nameStr || !emailStr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json(
      { success: false, message: "Please provide your full name and a valid email address." },
      { status: 400 }
    );
  }

  const filenameStr = typeof resume_filename === "string" ? resume_filename.trim() : "";
  const resumeB64Str =
    typeof resume_file_base64 === "string" ? resume_file_base64.trim() : "";

  if (!filenameStr || !resumeB64Str) {
    return NextResponse.json(
      { success: false, message: "Please attach your CV / Resume (.pdf, .doc, or .docx)." },
      { status: 400 }
    );
  }

  const dotIdx = filenameStr.lastIndexOf(".");
  const ext = dotIdx >= 0 ? filenameStr.slice(dotIdx).toLowerCase() : "";
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return NextResponse.json(
      { success: false, message: "Unsupported CV format. Allowed formats: .pdf, .doc, .docx." },
      { status: 400 }
    );
  }

  const decodedBytes = estimateBase64Bytes(resumeB64Str);
  if (decodedBytes <= 0 || decodedBytes > MAX_CV_BYTES) {
    return NextResponse.json(
      {
        success: false,
        message: "Resume file exceeds the 3 MB maximum size. Please upload a smaller PDF, DOC, or DOCX file.",
      },
      { status: 413 }
    );
  }

  const result = await postToWordPressEndpoint(
    "/wp-json/growthic/v1/apply",
    {
      name: nameStr,
      email: emailStr,
      phone,
      bio,
      portfolio,
      job_id,
      job_slug,
      resume_filename: filenameStr,
      resume_file_base64: resumeB64Str,
    },
    { timeoutMs: APPLY_TIMEOUT_MS, entityLabel: "application" }
  );

  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json({
    success: true,
    application_id: result.data.application_id,
    message: "Thank you for applying! We will review your application shortly.",
  });
}
