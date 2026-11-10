"use client";

import React from "react";
import { motion } from "framer-motion";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";

export default function DemandAccelerationStatsBar() {
  const { stats } = demandAccelerationData;

  // Quadruple items to ensure seamless infinite looping on all screen sizes
  const marqueeItems = [...stats, ...stats, ...stats, ...stats];

  return (
    <section className="relative w-full h-[90px] bg-[#2E5EF0] border-t border-b border-[#050406] flex items-center overflow-hidden select-none z-10">
      <div
        className="w-full h-full flex items-center overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 12.5%, rgba(0, 0, 1) 87.5%, rgba(0, 0, 0, 0) 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 12.5%, rgba(0, 0, 1) 87.5%, rgba(0, 0, 0, 0) 100%)",
        }}
      >
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
          className="flex items-center gap-12 sm:gap-16 shrink-0 will-change-transform pr-12 sm:pr-16"
        >
          {marqueeItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-geist text-3xl sm:text-[48px] font-medium text-white leading-none tracking-tight">
                  {item.value}
                </span>
                <span className="font-geist text-xs sm:text-[14px] font-normal text-white/80 leading-[1.25em] whitespace-pre-line">
                  {item.label.includes(" ") ? item.label.replace(" ", "\n") : item.label}
                </span>
              </div>

              {/* Framer Gradient Divider Line */}
              <div
                className="w-[2px] h-[48px] shrink-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.2) 51%, rgba(255, 255, 255, 0.02) 100%)",
                }}
              />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
