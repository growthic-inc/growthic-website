"use client";

import React, { useRef } from "react";
import { Search } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { blogCategories } from "@/lib/blogData";

interface BlogHeroProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

// Headline tokens for dynamic word-by-word color shift reveal
const headlineTokens = [
  { text: "Updates,", isAccent: false, isLineBreak: true },
  { text: "inspiration,", isAccent: false },
  { text: "and", isAccent: false },
  { text: "more", isAccent: true, className: "italic font-serif font-normal" },
];

// Scroll-linked, word-by-word Color Shift component
function ColorShiftWord({
  word,
  isAccent,
  index,
  total,
  progress,
  className = "",
}: {
  word: string;
  isAccent: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
  className?: string;
}) {
  const windowSize = 0.22;
  const start = (index / Math.max(1, total)) * (1 - windowSize);
  const end = Math.min(1, start + windowSize);

  // High-contrast readability from initial load, deepening slightly on scroll
  const color = useTransform(
    progress,
    [start, end],
    isAccent
      ? ["rgba(26, 70, 239, 0.85)", "rgb(26, 70, 239)"]
      : ["rgba(17, 17, 17, 0.85)", "rgb(17, 17, 17)"]
  );

  return (
    <motion.span
      style={{ color }}
      className={`inline-block ${className}`}
    >
      {word}
    </motion.span>
  );
}

export default function BlogHero({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: BlogHeroProps) {
  const { scrollY } = useScroll();

  // Scroll progression mapping across the hero scroll runway (0px -> 220px)
  const rawProgress = useTransform(scrollY, [0, 220], [0, 1]);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  return (
    <section className="relative w-full pt-36 sm:pt-40 md:pt-44 pb-16 md:pb-20 overflow-hidden bg-gradient-to-b from-[#cae7fc] via-[#e2f1fd]/80 to-white">
      {/* Blueprint Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Headline with Scroll-Linked Word-by-Word Color Shift Reveal */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal tracking-[-0.02em] leading-[1.1] select-none">
          {headlineTokens.map((token, index) => (
            <React.Fragment key={`${token.text}-${index}`}>
              <ColorShiftWord
                word={token.text}
                isAccent={token.isAccent}
                index={index}
                total={headlineTokens.length}
                progress={smoothProgress}
                className={token.className}
              />
              {token.isLineBreak ? <br /> : " "}
            </React.Fragment>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-neutral-600 max-w-lg mx-auto leading-relaxed">
          Frameworks, playbooks, and strategic breakdowns
          <br className="hidden sm:inline" /> to turn brand presence into measurable growth.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mt-7 mb-7">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-300/80 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1a46ef]/20 focus:border-[#1a46ef] transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {blogCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-4 sm:px-5 py-2.5 min-h-[42px] inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1a46ef] text-white shadow-sm"
                    : "bg-[#dcecfe] hover:bg-[#cfe5fc] text-[#1e3a8a]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
