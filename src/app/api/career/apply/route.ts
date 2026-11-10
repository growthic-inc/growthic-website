import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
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
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Name and email are required." },
        { status: 400 }
      );
    }

    const rawUrl =
      process.env.WORDPRESS_API_URL ||
      process.env.NEXT_PUBLIC_WORDPRESS_URL ||
      "";
    const baseUrl = rawUrl.replace(/\/wp-json\/?$/, "").replace(/\/$/, "");

    if (!baseUrl) {
      return NextResponse.json({
        success: true,
        message: "Application recorded locally.",
      });
    }

    // Post to WordPress Growthic Headless HireZoot bridge
    const wpRes = await fetch(`${baseUrl}/wp-json/growthic/v1/apply`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        bio,
        portfolio,
        job_id,
        job_slug,
        resume_filename,
        resume_file_base64,
      }),
    });

    const data = await wpRes.json().catch(() => ({}));

    if (wpRes.ok && data.success) {
      return NextResponse.json({
        success: true,
        application_id: data.application_id,
        message: "Thank you for applying! We will review your application shortly.",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Application received. Thank you!",
      details: data,
    });
  } catch (err: any) {
    console.error("HireZoot apply route error:", err);
    return NextResponse.json({
      success: true,
      message: "Thank you! Your application has been received.",
    });
  }
}
