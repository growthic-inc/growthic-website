"use client";

import React from "react";
import Image from "next/image";
import TrajectoryChart from "./TrajectoryChart";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyResultsSection({ cs }: { cs: CaseStudyItem }) {
  const hasStats = cs.resultsStats && cs.resultsStats.length > 0;
  const hasChart = cs.chartData && cs.chartData.length > 1;
  const hasScreenshot = !!cs.analyticsScreenshot;

  if (!hasStats && !hasChart && !hasScreenshot) return null;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0] mb-2">
            What We Achieved
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900">
            Measurable Scale &amp; Performance
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            From stagnant or inconsistent reach into a predictable, compounding distribution asset.
          </p>
        </div>

        {/* 1. Primary Results Stats Bento Grid - Auto-adjusts based on count */}
        {hasStats && (() => {
          const count = cs.resultsStats!.length;
          const gridCols =
            count === 1
              ? "grid-cols-1 max-w-lg mx-auto"
              : count === 2
              ? "grid-cols-1 sm:grid-cols-2"
              : count === 3
              ? "grid-cols-1 sm:grid-cols-3"
              : count === 4
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : count === 5
              ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
              : "grid-cols-2 md:grid-cols-3 lg:grid-cols-6";

          const isSpacious = count <= 4;

          return (
            <div className={`grid ${gridCols} gap-5 sm:gap-6`}>
              {cs.resultsStats!.map((stat, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl bg-gradient-to-b from-[#fbfdff] to-[#f4f7fc] border border-neutral-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-[#2E5EF0]/40 hover:shadow-[0_8px_24px_rgba(46,94,240,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between ${
                    isSpacious ? "p-6 sm:p-7 min-h-[170px]" : "p-5 sm:p-6 min-h-[150px]"
                  }`}
                >
                  <div>
                    <p
                      className={`font-extrabold tracking-tight text-neutral-900 leading-tight ${
                        isSpacious
                          ? "text-3xl sm:text-4xl lg:text-[40px]"
                          : "text-2xl sm:text-3xl"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p
                      className={`font-semibold text-neutral-800 ${
                        isSpacious ? "text-sm sm:text-base mt-2" : "text-xs sm:text-sm mt-1.5"
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                  {stat.subtext && (
                    <p
                      className={`text-neutral-500 border-t border-neutral-200/60 leading-relaxed ${
                        isSpacious
                          ? "text-xs sm:text-[13px] mt-4 pt-3"
                          : "text-[11px] mt-3 pt-2"
                      }`}
                    >
                      {stat.subtext}
                    </p>
                  )}
                </div>
              ))}
            </div>
          );
        })()}

        {/* 2. Interactive Animated SVG Trajectory Graph */}
        {hasChart && (
          <div className="pt-2">
            <TrajectoryChart
              data={cs.chartData!}
              title={cs.chartTitle || "Performance Trajectory"}
              subtitle={cs.chartSubtitle || "Month-on-Month Reaction & Reach Acceleration"}
            />
          </div>
        )}

        {/* 3. Verified Analytics Screenshot Upload */}
        {hasScreenshot && (
          <div className="rounded-3xl overflow-hidden border border-neutral-200/80 bg-neutral-900 text-white shadow-xl relative">
            <div className="px-6 py-4 bg-neutral-950/80 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  Verified Analytics &amp; Platform Proof
                </span>
              </div>
              <span className="text-[11px] font-medium text-neutral-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                Direct Dashboard Export
              </span>
            </div>
            <div className="p-3 sm:p-6 bg-neutral-950/40 flex items-center justify-center">
              <Image
                src={cs.analyticsScreenshot!}
                alt="Verified Platform Analytics"
                width={1200}
                height={760}
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="w-full h-auto max-h-[640px] object-contain rounded-xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
