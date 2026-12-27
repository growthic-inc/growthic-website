"use client";

import React from "react";
import { motion } from "framer-motion";
import ClotheslineCarousel from "./ClotheslineCarousel";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";
import type { GalleryImageItem } from "@/lib/wordpress";

export default function CareerHero({
  galleryImages,
}: {
  galleryImages?: GalleryImageItem[];
}) {
  const cards =
    galleryImages && galleryImages.length > 0
      ? galleryImages.map((img, i) => ({
          id: img.id || `career-wp-${i}`,
          image: img.url,
          title: img.alt,
        }))
      : undefined;
  return (
    <section className="relative w-full min-h-[760px] md:min-h-[820px] lg:min-h-[880px] overflow-hidden flex flex-col justify-start pt-28 sm:pt-36 pb-6 sm:pb-10 bg-white">
      {/* Blueprint Grid & Atmospheric Dot Pattern with Smooth Vertical Fade */}
      <BlueprintGridOverlay />

      {/* Main Content Area: Display Typography & Quick Jumps */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center"
      >
        {/* Headline */}
        <h1 className="text-[38px] sm:text-[54px] lg:text-[62px] font-bold tracking-tight leading-[1.1] max-w-4xl text-center text-[#040404]">
          <span>Join the creative tribe</span>
          <br />
          <span className="font-sans font-bold text-black">at </span>
          <span className="font-inria italic font-bold text-[#2200ff]">Growthic</span>
        </h1>

        {/* Subtitle */}
        <p className="text-[17px] sm:text-[20px] lg:text-[22px] font-medium text-[#444444] mt-4 sm:mt-5 max-w-2xl leading-relaxed">
          Work alongside writers, designers, and strategists building brands people genuinely trust.
        </p>

        {/* Quick jump to openings / culture */}
        <div className="mt-6 sm:mt-8 flex items-center gap-4 flex-wrap justify-center z-20 pointer-events-auto">
          <a
            href="#current-openings"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2E5EF0] hover:bg-[#204ad0] text-white font-medium text-[15px] sm:text-[16px] shadow-[0_4px_20px_rgba(46,94,240,0.25)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Openings
          </a>
          <a
            href="#culture"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#222222] border border-black/10 font-medium text-[15px] sm:text-[16px] backdrop-blur-sm transition-all duration-200 hover:border-black/20"
          >
            Our Culture
          </a>
        </div>
      </motion.div>

      {/* Rope Curve Carousel directly beneath the Career hero headline & actions */}
      <div className="relative z-10 w-full mt-2 sm:mt-4 md:mt-6">
        <ClotheslineCarousel cards={cards} />
      </div>
    </section>
  );
}
