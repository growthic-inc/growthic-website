"use client";

import React, { useState } from "react";
import { StatItem } from "@/lib/types";
import Marquee from "@/components/ui/Marquee";

interface ServiceStatsBarProps {
  stats: StatItem[];
}

/**
 * Shared royal-blue horizontal stats marquee across all Service pages.
 * Uses CSS keyframes + animationPlayState so hovering pauses smoothly in place.
 */
export default function ServiceStatsBar({ stats }: ServiceStatsBarProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      className="relative w-full h-[104px] bg-[#2E5EF0] border-y border-[#050406]/10 overflow-hidden select-none flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="w-full h-full overflow-hidden flex items-center relative growthic-marquee-edge-mask"
        style={{
          maskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
        }}
      >
        <Marquee
          copies={4}
          duration={30}
          paused={isPaused}
          scrollLabel="Service impact metrics"
          viewportClassName="h-full flex items-center"
          segmentClassName="flex items-center gap-[72px] pr-[72px] shrink-0"
          className="items-center shrink-0 pl-8"
        >
          {stats.map((stat, idx) => (
            <React.Fragment key={`${stat.label}-${idx}`}>
              <div className="flex items-center gap-6 shrink-0">
                <span className="text-[48px] sm:text-[55px] font-medium leading-none text-white font-geist tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[15px] sm:text-[16px] text-white/95 font-semibold leading-[1.25em] font-geist max-w-[140px]">
                  {stat.label}
                </span>
              </div>

              <div
                className="w-[2px] h-[56px] shrink-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.12) 51.35%, rgba(255, 255, 255, 0.02) 100%)",
                }}
              />
            </React.Fragment>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
