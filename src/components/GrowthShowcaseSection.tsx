"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";

const logos = [
  { id: "celio", src: "https://framerusercontent.com/images/Dzn4ewhT6jzw3eJEuHFcMXX4Po.png?width=1080&height=1080", alt: "celio*" },
  { id: "jpmorgan", src: "https://framerusercontent.com/images/nuW3YVrj8AsLmtyB5BQpqIUVnTk.png?width=1080&height=1080", alt: "JPMorgan" },
  { id: "upgrad", src: "https://framerusercontent.com/images/ZBuHIhkEDBNKSSL5AqQ8dTUPM.png?width=1080&height=1080", alt: "upGrad" },
  { id: "paytm", src: "https://framerusercontent.com/images/IH0JNRIZGeXrfaSuHOh0bYrvM.png?width=1080&height=1080", alt: "paytm" },
  { id: "crystal", src: "https://framerusercontent.com/images/b5EmGgKdpGcU3ePlPE7ufhWuS0o.png?width=1080&height=1080", alt: "CRYSTAL" },
];

// Clean semantic statement blocks (grouped by complete thoughts so responsive wrapping stays balanced without single-word orphans)
const linesData = [
  { words: ["End-to-End", "Brand", "Growth.", "Zero", "Guesswork."], isBlue: false },
  {
    words: [
      "Most",
      "brands",
      "fail",
      "because",
      "of",
      "scattered",
      "content,",
      "inconsistent",
      "execution,",
      "and",
      "weak",
      "distribution.",
    ],
    isBlue: false,
  },
  { words: ["Growthic", "fixes", "that."], isBlue: false },
  {
    words: ["We", "don’t", "just", "post", "content,", "we", "build", "growth", "systems."],
    isBlue: true,
  },
];

const showcaseMetrics = [
  { target: 150, prefix: "", suffix: "M+", label: "Total Audience Reached", decimals: 0 },
  { target: 2.2, prefix: "", suffix: "M+", label: "Followers Built Organically", decimals: 1 },
  { target: 200, prefix: "", suffix: "+", label: "Brands & Leaders Scaled", decimals: 0 },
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

// One-shot viewport count-up: animates cleanly from 0 to target once in view, then stops permanently
function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  trigger,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trigger: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) =>
        setVal(
          decimals > 0
            ? Number(latest.toFixed(decimals))
            : Math.round(latest)
        ),
    });

    return () => controls.stop();
  }, [trigger, target, decimals]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : String(val);

  return (
    <span className="tabular-nums font-bold tracking-tight text-[#111111]">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function GrowthShowcaseSection() {
  const headingContainerRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  // 1. Heading scroll-scrub progress
  const { scrollYProgress: headingProgress } = useScroll({
    target: headingContainerRef,
    offset: ["start 0.85", "center 0.35"],
  });

  // 2. Trigger count-up once when the metrics enter the viewport
  const metricsInView = useInView(metricsRef, {
    once: true,
    amount: 0.4,
  });

  // Calculate total words for smooth progressive scrub across all 6 lines
  const totalWords = linesData.reduce((acc, line) => acc + line.words.length, 0);

  return (
    <section className="bg-white pt-8 sm:pt-12 pb-20 sm:pb-24 overflow-hidden">
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
        {/* 1. Client Logos True Seamless Infinite Marquee */}
        <div className="relative w-full overflow-hidden mb-16 sm:mb-24 select-none">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-client-logos py-2">
            {[0, 1].map((trackIdx) => (
              <div
                key={trackIdx}
                aria-hidden={trackIdx === 1}
                className="flex items-center shrink-0 gap-16 sm:gap-24 pr-16 sm:pr-24"
              >
                {[...logos, ...logos].map((logo, idx) => (
                  <div key={`${trackIdx}-${idx}`} className="shrink-0 flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-14 sm:h-20 md:h-[92px] w-auto max-w-[180px] sm:max-w-[270px] object-contain opacity-90 hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Scroll-Scrub Reveal Heading with balanced semantic line wrapping */}
        <div
          ref={headingContainerRef}
          className="max-w-5xl lg:max-w-[1160px] mx-auto text-center mb-12 sm:mb-14 px-2 sm:px-6"
        >
          <h2
            dir="auto"
            className="text-[28px] sm:text-[38px] md:text-[44px] lg:text-[48px] font-medium leading-[1.26] tracking-[-0.02em] font-geist text-center text-balance select-none"
          >
            {(() => {
              let currentWordCounter = 0;
              return linesData.map((line, lineIdx) => (
                <span key={lineIdx} className="block text-balance">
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

        {/* 3. One-Shot Count-Up Metrics directly below statement */}
        <div
          ref={metricsRef}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 max-w-4xl mx-auto text-center"
        >
          {showcaseMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="text-[42px] sm:text-[56px] font-bold tracking-tight text-[#111111]">
                <CountUpNumber
                  trigger={metricsInView}
                  target={metric.target}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                />
              </div>
              <div className="text-[15px] sm:text-[17px] text-[#666666] font-normal">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
