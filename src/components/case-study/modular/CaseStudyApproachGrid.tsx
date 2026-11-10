"use client";

import React from "react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyApproachGrid({ cs }: { cs: CaseStudyItem }) {
  if (!cs.approachPillars || cs.approachPillars.length === 0) return null;

  const count = cs.approachPillars.length;
  const gridCols =
    count === 3
      ? "grid-cols-1 md:grid-cols-3"
      : count >= 5
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0] mb-2">
            What We Did
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            {cs.approachTitle || "Growthic's Strategic Approach"}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            {cs.approachDescription ||
              "We built structured IPs, crafted consistent storytelling, and amplified leadership voices to create a systematic content engine."}
          </p>
        </div>

        <div className={`grid ${gridCols} gap-6 lg:gap-8`}>
          {cs.approachPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-9 rounded-2xl bg-[#fafafa] border border-neutral-200/70 hover:border-[#2E5EF0]/40 hover:bg-white hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-10 rounded-xl bg-white border border-neutral-200 group-hover:border-[#2E5EF0] group-hover:bg-[#2E5EF0] group-hover:text-white flex items-center justify-center font-bold text-sm text-[#2E5EF0] transition-colors shadow-xs">
                  {pillar.number || String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed">
                {pillar.description}
              </p>

              {pillar.points && pillar.points.length > 0 && (
                <ul className="mt-4 space-y-1.5 pt-3 border-t border-neutral-200/60">
                  {pillar.points.map((pt, pIdx) => (
                    <li key={pIdx} className="text-xs text-neutral-500 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2E5EF0]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
