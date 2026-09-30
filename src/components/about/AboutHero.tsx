"use client";

import React, { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

// Headline content configuration:
// - baseText: The main statement
// - accentText: Highlighted blue text at the end
// - revealStart: Keyword or word-sequence ratio where the scroll-linked reveal starts
//   (Words before this point remain in final dark state; words from this point start dim and reveal on scroll)
const heroContent = {
  baseText: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  accentText: "the industry's standard dummy text",
  revealStart: "industry.", // matches reference design where reveal begins at "industry."
};

const galleryImages = [
  { src: "/images/about/gallery-1.png", alt: "Growthic team culture moment 1" },
  { src: "/images/about/gallery-2.png", alt: "Growthic team celebration" },
  { src: "/images/about/gallery-3.png", alt: "Growthic evening team dinner" },
  { src: "/images/about/gallery-4.png", alt: "Growthic offsite gathering" },
  { src: "/images/about/gallery-5.png", alt: "Growthic workshop presentation" },
  { src: "/images/about/timeline-1.png", alt: "Growthic team collaboration" },
  { src: "/images/about/timeline-2.png", alt: "Growthic core values" },
];

interface WordItem {
  text: string;
  isAccent: boolean;
}

// 1. Static active word: remains in final active color from initial load
function StaticWord({ word, isAccent }: { word: string; isAccent: boolean }) {
  return (
    <React.Fragment>
      <span
        style={{
          color: isAccent ? "rgb(26, 70, 239)" : "rgba(17, 17, 17, 1)",
          fontWeight: 500,
        }}
        className="inline font-medium"
      >
        {word}
      </span>
      {" "}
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
  const windowSize = 0.16;
  const start = (revealIndex / Math.max(1, revealCount)) * (1 - windowSize);
  const end = Math.min(1, start + windowSize);

  // Base words: dim light-grey -> active dark (#111111)
  // Accent words: faded pastel blue -> active brand blue (#1a46ef)
  const color = useTransform(
    progress,
    [start, end],
    isAccent
      ? ["rgb(168, 186, 255)", "rgb(26, 70, 239)"]
      : ["rgba(17, 17, 17, 0.24)", "rgba(17, 17, 17, 1)"]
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
      </motion.span>
      {" "}
    </React.Fragment>
  );
}

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  // Dynamic word extraction and sequence split:
  // Automatically computes the list of words and determines the reveal split point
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

    let startIndex = -1;

    // Search by keyword if specified (e.g. "industry.")
    if (typeof heroContent.revealStart === "string") {
      startIndex = words.findIndex((w) =>
        w.text.toLowerCase().includes(heroContent.revealStart.toLowerCase())
      );
    }

    // Number fallback (ratio or index)
    if (typeof heroContent.revealStart === "number") {
      if (heroContent.revealStart > 0 && heroContent.revealStart < 1) {
        startIndex = Math.floor(words.length * heroContent.revealStart);
      } else {
        startIndex = heroContent.revealStart;
      }
    }

    // Automatic fallback: second half of the sequence (~50%)
    if (startIndex < 0 || startIndex >= words.length) {
      startIndex = Math.floor(words.length * 0.5);
    }

    return { allWords: words, revealStartIndex: startIndex };
  }, []);

  // Track absolute window scroll to continuously scrub progress
  const { scrollY } = useScroll();

  // Scrub progress across the hero scroll runway (0px -> 260px)
  // At scroll 0: lead words are dark, reveal words start dim
  // As user scrolls: words from revealStartIndex to N-1 progressively activate
  // Scrolling up: reverses smoothly
  const scrollProgress = useTransform(scrollY, [0, 260], [0, 1]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen md:min-h-[860px] lg:min-h-[940px] flex flex-col justify-between overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #aee8ff 0%, #b8e7ff 18%, #c6e8ff 42%, #d6eeff 68%, #eef7ff 88%, #ffffff 100%)",
      }}
    >
      {/* Blueprint Grid & Atmospheric Dot Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-40 select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="about-hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <line x1="0" y1="30" x2="60" y2="30" stroke="rgb(0, 100, 194)" strokeWidth="0.8" opacity="0.10" />
              <line x1="30" y1="0" x2="30" y2="60" stroke="rgb(0, 100, 194)" strokeWidth="0.8" opacity="0.10" />
              <circle cx="30" cy="30" r="1.5" fill="rgb(0, 100, 194)" opacity="0.22" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-hero-grid)" />
        </svg>
      </div>

      {/* Main Content Area: Responsive Vertical Breathing Room */}
      <div className="relative z-10 flex-1 flex flex-col justify-between w-full pt-36 sm:pt-44 md:pt-[24vh] lg:pt-[26vh]">
        {/* Hero Headline Container */}
        <div className="max-w-[840px] mx-auto px-4 sm:px-6 text-center">
          <h1
            className="font-medium text-[30px] sm:text-[38px] md:text-[48px] leading-[1.1em] tracking-[-0.01em] text-center [text-wrap:balance]"
            style={{
              fontFamily: '"Geist", sans-serif',
              fontWeight: 500,
              lineHeight: "1.1em",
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

        {/* Horizontal Photo Marquee / Strip: Anchored near bottom of Division 1 */}
        <div className="w-full overflow-hidden mt-16 sm:mt-24 md:mt-[14vh] lg:mt-[16vh] pb-4 sm:pb-8">
          <div className="flex gap-4 sm:gap-6 w-max animate-testimonial-ticker hover:[animation-play-state:paused] px-4">
            {[...galleryImages, ...galleryImages].map((img, idx) => (
              <div
                key={idx}
                className="relative w-[180px] sm:w-[220px] md:w-[260px] aspect-[3/4] rounded-[22px] overflow-hidden bg-neutral-200 border border-black/5 shadow-[0_8px_25px_rgba(0,0,0,0.06)] group shrink-0 transition-transform duration-300 hover:scale-[1.02]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
