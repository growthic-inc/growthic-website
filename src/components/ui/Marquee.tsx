"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useAnimationActive } from "@/hooks/useAnimationActive";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Axis of movement: "horizontal" (default) or "vertical". */
  axis?: "horizontal" | "vertical";
  /** Animation direction: "left" moves 0% -> -50%, "right" moves -50% -> 0% (or vertical percentage via `distance`). */
  direction?: "left" | "right";
  /** Travel distance percentage (defaults to "50%"). */
  distance?: string;
  /** Number of rendered copies for seamless infinite loop (first copy stays visible on reduced motion). */
  copies?: number;
  /** Loop duration in seconds. Defaults to 40s. */
  duration?: number;
  /** Pause CSS animation while pointer hovers the marquee track. */
  pauseOnHover?: boolean;
  /** Programmatically pause the marquee (e.g. parent hover, touch, or offscreen/hidden tab). */
  paused?: boolean;
  /** Decorative background tracks stay static and non-scrollable/non-focusable under reduced motion. */
  decorative?: boolean;
  /** Accessible region label applied when scrollable under reduced motion. */
  scrollLabel?: string;
  /** Classes applied to the outer scroll viewport wrapper. */
  viewportClassName?: string;
  /** Classes applied to each repeated segment wrapper (e.g. gap + matching trailing padding). */
  segmentClassName?: string;
  children: React.ReactNode;
}

/**
 * Shared GPU-composited infinite marquee track driven by a single @keyframes rule
 * (`growthic-marquee` in globals.css). Pauses automatically when off-screen, in hidden tabs,
 * or under `prefers-reduced-motion: reduce`. Under reduced motion, non-decorative tracks hide
 * duplicate copies and expose a keyboard/touch/trackpad-scrollable region.
 */
export default function Marquee({
  axis = "horizontal",
  direction = "left",
  distance = "50%",
  copies = 2,
  duration = 40,
  pauseOnHover = false,
  paused = false,
  decorative = false,
  scrollLabel,
  viewportClassName,
  segmentClassName,
  className,
  style,
  children,
  ...rest
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isActive, reducedMotion } = useAnimationActive(trackRef);
  const fromOffset = direction === "right" ? `-${distance}` : "0%";
  const toOffset = direction === "right" ? "0%" : `-${distance}`;
  const isVertical = axis === "vertical";
  const isPaused = paused || !isActive;
  const isInteractiveScrollable = !decorative && reducedMotion;

  return (
    <div
      role={isInteractiveScrollable ? "region" : undefined}
      aria-label={isInteractiveScrollable ? scrollLabel || "Scrollable items" : undefined}
      tabIndex={isInteractiveScrollable ? 0 : undefined}
      data-marquee-axis={isVertical ? "vertical" : "horizontal"}
      data-marquee-decorative={decorative ? "true" : undefined}
      className={cn("growthic-marquee-viewport", viewportClassName)}
    >
      <div
        ref={trackRef}
        {...rest}
        data-axis={isVertical ? "vertical" : undefined}
        data-pause-on-hover={pauseOnHover ? "true" : undefined}
        data-paused={isPaused ? "true" : undefined}
        className={cn("growthic-marquee-track", className)}
        style={
          {
            ...style,
            "--marquee-duration": `${duration}s`,
            "--marquee-from-x": isVertical ? "0%" : fromOffset,
            "--marquee-to-x": isVertical ? "0%" : toOffset,
            "--marquee-from-y": isVertical ? fromOffset : "0%",
            "--marquee-to-y": isVertical ? toOffset : "0%",
          } as React.CSSProperties
        }
      >
        {Array.from({ length: copies }).map((_, copyIdx) => (
          <div
            key={copyIdx}
            data-marquee-clone={copyIdx > 0 ? "true" : undefined}
            aria-hidden={copyIdx > 0 ? true : undefined}
            className={cn("growthic-marquee-segment", segmentClassName)}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
