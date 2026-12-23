"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionTemplate } from "framer-motion";

export default function MarqueeBanner() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position across the banner and damp with spring physics for butter-smooth wheel/trackpad scrolling
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.25,
    restDelta: 0.0001,
  });

  // Top row translates left on scroll (0% -> -24%), bottom row translates right (-24% -> 0%) on the GPU compositor
  const row1Pct = useTransform(smoothProgress, [0, 1], [0, -24]);
  const row2Pct = useTransform(smoothProgress, [0, 1], [-24, 0]);
  const row1Transform = useMotionTemplate`translate3d(${row1Pct}%, 0, 0)`;
  const row2Transform = useMotionTemplate`translate3d(${row2Pct}%, 0, 0)`;

  return (
    <section
      ref={containerRef}
      className="relative bg-white py-14 sm:py-20 overflow-x-clip flex flex-col gap-6 sm:gap-8 justify-center items-center select-none"
    >
      {/* Row 1: Leftward Parallax Marquee */}
      <motion.div
        style={{ transform: row1Transform, backfaceVisibility: "hidden" }}
        className="flex items-center gap-6 whitespace-nowrap w-max will-change-transform"
      >
        {/* Render repeated sequence to ensure full coverage across wide displays */}
        {[...Array(4)].map((_, i) => (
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
            <span className="text-[48px] sm:text-[78px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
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
            <span className="text-[48px] sm:text-[78px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Refining Vision
            </span>
          </React.Fragment>
        ))}
      </motion.div>

      {/* Row 2: Rightward Parallax Marquee */}
      <motion.div
        style={{ transform: row2Transform, backfaceVisibility: "hidden" }}
        className="flex items-center gap-6 whitespace-nowrap w-max will-change-transform"
      >
        {[...Array(4)].map((_, i) => (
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
            <span className="text-[48px] sm:text-[78px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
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
            <span className="text-[48px] sm:text-[78px] font-bold font-sans tracking-tight text-black uppercase shrink-0">
              Inventing
            </span>
          </React.Fragment>
        ))}
      </motion.div>
    </section>
  );
}
