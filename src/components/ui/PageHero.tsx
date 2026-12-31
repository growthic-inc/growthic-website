"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroBackground, { HeroSkyVariant } from "@/components/ui/HeroBackground";
import { cn } from "@/lib/utils";

export type PageHeroVariant = "standard" | "service" | "compact";

interface PageHeroProps {
  /** Standardized H1 sizing variant from the design system. */
  variant?: PageHeroVariant;
  /** Header text alignment. */
  align?: "center" | "left";
  /** Atmospheric sky gradient height behavior. */
  skyVariant?: HeroSkyVariant;
  /** Uses interactive dot-matrix canvas background when true. */
  interactiveBackground?: boolean;
  /** Renders subtle entrance spring animations on headline/subtitle. */
  animate?: boolean;
  /** Optional breadcrumb above eyebrow/title. */
  breadcrumb?: React.ReactNode;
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
  /** Optional background layers (such as Services sticky marquee) placed inside the section. */
  backgroundSlot?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  headerClassName?: string;
  subtitleClassName?: string;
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
  align = "center",
  skyVariant = "standard",
  interactiveBackground = false,
  animate = true,
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  backgroundSlot,
  className,
  contentClassName,
  headerClassName,
  subtitleClassName,
}: PageHeroProps) {
  const isCentered = align === "center";
  const headingClasses = cn(HEADING_STYLE_BY_VARIANT[variant], isCentered && "max-w-4xl");
  const containerClasses = cn(
    "relative z-10 w-full mx-auto px-5 sm:px-10",
    variant === "compact" ? "max-w-[1280px]" : "max-w-[1280px]",
    contentClassName
  );

  return (
    <section
      className={cn(
        "relative w-full overflow-x-clip bg-surface",
        variant === "compact"
          ? "pt-28 sm:pt-36 pb-12 sm:pb-16"
          : "pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24",
        className
      )}
    >
      <HeroBackground
        skyVariant={skyVariant}
        interactive={interactiveBackground}
      />
      {backgroundSlot}

      <div className={containerClasses}>
        <div
          className={cn(
            "flex flex-col",
            isCentered ? "items-center text-center mx-auto max-w-[1072px]" : "items-start text-left",
            headerClassName
          )}
        >
          {breadcrumb && <div className="mb-5 w-full">{breadcrumb}</div>}

          {eyebrow && (
            <motion.div
              initial={animate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4"
            >
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            initial={animate ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.12 }}
            className={headingClasses}
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={animate ? { opacity: 0, y: 18 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.22 }}
              className={cn(
                "text-style-body-lg mt-4 sm:mt-5",
                isCentered ? "max-w-2xl" : "max-w-2xl",
                subtitleClassName
              )}
            >
              {subtitle}
            </motion.p>
          )}

          {actions && (
            <motion.div
              initial={animate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "mt-6 sm:mt-8 flex flex-wrap items-center gap-4",
                isCentered ? "justify-center" : "justify-start"
              )}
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
