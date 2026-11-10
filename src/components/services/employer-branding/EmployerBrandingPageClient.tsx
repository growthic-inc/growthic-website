"use client";

import React from "react";
import EmployerBrandingHero from "./EmployerBrandingHero";
import EmployerBrandingDeliverables from "./EmployerBrandingDeliverables";
import EmployerBrandingUnlock from "./EmployerBrandingUnlock";
import EmployerBrandingStatsBar from "./EmployerBrandingStatsBar";
import EmployerBrandingWorkflow from "./EmployerBrandingWorkflow";
import EmployerBrandingCaseStudies from "./EmployerBrandingCaseStudies";
import CtaBanner from "@/components/CtaBanner";

export default function EmployerBrandingPageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-hidden">
      {/* 1. Hero with Atmosphere Gradient, 3 Video/Phone Mockups & Metrics Ticker */}
      <EmployerBrandingHero />

      {/* 2. What We Build for You Bento Cards with Custom Cursor Stickers */}
      <EmployerBrandingDeliverables />

      {/* 3. What this delivers for your business (Unlock Section) */}
      <EmployerBrandingUnlock />

      {/* 4. Royal Blue Performance Stats Bar */}
      <EmployerBrandingStatsBar />

      {/* 5. How We Build Your Content 4-Step Process */}
      <EmployerBrandingWorkflow />

      {/* 6. View Case Studies Section */}
      <EmployerBrandingCaseStudies />

      {/* 7. Site-wide Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
