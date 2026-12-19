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

  // Map resolved case studies to CaseStudyProject format
  const mappedWpProjects: CaseStudyProject[] = wpCaseStudies.map((cs) => ({
    id: cs.id,
    title:
      cs.clientCompany && cs.clientName && cs.clientCompany !== cs.clientName
        ? `${cs.clientName} (${cs.clientCompany})`
        : cs.clientCompany || cs.clientName || cs.title,
    slug: cs.slug,
    tagline: cs.headline || cs.subtitle || "Growth Case Study",
    category: (cs.category as any) || "Personal Branding",
    categories: (cs.categories && cs.categories.length > 0
      ? cs.categories
      : [cs.category || "Personal Branding", "All projects"]) as any,
    image: cs.image,
    link: `/case-studies/${cs.slug}`,
    client: cs.clientCompany || cs.clientName || cs.title,
    year: cs.year || "2026",
    highlight: cs.metrics || "Verified Result",
    description: cs.subtitle || cs.headline,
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
