"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Target } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyChallengeObjective({
  cs,
}: {
  cs: CaseStudyItem;
}) {
  if (!cs.challenge && !cs.objectiveText) return null;

  return (
    <section className="py-14 sm:py-20 bg-[#fafbfe]">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0] mb-2">
            The Diagnosis &amp; Strategic Goal
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Friction vs. Transformation Target
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* 1. The Challenge */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200/80 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                  <AlertCircle className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    The Challenge
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    {cs.challengeTitle || "Credibility vs. Visibility Gap"}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-2">
                {cs.challenge}
              </p>
            </div>

            {/* Baseline Challenge Stats */}
            {cs.challengeStats && cs.challengeStats.length > 0 && (
              <div className="grid grid-cols-3 gap-3 pt-8 mt-6 border-t border-neutral-100">
                {cs.challengeStats.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-neutral-50 text-center">
                    <p className="text-lg sm:text-xl font-bold text-neutral-900">
                      {item.value}
                    </p>
                    <p className="text-[11px] font-medium text-neutral-500 mt-0.5">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. The Objective */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#bfdbfe]/80 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#2E5EF0] flex items-center justify-center font-bold">
                  <Target className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0]">
                    The Objective
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    {cs.objectiveTitle || "Strategic Positioning Target"}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-2">
                {cs.objectiveText ||
                  "To build a compounding LinkedIn content engine that aligns offline industry authority with active online reach, talent attraction, and executive reputation."}
              </p>
            </div>

            {/* Objective Bullets */}
            {cs.objectiveBullets && cs.objectiveBullets.length > 0 && (
              <ul className="space-y-3 pt-6 mt-6 border-t border-neutral-100">
                {cs.objectiveBullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2E5EF0] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
