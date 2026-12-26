"use client";

import React from "react";
import { motion } from "framer-motion";
import ClotheslineCarousel from "./ClotheslineCarousel";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function TeamCultureHero() {
  return (
    <section className="relative w-full min-h-[760px] md:min-h-[820px] lg:min-h-[860px] overflow-hidden flex flex-col justify-start pt-28 sm:pt-36 pb-6 sm:pb-10 bg-white">
      {/* Fading Light-Blue Blueprint Grid */}
      <BlueprintGridOverlay />

      {/* Full-Contrast Brand Hero Headline matching Growthic H1 Rhythm */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 text-center"
      >
        <h1 className="font-geist font-medium text-[34px] sm:text-[44px] md:text-[50px] lg:text-[54px] leading-[1.14] tracking-[-0.02em] text-[#171717] text-balance">
          We are an unconventional collective of writers, designers, and
          strategists united by craft and{" "}
          <span className="font-inria italic font-bold text-[#2E5EF0]">
            extreme ownership
          </span>
        </h1>
      </motion.div>

      {/* Rope Curve Carousel directly beneath the headline */}
      <div className="relative z-10 w-full mt-4 sm:mt-6 md:mt-8">
        <ClotheslineCarousel />
      </div>
    </section>
  );
}
