"use client";

import React from "react";
import DemandAccelerationHero from "./DemandAccelerationHero";
import DemandAccelerationDeliverables from "./DemandAccelerationDeliverables";
import DemandAccelerationUnlock from "./DemandAccelerationUnlock";
import DemandAccelerationStatsBar from "./DemandAccelerationStatsBar";
import DemandAccelerationWorkflow from "./DemandAccelerationWorkflow";
import DemandAccelerationCaseStudies from "./DemandAccelerationCaseStudies";
import CtaBanner from "@/components/CtaBanner";

export default function DemandAccelerationPageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-hidden">
      {/* 1. Hero with Sky Blue Gradient Atmosphere, Fan Phone Showcase, Badges & Value Card */}
      <DemandAccelerationHero />

      {/* 2. What We Build for You Bento Cards with Custom Cursor Stickers */}
      <DemandAccelerationDeliverables />

      {/* 3. What this delivers for your business - Continuous Marquee with Green Ticks */}
      <DemandAccelerationUnlock />

      {/* 4. Royal Blue Performance Stats Bar */}
      <DemandAccelerationStatsBar />

      {/* 5. How We Build Your Content 4-Step Process with Scroll-Linked Alignment Animation */}
      <DemandAccelerationWorkflow />

      {/* 6. View Case Studies Section */}
      <DemandAccelerationCaseStudies />

      {/* 7. Site-wide Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
