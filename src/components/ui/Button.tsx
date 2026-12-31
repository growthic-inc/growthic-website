import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

const VARIANT_STYLES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-brand hover:bg-brand-hover text-white shadow-brand border border-transparent",
  secondary:
    "bg-surface/85 hover:bg-surface text-ink border border-ink/10 hover:border-ink/20 backdrop-blur-sm shadow-tok-sm",
};

const SIZE_STYLES: Record<NonNullable<ButtonProps["size"]>, string> = {
  md: "px-6 py-3 min-h-[44px] text-[15px]",
  lg: "px-7 py-3.5 min-h-[48px] text-[15px] sm:text-base",
};

/**
 * Shared CTA button / link standardized on Growthic brand UI blue (#2E5EF0).
 */
export default function Button({
  children,
  href,
  variant = "primary",
  size = "lg",
  className,
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-sans font-medium tracking-[-0.01em] transition-all duration-base ease-standard active:scale-[0.98] disabled:opacity-70 cursor-pointer",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  if (href) {
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
