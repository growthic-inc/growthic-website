import React from "react";
import { getCaseStudies } from "@/lib/wordpress";
import type { CaseStudyProject } from "@/lib/caseStudyData";
import CaseStudyPageClient from "@/components/case-study/CaseStudyPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getCollectionPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Case Studies & Work",
  description:
    "Selected work with clear direction. Explore our portfolio of high-impact brand systems, authority programs, and measurable growth outcomes.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const wpCaseStudies = await getCaseStudies();

  // Map WordPress case studies to CaseStudyProject format
  const mappedWpProjects: CaseStudyProject[] = wpCaseStudies.map((cs) => ({
    id: cs.id,
    title: cs.title,
    slug: cs.slug,
    tagline: cs.metrics || cs.subtitle || "Growth Story",
    category: (cs.category as any) || "Business",
    categories: [cs.category || "Business", "All projects"] as any,
    image:
      cs.image ||
      "https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg?width=1600&height=1200",
    link: `/case-studies/${cs.slug}`,
    client: cs.clientName || cs.title,
    year: "2026",
    highlight: cs.metrics || "3X Growth",
    description: cs.challenge
      ? `Challenge: ${cs.challenge}. Solution: ${cs.solution}`
      : cs.subtitle,
  }));

  const schemaItems = wpCaseStudies
    .filter((cs) => !cs.noindex)
    .map((cs) => ({
      name: cs.clientCompany || cs.clientName || cs.title,
      description: cs.subtitle || cs.metrics || cs.headline,
      path: `/case-studies/${cs.slug}`,
      image: cs.image,
    }));

  // Strictly display only WordPress case studies - no mock or static fallbacks
  return (
    <>
      <StructuredData
        data={getCollectionPageJsonLd({
          path: "/case-studies",
          name: "Growthic Case Studies & Client Outcomes",
          description:
            "A documented record of founder authority, distribution systems, and validated pipeline engineered for category leaders.",
          items: schemaItems,
        })}
      />
      <CaseStudyPageClient initialProjects={mappedWpProjects} />
    </>
  );
}
