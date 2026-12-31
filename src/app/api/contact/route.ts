import { NextRequest, NextResponse } from "next/server";

const FALLBACK_CONTACT_EMAIL = "contact@thegrowthic.com";

export async function POST(req: NextRequest) {
  try {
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

    const rawUrl =
      process.env.WORDPRESS_API_URL ||
      process.env.NEXT_PUBLIC_WORDPRESS_URL ||
      "";
    const baseUrl = rawUrl.replace(/\/wp-json\/?$/, "").replace(/\/$/, "");

    if (!baseUrl) {
      return NextResponse.json(
        {
          success: false,
          message: `Our contact form service is currently unavailable. Please email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
        },
        { status: 503 }
      );
    }

    const wpRes = await fetch(`${baseUrl}/wp-json/growthic/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: nameStr,
        email: emailStr,
        phone,
        company,
        service,
        budget,
        timeline,
        message,
        ...customFields,
      }),
    });

    const rawText = await wpRes.text().catch(() => "");
    let data: Record<string, unknown> = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = {};
    }

    if (wpRes.ok && data.success) {
      return NextResponse.json({
        success: true,
        message:
          (typeof data.message === "string" && data.message) ||
          "Thank you for reaching out! We will get in touch with you shortly.",
        inquiry_id: data.inquiry_id,
      });
    }

    console.error("WordPress contact endpoint returned non-OK:", wpRes.status);
    return NextResponse.json(
      {
        success: false,
        message: `We could not deliver your inquiry right now. Please try again or email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
      },
      { status: 502 }
    );
  } catch (err) {
    console.error("Growthic contact submit error:", err);
    return NextResponse.json(
      {
        success: false,
        message: `Unable to reach our contact server right now. Please try again or email ${FALLBACK_CONTACT_EMAIL}.`,
      },
      { status: 503 }
    );
  }
}
