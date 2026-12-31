"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Respects OS/browser prefers-reduced-motion setting globally across all
 * Framer Motion transitions, springs, and gesture animations.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
