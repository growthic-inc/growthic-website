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
    title: "OPEN COMMUNICATION",
    description:
      "Collaboration ensures ideas are shared, refined, and executed with collective creativity successfully.",
  },
  {
    id: "r1-2",
    number: "07",
    title: "RESPECT",
    description:
      "Striving to exceed expectations through consistent quality, professionalism, and thoughtful design solutions.",
  },
  {
    id: "r1-3",
    number: "05",
    title: "FEEDBACK",
    description:
      "Vision drives strategy, creativity, and execution to deliver meaningful results consistently for clients.",
  },
  {
    id: "r1-4",
    number: "08",
    title: "INNOVATION",
    description:
      "Our creative work reflects passion, energy, and dedication to exceeding client expectations always.",
  },
];

const row2Beliefs: BeliefItem[] = [
  {
    id: "r2-1",
    number: "02",
    title: "CREATIVITY",
    description:
      "Creative thinking transforms concepts into compelling designs that connect with audiences emotionally.",
  },
  {
    id: "r2-2",
    number: "01",
    title: "INNOVATION",
    description:
      "Always evolving by experimenting, learning new skills, and strengthening creative thinking approaches.",
  },
  {
    id: "r2-3",
    number: "03",
    title: "QUALITY",
    description:
      "Through structured workflows, we maintain accuracy, consistency, and dependable project quality.",
  },
  {
    id: "r2-4",
    number: "04",
    title: "INTEGRITY",
    description:
      "Committed to honest communication and dependable actions throughout every project process.",
  },
];

function BeliefPill({
  item,
  isRow1 = false,
  onHoverChange,
}: {
  item: BeliefItem;
  isRow1?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    onHoverChange?.(false);
  };

  return (
    <div
      className={`relative shrink-0 select-none py-2 transition-all duration-200 ${
        hovered ? "z-50" : "z-10"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Pill Capsule Button */}
      <div
        className={`px-8 sm:px-12 py-4 sm:py-5 rounded-full border transition-colors duration-200 cursor-pointer flex items-center justify-center ${
          hovered
            ? "bg-[#F3F3F3] border-[#D1D5DB] text-[#101010]"
            : "bg-white border-[#87ADFF] text-[#87ADFF]"
        }`}
      >
        <span className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.02em] uppercase leading-none whitespace-nowrap">
          {item.title}
        </span>
      </div>

      {/* Floating Info Tooltip (KPI Card) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}
            className="absolute z-50 w-[290px] sm:w-[323px] min-h-[160px] sm:min-h-[174px] p-5 rounded-[10px] bg-[#F3F3F3] text-[#101010] shadow-[0px_10px_25px_rgba(0,0,0,0.12)] pointer-events-none flex flex-col justify-between top-[calc(100%+8px)] right-4 sm:right-8 opacity-100"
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
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 mb-16 sm:mb-20 text-center">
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
          Our mission is to provide tailored solutions with a focus on transparency, dependability, and client satisfaction.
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
                isRow1={true}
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
                isRow1={false}
                onHoverChange={(isHovering) =>
                  setActiveHoveredRow(isHovering ? 2 : null)
                }
              />
            ))}
          </div>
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
