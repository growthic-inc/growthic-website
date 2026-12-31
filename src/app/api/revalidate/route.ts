import { NextRequest, NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import { verifyPreviewSecret } from "@/lib/previewSecret";

export async function POST(req: NextRequest) {
  try {
    const secret = req.nextUrl.searchParams.get("secret");
    const auth = verifyPreviewSecret(secret);

    // Verify secret authentication (fail-closed when env secret missing or invalid)
    if (!auth.ok) {
      return NextResponse.json(
        { message: auth.status === 401 ? "Invalid revalidation secret token" : auth.message },
        { status: auth.status }
      );
    }

    const tag = req.nextUrl.searchParams.get("tag");
    const path = req.nextUrl.searchParams.get("path");

    // Revalidate by Next.js cache tag if provided
    if (tag) {
      (revalidateTag as any)(tag);
    }

    // Revalidate by route path if provided
    if (path) {
      revalidatePath(path);
    }

    // Auto-refresh homepage, service pages, case studies, or career page when relevant tags change
    if (tag === "case-studies" || tag === "testimonials" || tag === "services") {
      revalidatePath("/");
    }
    if (tag === "case-studies" || tag === "services") {
      revalidatePath("/services", "layout");
      revalidatePath("/services");
      revalidatePath("/our-work");
      revalidatePath("/llms.txt");
    }
    if (tag === "career-gallery" || tag === "jobs") {
      revalidatePath("/career");
    }
    if (tag === "team-culture-gallery") {
      revalidatePath("/team-and-culture");
    }

    // Default revalidate core pages if neither provided
    if (!tag && !path) {
      revalidatePath("/");
      revalidatePath("/services");
      revalidatePath("/blogs");
    }

    return NextResponse.json({
      revalidated: true,
      tag: tag || null,
      path: path || null,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: "Revalidation failed", error: err.message },
      { status: 500 }
    );
  }
}

// Allow GET test endpoint for health check
export async function GET() {
  return NextResponse.json({
    status: "active",
    endpoint: "/api/revalidate",
    usage: "POST /api/revalidate?secret=YOUR_SECRET&tag=services&path=/services",
  });
}
