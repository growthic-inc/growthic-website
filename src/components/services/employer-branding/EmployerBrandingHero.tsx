"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export default function EmployerBrandingHero() {
  const {
    badge,
    title,
    subtitle,
    heroVideos,
    floatingBadges,
    heroTicker,
    hookHeading,
    hookParagraph1,
    hookParagraph2,
    categoryPills,
  } = employerBrandingData;

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateScale = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setStageScale(Math.min(1, available / 840));
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [16, -24]);
  const badgeParallaxY = useTransform(scrollYProgress, [0, 1], [10, -18]);

  // Duplicate ticker items for seamless infinite marquee loop
  const marqueeItems = [
    ...heroTicker,
    ...heroTicker,
    ...heroTicker,
    ...heroTicker,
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
      <div className="absolute inset-0 pointer-events-none opacity-20 select-none z-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="framer-eb-grid"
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
          <rect width="100%" height="100%" fill="url(#framer-eb-grid)" />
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

        {/* Video & Phone Mockup Showcase Box */}
        <div
          ref={stageRef}
          className="w-full max-w-[1050px] flex flex-col items-center mt-12 sm:mt-16 lg:mt-20 px-4"
        >
          {/* Exact Composition Stage with dynamic proportional scaling */}
          <div
            className="relative w-full max-w-[840px] flex justify-center overflow-hidden"
            style={{ height: `${550 * stageScale}px` }}
          >
            <div
              className="relative w-[840px] h-[550px] flex-shrink-0 origin-top"
              style={{ transform: `scale(${stageScale})` }}
            >
              {/* Shared Phone Composition Container with UNIFIED continuous bottom gradient mask */}
              <div
                className="relative w-full h-[550px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.45) 72%, transparent 92%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.45) 72%, transparent 92%)",
                }}
              >
                {/* Left Angled Phone - Tight fan shape, tucked behind center phone */}
                <motion.div
                  initial={{ opacity: 0.001, y: 20, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: -8 }}
                  transition={{ type: "spring", bounce: 0.2, delay: 0.3, duration: 0.6 }}
                  style={{
                    position: "absolute",
                    top: 48,
                    left: 185,
                    y: phoneParallaxY,
                    transformOrigin: "65% 90%",
                    zIndex: 10,
                  }}
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] select-none"
                >
                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <img
                      src={heroVideos[2]?.poster}
                      alt="Employer brand portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Right Angled Phone - Tight fan shape, tucked behind center phone with balanced overlap */}
                <motion.div
                  initial={{ opacity: 0.001, y: 20, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: 10 }}
                  transition={{ type: "spring", bounce: 0.2, delay: 0.3, duration: 0.6 }}
                  style={{
                    position: "absolute",
                    top: 48,
                    left: 390,
                    y: phoneParallaxY,
                    transformOrigin: "35% 90%",
                    zIndex: 10,
                  }}
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] select-none"
                >
                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <img
                      src={heroVideos[1]?.poster}
                      alt="Team culture outdoor"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Center Phone - Foreground focal point */}
                <motion.div
                  initial={{ opacity: 0.001, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", bounce: 0.2, delay: 0.2, duration: 0.6 }}
                  style={{
                    position: "absolute",
                    top: 10,
                    left: "50%",
                    x: "-50%",
                    zIndex: 20,
                  }}
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.22)] select-none"
                >
                  {/* Dynamic Island Notch */}
                  <div className="w-[78px] h-[22px] bg-[#18181b] rounded-full absolute top-[18px] left-1/2 -translate-x-1/2 z-30" />

                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <video
                      src={heroVideos[0]?.video}
                      poster={heroVideos[0]?.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Smooth light-blue gradient wash at bottom to eliminate dark grey haze */}
                <div
                  className="absolute inset-x-0 bottom-0 h-44 pointer-events-none z-25"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(255, 255, 255, 1) 0%, rgba(215, 238, 255, 0.8) 45%, rgba(186, 223, 255, 0.25) 75%, transparent 100%)",
                  }}
                />
              </div>

              {/* Floating Reaction Badge 1: 20K+ Likes */}
              <motion.div
                initial={{ opacity: 0.001, y: 20, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: 7 }}
                transition={{ type: "spring", bounce: 0.2, delay: 0.4, duration: 0.4 }}
                style={{
                  position: "absolute",
                  top: 24,
                  left: 220,
                  y: badgeParallaxY,
                  zIndex: 30,
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-[0_12px_28px_rgba(0,0,0,0.12)] select-none"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#FF5353" stroke="#E63946" strokeWidth="1.2">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#111111] tracking-tight font-geist">
                  {floatingBadges[0]?.text}
                </span>
              </motion.div>

              {/* Floating Reaction Badge 2: 2.2M Reach */}
              <motion.div
                initial={{ opacity: 0.001, y: 20, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: -10 }}
                transition={{ type: "spring", bounce: 0.2, delay: 0.4, duration: 0.4 }}
                style={{
                  position: "absolute",
                  top: 30,
                  left: 470,
                  y: badgeParallaxY,
                  zIndex: 30,
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-[0_12px_28px_rgba(0,0,0,0.12)] select-none"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg className="w-4 h-4 shrink-0 text-[#29B6F6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#111111] tracking-tight font-geist">
                  {floatingBadges[1]?.text}
                </span>
              </motion.div>

            </div>
          </div>

          {/* Marquee Ticker (framer-i05m4o) - White pills with circular outline check icons */}
          <div
            className="w-full max-w-[1100px] mt-4 sm:mt-6 overflow-hidden relative select-none"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
            }}
          >
            <motion.div
              className="flex items-center gap-3 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 50,
                  ease: "linear",
                },
              }}
            >
              {marqueeItems.map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-white border border-[#DBDBDB] shadow-2xs text-[#111111] font-medium text-xs sm:text-[14px] md:text-[15px] tracking-tight shrink-0 select-none font-geist"
                >
                  {/* Circular outlined check icon matching Framer SVG */}
                  <svg
                    className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 text-neutral-900"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                    <path
                      d="M8.25 12.75L10.5 15L15.75 9.75"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Centered White Card (Hook / Value Prop - framer-1cf1n90 / framer-xe5vma) */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10 mt-16 sm:mt-24 lg:mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-[20px] sm:rounded-[24px] px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 shadow-[0_20px_60px_rgba(46,94,240,0.06)] border border-neutral-100 flex flex-col items-center text-center"
          >
            {/* Heading */}
            <h2 className="font-geist text-2xl sm:text-[30px] font-medium tracking-[-0.01em] text-[#262626] leading-[1.28em] max-w-3xl">
              {hookHeading}
            </h2>

            {/* Description */}
            <p className="mt-4 sm:mt-5 text-base sm:text-[19px] text-[#262626]/80 max-w-3xl leading-[1.5em] font-normal">
              {hookParagraph1}
              <br className="hidden sm:inline" /> {hookParagraph2}
            </p>

            {/* Category Tags in horizontal row */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-7 sm:mt-9">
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
