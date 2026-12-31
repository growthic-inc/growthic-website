"use client";

import React from "react";
import { Search } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { blogCategories } from "@/lib/blogData";
import PageHero from "@/components/ui/PageHero";

interface BlogHeroProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const headlineTokens = [
  { text: "Updates,", isAccent: false, isLineBreak: true },
  { text: "inspiration,", isAccent: false },
  { text: "and", isAccent: false },
  { text: "more", isAccent: true, className: "text-hero-accent" },
];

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

  const color = useTransform(
    progress,
    [start, end],
    isAccent
      ? ["rgba(34, 0, 255, 0.88)", "rgb(34, 0, 255)"]
      : ["rgba(10, 10, 10, 0.88)", "rgb(10, 10, 10)"]
  );

  return (
    <motion.span style={{ color }} className={`inline-block ${className}`}>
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

  const rawProgress = useTransform(scrollY, [0, 220], [0, 1]);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  return (
    <PageHero
      variant="standard"
      align="center"
      skyVariant="compact"
      animate={false}
      className="pt-36 sm:pt-40 md:pt-44 pb-16 md:pb-20"
      title={
        <span className="select-none">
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
        </span>
      }
      subtitle={
        <>
          Frameworks, playbooks, and strategic breakdowns
          <br className="hidden sm:inline" /> to turn brand presence into measurable growth.
        </>
      }
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mt-7 mb-7">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full pl-11 pr-4 py-2.5 rounded-pill bg-white/75 backdrop-blur-md border border-neutral-300/80 text-sm text-ink placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-tok-sm"
            />
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {blogCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-pill text-xs sm:text-sm font-medium transition-all duration-fast cursor-pointer ${
                  isActive
                    ? "bg-brand text-white shadow-brand"
                    : "bg-white/70 text-ink-muted hover:text-ink hover:bg-white border border-border backdrop-blur-sm"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </PageHero>
  );
}
