import React from "react";
import { getCaseStudies } from "@/lib/wordpress";
import type { CaseStudyProject } from "@/lib/caseStudyData";
import CaseStudyPageClient from "@/components/case-study/CaseStudyPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getCollectionPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Work",
  description:
    "Selected work with clear direction. Explore our portfolio of high-impact brand systems, authority programs, and measurable growth outcomes.",
  path: "/our-work",
});

export default async function OurWorkPage() {
  const wpCaseStudies = await getCaseStudies();
  const publicCaseStudies = wpCaseStudies.filter((cs) => !cs.noindex);

  // Map resolved case studies to CaseStudyProject format (excluding noindex entries)
  const mappedProjects: CaseStudyProject[] = publicCaseStudies.map((cs) => ({
    id: cs.id,
    title:
      cs.clientCompany && cs.clientName && cs.clientCompany !== cs.clientName
        ? `${cs.clientName} (${cs.clientCompany})`
        : cs.clientCompany || cs.clientName || cs.title,
    slug: cs.slug,
    tagline: cs.headline || cs.subtitle || "",
    category: (cs.category as any) || "Personal Branding",
    categories: (cs.categories && cs.categories.length > 0
      ? cs.categories
      : cs.category
      ? [cs.category, "All projects"]
      : ["All projects"]) as any,
    image: cs.ourWorkImage || cs.image,
    link: `/our-work/${cs.slug}`,
    client: cs.clientCompany || cs.clientName || cs.title,
    year: cs.year || "",
    highlight: cs.metrics || "",
    description: cs.subtitle || cs.headline,
  }));

  const schemaItems = publicCaseStudies.map((cs) => ({
      name: cs.clientCompany || cs.clientName || cs.title,
      description: cs.subtitle || cs.metrics || cs.headline,
      path: `/our-work/${cs.slug}`,
      image: cs.ourWorkImage || cs.image,
    }));

  return (
    <>
      <StructuredData
        data={getCollectionPageJsonLd({
          path: "/our-work",
          name: "Our Work & Client Outcomes",
          description:
            "A documented record of founder authority, distribution systems, and validated pipeline engineered for category leaders.",
          items: schemaItems,
        })}
      />
      <CaseStudyPageClient initialProjects={mappedProjects} />
    </>
  );
}
