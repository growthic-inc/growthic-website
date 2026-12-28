"use client";

import React, { useState } from "react";
import { StatItem } from "@/lib/types";

interface ServiceStatsBarProps {
  stats: StatItem[];
}

/**
 * Shared royal-blue horizontal stats marquee across all Service pages.
 * Uses CSS keyframes + animationPlayState so hovering pauses smoothly in place.
 */
export default function ServiceStatsBar({ stats }: ServiceStatsBarProps) {
  const [isPaused, setIsPaused] = useState(false);

  const tickerStats = [...stats, ...stats, ...stats, ...stats];

  return (
    <section
      className="relative w-full h-[104px] bg-[#2E5EF0] border-y border-[#050406]/10 overflow-hidden select-none flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <style jsx>{`
        @keyframes service-stats-marquee {
          from {
            transform: translate3d(0%, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .service-stats-track {
          animation: service-stats-marquee 26s linear infinite;
        }
      `}</style>

      <div
        className="w-full h-full overflow-hidden flex items-center relative"
        style={{
          maskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
        }}
      >
        <div
          className="service-stats-track flex items-center gap-[72px] w-max shrink-0 pl-8 will-change-transform"
          style={{
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {tickerStats.map((stat, idx) => (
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
        </div>
      </div>
    </section>
  );
}
