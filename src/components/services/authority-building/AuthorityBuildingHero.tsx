"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";

export default function AuthorityBuildingHero() {
  const {
    badge,
    title,
    subtitle,
    heroImage,
    floatingCards,
    categoryPills,
  } = authorityBuildingData;

  const appleCard = floatingCards.find((c) => c.position === "left");
  const spotifyCard = floatingCards.find((c) => c.position === "right");

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 lg:pb-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.65) 32%, rgba(215, 238, 255, 0.45) 52%, rgba(238, 247, 255, 0.3) 68%, #ffffff 86%, #ffffff 100%)",
      }}
    >
      {/* Blueprint Grid Lines spanning the atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-20 select-none z-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="framer-ab-grid"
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
          <rect width="100%" height="100%" fill="url(#framer-ab-grid)" />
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

        {/* Hero Showcase Composition Stage */}
        <div className="relative w-full max-w-[1200px] mt-12 sm:mt-16 lg:mt-20 px-4 flex flex-col items-center">
          <div className="relative w-full max-w-[1100px] flex justify-center items-center min-h-[380px] sm:min-h-[480px] md:min-h-[540px]">
            {/* Hand with Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 300 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-[665px] aspect-[1.23/1] z-10"
              style={{
                maskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 68%, rgba(0, 0, 0, 0.35) 86%, rgba(0, 0, 0, 0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 68%, rgba(0, 0, 0, 0.35) 86%, rgba(0, 0, 0, 0) 100%)",
              }}
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 665px"
              />
            </motion.div>

            {/* Floating Apple Card (Left) */}
            {appleCard && (
              <motion.div
                initial={{ opacity: 0.001, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, 20],
                }}
                transition={{
                  opacity: {
                    type: "spring",
                    damping: 58,
                    stiffness: 400,
                    mass: 1,
                    delay: 0.8,
                  },
                  scale: {
                    type: "spring",
                    damping: 58,
                    stiffness: 400,
                    mass: 1,
                    delay: 0.8,
                  },
                  y: {
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 2,
                    ease: [0.54, 0.01, 0.51, 1],
                  },
                }}
                style={{
                  boxShadow:
                    "0px 1.4096px 0.65px 1.08px rgba(0, 0, 0, 0.04), 0px -0.867px 7.59px 0px rgba(0, 0, 0, 0.02), inset 0px 0.54px 1.08px 0px rgba(0, 0, 0, 0.03), 0px 4.337px 20px 10px rgba(0, 0, 0, 0.04)",
                }}
                className="absolute left-2 sm:left-4 md:left-8 lg:left-12 top-[24%] sm:top-[28%] md:top-[30%] z-30 bg-white rounded-[16px] sm:rounded-[20px] p-3.5 sm:p-4 flex items-center gap-3 w-[270px] sm:w-[330px] md:w-[378px] border border-black/[0.04]"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 bg-neutral-100 overflow-hidden relative">
                  <Image
                    src={appleCard.icon}
                    alt={appleCard.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-black tracking-tight leading-tight">
                      {appleCard.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#5E5F5C] mt-0.5">
                      {appleCard.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-black block leading-tight">
                      {appleCard.price}
                    </span>
                    <span className="text-xs sm:text-[12px] text-[#5E5F5C] block mt-0.5">
                      {appleCard.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Floating Spotify Card (Right) */}
            {spotifyCard && (
              <motion.div
                initial={{ opacity: 0.001, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -25],
                }}
                transition={{
                  opacity: {
                    type: "spring",
                    damping: 58,
                    stiffness: 400,
                    mass: 1,
                    delay: 0.8,
                  },
                  scale: {
                    type: "spring",
                    damping: 58,
                    stiffness: 400,
                    mass: 1,
                    delay: 0.8,
                  },
                  y: {
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 2,
                    ease: [0.54, 0.01, 0.51, 1],
                  },
                }}
                style={{
                  boxShadow:
                    "0px 1.4096px 0.65px 1.08px rgba(0, 0, 0, 0.04), 0px -0.867px 7.59px 0px rgba(0, 0, 0, 0.02), inset 0px 0.54px 1.08px 0px rgba(0, 0, 0, 0.03), 0px 4.337px 20px 10px rgba(0, 0, 0, 0.04)",
                }}
                className="absolute right-2 sm:right-4 md:right-8 lg:right-12 top-[54%] sm:top-[56%] md:top-[58%] -translate-y-1/2 z-30 bg-white rounded-[16px] sm:rounded-[20px] p-3.5 sm:p-4 flex items-center gap-3 w-[270px] sm:w-[330px] md:w-[378px] border border-black/[0.04]"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 bg-neutral-100 overflow-hidden relative">
                  <Image
                    src={spotifyCard.icon}
                    alt={spotifyCard.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-black tracking-tight leading-tight">
                      {spotifyCard.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#5E5F5C] mt-0.5">
                      {spotifyCard.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-black block leading-tight">
                      {spotifyCard.price}
                    </span>
                    <span className="text-xs sm:text-[12px] text-[#5E5F5C] block mt-0.5">
                      {spotifyCard.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Centered White Card (Hook / Value Prop - Overlapping Seamlessly) */}
        <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-10 -mt-10 sm:-mt-14 md:-mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-t-[24px] sm:rounded-t-[32px] rounded-b-[20px] sm:rounded-b-[24px] px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14 border-0 outline-none flex flex-col items-center text-center gap-7 sm:gap-9"
          >
            {/* Heading */}
            <h2 className="font-geist text-2xl sm:text-[30px] font-medium tracking-[-0.01em] text-[#262626] leading-[1.28em] max-w-3xl">
              For leaders who&apos;ve{" "}
              <span className="text-[#171717] font-semibold">
                built something great{" "}
                <br className="hidden sm:inline" />
                but remain invisible
              </span>{" "}
              outside their own company.
            </h2>

            {/* Description */}
            <div className="text-base sm:text-[19px] text-[#575757] max-w-3xl leading-[1.5em] font-normal space-y-1">
              <p>
                We build you into the most recognized voice in your industry, through personal branding strategy, media placements,
              </p>
              <p>
                and long-form conversations that compound into trust. The goal isn&apos;t visibility for its own sake; it&apos;s visibility
              </p>
              <p>
                that makes people choose you before they even talk to your sales team.
              </p>
            </div>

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
