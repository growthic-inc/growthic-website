import { NextRequest, NextResponse } from "next/server";
import { postToWordPressEndpoint } from "@/lib/wpSubmit";
import {
  decodeBase64File,
  extractVisitorIp,
  validateResumeBuffer,
  validateSpamSignals,
} from "@/lib/formSecurity";

const MAX_CV_BYTES = 3 * 1024 * 1024; // 3 MB raw file cap (~4 MB base64, safely within Vercel 4.5 MB limit)
const APPLY_TIMEOUT_MS = 25_000;
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, message: "Invalid application request payload." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid application request payload." },
      { status: 400 }
    );
  }

  const spamCheck = validateSpamSignals(body);
  if (!spamCheck.ok) {
    return NextResponse.json(
      { success: false, message: spamCheck.message },
      { status: 400 }
    );
  }

  const {
    name,
    email,
    phone,
    bio,
    job_id,
    job_slug,
    resume_filename,
    resume_file_base64,
  } = body as Record<string, unknown>;

  const nameStr = typeof name === "string" ? name.trim() : "";
  const emailStr = typeof email === "string" ? email.trim() : "";
  const phoneStr = typeof phone === "string" ? phone.trim() : "";
  const bioStr = typeof bio === "string" ? bio.trim() : "";

  if (!nameStr || !emailStr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json(
      { success: false, message: "Please provide your full name and a valid email address." },
      { status: 400 }
    );
  }

  if (
    nameStr.length > 120 ||
    emailStr.length > 254 ||
    phoneStr.length > 40 ||
    bioStr.length > 4000
  ) {
    return NextResponse.json(
      { success: false, message: "One or more fields exceed the allowed character length." },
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
  const ext = (dotIdx >= 0 ? filenameStr.slice(dotIdx).toLowerCase() : "") as
    | ".pdf"
    | ".doc"
    | ".docx"
    | "";
  if (!ext || !ALLOWED_EXTENSIONS.has(ext)) {
    return NextResponse.json(
      { success: false, message: "Unsupported CV format. Allowed formats: .pdf, .doc, .docx." },
      { status: 400 }
    );
  }

  const fileBuffer = decodeBase64File(resumeB64Str);
  if (!fileBuffer) {
    return NextResponse.json(
      { success: false, message: "Uploaded CV data is invalid or unreadable." },
      { status: 400 }
    );
  }

  if (fileBuffer.length > MAX_CV_BYTES) {
    return NextResponse.json(
      {
        success: false,
        message: "Resume file exceeds the 3 MB maximum size. Please upload a smaller PDF, DOC, or DOCX file.",
      },
      { status: 413 }
    );
  }

  if (!validateResumeBuffer(ext, fileBuffer)) {
    return NextResponse.json(
      {
        success: false,
        message: "The uploaded file content does not match a valid PDF, DOC, or DOCX document.",
      },
      { status: 400 }
    );
  }

  const result = await postToWordPressEndpoint(
    "/wp-json/growthic/v1/apply",
    {
      name: nameStr,
      email: emailStr,
      phone: phoneStr,
      bio: bioStr,
      job_id: typeof job_id === "string" || typeof job_id === "number" ? job_id : "",
      job_slug: typeof job_slug === "string" ? job_slug.trim().slice(0, 140) : "",
      resume_filename: filenameStr.slice(0, 180),
      resume_file_base64: resumeB64Str,
      _elapsed_ms: body._elapsed_ms,
    },
    {
      timeoutMs: APPLY_TIMEOUT_MS,
      entityLabel: "application",
      visitorIp: extractVisitorIp(req.headers),
    }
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
