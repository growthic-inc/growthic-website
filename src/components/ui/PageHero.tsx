"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroBackground, { type HeroSkyVariant } from "@/components/ui/HeroBackground";
import { cn } from "@/lib/utils";

export type PageHeroVariant = "standard" | "service" | "compact";

interface PageHeroProps {
  /** Standardized H1 sizing variant from the design system. */
  variant?: PageHeroVariant;
  /** Sky backdrop, or "none" when the page supplies its own backdrop. */
  skyVariant?: HeroSkyVariant | "none";
  /** Optional eyebrow pill/icon tag above title. */
  eyebrow?: React.ReactNode;
  /** Page H1 heading node (serif accent words use `.text-hero-accent`). */
  title: React.ReactNode;
  /** Optional subtitle below headline. */
  subtitle?: React.ReactNode;
  /** Optional CTA buttons, metadata pills, or search bar below subtitle. */
  actions?: React.ReactNode;
  /** Signature page visual rendered below or inside the hero section. */
  children?: React.ReactNode;
  /** Section layout only (height, bottom padding). Text styles and top spacing are fixed here. */
  className?: string;
}

const HEADING_STYLE_BY_VARIANT: Record<PageHeroVariant, string> = {
  standard: "text-style-h1",
  service: "text-style-h1-service",
  compact: "text-style-h1-compact",
};

/**
 * Unified hero frame shared across Growthic inner pages, fixing typography scale,
 * weight, line-height cascading, sky backdrop layering, and entrance rhythm.
 */
export default function PageHero({
  variant = "standard",
  skyVariant = "standard",
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full overflow-x-clip bg-surface pb-16 sm:pb-24",
        className,
        "pt-32 sm:pt-40 lg:pt-44"
      )}
    >
      {skyVariant !== "none" && <HeroBackground skyVariant={skyVariant} />}

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col items-center text-center">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4"
            >
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.12 }}
            className={cn(HEADING_STYLE_BY_VARIANT[variant], "max-w-4xl")}
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.22 }}
              className="text-style-body-lg text-balance max-w-2xl mt-4 sm:mt-5"
            >
              {subtitle}
            </motion.p>
          )}

          {actions && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              {actions}
            </motion.div>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}
