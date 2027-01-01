"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function CareerOpenApplication() {
  return (
    <section className="w-full pt-10 sm:pt-14 pb-8 sm:pb-12 bg-surface">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 text-center">
        {/* Title */}
        <h2 className="text-style-h2-lg text-ink max-w-2xl mx-auto">
          Not seeing a{" "}
          <span className="font-inria italic font-bold text-brand">
            position
          </span>{" "}
          that’s right for you?
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-style-body-lg text-ink-muted max-w-xl mx-auto">
          Don&apos;t worry, we&apos;re always happy to hear from talented people
          interested in joining Growthic.
        </p>

        {/* CTA Button */}
        <div className="mt-9 sm:mt-10 flex justify-center">
          <a
            href="mailto:hr@thegrowthic.com?subject=Open%20Application"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-pill bg-brand hover:bg-brand-hover text-white font-medium text-base shadow-brand transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Send us an open application</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
