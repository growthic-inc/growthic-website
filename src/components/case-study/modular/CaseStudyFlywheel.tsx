"use client";

import React from "react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyFlywheel({ cs }: { cs: CaseStudyItem }) {
  if (!cs.transformationSteps || cs.transformationSteps.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0] mb-2">
            The Transformation
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            The Authority Flywheel
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            How consistent digital presence compounds into speaking invites, deal flow, and talent gravity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {cs.transformationSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#f8faff] to-white border border-[#e2e8f0] shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-[#2E5EF0]/40 transition-all duration-300 relative group"
            >
              <div>
                <span className="w-9 h-9 rounded-full bg-[#2E5EF0]/10 text-[#2E5EF0] font-bold text-xs flex items-center justify-center mb-4 group-hover:bg-[#2E5EF0] group-hover:text-white transition-colors">
                  {step.step || String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-bold text-neutral-900 tracking-tight leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
                <span>Phase 0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E5EF0]/60" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
