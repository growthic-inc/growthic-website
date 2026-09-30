"use client";

import React, { useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Magnetic from "@/components/Magnetic";

const headingData = {
  baseText: "Real performance metrics powered by intelligent systems and",
  accentText: "scalable automation",
};

const metrics = [
  {
    value: "98%",
    label: "High accuracy real-time system outputs",
  },
  {
    value: "240+",
    label: "Automated workflows with refined enterprise",
  },
  {
    value: "12.6M+",
    label: "Total client-facing interactions and actionable insights",
  },
];

interface WordItem {
  text: string;
  isAccent: boolean;
}

// Scroll-linked, word-by-word Color Shift text reveal component
function AnimatedWord({
  word,
  isAccent,
  index,
  total,
  progress,
}: {
  word: string;
  isAccent: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const windowSize = 0.12;
  const start = (index / Math.max(1, total)) * (1 - windowSize);
  const end = Math.min(1, start + windowSize);

  // Base words: muted light grey -> dark #111111
  // Accent words: muted light blue -> active brand blue #1a46ef
  const color = useTransform(
    progress,
    [start, end],
    isAccent
      ? ["rgba(37, 99, 235, 0.22)", "rgb(26, 70, 239)"]
      : ["rgba(17, 17, 17, 0.20)", "rgba(17, 17, 17, 1)"]
  );

  return (
    <React.Fragment>
      <motion.span
        style={{ color, fontWeight: 400 }}
        className="inline font-normal"
      >
        {word}
      </motion.span>
      {" "}
    </React.Fragment>
  );
}

export default function AboutMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Dynamic word extraction from copy
  const { words } = useMemo(() => {
    const base: WordItem[] = headingData.baseText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, isAccent: false }));
    const accent: WordItem[] = headingData.accentText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, isAccent: true }));
    return { words: [...base, ...accent] };
  }, []);

  // Scroll progression for word-by-word Color Shift text reveal
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 90%", "center 55%"],
  });

  return (
    <section ref={sectionRef} className="relative w-full py-24 sm:py-32 md:py-40 lg:py-48 bg-white border-t border-black/5 overflow-hidden">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-24 text-center">
        {/* Growth Signals Badge with Infinite 360° Clockwise Linear Rotation */}
        <div className="inline-flex items-center gap-2 text-[#555566] text-[14px] font-normal mb-8 select-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
            className="w-4 h-4 flex items-center justify-center shrink-0"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 text-[#555566]"
            >
              <circle cx="12" cy="5" r="2.5" />
              <circle cx="5.9" cy="15.5" r="2.5" />
              <circle cx="18.1" cy="15.5" r="2.5" />
              <line x1="10.8" y1="7.1" x2="7.1" y2="13.4" />
              <line x1="8.4" y1="15.5" x2="15.6" y2="15.5" />
              <line x1="16.9" y1="13.4" x2="13.2" y2="7.1" />
            </svg>
          </motion.div>
          <span>Growth Signals</span>
        </div>

        {/* Main Heading with Scroll-Linked Word-by-Word Color Shift Reveal: 48px, Font Weight 400 */}
        <h2
          ref={headingRef}
          className="text-[32px] sm:text-[40px] md:text-[48px] font-normal text-[#111111] tracking-[-0.02em] leading-[1.15] max-w-4xl mx-auto [text-wrap:balance]"
          style={{ fontWeight: 400, textWrap: "balance" }}
        >
          {words.map((item, index) => (
            <AnimatedWord
              key={`${item.text}-${index}`}
              word={item.text}
              isAccent={item.isAccent}
              index={index}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </h2>

        {/* 3 Metric Columns with Continuous Thin Connector Line - Full Width */}
        <div className="mt-16 sm:mt-24 md:mt-28 w-full">
          {/* Desktop Connector Line: A single continuous thin horizontal line connecting all three metric nodes */}
          <div className="relative w-full h-3 mb-6 hidden sm:block">
            {/* Thin subtle horizontal line running continuously from first node to third node */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[16.67%] right-[16.67%] h-[1px] bg-neutral-300" />

            {/* Hollow circular node 1 (centered on line above column 1) */}
            <div className="absolute top-1/2 left-[16.67%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-[1.5px] border-[#111111] bg-white z-10" />

            {/* Hollow circular node 2 (centered on line above column 2) */}
            <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-[1.5px] border-[#111111] bg-white z-10" />

            {/* Hollow circular node 3 (centered on line above column 3) */}
            <div className="absolute top-1/2 left-[83.33%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-[1.5px] border-[#111111] bg-white z-10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            {metrics.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {/* Mobile Hollow Circular Node */}
                <div className="sm:hidden w-2.5 h-2.5 rounded-full border-[1.5px] border-[#111111] bg-white mb-6" />

                {/* Metric Number: 48px, Font Weight 400 */}
                <div
                  className="text-[38px] sm:text-[44px] md:text-[48px] font-normal text-[#111111] tracking-tight leading-none"
                  style={{ fontWeight: 400 }}
                >
                  {item.value}
                </div>

                {/* Stat Label */}
                <p className="text-[14px] sm:text-[15px] text-[#666677] leading-relaxed mt-3 max-w-[220px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-14 sm:mt-16 flex justify-center">
          <Magnetic strength={0.25}>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full bg-[#1a46ef] hover:bg-blue-600 text-white font-medium text-[15px] transition-all shadow-[0_4px_16px_rgba(26,70,239,0.25)] hover:shadow-[0_6px_22px_rgba(26,70,239,0.35)] active:scale-95 inline-block"
            >
              Let&apos;s connect
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
