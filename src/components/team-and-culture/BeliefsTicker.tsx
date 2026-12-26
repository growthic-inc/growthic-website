"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BeliefItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

const row1Beliefs: BeliefItem[] = [
  {
    id: "r1-1",
    number: "01",
    title: "OPEN COMMUNICATION",
    description:
      "Clear context and direct conversations keep every project moving without guesswork or politics.",
  },
  {
    id: "r1-2",
    number: "02",
    title: "RESPECT",
    description:
      "Striving to exceed expectations through consistent quality, professionalism, and thoughtful work.",
  },
  {
    id: "r1-3",
    number: "03",
    title: "FEEDBACK",
    description:
      "Candid, respectful critiques sharpen the work early so what ships actually earns trust.",
  },
  {
    id: "r1-4",
    number: "04",
    title: "INNOVATION",
    description:
      "Vision drives strategy, creativity, and execution to deliver meaningful results consistently for clients.",
  },
];

const row2Beliefs: BeliefItem[] = [
  {
    id: "r2-1",
    number: "05",
    title: "CREATIVITY",
    description:
      "Collaboration ensures ideas are shared, refined, and executed with collective creativity.",
  },
  {
    id: "r2-2",
    number: "06",
    title: "EXTREME OWNERSHIP",
    description:
      "Nobody waits to be told twice. If a deadline, detail, or deliverable needs saving, we step up.",
  },
  {
    id: "r2-3",
    number: "07",
    title: "QUALITY",
    description:
      "From narrative rhythm to frame-accurate edits, we care deeply about details people actually notice.",
  },
  {
    id: "r2-4",
    number: "08",
    title: "INTEGRITY",
    description:
      "Our work reflects honest effort, transparent reporting, and steady client relationships.",
  },
];

function BeliefPill({
  item,
  onHoverChange,
  onSelect,
  isSelected = false,
}: {
  item: BeliefItem;
  onHoverChange?: (hovered: boolean) => void;
  onSelect?: (item: BeliefItem) => void;
  isSelected?: boolean;
}) {
  const pillRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [popoverLeftPx, setPopoverLeftPx] = useState(0);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches) {
      return;
    }
    if (pillRef.current) {
      const rect = pillRef.current.getBoundingClientRect();
      const cardW = 323;
      const margin = 16;
      // Match Framer right-leaning alignment under the pill while clamping safely inside viewport edges
      const preferredViewportX = rect.right - cardW + 40;
      const clampedViewportX = Math.max(
        margin,
        Math.min(window.innerWidth - cardW - margin, preferredViewportX)
      );
      setPopoverLeftPx(clampedViewportX - rect.left);
    }
    setHovered(true);
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    onHoverChange?.(false);
  };

  const highlighted = hovered || isSelected;

  return (
    <div
      ref={pillRef}
      className={`relative shrink-0 select-none transition-all duration-200 ${
        highlighted ? "z-50" : "z-10"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(item)}
    >
      {/* Pill Capsule matching Framer reference (#87ADFF border, #F3F3F3 hover fill, 200px radius, 30px 50px padding) */}
      <div
        className={`px-7 py-4 sm:px-[50px] sm:py-[30px] rounded-[200px] border border-[#87ADFF] transition-colors duration-200 cursor-pointer flex items-center justify-center ${
          highlighted
            ? "bg-[#F3F3F3] text-[#101010]"
            : "bg-transparent text-[#87ADFF]"
        }`}
      >
        <span className="text-2xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.02em] uppercase leading-[0.9em] whitespace-nowrap">
          {item.title}
        </span>
      </div>

      {/* Desktop Hover Tooltip (Framer 323x174 #F3F3F3 floating card flush with pill bottom, viewport-clamped) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            role="dialog"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.44, 0, 0.56, 1] }}
            className="hidden md:flex absolute z-50 w-[323px] min-h-[174px] p-5 rounded-[10px] bg-[#F3F3F3] text-[#101010] shadow-[0_10px_20px_rgba(0,0,0,0.05)] pointer-events-none flex-col justify-between top-full whitespace-normal"
            style={{ left: `${popoverLeftPx}px` }}
          >
            <p className="text-base font-semibold text-[#101010] leading-[1.3em]">
              {item.number}
            </p>
            <p className="text-base font-semibold text-[#101010] leading-[1.3em]">
              {item.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BeliefsTicker() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeHoveredRow, setActiveHoveredRow] = useState<number | null>(null);
  const [selectedBelief, setSelectedBelief] = useState<BeliefItem>(row2Beliefs[1]);

  const row1Double = [...row1Beliefs, ...row1Beliefs, ...row1Beliefs, ...row1Beliefs];
  const row2Double = [...row2Beliefs, ...row2Beliefs, ...row2Beliefs, ...row2Beliefs];

  return (
    <section
      className="relative w-full pt-12 sm:pt-16 pb-20 sm:pb-24 bg-white overflow-visible"
      style={{ overflowX: "clip", overflowY: "visible" }}
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 mb-14 sm:mb-16 text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#262121] leading-[1.1]"
        >
          What We{" "}
          <span className="font-inria italic font-bold text-[#2E5EF0]">
            Believe
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-base sm:text-lg text-[#262121]/85 font-medium leading-[1.55] max-w-2xl mx-auto"
        >
          The shared standards behind every brainstorm, client sprint, and shipped campaign at Growthic.
        </motion.p>
      </div>

      {/* Marquee Container matching Framer 30px vertical row spacing & pause-on-hover */}
      <div
        className="relative w-full flex flex-col gap-5 sm:gap-[30px] overflow-visible pb-6 sm:pb-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setActiveHoveredRow(null);
        }}
      >
        {/* Row 1 - Marquee Left */}
        <div
          className={`flex overflow-visible relative transition-[z-index] ${
            activeHoveredRow === 1 ? "z-50" : activeHoveredRow === 2 ? "z-10" : "z-30"
          }`}
        >
          <div
            className={`flex items-center gap-[20px] shrink-0 relative ${
              activeHoveredRow === 1 ? "z-50" : "z-10"
            } ${isPaused ? "[animation-play-state:paused]" : ""}`}
            style={{
              animation: "marqueeLeft 48s linear infinite",
            }}
          >
            {row1Double.map((item, idx) => (
              <BeliefPill
                key={`r1-${item.id}-${idx}`}
                item={item}
                isSelected={selectedBelief.id === item.id}
                onSelect={(selected) => setSelectedBelief(selected)}
                onHoverChange={(isHovering) =>
                  setActiveHoveredRow(isHovering ? 1 : null)
                }
              />
            ))}
          </div>
        </div>

        {/* Row 2 - Marquee Right */}
        <div
          className={`flex overflow-visible relative transition-[z-index] ${
            activeHoveredRow === 2 ? "z-50" : "z-10"
          }`}
        >
          <div
            className={`flex items-center gap-[20px] shrink-0 relative ${
              activeHoveredRow === 2 ? "z-50" : "z-10"
            } ${isPaused ? "[animation-play-state:paused]" : ""}`}
            style={{
              animation: "marqueeRight 50s linear infinite",
            }}
          >
            {row2Double.map((item, idx) => (
              <BeliefPill
                key={`r2-${item.id}-${idx}`}
                item={item}
                isSelected={selectedBelief.id === item.id}
                onSelect={(selected) => setSelectedBelief(selected)}
                onHoverChange={(isHovering) =>
                  setActiveHoveredRow(isHovering ? 2 : null)
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Touch Detail Card */}
      <div className="md:hidden w-full max-w-md mx-auto px-5 mt-4">
        <div className="rounded-[10px] bg-[#F3F3F3] p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#101010] tracking-wider">
              {selectedBelief.number} &middot; {selectedBelief.title}
            </span>
            <span className="text-[11px] text-neutral-500">Tap any pill</span>
          </div>
          <p className="text-sm font-semibold text-[#101010] leading-relaxed">
            {selectedBelief.description}
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  );
}
