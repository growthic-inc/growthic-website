"use client";

import React from "react";
import AuthorityBuildingHero from "./AuthorityBuildingHero";
import AuthorityBuildingDeliverables from "./AuthorityBuildingDeliverables";
import AuthorityBuildingUnlock from "./AuthorityBuildingUnlock";
import AuthorityBuildingStatsBar from "./AuthorityBuildingStatsBar";
import AuthorityBuildingWorkflow from "./AuthorityBuildingWorkflow";
import AuthorityBuildingCaseStudies from "./AuthorityBuildingCaseStudies";
import CtaBanner from "@/components/CtaBanner";

export default function AuthorityBuildingPageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-hidden">
      {/* 1. Hero with Atmosphere Gradient, Hand Phone Mockup & Floating Cards */}
      <AuthorityBuildingHero />

      {/* 2. What We Build for You Bento Cards with Custom Cursor Stickers */}
      <AuthorityBuildingDeliverables />

      {/* 3. What Authority Branding Unlocks */}
      <AuthorityBuildingUnlock />

      {/* 4. Royal Blue Performance Stats Bar */}
      <AuthorityBuildingStatsBar />

      {/* 5. How We Build Your Authority Brand 4-Step Process */}
      <AuthorityBuildingWorkflow />

      {/* 6. View Case Studies Section */}
      <AuthorityBuildingCaseStudies />

      {/* 7. Site-wide Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
