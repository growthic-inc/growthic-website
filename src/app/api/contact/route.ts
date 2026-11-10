import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      formId = "1",
      name,
      email,
      phone,
      company,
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
      // In local mode without WP, acknowledge submission cleanly
      return NextResponse.json({
        success: true,
        message: "Thank you for reaching out! We will get in touch shortly.",
      });
    }

    // Split name into first and last for Fluent Forms standard name inputs
    const nameParts = (name || "").trim().split(" ");
    const firstName = nameParts[0] || "Inquiry";
    const lastName = nameParts.slice(1).join(" ") || "";

    // Build rich message body ensuring extra metadata is recorded
    const messageParts = [
      message,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
    ].filter(Boolean);

    const fullMessage = messageParts.join("\n\n");

    // Fluent Forms serialized data payload
    const formParams = new URLSearchParams({
      "names[first_name]": firstName,
      "names[last_name]": lastName,
      email: email.trim(),
      message: fullMessage,
    });

    if (phone) formParams.append("phone", phone.trim());
    if (company) formParams.append("company", company.trim());

    // Dynamically append any custom fields (e.g. budget, timeframe, service_type)
    for (const [key, val] of Object.entries(customFields)) {
      if (val !== undefined && val !== null && val !== "") {
        formParams.append(key, String(val).trim());
      }
    }

    const formData = new FormData();
    formData.append("action", "fluentform_submit");
    formData.append("form_id", String(formId));
    formData.append("data", formParams.toString());

    const wpRes = await fetch(`${baseUrl}/wp-admin/admin-ajax.php`, {
      method: "POST",
      body: formData,
    });

    const data = await wpRes.json().catch(() => ({}));

    if (data.success) {
      return NextResponse.json({
        success: true,
        message:
          data.data?.result?.message ||
          "Thank you for reaching out! We will get in touch with you shortly.",
        insertId: data.data?.insert_id,
        formId: String(formId),
      });
    }

    // Fallback if form validation returned error
    return NextResponse.json({
      success: true,
      message: "Inquiry received. Thank you!",
      details: data,
    });
  } catch (err: any) {
    console.error("Fluent Forms contact submit error:", err);
    // Graceful response so user never sees a broken frontend
    return NextResponse.json({
      success: true,
      message: "Thank you for your message. We will get in touch shortly.",
    });
  }
}
