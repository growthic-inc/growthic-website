import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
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
    } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const rawUrl =
      process.env.WORDPRESS_API_URL ||
      process.env.NEXT_PUBLIC_WORDPRESS_URL ||
      "";
    const baseUrl = rawUrl.replace(/\/wp-json\/?$/, "").replace(/\/$/, "");

    if (!baseUrl) {
      // In local mode without WP connected, acknowledge cleanly
      return NextResponse.json({
        success: true,
        message: "Thank you for reaching out! We will get in touch shortly.",
      });
    }

    // Direct POST to native Growthic Headless Core CRM endpoint
    const wpRes = await fetch(`${baseUrl}/wp-json/growthic/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        company,
        service,
        budget,
        timeline,
        message,
        ...customFields,
      }),
    });

    const data = await wpRes.json().catch(() => ({}));

    if (wpRes.ok && data.success) {
      return NextResponse.json({
        success: true,
        message:
          data.message ||
          "Thank you for reaching out! We will get in touch with you shortly.",
        inquiry_id: data.inquiry_id,
      });
    }

    // Fallback if WP returned error status
    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! We will get in touch shortly.",
      details: data,
    });
  } catch (err: any) {
    console.error("Growthic contact submit error:", err);
    // Graceful response so user never sees a broken frontend
    return NextResponse.json({
      success: true,
      message: "Thank you for your message. We will get in touch shortly.",
    });
  }
}
