"use client";

import React, { useState, useMemo } from "react";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import CaseStudyGrid from "@/components/case-study/CaseStudyGrid";
import CtaBanner from "@/components/CtaBanner";
import {
  CaseStudyCategory,
  caseStudyProjects,
  CaseStudyProject,
} from "@/lib/caseStudyData";

export default function CaseStudyPageClient({
  initialProjects,
}: {
  initialProjects?: CaseStudyProject[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All projects");

  const sourceProjects =
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : caseStudyProjects;

  // Filter projects based on active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All projects") {
      return sourceProjects;
    }
    return sourceProjects.filter(
      (project) =>
        project.categories?.includes(activeCategory as any) ||
        project.category === activeCategory
    );
  }, [activeCategory, sourceProjects]);

  return (
    <div className="bg-white min-h-screen text-[#232323] overflow-x-hidden">
      {/* 1. Hero with Atmosphere Gradient & Blueprint Lines */}
      <CaseStudyHero />

      {/* 2. Tabs + 2-Column Showcase Grid with Rolling Title, Sliding Arrow & Load More */}
      <CaseStudyGrid
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        projects={filteredProjects}
      />

      {/* 3. Site-wide Reusable Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
