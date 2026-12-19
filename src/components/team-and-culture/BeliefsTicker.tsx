"use client";

import React, { useState } from "react";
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
    number: "05",
    title: "EXPERIMENTATION",
    description:
      "Every format starts as a hypothesis. We test relentlessly, measure signal, and double down on what compounds.",
  },
  {
    id: "r1-2",
    number: "06",
    title: "EMPATHY",
    description:
      "Great work starts by understanding the founder, the audience, and the teammate sitting beside you.",
  },
  {
    id: "r1-3",
    number: "07",
    title: "CONSISTENCY",
    description:
      "One viral post fades in a week. Reliable weekly publishing builds category trust that lasts years.",
  },
  {
    id: "r1-4",
    number: "08",
    title: "LONG-TERMISM",
    description:
      "We optimize for lasting brand reputation and steady client relationships instead of quick hacks.",
  },
];

const row2Beliefs: BeliefItem[] = [
  {
    id: "r2-1",
    number: "01",
    title: "EXTREME OWNERSHIP",
    description:
      "Nobody waits to be told twice. If a deadline, detail, or client deliverable needs saving, we step up.",
  },
  {
    id: "r2-2",
    number: "02",
    title: "CLARITY FIRST",
    description:
      "Good writing and positioning start with clear thinking. We cut the fluff until the message lands right away.",
  },
  {
    id: "r2-3",
    number: "03",
    title: "CRAFTSMANSHIP",
    description:
      "From headline rhythm to frame-accurate edits, we sweat the small details people actually feel.",
  },
  {
    id: "r2-4",
    number: "04",
    title: "RADICAL CANDOR",
    description:
      "Direct, respectful feedback inside the team and transparent reporting with every partner.",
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
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches) {
      return;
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
      className={`relative shrink-0 select-none py-2 transition-all duration-200 ${
        highlighted ? "z-50" : "z-10"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(item)}
    >
      {/* Pill Capsule Button */}
      <div
        className={`px-6 sm:px-12 py-3 sm:py-5 rounded-full border transition-colors duration-200 cursor-pointer flex items-center justify-center ${
          highlighted
            ? "bg-[#F3F3F3] border-[#D1D5DB] text-[#101010]"
            : "bg-white border-[#87ADFF] text-[#87ADFF]"
        }`}
      >
        <span className="text-2xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.02em] uppercase leading-none whitespace-nowrap">
          {item.title}
        </span>
      </div>

      {/* Desktop Hover Tooltip (KPI Card) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}
            className="hidden md:flex absolute z-50 w-[323px] min-h-[174px] p-5 rounded-[10px] bg-[#F3F3F3] text-[#101010] shadow-[0px_10px_25px_rgba(0,0,0,0.12)] pointer-events-none flex-col justify-between top-[calc(100%+8px)] right-8 opacity-100"
            style={{ opacity: 1 }}
          >
            {/* Number Index */}
            <p className="text-sm font-bold text-[#101010] leading-none mb-3">
              {item.number}
            </p>

            {/* Description Paragraph */}
            <p className="text-sm font-semibold text-[#101010] leading-[1.35]">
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
  const [selectedBelief, setSelectedBelief] = useState<BeliefItem>(row2Beliefs[0]);

  // Repeat for continuous infinite track
  const row1Base = [...row1Beliefs, ...row1Beliefs];
  const row1Double = [...row1Base, ...row1Base];

  const row2Base = [...row2Beliefs, ...row2Beliefs];
  const row2Double = [...row2Base, ...row2Base];

  return (
    <section
      className="relative w-full pt-10 sm:pt-14 pb-20 sm:pb-24 bg-white overflow-visible"
      style={{ overflowX: "clip", overflowY: "visible" }}
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 mb-16 sm:mb-20 text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#161616] leading-[1.1]"
        >
          What We{" "}
          <span className="font-serif italic font-bold text-[#1A46EF]">
            Believe
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed max-w-2xl mx-auto"
        >
          The shared standards behind every brainstorm, client sprint, and shipped campaign at Growthic.
        </motion.p>
      </div>

      {/* Marquee Container with pause-on-hover */}
      <div
        className="relative w-full flex flex-col gap-6 sm:gap-8 overflow-visible"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setActiveHoveredRow(null);
        }}
      >
        {/* Row 1 - Marquee Left (Higher z-index so its tooltips always float in front of Row 2) */}
        <div
          className={`flex overflow-visible relative transition-[z-index] ${
            activeHoveredRow === 1 ? "z-50" : activeHoveredRow === 2 ? "z-10" : "z-30"
          }`}
        >
          <div
            className={`flex items-center gap-5 sm:gap-6 shrink-0 relative ${
              activeHoveredRow === 1 ? "z-50" : "z-10"
            } ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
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
            className={`flex items-center gap-5 sm:gap-6 shrink-0 relative ${
              activeHoveredRow === 2 ? "z-50" : "z-10"
            } ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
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

      {/* Mobile Touch Detail Card (never clips off-screen) */}
      <div className="md:hidden w-full max-w-md mx-auto px-5 mt-8">
        <div className="rounded-[14px] bg-[#F3F3F3] border border-black/[0.06] p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1A46EF] tracking-wider">
              {selectedBelief.number} &middot; {selectedBelief.title}
            </span>
            <span className="text-[11px] text-neutral-500">Tap any pill</span>
          </div>
          <p className="text-sm font-medium text-[#101010] leading-relaxed">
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
