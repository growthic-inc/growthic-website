"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function MarqueeBanner() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position across the banner to drive parallax marquee translation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Top row translates left on scroll (from +5% to -25%)
  const row1X = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"]);
  // Bottom row translates right on scroll (from -25% to +5%)
  const row2X = useTransform(scrollYProgress, [0, 1], ["-25%", "5%"]);

  return (
    <section
      ref={containerRef}
      className="relative bg-white py-14 sm:py-20 overflow-hidden flex flex-col gap-6 sm:gap-8 justify-center items-center select-none"
    >
      {/* Row 1: Leftward Parallax Marquee */}
      <motion.div
        style={{ x: row1X }}
        className="flex items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {/* Render repeated sequence to ensure infinite visual coverage */}
        {[...Array(3)].map((_, i) => (
          <React.Fragment key={i}>
            {/* Pill 1 Image */}
            <div className="relative w-[180px] sm:w-[200px] h-[120px] sm:h-[144px] rounded-[16px] overflow-hidden shrink-0 shadow-sm">
              <img
                src="https://framerusercontent.com/images/sar0zndwBHu0UN2yaxcXIV0.jpeg"
                alt="Identity Showcase"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {/* Heading 1 */}
            <span className="text-[44px] sm:text-[70px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Shaping – Identity
            </span>

            {/* Pill 2 Image */}
            <div className="relative w-[180px] sm:w-[200px] h-[120px] sm:h-[144px] rounded-[16px] overflow-hidden shrink-0 shadow-sm">
              <img
                src="https://framerusercontent.com/images/NGwtJ8zUPWQYLrI0kkIcgFLW9Y0.jpeg"
                alt="Refining Vision Showcase"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {/* Heading 2 */}
            <span className="text-[44px] sm:text-[70px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Refining Vision
            </span>
          </React.Fragment>
        ))}
      </motion.div>

      {/* Row 2: Rightward Parallax Marquee */}
      <motion.div
        style={{ x: row2X }}
        className="flex items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {[...Array(3)].map((_, i) => (
          <React.Fragment key={i}>
            {/* Pill 3 Image */}
            <div className="relative w-[180px] sm:w-[200px] h-[120px] sm:h-[144px] rounded-[16px] overflow-hidden shrink-0 shadow-sm">
              <img
                src="https://framerusercontent.com/images/MfkiaJ6qMvLyprWxYGXS3VkiW30.jpeg"
                alt="Building Brand Showcase"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {/* Heading 3 */}
            <span className="text-[44px] sm:text-[70px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Building &copy;BRAND
            </span>

            {/* Pill 4 Image */}
            <div className="relative w-[180px] sm:w-[200px] h-[120px] sm:h-[144px] rounded-[16px] overflow-hidden shrink-0 shadow-sm">
              <img
                src="https://framerusercontent.com/images/mZKYGiDk8AJRCPrJRdaOafMgmvs.jpeg"
                alt="Inventing Showcase"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {/* Heading 4 */}
            <span className="text-[44px] sm:text-[70px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Inventing
            </span>
          </React.Fragment>
        ))}
      </motion.div>
    </section>
  );
}
