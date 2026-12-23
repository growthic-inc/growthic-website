"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ServicesCatalogGrid from "./ServicesCatalogGrid";
import { CatalogCategory } from "@/lib/services/servicesCatalogData";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function ServicesCatalogHero() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("All");

  return (
    <div className="relative w-full" style={{ overflow: "clip" }}>
      {/* 1. STICKY LIGHT-BLUE BACKGROUND & OVERSIZED TRANSLUCENT DECORATIVE TYPOGRAPHY
          Pins to top: 0, covers the viewport, and stays fixed behind the service cards as you scroll */}
      <div className="sticky top-0 h-screen w-full pointer-events-none -mb-[100vh] z-0 overflow-hidden select-none">
        <div
          className="relative w-full h-full min-h-screen"
          style={{
            background:
              "linear-gradient(180deg, #A8E5FD 0%, #BDE4FD 35%, #D9EEFE 70%, #FFFFFF 100%)",
          }}
        >
          <BlueprintGridOverlay opacityClassName="opacity-30" />
          {/* Giant decorative typography: "SERVICES / SERVICES /"
              Oversized translucent text at ~40% viewport height, continuous linear marquee */}
          <div className="absolute top-[40%] left-0 w-full -translate-y-1/2 overflow-hidden whitespace-nowrap pointer-events-none">
            <div className="flex w-max animate-services-marquee">
              <span className="shrink-0 pr-12 font-sans text-[clamp(120px,22vw,330px)] font-extrabold tracking-[-0.07em] leading-none text-[#0051FF]/[0.08]">
                SERVICES / SERVICES / SERVICES / SERVICES /
              </span>
              <span className="shrink-0 pr-12 font-sans text-[clamp(120px,22vw,330px)] font-extrabold tracking-[-0.07em] leading-none text-[#0051FF]/[0.08]">
                SERVICES / SERVICES / SERVICES / SERVICES /
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FOREGROUND CONTENT: Complete Hero Header + Service Cards Stack */}
      <div className="relative z-10 w-full pt-32 sm:pt-36 md:pt-40 pb-20 sm:pb-28">
        {/* Large, Centred Hero Heading & Subtitle */}
        <div className="relative w-full max-w-[1280px] mx-auto px-5 sm:px-10 text-center mb-5 sm:mb-6">
          {/* Centred Two-Line Heading - 64px Geist 500, letter-spacing -0.03em */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-[64px] font-medium text-[#0A0A0A] tracking-[-0.03em] leading-[1.2] font-sans"
            style={{
              fontFamily: '"Geist", "Geist Placeholder", sans-serif',
            }}
          >
            A{" "}
            <span
              className="italic font-bold text-[#2E5EF0]"
              style={{
                fontFamily: '"Inria Serif", "Inria Serif Placeholder", serif',
              }}
            >
              full-service
            </span>
            <br />
            digital innovation partner
          </motion.h1>

          {/* Centred Subtitle below heading - 18px line-height 1.5em, single line at desktop */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-5 text-[17px] sm:text-[18px] text-[#0A0A0A] leading-[1.5em] max-w-full md:max-w-[820px] mx-auto font-sans whitespace-normal md:whitespace-nowrap"
            style={{
              fontFamily: '"Geist", "Geist Placeholder", sans-serif',
            }}
          >
            Five specialized growth systems engineered to turn market obscurity into category leadership and predictable revenue.
          </motion.p>
        </div>

        {/* Category Filters Toolbar & Two-Column Service Cards */}
        <ServicesCatalogGrid
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      <style jsx global>{`
        @keyframes services-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-services-marquee {
          animation: services-marquee 32s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-services-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
