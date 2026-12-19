"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CaseStudyHero() {
  return (
    <section
      className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-14 sm:pb-20 overflow-hidden border-b border-neutral-100/60"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.74) 48.56%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* Blueprint Grid Lines from Framer */}
      <div className="absolute inset-0 pointer-events-none opacity-40 select-none z-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="framer-case-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="30"
                x2="60"
                y2="30"
                stroke="rgb(0, 100, 194)"
                strokeWidth="1"
                opacity="0.15"
              />
              <line
                x1="30"
                y1="0"
                x2="30"
                y2="60"
                stroke="rgb(0, 100, 194)"
                strokeWidth="1"
                opacity="0.15"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#framer-case-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1072px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Main Headline exact from Framer view-source */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-[64px] font-medium tracking-[-0.03em] text-[#0A0A0A] leading-[1.14] max-w-4xl"
        >
          Selected{" "}
          <span className="font-inria italic font-bold text-[#2E5EF0]">
            work
          </span>
          <br className="hidden sm:inline" /> with clear direction
        </motion.h1>

        {/* Exact Subtitle from Framer view-source */}
        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.3 }}
          className="mt-4 sm:mt-5 text-base sm:text-[18px] text-[#0A0A0A]/75 font-normal leading-[1.55] max-w-2xl px-2 sm:px-0"
        >
          A documented record of founder authority, distribution systems, and validated pipeline engineered for category leaders.
        </motion.p>
      </div>
    </section>
  );
}
