"use client";

import React, { useId } from "react";

interface BlueprintGridOverlayProps {
  /** Base opacity utility class before the vertical fade mask applies. */
  opacityClassName?: string;
  /** Optional additional class names for z-index or custom positioning. */
  className?: string;
  /** Custom vertical mask gradient fading to transparent at bottom edge. */
  fadeMask?: string;
}

const DEFAULT_BOTTOM_FADE_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.85) 45%, rgba(0, 0, 0, 0.3) 78%, rgba(0, 0, 0, 0) 100%)";

/**
 * Shared About-style blueprint grid + subtle coordinate dots overlay with a
 * smooth vertical fade-to-transparent mask so grids never terminate abruptly.
 */
export default function BlueprintGridOverlay({
  opacityClassName = "opacity-40",
  className = "",
  fadeMask = DEFAULT_BOTTOM_FADE_MASK,
}: BlueprintGridOverlayProps) {
  const rawId = useId();
  const patternId = `growthic-grid-${rawId.replace(/:/g, "")}`;

  return (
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
              strokeWidth="0.8"
              opacity="0.10"
            />
            <line
              x1="30"
              y1="0"
              x2="30"
              y2="60"
              stroke="rgb(0, 100, 194)"
              strokeWidth="0.8"
              opacity="0.10"
            />
            <circle
              cx="30"
              cy="30"
              r="1.5"
              fill="rgb(0, 100, 194)"
              opacity="0.22"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
