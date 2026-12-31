"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Animation direction: "left" moves 0% -> -50%, "right" moves -50% -> 0%. */
  direction?: "left" | "right";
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
 * (`growthic-marquee` in globals.css). Callers provide duplicated items (2x or 4x)
 * so translating by 50% loops seamlessly without seam jumps.
 */
export default function Marquee({
  direction = "left",
  duration = 40,
  pauseOnHover = false,
  paused = false,
  className,
  style,
  children,
  ...rest
}: MarqueeProps) {
  const fromX = direction === "right" ? "-50%" : "0%";
  const toX = direction === "right" ? "0%" : "-50%";

  return (
    <div
      {...rest}
      data-pause-on-hover={pauseOnHover ? "true" : undefined}
      data-paused={paused ? "true" : undefined}
      className={cn("growthic-marquee-track", className)}
      style={
        {
          ...style,
          "--marquee-duration": `${duration}s`,
          "--marquee-from": fromX,
          "--marquee-to": toX,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
