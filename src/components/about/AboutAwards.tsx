"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface AwardItem {
  id: string;
  title: string;
  year: string;
  image: string;
  scale?: number;
}

const awardsData: AwardItem[] = [
  {
    id: "award-1",
    title: "Most Promising Content Marketing Company",
    year: "2024",
    image: "/images/about/awards/medal.png",
    scale: 1,
  },
  {
    id: "award-2",
    title: "Aspiring Startup 2024 at India Mobile Congress",
    year: "2024",
    image: "/images/about/awards/badge_.png",
    scale: 1,
  },
  {
    id: "award-3",
    title: "Top Content Growth Company",
    year: "2025",
    image: "/images/about/awards/trophy.png",
    scale: 1.04,
  },
  {
    id: "award-4",
    title: "Certified Best Workplace",
    year: "2026",
    image: "/images/about/awards/star.webp",
    scale: 1.08,
  },
];

export default function AboutAwards() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  // Mouse position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Responsive, low-latency spring physics
  const springConfig = { damping: 25, stiffness: 350, mass: 0.15 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Snap the position immediately to the cursor with 0 lag/travel
  const snapPositionToCursor = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    mouseX.jump(x);
    mouseY.jump(y);
    smoothX.jump(x);
    smoothY.jump(y);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!hoveredId) {
      // While no item is hovered, keep the anchor pinned exactly to the cursor
      mouseX.jump(x);
      mouseY.jump(y);
      smoothX.jump(x);
      smoothY.jump(y);
    } else {
      // While an item is active, follow smoothly with spring motion
      mouseX.set(x);
      mouseY.set(y);
    }
  };

  const hoveredAward = awardsData.find((a) => a.id === hoveredId);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredId(null)}
      className="relative z-20 w-full pt-16 pb-14 sm:pt-20 sm:pb-16 md:pt-24 md:pb-20 overflow-x-clip bg-surface cursor-default select-none"
    >
      {/* Floating Cursor-Following Image (Framer Hover Image Follow pattern) */}
      <motion.div
        className="pointer-events-none absolute z-30 top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 hidden md:block"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      >
        <AnimatePresence mode="wait">
          {hoveredAward && (
            <motion.div
              key={hoveredAward.id}
              initial={{ opacity: 0, scale: (hoveredAward.scale ?? 1) * 0.85 }}
              animate={{ opacity: 1, scale: hoveredAward.scale ?? 1 }}
              exit={{ opacity: 0, scale: (hoveredAward.scale ?? 1) * 0.85 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full flex items-center justify-center filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.18)]"
            >
              <Image
                src={hoveredAward.image}
                alt={hoveredAward.title}
                fill
                className="object-contain select-none pointer-events-none"
                sizes="(max-width: 768px) 240px, 300px"
                priority
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Header container with Watermark - Centered, Full Width */}
      <div className="w-full text-center mb-16 sm:mb-20 md:mb-28 select-none px-4 sm:px-6">
        {/* Subtitle / Eyebrow */}
        <p className="relative z-10 text-xs sm:text-sm md:text-base font-medium tracking-wide text-neutral-600 mb-2">
          Our Awards &amp; Recognition
        </p>

        {/* Giant Frosted Watermark Text - Centered */}
        <div className="relative flex justify-center items-center pointer-events-none -mt-4 sm:-mt-8 md:-mt-12">
          <span
            // eslint-disable-next-line growthic/no-raw-hex, growthic/no-arbitrary-px-text -- documented decorative Awards watermark artwork
            className="text-[76px] sm:text-[130px] md:text-[180px] lg:text-[230px] font-bold tracking-tight leading-none bg-gradient-to-b from-[#bfe0fb] via-[#d6ebfd]/70 to-transparent bg-clip-text text-transparent opacity-90 select-none"
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
            }}
          >
            Awards
          </span>
        </div>
      </div>

      {/* Awards Milestone Rows - Aligned to Site Horizontal Margins */}
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
          {awardsData.map((award, index) => {
            const isHovered = hoveredId === award.id;

            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={(e) => {
                  // Instant snap to current cursor position before revealing image
                  snapPositionToCursor(e.clientX, e.clientY);
                  setHoveredId(award.id);
                }}
                onMouseLeave={() => {
                  setHoveredId((current) => (current === award.id ? null : current));
                }}
                className={`w-full py-8 sm:py-10 md:py-12 lg:py-14 px-2 sm:px-4 flex items-center justify-between gap-6 cursor-pointer transition-colors duration-250 ${
                  isHovered ? "bg-neutral-50/70" : "bg-transparent"
                }`}
              >
                {/* Award Title: Muted by default, brand blue and bold on hover */}
                <h3
                  className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-tight leading-snug sm:leading-snug md:leading-snug lg:leading-snug transition-colors duration-250 ${
                    isHovered ? "text-brand font-semibold" : "text-neutral-400 font-light"
                  }`}
                >
                  {award.title}
                </h3>

                {/* Award Year: Muted by default, brand blue and bold on hover */}
                <span
                  className={`text-base sm:text-lg md:text-xl tabular-nums shrink-0 transition-colors duration-250 ${
                    isHovered ? "text-brand font-semibold" : "text-neutral-400 font-normal"
                  }`}
                >
                  {award.year}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
