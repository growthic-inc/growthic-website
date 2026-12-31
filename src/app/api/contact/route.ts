import { NextRequest, NextResponse } from "next/server";
import { postToWordPressEndpoint } from "@/lib/wpSubmit";

const CONTACT_TIMEOUT_MS = 10_000;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const {
    name,
    email,
    phone,
    company,
    service,
    budget,
    timeline,
    message,
    ...customFields
  } = body as Record<string, unknown>;

  const emailStr = typeof email === "string" ? email.trim() : "";
  const nameStr = typeof name === "string" ? name.trim() : "";

  if (!nameStr || !emailStr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
    return NextResponse.json(
      { success: false, message: "Please enter your name and a valid email address." },
      { status: 400 }
    );
  }

  const result = await postToWordPressEndpoint(
    "/wp-json/growthic/v1/contact",
    {
      name: nameStr,
      email: emailStr,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      ...customFields,
    },
    { timeoutMs: CONTACT_TIMEOUT_MS, entityLabel: "inquiry" }
  );

  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json({
    success: true,
    message:
      (typeof result.data.message === "string" && result.data.message) ||
      "Thank you for reaching out! We will get in touch with you shortly.",
    inquiry_id: result.data.inquiry_id,
  });
}
