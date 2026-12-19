"use client";

import React from "react";
import { motion } from "framer-motion";

interface RollingTextProps {
  text: string;
  className?: string;
  isHovered: boolean;
}

/**
 * Character-by-character vertical rolling text animation matching Framer's RollingTextHover_Prod.
 */
export default function RollingText({
  text,
  className = "",
  isHovered,
}: RollingTextProps) {
  const chars = Array.from(text);
  const duration = 0.35;

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.5em] select-none ${className}`}>
      <span className="inline-flex">
        {chars.map((char, i) => {
          const delay = (duration / Math.max(chars.length, 1)) * i * 0.4;
          return (
            <motion.span
              key={i}
              initial={{ y: "0%" }}
              animate={{ y: isHovered ? "-100%" : "0%" }}
              transition={{ duration: 0.32, delay, ease: [0.33, 1, 0.68, 1] }}
              className="inline-block relative"
            >
              <span className="inline-block">{char === " " ? "\u00A0" : char}</span>
              <span
                className="absolute top-full left-0 inline-block"
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </motion.span>
          );
        })}
      </span>
    </span>
  );
}
