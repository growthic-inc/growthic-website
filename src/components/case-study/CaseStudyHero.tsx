"use client";

import React from "react";
import { motion } from "framer-motion";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function CaseStudyHero() {
  return (
    <section
      className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-16 sm:pb-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.65) 42%, rgba(235, 246, 255, 0.6) 76%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* Fading Blueprint Grid & Dots matching /about */}
      <BlueprintGridOverlay />

      <div className="relative z-10 max-w-[1072px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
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
