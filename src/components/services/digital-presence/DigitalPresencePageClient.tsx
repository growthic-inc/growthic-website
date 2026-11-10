"use client";

import React from "react";
import DigitalPresenceHero from "./DigitalPresenceHero";
import DigitalPresenceDeliverables from "./DigitalPresenceDeliverables";
import DigitalPresenceUnlock from "./DigitalPresenceUnlock";
import DigitalPresenceStatsBar from "./DigitalPresenceStatsBar";
import DigitalPresenceWorkflow from "./DigitalPresenceWorkflow";
import DigitalPresenceCaseStudies from "./DigitalPresenceCaseStudies";
import CtaBanner from "@/components/CtaBanner";

export default function DigitalPresencePageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-hidden">
      {/* 1. Hero with Sky Blue Gradient Atmosphere, Website Designs Gallery Marquee & Value Card */}
      <DigitalPresenceHero />

      {/* 2. What We Build for You Bento Cards with Custom Cursor Stickers */}
      <DigitalPresenceDeliverables />

      {/* 3. What it will Unlock - Benefits with Green Tick Checkmarks */}
      <DigitalPresenceUnlock />

      {/* 4. Royal Blue Performance Stats Bar */}
      <DigitalPresenceStatsBar />

      {/* 5. How We Build Your Website 4-Step Process with Scroll-Linked Alignment Animation */}
      <DigitalPresenceWorkflow />

      {/* 6. View Case Studies Section */}
      <DigitalPresenceCaseStudies />

      {/* 7. Site-wide Animated Wave Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
