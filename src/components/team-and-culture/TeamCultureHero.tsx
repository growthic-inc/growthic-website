"use client";

import React, { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import ClotheslineCarousel from "./ClotheslineCarousel";

// Headline content configuration:
// - baseText: The main statement
// - accentText: Highlighted blue text at the end
// - revealStartWord: "been" - all words before "been" remain in final dark state from load,
//   and only words from "been" onward start dim and progressively reveal on scroll.
const heroContent = {
  baseText:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  accentText: "the industry's standard dummy text",
  revealStartWord: "been",
};

interface WordItem {
  text: string;
  isAccent: boolean;
}

// 1. Static word: remains in final active color from initial load
function StaticWord({ word, isAccent }: { word: string; isAccent: boolean }) {
  return (
    <React.Fragment>
      <span
        style={{
          color: isAccent ? "rgb(39, 0, 255)" : "rgb(38, 38, 38)",
          fontWeight: 500,
        }}
        className="inline font-medium"
      >
        {word}
      </span>{" "}
    </React.Fragment>
  );
}

// 2. Animated reveal word: starts dim and progressively deepens to active color on scroll
function RevealWord({
  word,
  isAccent,
  revealIndex,
  revealCount,
  progress,
}: {
  word: string;
  isAccent: boolean;
  revealIndex: number;
  revealCount: number;
  progress: MotionValue<number>;
}) {
  // Stagger window across normalized progress [0, 1]
  const windowSize = 0.2;
  const start = (revealIndex / Math.max(1, revealCount)) * (1 - windowSize);
  const end = Math.min(1, start + windowSize);

  // Base words: dim light-grey -> active dark (#262626)
  // Accent words: faded pastel blue -> active brand blue (rgb(39, 0, 255) / #1a46ef)
  const color = useTransform(
    progress,
    [start, end],
    isAccent
      ? ["rgba(39, 0, 255, 0.22)", "rgb(39, 0, 255)"]
      : ["rgba(38, 38, 38, 0.22)", "rgb(38, 38, 38)"]
  );

  return (
    <React.Fragment>
      <motion.span
        style={{
          color,
          fontWeight: 500,
        }}
        className="inline font-medium"
      >
        {word}
      </motion.span>{" "}
    </React.Fragment>
  );
}

export default function TeamCultureHero() {
  const heroRef = useRef<HTMLElement>(null);

  // Dynamic word extraction and sequence split:
  // Words up to "been" stay static dark; words from "been" onward participate in scroll reveal
  const { allWords, revealStartIndex } = useMemo(() => {
    const base = heroContent.baseText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, isAccent: false }));

    const accent = heroContent.accentText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, isAccent: true }));

    const words = [...base, ...accent];

    const startIndex = words.findIndex((w) =>
      w.text.toLowerCase().includes(heroContent.revealStartWord.toLowerCase())
    );

    return {
      allWords: words,
      revealStartIndex: startIndex >= 0 ? startIndex : Math.floor(words.length * 0.7),
    };
  }, []);

  // Track absolute window scroll to continuously scrub progress
  const { scrollY } = useScroll();

  // Scrub progress across the hero scroll runway (0px -> 260px)
  const scrollProgress = useTransform(scrollY, [0, 260], [0, 1]);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[780px] md:min-h-[820px] lg:min-h-[860px] overflow-hidden flex flex-col justify-start pt-28 sm:pt-36 pb-6 sm:pb-10"
      style={{
        background:
          "linear-gradient(180deg, #bfe7ff 0%, #ceeeff 22%, #def4ff 50%, #eff9ff 78%, #ffffff 100%)",
      }}
    >
      {/* 1. Subtle Light-Blue Background Grid covering the full hero section */}
      <div className="absolute inset-0 pointer-events-none opacity-45 select-none z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="team-culture-hero-grid"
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
                strokeWidth="0.8"
                opacity="0.12"
              />
              <line
                x1="30"
                y1="0"
                x2="30"
                y2="60"
                stroke="rgb(0, 100, 194)"
                strokeWidth="0.8"
                opacity="0.12"
              />
              <circle
                cx="30"
                cy="30"
                r="1.5"
                fill="rgb(0, 100, 194)"
                opacity="0.25"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#team-culture-hero-grid)"
          />
        </svg>
      </div>

      {/* 2. Hero Headline Container:
          - Starts static dark before "been" (around the middle)
          - Words from "been" onward reveal on scroll
          - Width and natural inline flow match the reference screenshot
      */}
      <div className="relative z-10 max-w-[860px] mx-auto px-4 sm:px-6 text-center">
        <h1
          className="font-medium text-[32px] sm:text-[40px] md:text-[46px] lg:text-[48px] leading-[1.12em] tracking-[-0.01em] text-center [text-wrap:balance]"
          style={{
            fontFamily: '"Geist", sans-serif',
            fontWeight: 500,
            lineHeight: "1.12em",
            letterSpacing: "-0.01em",
            textWrap: "balance",
          }}
        >
          {allWords.map((item, index) => {
            const isStatic = index < revealStartIndex;
            const revealIndex = index - revealStartIndex;
            const revealCount = allWords.length - revealStartIndex;

            if (isStatic) {
              return (
                <StaticWord
                  key={`${item.text}-${index}`}
                  word={item.text}
                  isAccent={item.isAccent}
                />
              );
            }

            return (
              <RevealWord
                key={`${item.text}-${index}`}
                word={item.text}
                isAccent={item.isAccent}
                revealIndex={revealIndex}
                revealCount={revealCount}
                progress={scrollProgress}
              />
            );
          })}
        </h1>
      </div>

      {/* 3. Rope Curve Carousel directly beneath the headline */}
      <div className="relative z-10 w-full mt-4 sm:mt-6 md:mt-8">
        <ClotheslineCarousel />
      </div>
    </section>
  );
}
