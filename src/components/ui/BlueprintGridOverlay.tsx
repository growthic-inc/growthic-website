"use client";

import React, { useId } from "react";

export type HeroSkyVariant = "standard" | "compact" | "none";

interface BlueprintGridOverlayProps {
  /** Base opacity utility class before the vertical fade mask applies. */
  opacityClassName?: string;
  /** Optional additional class names for z-index or custom positioning. */
  className?: string;
  /** Custom vertical mask gradient fading to transparent at bottom edge. */
  fadeMask?: string;
  /** Atmospheric sky layer rendered behind grid ("standard" = capped 900px matching Homepage, "compact" = short hero match, "none" = grid only). */
  skyVariant?: HeroSkyVariant;
}

const DEFAULT_BOTTOM_FADE_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.88) 48%, rgba(0, 0, 0, 0.34) 78%, rgba(0, 0, 0, 0) 100%)";

/**
 * Shared atmospheric sky backdrop + blueprint grid + subtle coordinate dots overlay
 * driven by the centralized `.growthic-hero-sky` tokens in `globals.css`.
 */
export default function BlueprintGridOverlay({
  opacityClassName = "opacity-50",
  className = "",
  fadeMask = DEFAULT_BOTTOM_FADE_MASK,
  skyVariant = "standard",
}: BlueprintGridOverlayProps) {
  const rawId = useId();
  const patternId = `growthic-grid-${rawId.replace(/:/g, "")}`;

  return (
    <>
      {skyVariant === "standard" && (
        <div aria-hidden="true" className="growthic-hero-sky" />
      )}
      {skyVariant === "compact" && (
        <div aria-hidden="true" className="growthic-hero-sky-compact" />
      )}
      {skyVariant !== "none" && (
        <div aria-hidden="true" className="growthic-dawn-glow" />
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 pointer-events-none select-none z-0 ${
          skyVariant === "standard" ? "h-[min(100%,900px)]" : "inset-y-0"
        } ${opacityClassName} ${className}`}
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
