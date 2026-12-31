"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface AmbientVideoProps
  extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
  poster?: string;
}

/**
 * Shared decorative/ambient video wrapper.
 * Automatically disables autoPlay and pauses playback under `prefers-reduced-motion: reduce`,
 * leaving the poster/first frame cleanly visible.
 */
export default function AmbientVideo({
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  ...rest
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.pause();
    } else if (autoPlay) {
      el.play().catch(() => {});
    }
  }, [prefersReducedMotion, autoPlay]);

  return (
    <video
      ref={videoRef}
      autoPlay={autoPlay && !prefersReducedMotion}
      loop={loop && !prefersReducedMotion}
      muted={muted}
      playsInline={playsInline}
      {...rest}
    />
  );
}
