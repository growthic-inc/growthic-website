"use client";

import React from "react";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function CareerHero() {
  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-32 sm:pt-40 pb-20 overflow-hidden bg-white">
      {/* Blueprint Grid & Atmospheric Dot Pattern with Smooth Vertical Fade */}
      <BlueprintGridOverlay />

      {/* Main Content Area: Clean Static Display Typography */}
      <div className="relative z-10 max-w-[1000px] mx-auto flex flex-col items-center">
        {/* Headline */}
        <h1 className="text-[42px] sm:text-[64px] lg:text-[72px] font-bold tracking-tight leading-[1.1] max-w-4xl text-center text-[#040404]">
          <span>Join the creative tribe</span>
          <br />
          <span className="font-sans font-bold text-black">at </span>
          <span className="font-inria italic font-bold text-[#2200ff]">Growthic</span>
        </h1>

        {/* Subtitle */}
        <p className="text-[18px] sm:text-[24px] lg:text-[28px] font-medium text-[#444444] mt-6 sm:mt-8 max-w-2xl leading-relaxed">
          Work alongside writers, designers, and strategists building brands people genuinely trust.
        </p>

        {/* Quick jump to openings / culture */}
        <div className="mt-10 sm:mt-12 flex items-center gap-4 flex-wrap justify-center z-20 pointer-events-auto">
          <a
            href="#current-openings"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2E5EF0] hover:bg-[#204ad0] text-white font-medium text-[15px] sm:text-[16px] shadow-[0_4px_20px_rgba(46,94,240,0.25)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Openings
          </a>
          <a
            href="#culture"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#222222] border border-black/10 font-medium text-[15px] sm:text-[16px] backdrop-blur-sm transition-all duration-200 hover:border-black/20"
          >
            Our Culture
          </a>
        </div>
      </div>
    </section>
  );
}
