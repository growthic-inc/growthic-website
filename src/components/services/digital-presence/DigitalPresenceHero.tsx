"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";

export default function DigitalPresenceHero() {
  const {
    badge,
    title,
    subtitle,
    galleryCards,
    hookHeading,
    hookParagraph,
    categoryPills,
  } = digitalPresenceData;

  // Duplicate cards for seamless infinite marquee loop
  const marqueeCards = [...galleryCards, ...galleryCards, ...galleryCards];

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 lg:pb-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.65) 32%, rgba(215, 238, 255, 0.45) 52%, rgba(238, 247, 255, 0.3) 68%, #ffffff 86%, #ffffff 100%)",
      }}
    >
      {/* Blueprint Grid Lines spanning the background atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-20 select-none z-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="framer-dp-grid"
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
                strokeWidth="0.75"
                opacity="0.06"
              />
              <line
                x1="30"
                y1="0"
                x2="30"
                y2="60"
                stroke="rgb(0, 100, 194)"
                strokeWidth="0.75"
                opacity="0.06"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#framer-dp-grid)" />
        </svg>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Top Header Group */}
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

          {/* Headline: Inria Serif Italic 76px Brand Blue */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, delay: 0.4, duration: 1 }}
            className="font-inria text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold italic tracking-[-0.03em] leading-[1.08em] text-[#2E5EF0]"
          >
            {title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, delay: 0.6, duration: 1 }}
            className="mt-4 sm:mt-5 text-base sm:text-[18px] text-[#0A0A0A]/85 max-w-2xl leading-[1.5em]"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Gallery Carousel Stage (Website Designs Ticker) */}
        <div className="relative w-full mt-10 sm:mt-14 lg:mt-16 pb-12 sm:pb-16 lg:pb-[74px] overflow-hidden">
          {/* Horizontal Edge Fade Mask */}
          <div
            className="relative w-full flex items-center justify-start overflow-hidden py-2"
            style={{
              maskImage:
                "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 10%, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 10%, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%)",
            }}
          >
            <motion.div
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 28,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-6 sm:gap-8 flex-nowrap shrink-0 will-change-transform"
            >
              {marqueeCards.map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  className="relative w-[300px] sm:w-[360px] md:w-[375px] h-[340px] sm:h-[400px] shrink-0 rounded-[10px] overflow-hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-black/[0.04] group transition-transform duration-300 hover:scale-[1.01]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 300px, 375px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Card Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Centered White Card (Hook / Value Prop - Sits Cleanly Below Gallery with Gap) */}
        <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-[16px] px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16 border-0 outline-none flex flex-col items-center text-center gap-6 sm:gap-8 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
          >
            {/* Heading */}
            <h2 className="font-geist text-2xl sm:text-[30px] font-medium tracking-[-0.01em] text-[#262626] leading-[1.28em] max-w-3xl text-balance">
              For brands whose website undersells everything else they&apos;re great at.
            </h2>

            {/* Description */}
            <p className="text-base sm:text-[19px] text-[#575757] max-w-[780px] leading-[1.55em] font-normal text-balance">
              {hookParagraph}
            </p>

            {/* Category Tags in horizontal row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-1 sm:mt-2">
              {categoryPills.map((pill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  style={{
                    backgroundColor: pill.bgColor,
                    borderColor: pill.borderColor,
                    color: pill.textColor,
                  }}
                  className="inline-block px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-[14px] font-medium select-none shadow-2xs cursor-default"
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
