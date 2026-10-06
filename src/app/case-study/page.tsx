import React from "react";
import type { Metadata } from "next";
import CaseStudyPageClient from "@/components/case-study/CaseStudyPageClient";

export const metadata: Metadata = {
  title: "Case Studies & Work | Growthic",
  description:
    "Selected work with clear direction. Explore our portfolio of high-impact brand systems, high-converting digital products, and design transformations.",
};

export default function CaseStudyPage() {
  return <CaseStudyPageClient />;
}
