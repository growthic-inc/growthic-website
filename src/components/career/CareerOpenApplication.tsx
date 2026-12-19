"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function CareerOpenApplication() {
  return (
    <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 text-center">
        {/* Title */}
        <h2 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15] max-w-2xl mx-auto">
          Not seeing a{" "}
          <span className="font-inria italic font-bold text-[#2E5EF0]">
            position
          </span>{" "}
          that’s right for you?
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-[16px] sm:text-[18px] text-[#555555] max-w-xl mx-auto leading-relaxed">
          Don&apos;t worry, we&apos;re always happy to hear from talented people
          interested in joining Growthic.
        </p>

        {/* CTA Button */}
        <div className="mt-9 sm:mt-10 flex justify-center">
          <a
            href="mailto:hr@thegrowthic.com?subject=Open%20Application"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#2E5EF0] hover:bg-[#204ad0] text-white font-medium text-[15px] sm:text-[16px] shadow-[0_4px_24px_rgba(46,94,240,0.25)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Send us an open application</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
