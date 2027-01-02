"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Reactively tracks `(prefers-reduced-motion: reduce)`.
 * Stays `false` through SSR and initial React hydration to avoid hydration mismatches (#418),
 * then immediately reflects the live browser preference once mounted.
 */
export function usePrefersReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate SSR hydration match before reading media query
    setMounted(true);
  }, []);

  return mounted && prefersReduced;
}
