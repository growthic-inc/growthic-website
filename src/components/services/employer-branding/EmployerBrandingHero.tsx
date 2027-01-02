"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { employerBrandingData } from "@/lib/services/employerBrandingData";
import PageHero from "@/components/ui/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";
import Marquee from "@/components/ui/Marquee";
import AmbientVideo from "@/components/ui/AmbientVideo";

export default function EmployerBrandingHero() {
  const {
    badge,
    title,
    subtitle,
    heroVideos,
    floatingBadges,
    heroTicker,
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

  return (
    <PageHero
      variant="service"
      skyVariant="standard"
      className="pb-20 sm:pb-28 lg:pb-32"
      eyebrow={
        <Eyebrow icon="node" spinning>
          {badge}
        </Eyebrow>
      }
      title={title}
      subtitle={subtitle}
    >
      <div className="relative z-10 w-full flex flex-col items-center">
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
                    // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
                    "linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.45) 72%, transparent 92%)",
                  WebkitMaskImage:
                    // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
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
                  // eslint-disable-next-line growthic/no-raw-hex -- hardware device phone bezel frame
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] select-none"
                >
                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <Image
                      src={heroVideos[2]?.poster}
                      alt="Employer brand portrait"
                      fill
                      sizes="265px"
                      className="object-cover"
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
                  // eslint-disable-next-line growthic/no-raw-hex -- hardware device phone bezel frame
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] select-none"
                >
                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <Image
                      src={heroVideos[1]?.poster}
                      alt="Team culture outdoor"
                      fill
                      sizes="265px"
                      className="object-cover"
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
                  // eslint-disable-next-line growthic/no-raw-hex -- hardware device phone bezel frame
                  className="w-[265px] h-[510px] rounded-[52px] bg-[#18181b] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.22)] select-none"
                >
                  {/* Dynamic Island Notch */}
                  {/* eslint-disable-next-line growthic/no-raw-hex -- hardware device Dynamic Island bezel */}
                  <div className="w-[78px] h-[22px] bg-[#18181b] rounded-full absolute top-[18px] left-1/2 -translate-x-1/2 z-30" />

                  <div className="w-full h-full rounded-[42px] overflow-hidden bg-black relative">
                    <AmbientVideo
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
                  {/* eslint-disable-next-line growthic/no-raw-hex -- floating heart sticker artwork colors */}
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#FF5353" stroke="#E63946" strokeWidth="1.2">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-ink tracking-tight font-geist">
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
                  {/* eslint-disable-next-line growthic/no-raw-hex -- floating globe sticker artwork tint */}
                  <svg className="w-4 h-4 shrink-0 text-[#29B6F6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-ink tracking-tight font-geist">
                  {floatingBadges[1]?.text}
                </span>
              </motion.div>

            </div>
          </div>

          {/* Marquee Ticker (framer-i05m4o) - White pills with circular outline check icons */}
          <div
            className="w-full max-w-[1100px] mt-4 sm:mt-6 overflow-hidden relative select-none growthic-marquee-edge-mask"
            style={{
              maskImage:
                // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
                "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
              WebkitMaskImage:
                // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
                "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
            }}
          >
            <Marquee
              copies={4}
              duration={50}
              scrollLabel="Employer branding capabilities"
              segmentClassName="flex items-center gap-3 pr-3 shrink-0"
              className="items-center"
            >
              {heroTicker.map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-surface border border-ink/15 shadow-2xs text-ink font-medium text-xs sm:text-sm tracking-tight shrink-0 select-none font-geist"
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
            </Marquee>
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
            <h2 className="font-geist text-2xl sm:text-3xl font-medium tracking-[-0.01em] text-ink leading-[1.28em] sm:leading-[1.28em] max-w-3xl text-balance">
              For companies competing for{" "}
              <span className="font-inria italic font-bold text-brand-accent">
                strong talent
              </span>{" "}
              as much as customers.
            </h2>

            {/* Description */}
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-ink/80 max-w-[780px] leading-[1.55em] sm:leading-[1.55em] font-normal text-balance">
              {hookParagraph1} {hookParagraph2}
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
                  className="inline-block px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-sm font-medium select-none shadow-2xs cursor-default"
                >
                  {pill.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageHero>
  );
}
