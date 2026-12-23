"use client";

import React, { useId } from "react";

/**
 * Shared Homepage cobalt-to-ice-to-white atmospheric header gradient.
 * Composite over `#ffffff` so every page header matches the Homepage shade 1:1.
 */
export const HERO_SKY_GRADIENT =
  "linear-gradient(180deg, rgba(45, 114, 235, 0.45) 0%, rgba(98, 177, 255, 0.55) 28%, rgba(186, 225, 255, 0.72) 58%, rgba(235, 246, 255, 0.9) 82%, #ffffff 100%)";

export const HERO_SKY_STYLE: React.CSSProperties = {
  backgroundColor: "#ffffff",
  backgroundImage: HERO_SKY_GRADIENT,
};

interface BlueprintGridOverlayProps {
  /** Base opacity utility class before the vertical fade mask applies. */
  opacityClassName?: string;
  /** Optional additional class names for z-index or custom positioning. */
  className?: string;
  /** Custom vertical mask gradient fading to transparent at bottom edge. */
  fadeMask?: string;
  /** Optional ambient top blue glow matching Homepage Hero. */
  withDawnGlow?: boolean;
}

const DEFAULT_BOTTOM_FADE_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.88) 48%, rgba(0, 0, 0, 0.34) 78%, rgba(0, 0, 0, 0) 100%)";

/**
 * Shared blueprint grid + subtle coordinate dots overlay with ~15% clearer
 * contrast and a smooth vertical fade-to-transparent mask.
 */
export default function BlueprintGridOverlay({
  opacityClassName = "opacity-50",
  className = "",
  fadeMask = DEFAULT_BOTTOM_FADE_MASK,
  withDawnGlow = true,
}: BlueprintGridOverlayProps) {
  const rawId = useId();
  const patternId = `growthic-grid-${rawId.replace(/:/g, "")}`;

  return (
    <>
      {withDawnGlow && (
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1200px] h-[440px] rounded-full bg-gradient-to-b from-blue-400/20 via-sky-300/10 to-transparent blur-3xl pointer-events-none z-0"
        />
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none select-none z-0 ${opacityClassName} ${className}`}
        style={{
          maskImage: fadeMask,
          WebkitMaskImage: fadeMask,
        }}
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="30"
                x2="60"
                y2="30"
                stroke="rgb(0, 100, 194)"
                strokeWidth="0.9"
                opacity="0.135"
              />
              <line
                x1="30"
                y1="0"
                x2="30"
                y2="60"
                stroke="rgb(0, 100, 194)"
                strokeWidth="0.9"
                opacity="0.135"
              />
              <circle
                cx="30"
                cy="30"
                r="1.6"
                fill="rgb(0, 100, 194)"
                opacity="0.28"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>
    </>
  );
}
