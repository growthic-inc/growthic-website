import React from "react";
import { cn } from "@/lib/utils";

export type SectionHeadingVariant = "default" | "compact";

interface SectionHeadingProps {
  /** Heading scale: `default` uses `text-style-h2-lg` (36/52px), `compact` uses `text-style-h2` (28/40px). */
  variant?: SectionHeadingVariant;
  /** Horizontal alignment. */
  align?: "left" | "center";
  /** Optional eyebrow label or component (e.g. `<Eyebrow />` or uppercase label text). */
  eyebrow?: React.ReactNode;
  /** Primary heading content (can include `<SectionAccent>`). */
  title: React.ReactNode;
  /** Optional italic serif accent rendered in `#2200FF` (`.text-hero-accent`) after `title`. */
  accent?: React.ReactNode;
  /** Optional trailing text rendered after `accent`. */
  titleAfter?: React.ReactNode;
  /** Optional subtitle below the heading using `.text-style-body-lg`. */
  subtitle?: React.ReactNode;
  /** Optional container layout classes (`max-w-*`, margins). Never overrides h2 font/size/weight/color. */
  className?: string;
  /** Optional subtitle container max-width / margin adjustment. */
  subtitleClassName?: string;
}

/**
 * Standardized italic serif highlight word/phrase (`Inria Serif 700 italic #2200FF`).
 */
export function SectionAccent({ children }: { children: React.ReactNode }) {
  return <span className="text-hero-accent">{children}</span>;
}

const HEADING_STYLE: Record<SectionHeadingVariant, string> = {
  default: "text-style-h2-lg",
  compact: "text-style-h2",
};

/**
 * Shared section heading component enforcing Growthic's Geist 500 + Inria Serif `#2200FF`
 * section typography standard across pages without per-page size/weight/color overrides.
 */
export default function SectionHeading({
  variant = "default",
  align = "left",
  eyebrow,
  title,
  accent,
  titleAfter,
  subtitle,
  className,
  subtitleClassName,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        isCentered ? "text-center flex flex-col items-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        typeof eyebrow === "string" ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-2">
            {eyebrow}
          </p>
        ) : (
          <div className="mb-4">{eyebrow}</div>
        )
      )}

      <h2 className={cn(HEADING_STYLE[variant], "text-balance")}>
        {title}
        {accent && <SectionAccent>{accent}</SectionAccent>}
        {titleAfter}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-style-body-lg text-ink-muted text-balance mt-4",
            isCentered && "mx-auto",
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
