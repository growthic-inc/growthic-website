"use client";

import React from "react";
import { motion } from "framer-motion";
import GrowthicNodeIcon from "@/components/ui/GrowthicNodeIcon";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  icon?: "node" | "none";
  spinning?: boolean;
  variant?: "plain" | "pill";
  className?: string;
}

/**
 * Shared section and hero eyebrow label using semantic tokens and GrowthicNodeIcon.
 * Keeps identical DOM structure across SSR and client hydration even under reduced motion.
 */
export default function Eyebrow({
  children,
  icon = "none",
  spinning = false,
  variant = "plain",
  className,
}: EyebrowProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (variant === "pill") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill text-style-label bg-brand-tint text-brand select-none",
          className
        )}
      >
        {icon === "node" && <GrowthicNodeIcon className="w-4 h-4 fill-brand shrink-0" />}
        <span className="inline-flex items-center gap-1.5">{children}</span>
      </span>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 select-none font-sans text-base sm:text-[18px] font-medium text-ink-muted tracking-tight",
        className
      )}
    >
      {icon === "node" &&
        (spinning ? (
          <motion.div
            animate={prefersReducedMotion ? { rotate: 0 } : { rotate: -360 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { repeat: Infinity, duration: 4, ease: "linear" }
            }
            className="w-5 h-5 flex items-center justify-center shrink-0 origin-center"
          >
            <GrowthicNodeIcon className="w-5 h-5 fill-ink-muted shrink-0" />
          </motion.div>
        ) : (
          <GrowthicNodeIcon className="w-5 h-5 fill-ink-muted shrink-0" />
        ))}
      <span>{children}</span>
    </div>
  );
}
