"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export default function EmployerBrandingStatsBar() {
  const { stats } = employerBrandingData;
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate stats for infinite seamless horizontal marquee
  const tickerStats = [
    ...stats,
    ...stats,
    ...stats,
    ...stats,
  ];

  return (
    <section
      className="relative w-full h-[90px] bg-[#2E5EF0] border-y border-[#050406]/10 overflow-hidden select-none flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Edge gradient fade masks spanning full width */}
      <div
        className="w-full h-full overflow-hidden flex items-center relative"
        style={{
          maskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
        }}
      >
        <motion.div
          animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
          transition={{
            x: {
              duration: 28,
              ease: "linear",
              repeat: Infinity,
            },
          }}
          className="flex items-center gap-16 w-max shrink-0 pl-8"
        >
          {tickerStats.map((stat, idx) => (
            <React.Fragment key={idx}>
              {/* Stat Bullet */}
              <div className="flex items-center gap-5 shrink-0">
                <span className="text-[42px] sm:text-[48px] font-medium leading-none text-white font-geist tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[13px] sm:text-[14px] text-white/80 font-normal leading-[1.25em] font-geist max-w-[120px]">
                  {stat.label}
                </span>
              </div>

              {/* Vertical Divider Line: 2 x 48px from Framer */}
              <div
                className="w-[2px] h-[48px] shrink-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.12) 51.35%, rgba(255, 255, 255, 0.02) 100%)",
                }}
              />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
