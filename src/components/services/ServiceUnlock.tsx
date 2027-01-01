"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UnlockItem } from "@/lib/services/authorityBuildingData";
import Marquee from "@/components/ui/Marquee";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ServiceUnlockProps {
  headingPart1: string;
  headingHighlight: string;
  headingPart2?: string;
  highlightInline?: boolean;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  items: UnlockItem[];
}

/**
 * Shared Two-Column "Unlock / Benefits" section across all Service pages.
 * Synced with Framer's repeatable H/B reveal, two-layer dual-scale CTA swap, and 4x seamless vertical ticker.
 */
export default function ServiceUnlock({
  headingPart1,
  headingHighlight,
  headingPart2,
  highlightInline = false,
  subtitle,
  ctaText,
  ctaHref,
  items,
}: ServiceUnlockProps) {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-36 bg-white overflow-x-clip">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-0 w-full">
          {/* Left Column */}
          <div className="flex-1 min-w-0 flex flex-col justify-between items-start self-stretch pr-0 lg:pr-8 py-2">
            <motion.div
              initial={{ opacity: 0, y: 150 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: prefersReducedMotion, amount: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", bounce: 0.2, duration: 0.4 }
              }
            >
              <motion.h2
                initial={{ opacity: 0.001, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{
                  type: "spring",
                  bounce: 0,
                  delay: 0.05,
                  duration: 0.6,
                }}
                className="text-4xl sm:text-5xl lg:text-[52px] font-medium tracking-[-0.02em] text-[#050406] leading-[1.08em]"
              >
                {highlightInline ? (
                  <span className="font-geist font-medium">
                    {headingPart1}{" "}
                    <span className="font-inria italic font-bold text-[#2200FF]">
                      {headingHighlight}
                    </span>
                    {headingPart2 && (
                      <>
                        <br />
                        {headingPart2}
                      </>
                    )}
                  </span>
                ) : headingPart2 ? (
                  <>
                    <span className="font-geist font-medium">
                      {headingPart1}
                      <br />
                      {headingPart2}{" "}
                    </span>
                    <span className="font-inria italic font-bold text-[#2200FF]">
                      {headingHighlight}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-geist font-medium">{headingPart1}</span>
                    <br />
                    <span className="font-inria italic font-bold text-[#2200FF]">
                      {headingHighlight}
                    </span>
                  </>
                )}
              </motion.h2>

              <p className="mt-6 text-base sm:text-[18px] text-[#6F6C75] max-w-[440px] leading-[1.4em] font-geist">
                {subtitle}
              </p>
            </motion.div>

            {/* CTA Button with Flush Horizontal Connecting Line */}
            <div className="mt-12 sm:mt-16 lg:mt-0 w-full flex items-center gap-0">
              <div className="shrink-0 p-[6px] rounded-full border border-[#D4D0DC] bg-white shadow-2xs z-10">
                <Link
                  href={ctaHref}
                  onMouseEnter={() => setIsCtaHovered(true)}
                  onMouseLeave={() => setIsCtaHovered(false)}
                  className="relative inline-flex items-center justify-center overflow-hidden px-7 py-3 rounded-full bg-[#2E5EF0] text-white text-base font-medium shadow-[0_4px_16px_rgba(46,94,240,0.25)] select-none font-geist"
                >
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      y: isCtaHovered ? 0 : -37,
                      scale: isCtaHovered ? 1 : 0.8,
                    }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    {ctaText}
                  </motion.span>
                  <motion.span
                    animate={{
                      y: isCtaHovered ? 37 : 0,
                      scale: isCtaHovered ? 0.8 : 1,
                    }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    className="relative block"
                  >
                    {ctaText}
                  </motion.span>
                </Link>
              </div>

              <div className="hidden lg:block flex-1 h-[1px] bg-[#E2E8F0] pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Continuous Vertical Ticker Card */}
          <div className="w-full lg:w-[576px] shrink-0 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[576px] h-[580px] sm:h-[640px] lg:h-[694px] rounded-[16px] bg-[#F0F9FF] border border-[#B5B5B5] p-5 sm:p-6 overflow-hidden select-none"
              style={{
                boxShadow: "0 2px 20px rgba(46, 94, 240, 0.04)",
              }}
            >
              <div
                className="relative w-full h-full overflow-hidden growthic-marquee-edge-mask"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
                }}
              >
                <Marquee
                  axis="vertical"
                  copies={4}
                  distance="25%"
                  duration={20}
                  scrollLabel="What this service unlocks"
                  segmentClassName="flex flex-col gap-4 sm:gap-5 pb-4 sm:pb-5 w-full shrink-0"
                  className="pt-1"
                >
                  {items.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="w-full min-h-[60px] py-3 px-4 sm:px-6 rounded-[12px] bg-[#FAFAFA] border-2 border-white shadow-[0_4px_16px_-2px_rgba(194,194,194,0.22)] flex items-center gap-3.5 sm:gap-4 shrink-0 transition-transform duration-200 hover:scale-[1.01]"
                    >
                      <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
                          <path
                            d="M 15 23.05 L 9 17.05 L 11.1 14.95 L 15 18.85 L 24.9 8.95 L 27 11.05 Z"
                            fill="#1aff00"
                          />
                        </svg>
                      </div>

                      <h3 className="font-geist text-[15px] sm:text-[18px] font-medium text-[#18181B] tracking-tight leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  ))}
                </Marquee>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
