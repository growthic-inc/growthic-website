import React from "react";
import type { Metadata } from "next";
import { getCaseStudies } from "@/lib/wordpress";
import type { CaseStudyProject } from "@/lib/caseStudyData";
import CaseStudyPageClient from "@/components/case-study/CaseStudyPageClient";

export const metadata: Metadata = {
  title: "Case Studies & Work | Growthic",
  description:
    "Selected work with clear direction. Explore our portfolio of high-impact brand systems, high-converting digital products, and design transformations.",
};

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

  // Strictly display only WordPress case studies - no mock or static fallbacks
  return <CaseStudyPageClient initialProjects={mappedWpProjects} />;
}
