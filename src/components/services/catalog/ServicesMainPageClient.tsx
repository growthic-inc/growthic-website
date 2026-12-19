"use client";

import React from "react";
import ServicesCatalogHero from "./ServicesCatalogHero";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import { SHOW_FAQS } from "@/lib/features";

export default function ServicesMainPageClient() {
  return (
    <div className="bg-white min-h-screen text-[#111111]" style={{ overflowX: "clip" }}>
      {/* 1. Unified Hero Atmosphere: Gradient Background + Giant Marquee Ticker + H1 + Subtitle + Interactive Catalog */}
      <ServicesCatalogHero />

      {/* 2. Frequently Asked Question Accordion */}
      {SHOW_FAQS && <FaqAccordion />}

      {/* 3. Global Animated Wave Shader CTA Banner */}
      <CtaBanner className={SHOW_FAQS ? "pt-0 pb-16 sm:pb-24" : "pt-10 sm:pt-14 pb-16 sm:pb-24"} />
    </div>
  );
}
