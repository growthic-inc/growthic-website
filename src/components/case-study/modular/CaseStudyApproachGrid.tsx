"use client";

import React from "react";
import { CaseStudyItem } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";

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
    <section className="py-16 sm:py-24 bg-surface">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <SectionHeading
          variant="compact"
          eyebrow="What We Did"
          title={cs.approachTitle || "Growthic's Strategic Approach"}
          subtitle={
            cs.approachDescription ||
            "We built structured IPs, crafted consistent storytelling, and amplified leadership voices to create a systematic content engine."
          }
          className="max-w-2xl mb-12 sm:mb-16"
        />

        <div className={`grid ${gridCols} gap-6 lg:gap-8`}>
          {cs.approachPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-9 rounded-2xl bg-surface-card border border-neutral-200/70 hover:border-brand/40 hover:bg-surface hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-10 rounded-xl bg-surface border border-neutral-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white flex items-center justify-center font-bold text-sm text-brand transition-colors shadow-xs">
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
                      <span className="w-1.5 h-1.5 rounded-full bg-brand" />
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
