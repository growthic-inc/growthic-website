import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug");
  const id = searchParams.get("id");
  const type = searchParams.get("type") || "post";

  const configuredSecret =
    process.env.WORDPRESS_PREVIEW_SECRET || "growthic_secure_reval_token_2026";

  if (secret !== configuredSecret) {
    return NextResponse.json(
      { message: "Invalid preview secret token" },
      { status: 401 }
    );
  }

  // Enable Draft Mode by setting the Next.js preview bypass cookie
  const draft = await draftMode();
  draft.enable();

  const cookieStore = await cookies();
  if (id) {
    cookieStore.set("growthic_draft_id", id, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
  } else {
    cookieStore.delete("growthic_draft_id");
  }

  const targetSlug = slug || id;

  // Redirect to the appropriate dynamic route
  if (type === "case-studies" && targetSlug) {
    redirect(`/case-studies/${targetSlug}`);
  }

  if (type === "post" && targetSlug) {
    redirect(`/blogs/${targetSlug}`);
  }

  if (type === "services" && targetSlug) {
    redirect(`/services/${targetSlug}`);
  }

  // Fallback redirect
  redirect(type === "services" ? "/services" : "/");
}
