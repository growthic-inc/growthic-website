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
      const cardW = 332;
      const margin = 16;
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
      className={`relative shrink-0 select-none transition-all duration-300 ${
        highlighted ? "z-50" : "z-10"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(item)}
    >
      {/* Pill Capsule */}
      <div
        className={`px-7 py-4 sm:px-[50px] sm:py-[30px] rounded-[200px] border transition-all duration-300 cursor-pointer flex items-center justify-center ${
          highlighted
            ? "bg-[#f4f8ff] border-[#2E5EF0]/60 text-[#111111] shadow-[0_10px_28px_rgba(46,94,240,0.1)] scale-[1.01]"
            : "bg-transparent border-[#87ADFF] text-[#87ADFF]"
        }`}
      >
        <span className="text-2xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.02em] uppercase leading-[0.9em] whitespace-nowrap">
          {item.title}
        </span>
      </div>

      {/* Desktop Hover Tooltip (Elevated Growthic glass card with clear typography hierarchy, viewport-clamped) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            role="dialog"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="hidden md:flex absolute z-50 w-[332px] min-h-[164px] p-5 sm:p-6 rounded-[16px] bg-white border border-[#2E5EF0]/20 text-[#111111] shadow-[0_24px_54px_rgba(26,70,239,0.16)] pointer-events-none flex-col justify-between gap-4 top-[calc(100%+10px)] whitespace-normal"
            style={{ left: `${popoverLeftPx}px` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#eef4ff] text-[#2E5EF0] text-xs font-mono font-semibold">
                {item.number}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E5EF0]" />
                {item.title}
              </span>
            </div>
            <p className="text-[14.5px] font-normal text-[#333642] leading-[1.55]">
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
              animation: "marqueeLeft 72s linear infinite",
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
              animation: "marqueeRight 76s linear infinite",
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
        <div className="rounded-[14px] bg-white border border-[#2E5EF0]/18 p-5 shadow-[0_10px_30px_rgba(26,70,239,0.08)] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E5EF0] tracking-wider">
              <span className="px-2 py-0.5 rounded-full bg-[#eef4ff] font-mono">{selectedBelief.number}</span>
              <span>{selectedBelief.title}</span>
            </span>
            <span className="text-[11px] text-neutral-500">Tap any pill</span>
          </div>
          <p className="text-sm font-normal text-[#333642] leading-relaxed">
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
