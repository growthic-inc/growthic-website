"use client";

import React from "react";
import { motion } from "framer-motion";
import { contentEngineData } from "@/lib/services/contentEngineData";
import PageHero from "@/components/ui/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";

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
    <PageHero
      variant="service"
      align="center"
      skyVariant="standard"
      className="pb-20 sm:pb-28 lg:pb-32"
      eyebrow={
        <Eyebrow icon="node" spinning>
          {badge}
        </Eyebrow>
      }
      title={title}
      subtitle={subtitle}
      subtitleClassName="max-w-[640px]"
    >
      <div className="relative z-10 w-full flex flex-col items-center">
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
              {marqueeVideos.map((src, index) => {
                const poster = src.replace(/\.mp4$/, "-poster.jpg");
                return (
                  <div
                    key={index}
                    className="w-[220px] sm:w-[280px] lg:w-[300px] h-[300px] sm:h-[380px] lg:h-[400px] rounded-[16px] overflow-hidden bg-neutral-900/10 shadow-lg border border-white/60 shrink-0"
                  >
                    <video
                      src={src}
                      poster={poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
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
            {/* Heading */}
            <h2 className="text-xl sm:text-2xl lg:text-[30px] font-medium text-[#262626] leading-[1.28] tracking-[-0.01em] font-geist max-w-4xl text-balance">
              For teams that are posting consistently but{" "}
              <span className="font-inria italic font-bold text-[#2200FF]">
                seeing nothing compound.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 sm:mt-6 text-base sm:text-[18px] lg:text-[19px] text-[#575757] leading-[1.55] max-w-[780px] text-center text-balance">
              {hookParagraph1} {hookParagraph2}
            </p>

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
    </PageHero>
  );
}
