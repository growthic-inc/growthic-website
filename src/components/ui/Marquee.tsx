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
  /** Loop duration in seconds. Defaults to 40s. */
  duration?: number;
  /** Pause CSS animation while pointer hovers the marquee track. */
  pauseOnHover?: boolean;
  /** Programmatically pause the marquee (e.g. parent hover, touch, or offscreen/hidden tab). */
  paused?: boolean;
  children: React.ReactNode;
}

/**
 * Shared GPU-composited infinite marquee track driven by a single @keyframes rule
 * (`growthic-marquee` in globals.css). Automatically pauses when off-screen, in hidden tabs,
 * or under `prefers-reduced-motion: reduce`, resuming smoothly from the paused position.
 */
export default function Marquee({
  axis = "horizontal",
  direction = "left",
  distance = "50%",
  duration = 40,
  pauseOnHover = false,
  paused = false,
  className,
  style,
  children,
  ...rest
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isActive } = useAnimationActive(trackRef);
  const fromOffset = direction === "right" ? `-${distance}` : "0%";
  const toOffset = direction === "right" ? "0%" : `-${distance}`;
  const isVertical = axis === "vertical";
  const isPaused = paused || !isActive;

  return (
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
      {children}
    </div>
  );
}
