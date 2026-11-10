"use client";

import React from "react";
import ContentEngineHero from "./ContentEngineHero";
import ContentEngineDeliverables from "./ContentEngineDeliverables";
import ContentEngineUnlock from "./ContentEngineUnlock";
import ContentEngineStatsBar from "./ContentEngineStatsBar";
import ContentEngineWorkflow from "./ContentEngineWorkflow";
import ContentEngineCaseStudies from "./ContentEngineCaseStudies";
import CtaBanner from "@/components/CtaBanner";

export default function ContentEnginePageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-hidden">
      {/* 1. Hero with Atmosphere Gradient, Video Ticker & Phone Mockup */}
      <ContentEngineHero />

      {/* 2. What We Build for You Bento Cards */}
      <ContentEngineDeliverables />

      {/* 3. What it will Unlock 2-Column Section */}
      <ContentEngineUnlock />

      {/* 4. Royal Blue Performance Stats Bar */}
      <ContentEngineStatsBar />

      {/* 5. How We Build Your Content 4-Step Process */}
      <ContentEngineWorkflow />

      {/* 6. View Case Studies Section */}
      <ContentEngineCaseStudies />

      {/* 7. Site-wide Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
