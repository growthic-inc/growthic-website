"use client";

import React, { useEffect, useRef } from "react";
import { useAnimationActive } from "@/hooks/useAnimationActive";

export interface AmbientVideoProps
  extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
  poster?: string;
}

/**
 * Shared decorative/ambient video wrapper.
 * Automatically disables autoPlay and pauses playback when off-screen, in hidden tabs,
 * or under `prefers-reduced-motion: reduce`, leaving the poster/first frame visible.
 */
export default function AmbientVideo({
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  ...rest
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isActive, reducedMotion } = useAnimationActive(videoRef);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (!isActive || !autoPlay) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, [isActive, autoPlay]);

  return (
    <video
      ref={videoRef}
      autoPlay={autoPlay && !reducedMotion}
      loop={loop && !reducedMotion}
      muted={muted}
      playsInline={playsInline}
      {...rest}
    />
  );
}
