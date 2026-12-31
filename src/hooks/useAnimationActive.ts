"use client";

import React, { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Tracks whether the browser tab is currently visible (`document.visibilityState !== "hidden"`).
 */
export function useTabVisible(): boolean {
  const [visible, setVisible] = useState<boolean>(() =>
    typeof document === "undefined" ? true : document.visibilityState !== "hidden"
  );

  useEffect(() => {
    const update = () => setVisible(document.visibilityState !== "hidden");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return visible;
}

export interface AnimationActiveOptions {
  rootMargin?: string;
  threshold?: number | number[];
}

export interface AnimationActiveState {
  isActive: boolean;
  inView: boolean;
  tabVisible: boolean;
  reducedMotion: boolean;
}

/**
 * Central gating hook for continuous animations, canvas loops, shaders, and ambient media.
 * Returns `isActive: true` only when the element is in viewport, the tab is visible,
 * and `prefers-reduced-motion` is not enabled.
 */
export function useAnimationActive<T extends Element>(
  ref: React.RefObject<T | null>,
  options: AnimationActiveOptions = {}
): AnimationActiveState {
  const { rootMargin = "0px", threshold = 0 } = options;
  const reducedMotion = usePrefersReducedMotion();
  const tabVisible = useTabVisible();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return {
    isActive: !reducedMotion && inView && tabVisible,
    inView,
    tabVisible,
    reducedMotion,
  };
}
