import React from "react";
import { cookies, draftMode } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/wordpress";
import { buildPageMetadata, getCaseStudyJsonLd } from "@/lib/seo";
import StructuredData from "@/components/seo/StructuredData";
import DraftPreviewBanner from "@/components/seo/DraftPreviewBanner";
import CaseStudyHero from "@/components/case-study/modular/CaseStudyHero";
import CaseStudyLegacyBar from "@/components/case-study/modular/CaseStudyLegacyBar";
import CaseStudyChallengeObjective from "@/components/case-study/modular/CaseStudyChallengeObjective";
import CaseStudyApproachGrid from "@/components/case-study/modular/CaseStudyApproachGrid";
import CaseStudyContentBuckets from "@/components/case-study/modular/CaseStudyContentBuckets";
import CaseStudyResultsSection from "@/components/case-study/modular/CaseStudyResultsSection";
import CaseStudyBeforeAfter from "@/components/case-study/modular/CaseStudyBeforeAfter";
import CaseStudyFlywheel from "@/components/case-study/modular/CaseStudyFlywheel";
import CaseStudySocialProof from "@/components/case-study/modular/CaseStudySocialProof";
import CtaBanner from "@/components/CtaBanner";
import { Quote } from "lucide-react";

export async function generateStaticParams() {
  const wpCaseStudies = await getCaseStudies();
  const slugs = new Set<string>();
  for (const cs of wpCaseStudies) {
    if (cs.slug) slugs.add(cs.slug);
    if (cs.id) slugs.add(cs.id);
    if (cs.aliases) {
      for (const alias of cs.aliases) slugs.add(alias);
    }
    if (cs.clientName) {
      const clientSlug = cs.clientName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
      if (clientSlug) slugs.add(clientSlug);
    }
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

async function resolveCaseStudy(slug: string) {
  const { isEnabled: isDraft } = await draftMode();
  const draftId = isDraft
    ? (await cookies()).get("growthic_draft_id")?.value
    : undefined;
  const cs = await getCaseStudyBySlug(slug, { draft: isDraft, draftId });
  return { cs, isDraft };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { cs, isDraft } = await resolveCaseStudy(slug);

  if (!cs) {
    return { title: "Case Study | Growthic" };
  }

  const title = cs.seoTitle || `${cs.title} | Case Study | Growthic`;
  const description =
    cs.seoDescription ||
    cs.subtitle ||
    cs.headline ||
    cs.metrics ||
    `Explore Growthic's case study for ${cs.title}.`;
  const image = cs.seoImage || cs.image;

  return buildPageMetadata({
    title,
    description,
    path: `/case-studies/${slug}`,
    image,
    type: "article",
    noindex: isDraft || cs.noindex,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { cs, isDraft } = await resolveCaseStudy(slug);

  if (!cs) {
    notFound();
  }

  const schemaDescription =
    cs.seoDescription ||
    cs.subtitle ||
    cs.challenge ||
    `Explore how Growthic drove measurable impact (${cs.metrics}) for ${cs.clientName || cs.title}.`;
  const schemaImage =
    cs.seoImage ||
    (cs.image && cs.image.startsWith("http") ? cs.image : undefined);

  return (
    <article className="min-h-screen bg-white text-[#121218] overflow-x-clip">
      <StructuredData
        data={getCaseStudyJsonLd({
          slug,
          title: cs.seoTitle || `${cs.clientCompany || cs.title} Case Study`,
          description: schemaDescription,
          image: schemaImage,
          clientName: cs.clientCompany || cs.clientName || cs.title,
          category: cs.category,
          year: cs.year,
        })}
      />
      {/* 1. Hero Section */}
      <CaseStudyHero cs={cs} />

      {/* 2. Client Background & Legacy Numbers Bar */}
      <CaseStudyLegacyBar cs={cs} />

      {/* 3. The Challenge vs The Objective (Split Grid) */}
      <CaseStudyChallengeObjective cs={cs} />

      {/* 4. Growthic's 4-Pillar Approach */}
      <CaseStudyApproachGrid cs={cs} />

      {/* 5. Defined Content Buckets & Post Proof Gallery */}
      <CaseStudyContentBuckets cs={cs} />

      {/* 6. Results, Scaled Metrics & Interactive Trajectory Chart */}
      <CaseStudyResultsSection cs={cs} />

      {/* 7. Before vs After Comparison Matrix */}
      <CaseStudyBeforeAfter cs={cs} />

      {/* 8. Transformation Flywheel Flow */}
      <CaseStudyFlywheel cs={cs} />

      {/* 9. Media & Social Proof (Podcasts, Speaking Stages, Peer Comment Wall) */}
      <CaseStudySocialProof cs={cs} />

      {/* Standalone Testimonial Quote (if provided) */}
      {cs.testimonialQuote && !cs.socialComments && (
        <section className="py-12 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="p-8 sm:p-10 rounded-3xl bg-neutral-950 text-white relative overflow-hidden">
            <Quote className="w-12 h-12 text-[#2E5EF0] opacity-30 absolute top-6 right-6" />
            <p className="text-lg sm:text-xl font-medium leading-relaxed italic text-neutral-100 max-w-3xl">
              &ldquo;{cs.testimonialQuote}&rdquo;
            </p>
            {cs.testimonialAuthor && (
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#2E5EF0] to-[#60a5fa] flex items-center justify-center text-white font-bold text-sm">
                  {cs.testimonialAuthor.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {cs.testimonialAuthor}
                  </p>
                  <p className="text-xs text-neutral-400">
                    Verified Client Review
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Rich WordPress Content Body (if present and non-empty) */}
      {cs.content && cs.content.trim().length > 0 && (
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 prose prose-neutral max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#2E5EF0]">
          <div dangerouslySetInnerHTML={{ __html: cs.content }} />
        </div>
      )}

      {/* 10. High-Yield Conversion CTA */}
      <div className="pt-8">
        <CtaBanner />
      </div>
      {isDraft && <DraftPreviewBanner redirectPath={`/case-studies/${slug}`} />}
    </article>
  );
}
