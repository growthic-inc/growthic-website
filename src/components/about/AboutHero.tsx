"use client";

import React from "react";
import { motion } from "framer-motion";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

const galleryImages = [
  { src: "/images/about/gallery-1.png", alt: "Growthic team culture moment 1" },
  { src: "/images/about/gallery-2.png", alt: "Growthic team celebration" },
  { src: "/images/about/gallery-3.png", alt: "Growthic evening team dinner" },
  { src: "/images/about/gallery-4.png", alt: "Growthic offsite gathering" },
  { src: "/images/about/gallery-5.png", alt: "Growthic workshop presentation" },
  { src: "/images/about/timeline-1.png", alt: "Growthic team collaboration" },
  { src: "/images/about/timeline-2.png", alt: "Growthic core values" },
];

export default function AboutHero() {
  return (
    <section className="relative min-h-screen md:min-h-[860px] lg:min-h-[920px] flex flex-col justify-between overflow-hidden bg-white">
      {/* Blueprint Grid & Atmospheric Dot Pattern with Smooth Vertical Fade */}
      <BlueprintGridOverlay />

      {/* Main Content Area: Matching Sitewide Hero Typography & Culture Strip */}
      <div className="relative z-10 flex-1 flex flex-col justify-between w-full pt-36 sm:pt-44 lg:pt-48">
        {/* Centered Display H1 & Subtitle matching Solutions / Our Work / Blogs */}
        <div className="max-w-[1072px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.15 }}
            className="text-4xl sm:text-6xl lg:text-[64px] font-medium tracking-[-0.03em] text-[#0A0A0A] leading-[1.14] max-w-4xl"
          >
            Building brands
            <br />
            people{" "}
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              remember
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.3 }}
            className="mt-4 sm:mt-5 text-base sm:text-[18px] text-[#0A0A0A]/75 font-normal leading-[1.55] max-w-2xl px-2 sm:px-0"
          >
            Most content gets scrolled past in two seconds. We build a lasting reputation and stories that stick.
          </motion.p>
        </div>

        {/* Horizontal Photo Marquee / Strip: Anchored near bottom of Hero */}
        <div className="w-full overflow-hidden mt-14 sm:mt-16 lg:mt-20 pb-4 sm:pb-8">
          <div className="flex gap-4 sm:gap-6 w-max animate-testimonial-ticker hover:[animation-play-state:paused] px-4">
            {[...galleryImages, ...galleryImages].map((img, idx) => (
              <div
                key={idx}
                className="relative w-[180px] sm:w-[220px] md:w-[260px] aspect-[3/4] rounded-[22px] overflow-hidden bg-neutral-200 border border-black/5 shadow-[0_8px_25px_rgba(0,0,0,0.06)] group shrink-0 transition-transform duration-300 hover:scale-[1.02]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
