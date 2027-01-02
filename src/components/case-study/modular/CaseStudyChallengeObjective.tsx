"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Target } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CaseStudyChallengeObjective({
  cs,
}: {
  cs: CaseStudyItem;
}) {
  const hasChallenge = Boolean(cs.challenge || (cs.challengeStats && cs.challengeStats.length > 0));
  const hasObjective = Boolean(cs.objectiveText || (cs.objectiveBullets && cs.objectiveBullets.length > 0));
  if (!hasChallenge && !hasObjective) return null;

  return (
    <section className="py-14 sm:py-20 bg-surface-tint/60">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <SectionHeading
          variant="compact"
          align="center"
          eyebrow="The Diagnosis & Strategic Goal"
          title="Friction vs. Transformation Target"
          className="max-w-2xl mx-auto mb-12 sm:mb-16"
        />

        <div className={`grid grid-cols-1 ${hasChallenge && hasObjective ? "lg:grid-cols-2" : ""} gap-8 lg:gap-10`}>
          {/* 1. The Challenge */}
          {hasChallenge && (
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
                      {cs.challengeTitle || "The Challenge"}
                    </h3>
                  </div>
                </div>

                {cs.challenge && (
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed sm:leading-relaxed pt-2">
                    {cs.challenge}
                  </p>
                )}
              </div>

              {/* Baseline Challenge Stats */}
              {cs.challengeStats && cs.challengeStats.length > 0 && (
                <div className="grid grid-cols-3 gap-3 pt-8 mt-6 border-t border-neutral-100">
                  {cs.challengeStats.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-neutral-50 text-center">
                      <p className="text-lg sm:text-xl font-bold text-neutral-900">
                        {item.value}
                      </p>
                      <p className="text-xs font-medium text-neutral-500 mt-0.5">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. The Objective */}
          {hasObjective && (
            <div className="p-8 sm:p-10 rounded-3xl bg-surface border border-brand/20 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 text-brand flex items-center justify-center font-bold">
                    <Target className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                      The Objective
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                      {cs.objectiveTitle || "The Objective"}
                    </h3>
                  </div>
                </div>

                {cs.objectiveText && (
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed sm:leading-relaxed pt-2">
                    {cs.objectiveText}
                  </p>
                )}
              </div>

              {/* Objective Bullets */}
              {cs.objectiveBullets && cs.objectiveBullets.length > 0 && (
                <ul className="space-y-3 pt-6 mt-6 border-t border-neutral-100">
                  {cs.objectiveBullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
