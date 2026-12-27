"use client";

import React from "react";
import { motion } from "framer-motion";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function TeamCultureHero() {
  return (
    <section className="relative w-full min-h-[62vh] sm:min-h-[68vh] overflow-hidden flex flex-col items-center justify-center text-center pt-32 sm:pt-40 pb-16 sm:pb-24 px-5 sm:px-8 bg-white">
      {/* Fading Light-Blue Blueprint Grid */}
      <BlueprintGridOverlay />

      {/* Full-Contrast Brand Hero Headline matching Growthic H1 Rhythm */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[920px] mx-auto text-center"
      >
        <h1 className="font-geist font-medium text-[34px] sm:text-[44px] md:text-[50px] lg:text-[54px] leading-[1.14] tracking-[-0.02em] text-[#171717] text-balance">
          We are an unconventional collective of writers, designers, and
          strategists united by craft and{" "}
          <span className="font-inria italic font-bold text-[#2E5EF0]">
            extreme ownership
          </span>
        </h1>
      </motion.div>
    </section>
  );
}
