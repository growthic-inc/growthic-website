"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export default function EmployerBrandingUnlock() {
  const { unlock } = employerBrandingData;

  // Quadruple the items (4 sets = 32 items) and animate y: 0% -> -25%
  // This guarantees that as one full set of 8 items scrolls past, 3 full sets (24 items)
  // remain below, completely filling the container with ZERO gap or empty space at any time.
  const tickerItems = [
    ...unlock.items,
    ...unlock.items,
    ...unlock.items,
    ...unlock.items,
  ];

  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Two-Column Flex Container matching Framer .framer-12hua72 */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-0 w-full">
          {/* Left Column: Heading, Subtitle & CTA with Flush Connecting Line (.framer-vyqjwf) */}
          <div className="flex-1 min-w-0 flex flex-col justify-between items-start self-stretch pr-0 lg:pr-8 py-2">
            <div>
              {/* Heading: What this delivers for your business */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-[52px] font-medium tracking-[-0.02em] text-[#050406] leading-[1.08em]"
              >
                <span className="font-geist font-medium">
                  {unlock.headingPart1}{" "}
                  <span className="font-inria italic font-bold text-[#2E5EF0]">
                    {unlock.headingHighlight}
                  </span>
                  <br />
                  {unlock.headingPart2}
                </span>
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-6 text-base sm:text-[18px] text-[#6F6C75] max-w-[440px] leading-[1.4em] font-geist"
              >
                {unlock.subtitle}
              </motion.p>
            </div>

            {/* CTA Button with Horizontal Line Extending Flush to Right Card (.framer-1lhobtd) */}
            <div className="mt-12 sm:mt-16 lg:mt-0 w-full flex items-center gap-0">
              {/* Button Container with outer white ring (.framer-v3w4ns) */}
              <div className="shrink-0 p-1.5 rounded-full border border-[#D4D0DC] bg-white shadow-2xs z-10">
                <Link
                  href={unlock.ctaHref}
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#2E5EF0] text-white text-base font-medium shadow-[0_4px_16px_rgba(46,94,240,0.25)] hover:bg-[#1f4cd4] transition-colors select-none font-geist"
                >
                  {unlock.ctaText}
                </Link>
              </div>

              {/* Connecting Line: Fills 100% of the remaining width straight into the right container (.framer-4n4bqv) */}
              <div className="hidden lg:block flex-1 h-[1px] bg-[#E2E8F0] pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Light-Blue Card Container with Continuous Vertical Marquee (.framer-c9TtG) */}
          <div className="w-full lg:w-[576px] shrink-0 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[576px] h-[580px] sm:h-[640px] lg:h-[694px] rounded-[16px] bg-[#F0F9FF] border border-[#B5B5B5] p-5 sm:p-6 overflow-hidden select-none"
              style={{
                boxShadow: "0 2px 20px rgba(46, 94, 240, 0.04)",
              }}
            >
              {/* Mask overlay for top & bottom fade */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 8%, rgba(0, 0, 0, 1) 92%, rgba(0, 0, 0, 0) 100%)",
                }}
              >
                {/* Continuous Infinite Scrolling Stack - Starts at top, scrolls 1 set (-25%) smoothly */}
                <motion.div
                  animate={{
                    y: ["0%", "-25%"],
                  }}
                  transition={{
                    y: {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 20,
                      ease: "linear",
                    },
                  }}
                  className="flex flex-col gap-4 sm:gap-5 w-full shrink-0 will-change-transform pt-1"
                >
                  {tickerItems.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="w-full h-[64px] px-5 sm:px-6 rounded-[12px] bg-[#FAFAFA] border-2 border-white shadow-[0_4px_16px_-2px_rgba(194,194,194,0.22)] flex items-center gap-4 shrink-0 transition-transform duration-200 hover:scale-[1.01]"
                    >
                      {/* Bright-Green Tick Icon (No Outline) from Framer SVG */}
                      <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
                          <path
                            d="M 15 23.05 L 9 17.05 L 11.1 14.95 L 15 18.85 L 24.9 8.95 L 27 11.05 Z"
                            fill="#1aff00"
                          />
                        </svg>
                      </div>

                      <h3 className="font-geist text-base sm:text-[18px] font-medium text-[#18181B] tracking-tight leading-normal truncate">
                        {item.title}
                      </h3>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
