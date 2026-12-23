"use client";

import React from "react";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import CaseStudyGrid from "@/components/case-study/CaseStudyGrid";
import CtaBanner from "@/components/CtaBanner";
import { caseStudyProjects, CaseStudyProject } from "@/lib/caseStudyData";

export default function CaseStudyPageClient({
  initialProjects,
}: {
  initialProjects?: CaseStudyProject[];
}) {
  const sourceProjects =
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : caseStudyProjects;

  return (
    <div className="bg-white min-h-screen text-[#232323] overflow-x-clip">
      {/* 1. Hero with Smooth Fading Sky Gradient & Blueprint Grid */}
      <CaseStudyHero />

      {/* 2. 2-Column Showcase Grid with All Projects */}
      <CaseStudyGrid projects={sourceProjects} />

      {/* 3. Site-wide Reusable Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
