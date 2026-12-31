import { NextRequest, NextResponse } from "next/server";
import { postToWordPressEndpoint } from "@/lib/wpSubmit";
import {
  extractVisitorIp,
  validateAndNormalizeContactPayload,
  validateSpamSignals,
} from "@/lib/formSecurity";

const CONTACT_TIMEOUT_MS = 10_000;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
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

  const validated = validateAndNormalizeContactPayload(body);
  if (!validated.ok) {
    return NextResponse.json(
      { success: false, message: validated.message },
      { status: 400 }
    );
  }

  const result = await postToWordPressEndpoint(
    "/wp-json/growthic/v1/contact",
    {
      ...validated.payload,
      _elapsed_ms: body._elapsed_ms,
    },
    {
      timeoutMs: CONTACT_TIMEOUT_MS,
      entityLabel: "inquiry",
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
    message:
      (typeof result.data.message === "string" && result.data.message) ||
      "Thank you for reaching out! We will get in touch with you shortly.",
    inquiry_id: result.data.inquiry_id,
  });
}
