"use client";

import React from "react";
import { motion } from "framer-motion";
import { contentEngineData } from "@/lib/services/contentEngineData";

export default function ContentEngineHero() {
  const {
    badge,
    title,
    subtitle,
    tickerVideos,
    mockupVideo,
    mockupPoster,
    hookHeading,
    hookParagraph1,
    hookParagraph2,
    categoryPills,
  } = contentEngineData;

  // Duplicate ticker videos for infinite seamless marquee
  const marqueeVideos = [
    ...tickerVideos,
    ...tickerVideos,
    ...tickerVideos,
    ...tickerVideos,
  ];

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 lg:pt-44 pb-20 sm:pb-28 lg:pb-32 overflow-hidden border-b border-neutral-100/60"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.74) 48.56%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* Blueprint Grid Lines from Framer source */}
      <div className="absolute inset-0 pointer-events-none opacity-40 select-none z-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="framer-content-engine-grid"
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
          <rect
            width="100%"
            height="100%"
            fill="url(#framer-content-engine-grid)"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Top Header Group (framer-1jztok2) */}
        <div className="flex flex-col items-center text-center max-w-[1072px] px-4 sm:px-6">
          {/* Solutions Tag with Anti-Clockwise Rotating Icon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 mb-4 select-none"
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "linear",
              }}
              className="w-5 h-5 flex items-center justify-center shrink-0 origin-center"
            >
              <svg
                className="w-5 h-5 text-[#575757]"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  d="M 3.958 0 C 2.485 0 1.291 1.194 1.291 2.667 C 1.291 3.415 1.602 4.09 2.1 4.575 L 0 8.249 L 1.159 8.908 L 3.261 5.23 C 3.484 5.29 3.715 5.333 3.958 5.333 C 5.43 5.333 6.624 4.139 6.624 2.667 C 6.624 1.194 5.43 0 3.958 0 Z M 3.958 4 C 3.221 4 2.624 3.403 2.624 2.667 C 2.624 1.93 3.221 1.333 3.958 1.333 C 4.694 1.333 5.291 1.93 5.291 2.667 C 5.291 3.403 4.694 4 3.958 4 Z"
                  transform="translate(6.042 2.667)"
                />
                <path
                  d="M 5.239 2 C 4.941 0.852 3.908 0 2.667 0 C 1.194 0 0 1.194 0 2.667 C 0 4.139 1.194 5.333 2.667 5.333 C 3.908 5.333 4.941 4.481 5.239 3.333 L 9.393 3.333 L 9.393 2 Z M 2.667 4 C 1.93 4 1.333 3.403 1.333 2.667 C 1.333 1.93 1.93 1.333 2.667 1.333 C 3.403 1.333 4 1.93 4 2.667 C 4 3.403 3.403 4 2.667 4 Z"
                  transform="translate(2 12)"
                />
                <path
                  d="M 3.958 3.575 C 3.715 3.575 3.484 3.618 3.261 3.679 L 1.159 0 L 0 0.66 L 2.1 4.333 C 1.602 4.818 1.291 5.492 1.291 6.242 C 1.291 7.714 2.485 8.908 3.958 8.908 C 5.43 8.908 6.624 7.714 6.624 6.242 C 6.624 4.769 5.43 3.575 3.958 3.575 Z M 3.958 7.575 C 3.221 7.575 2.624 6.978 2.624 6.242 C 2.624 5.505 3.221 4.908 3.958 4.908 C 4.694 4.908 5.291 5.505 5.291 6.242 C 5.291 6.978 4.694 7.575 3.958 7.575 Z"
                  transform="translate(11.376 8.425)"
                />
              </svg>
            </motion.div>
            <span className="text-base sm:text-[18px] font-medium text-[#575757] tracking-tight">
              {badge}
            </span>
          </motion.div>

          {/* Hero Title (framer-dattac): Inria Serif Italic Bold in #2E5EF0 */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, delay: 0.4, duration: 1 }}
            className="font-inria italic font-bold text-5xl sm:text-7xl lg:text-[76px] tracking-[-0.03em] text-[#2E5EF0] leading-[1.05]"
          >
            {title}
          </motion.h1>

          {/* Hero Subtitle (framer-115x06q) */}
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, delay: 0.6, duration: 1 }}
            className="mt-4 sm:mt-5 text-base sm:text-[18px] text-[#0A0A0A] font-normal leading-[1.5em] text-center max-w-[640px]"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Visual Showcase: Behind-Ticker + Center Phone Mockup (Full-width, sharp to viewport edges) */}
        <div className="relative w-full mt-12 sm:mt-16 h-[480px] sm:h-[580px] lg:h-[620px] flex items-center justify-center overflow-hidden">
          {/* Background Marquee Ticker - Full width, no gradient mask, 100% opacity, sharp edges */}
          <div className="absolute inset-0 flex items-center pointer-events-none select-none">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 30,
                ease: "linear",
                repeat: Infinity,
              }}
              className="flex items-center gap-4 sm:gap-[18px] shrink-0"
            >
              {marqueeVideos.map((src, index) => (
                <div
                  key={index}
                  className="w-[220px] sm:w-[280px] lg:w-[300px] h-[300px] sm:h-[380px] lg:h-[400px] rounded-[16px] overflow-hidden bg-neutral-900/10 shadow-lg border border-white/60 shrink-0"
                >
                  <video
                    src={src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Center Smartphone Mockup (300px x 600px with dynamic island) */}
          <motion.div
            initial={{ opacity: 0.001, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 48, stiffness: 400, mass: 1, delay: 0.15 }}
            className="relative z-20 w-[240px] sm:w-[280px] lg:w-[300px] h-[480px] sm:h-[560px] lg:h-[600px] rounded-[32px] bg-black p-[6px] shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-neutral-800 shrink-0"
          >
            {/* Dynamic Island */}
            <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[110px] sm:w-[120px] h-[26px] sm:h-[30px] bg-black rounded-[15px] z-30 flex items-center justify-end px-3">
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-700/60" />
            </div>

            {/* Screen Inner */}
            <div className="relative w-full h-full rounded-[26px] overflow-hidden bg-black flex flex-col items-center justify-center">
              <video
                src={mockupVideo}
                poster={mockupPoster}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-[24px]"
              />
            </div>
          </motion.div>
        </div>

        {/* White Content Card (framer-1jwtmmq -> framer-1m0aedc) */}
        <div className="w-full w-full max-w-[1280px] mx-auto px-5 sm:px-10 mt-14 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-[20px] sm:rounded-[24px] py-10 sm:py-14 lg:py-16 px-6 sm:px-10 lg:px-12 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-neutral-100/80 flex flex-col items-center text-center"
          >
            {/* Heading: On one line at reference desktop width */}
            <h2 className="text-xl sm:text-2xl lg:text-[30px] font-medium text-[#262626] leading-[1.28] tracking-[-0.01em] font-geist max-w-4xl lg:whitespace-nowrap">
              {hookHeading}
            </h2>

            {/* Description: Centered with natural line wrapping across two lines */}
            <div className="mt-5 sm:mt-6 text-base sm:text-[18px] lg:text-[19px] text-[#575757] leading-[1.5] max-w-3xl text-center">
              <p>{hookParagraph1}</p>
              <p>{hookParagraph2}</p>
            </div>

            {/* Service Tags: Centered in a single horizontal row with Framer hover spring */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {categoryPills.map((pill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  className="inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-tight select-none cursor-default"
                  style={{
                    border: `1px solid ${pill.borderColor}`,
                    backgroundColor: pill.bgColor,
                    color: pill.textColor,
                  }}
                >
                  {pill.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
