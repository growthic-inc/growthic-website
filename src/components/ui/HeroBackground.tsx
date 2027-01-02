"use client";

import React, { useEffect, useId, useRef } from "react";
import { motion, MotionStyle } from "framer-motion";
import { useAnimationActive } from "@/hooks/useAnimationActive";

export type HeroSkyVariant = "standard" | "compact";

interface HeroBackgroundProps {
  /** Atmospheric sky gradient height behavior. */
  skyVariant?: HeroSkyVariant;
  /** Enables pointer-reactive canvas coordinate dots instead of static SVG blueprint grid. */
  interactive?: boolean;
  /** Base opacity class for static grid overlay. */
  opacityClassName?: string;
  /** Extra classes merged onto the grid container. */
  className?: string;
  /** Custom vertical fade mask gradient. */
  fadeMask?: string;
  /** Optional scroll-linked motion style applied to the sky gradient layer. */
  skyStyle?: MotionStyle;
  /** Optional scroll-linked motion style applied to the dawn glow layer. */
  glowStyle?: MotionStyle;
  /** Optional scroll-linked motion style applied to the grid layer. */
  gridStyle?: MotionStyle;
  /** Allow sky height to fill parent instead of 900px cap (used by Home sticky viewport). */
  fullHeightSky?: boolean;
}

const DEFAULT_BOTTOM_FADE_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.88) 48%, rgba(0, 0, 0, 0.34) 78%, rgba(0, 0, 0, 0) 100%)";

/**
 * Shared Hero backdrop combining Growthic's atmospheric cobalt sky gradient,
 * soft dawn glow, and either a static SVG blueprint grid or an interactive dot-matrix canvas.
 */
export default function HeroBackground({
  skyVariant = "standard",
  interactive = false,
  opacityClassName = "opacity-50",
  className = "",
  fadeMask = DEFAULT_BOTTOM_FADE_MASK,
  skyStyle,
  glowStyle,
  gridStyle,
  fullHeightSky = false,
}: HeroBackgroundProps) {
  const rawId = useId();
  const patternId = `growthic-grid-${rawId.replace(/:/g, "")}`;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isActive } = useAnimationActive(containerRef);
  const isActiveRef = useRef(isActive);
  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    if (!interactive) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const spacing = 60;
    const dotSize = 4;
    const proximityRadius = 150;
    const backgroundOpacity = 0.15;
    const maxOpacity = 1.0;
    const hoverDarken = 0.45;
    const dotColor = "0, 100, 194";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = -9999;
    let mouseY = -9999;
    let isMouseActive = false;
    let animationFrameId: number | null = null;

    const render = () => {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const radius = dotSize / 2;
      const numCols = Math.ceil(width / spacing) + 1;
      const numRows = Math.ceil(height / spacing) + 1;

      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${dotColor}, ${backgroundOpacity})`;
      ctx.beginPath();

      for (let col = 0; col < numCols; col++) {
        const x = Math.round(col * spacing + spacing / 2) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }

      for (let row = 0; row < numRows; row++) {
        const y = Math.round(row * spacing + spacing / 2) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      for (let row = 0; row < numRows; row++) {
        const py = row * spacing + spacing / 2;
        for (let col = 0; col < numCols; col++) {
          const px = col * spacing + spacing / 2;

          let opacity = backgroundOpacity;
          let currentRadius = radius;

          if (isMouseActive) {
            const dx = mouseX - px;
            const dy = mouseY - py;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist <= proximityRadius) {
              const ratio = (1 - dist / proximityRadius) * maxOpacity;
              const op = Math.max(backgroundOpacity, ratio);
              const darkened =
                (op - backgroundOpacity) / (maxOpacity - backgroundOpacity);
              opacity = Math.min(1.0, op + darkened * hoverDarken);
              currentRadius = radius + (1 - dist / proximityRadius) * 0.8;
            }
          }

          ctx.fillStyle = `rgba(${dotColor}, ${opacity})`;
          ctx.beginPath();
          ctx.arc(px, py, currentRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (!isActiveRef.current) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (
        x >= -proximityRadius &&
        x <= width + proximityRadius &&
        y >= -proximityRadius &&
        y <= height + proximityRadius
      ) {
        mouseX = x;
        mouseY = y;
        isMouseActive = true;
      } else {
        isMouseActive = false;
      }

      if (!animationFrameId) {
        const heroBackgroundHoverFrame = () => {
          animationFrameId = null;
          if (isActiveRef.current) {
            render();
          }
        };
        animationFrameId = requestAnimationFrame(heroBackgroundHoverFrame);
      }
    };

    const handlePointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
      isMouseActive = false;
      render();
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    if (!isActive) {
      updateSize();
      return () => {
        resizeObserver.disconnect();
      };
    }

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    updateSize();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [interactive, isActive]);

  const boxHeightClass =
    skyVariant === "standard" && !fullHeightSky
      ? "h-[min(100%,900px)]"
      : "inset-y-0";

  return (
    <>
      {skyVariant === "standard" && (
        <motion.div
          aria-hidden="true"
          style={skyStyle}
          className={`growthic-hero-sky ${fullHeightSky ? "h-full" : ""} will-change-[opacity]`}
        />
      )}
      {skyVariant === "compact" && (
        <motion.div
          aria-hidden="true"
          style={skyStyle}
          className="growthic-hero-sky-compact will-change-[opacity]"
        />
      )}
      <motion.div
        aria-hidden="true"
        style={glowStyle}
        className="growthic-dawn-glow"
      />

      {interactive ? (
        <div
          ref={containerRef}
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 pointer-events-none select-none overflow-hidden z-0 ${boxHeightClass} ${className}`}
          style={{
            opacity: 0.54,
            maskImage: fadeMask,
            WebkitMaskImage: fadeMask,
          }}
        >
          <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
      ) : (
        <motion.div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 pointer-events-none select-none z-0 ${boxHeightClass} ${
            gridStyle ? "" : opacityClassName
          } ${className}`}
          style={{
            maskImage: fadeMask,
            WebkitMaskImage: fadeMask,
            ...gridStyle,
          }}
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={patternId}
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="30"
                  x2="60"
                  y2="30"
                  stroke="rgb(0, 100, 194)"
                  strokeWidth="0.9"
                  opacity="0.135"
                />
                <line
                  x1="30"
                  y1="0"
                  x2="30"
                  y2="60"
                  stroke="rgb(0, 100, 194)"
                  strokeWidth="0.9"
                  opacity="0.135"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="1.6"
                  fill="rgb(0, 100, 194)"
                  opacity="0.28"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </motion.div>
      )}
    </>
  );
}
