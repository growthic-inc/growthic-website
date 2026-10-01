"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const logos = [
  { id: "celio", src: "https://framerusercontent.com/images/Dzn4ewhT6jzw3eJEuHFcMXX4Po.png?width=1080&height=1080", alt: "celio*" },
  { id: "jpmorgan", src: "https://framerusercontent.com/images/nuW3YVrj8AsLmtyB5BQpqIUVnTk.png?width=1080&height=1080", alt: "JPMorgan" },
  { id: "upgrad", src: "https://framerusercontent.com/images/ZBuHIhkEDBNKSSL5AqQ8dTUPM.png?width=1080&height=1080", alt: "upGrad" },
  { id: "paytm", src: "https://framerusercontent.com/images/IH0JNRIZGeXrfaSuHOh0bYrvM.png?width=1080&height=1080", alt: "paytm" },
  { id: "crystal", src: "https://framerusercontent.com/images/b5EmGgKdpGcU3ePlPE7ufhWuS0o.png?width=1080&height=1080", alt: "CRYSTAL" },
];

// Exact 6-line semantic split spread horizontally
const linesData = [
  { words: ["End-to-End", "YouTube", "Growth.", "Zero", "Guesswork."], isBlue: false },
  { words: ["Most", "channels", "fail", "because", "of", "bad", "strategy,"], isBlue: false },
  { words: ["inconsistent", "execution,", "and", "poor", "optimization."], isBlue: false },
  { words: ["VIDORA", "fixes", "that."], isBlue: false },
  { words: ["We", "don’t", "just", "“manage”", "channels—"], isBlue: true },
  { words: ["we", "build", "growth", "systems."], isBlue: true },
];

function WordScrub({
  word,
  progress,
  range,
  isBlue = false,
}: {
  word: string;
  progress: any;
  range: [number, number];
  isBlue?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const blur = useTransform(progress, range, ["blur(3px)", "blur(0px)"]);

  return (
    <motion.span
      style={{
        opacity,
        filter: blur,
        display: "inline-block",
        marginRight: "0.26em",
        color: isBlue ? "rgb(34, 0, 255)" : "rgb(24, 24, 24)",
      }}
      className="transition-colors duration-150"
    >
      {word}
    </motion.span>
  );
}

export default function GrowthShowcaseSection() {
  const headingContainerRef = useRef<HTMLDivElement>(null);

  // Heading scroll-scrub progress
  const { scrollYProgress: headingProgress } = useScroll({
    target: headingContainerRef,
    offset: ["start 0.85", "center 0.35"],
  });

  // Calculate total words for smooth progressive scrub across all 6 lines
  const totalWords = linesData.reduce((acc, line) => acc + line.words.length, 0);

  return (
    <section className="bg-white pt-16 pb-28 sm:pb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Client Logos Infinite Marquee with Larger Logos */}
        <div className="relative w-full overflow-hidden mb-24 select-none">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex items-center gap-20 sm:gap-28 w-max py-2"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...logos, ...logos, ...logos, ...logos].map((logo, idx) => (
              <div key={idx} className="shrink-0 flex items-center justify-center">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-16 sm:h-20 md:h-[92px] w-auto max-w-[200px] sm:max-w-[270px] object-contain opacity-90 hover:opacity-100 transition-all duration-200"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* 2. Scroll-Scrub Reveal Heading spread horizontally into exactly 6 lines */}
        <div ref={headingContainerRef} className="max-w-5xl lg:max-w-[1060px] mx-auto text-center mb-24 px-4 sm:px-6">
          <h2
            dir="auto"
            className="text-[28px] sm:text-[38px] md:text-[44px] lg:text-[47px] font-medium leading-[1.24] tracking-[-0.02em] font-geist text-center select-none"
          >
            {(() => {
              let currentWordCounter = 0;
              return linesData.map((line, lineIdx) => (
                <span key={lineIdx} className="block">
                  {line.words.map((word, wordIdx) => {
                    const globalIdx = currentWordCounter++;
                    const start = globalIdx / totalWords;
                    const end = Math.min(1, start + 0.08);
                    return (
                      <WordScrub
                        key={wordIdx}
                        word={word}
                        progress={headingProgress}
                        range={[start, end]}
                        isBlue={line.isBlue}
                      />
                    );
                  })}
                </span>
              ));
            })()}
          </h2>
        </div>
      </div>
    </section>
  );
}
