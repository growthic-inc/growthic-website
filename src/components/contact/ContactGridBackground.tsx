"use client";

import React, { useEffect, useRef } from "react";

interface ContactGridBackgroundProps {
  className?: string;
  spacing?: number;
  dotSize?: number;
  proximityRadius?: number;
  backgroundOpacity?: number;
  maxOpacity?: number;
  hoverDarken?: number;
  dotColor?: string; // rgb(0, 100, 194)
  skyVariant?: "standard" | "compact" | "none";
}

export default function ContactGridBackground({
  className = "",
  spacing = 60,
  dotSize = 4,
  proximityRadius = 150,
  backgroundOpacity = 0.15,
  maxOpacity = 1.0,
  hoverDarken = 0.45,
  dotColor = "0, 100, 194",
  skyVariant = "standard",
}: ContactGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse coordinates relative to container
    let mouseX = -9999;
    let mouseY = -9999;
    let isMouseActive = false;
    let animationFrameId: number | null = null;
    let needsRender = true;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      needsRender = true;
      render();
    };

    const render = () => {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const radius = dotSize / 2;
      const numCols = Math.ceil(width / spacing) + 1;
      const numRows = Math.ceil(height / spacing) + 1;

      // 1. Draw Grid Lines (strokeWidth: 1, base opacity: 0.15)
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${dotColor}, ${backgroundOpacity})`;
      ctx.beginPath();

      // Vertical lines
      for (let col = 0; col < numCols; col++) {
        const x = Math.round(col * spacing + spacing / 2) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }

      // Horizontal lines
      for (let row = 0; row < numRows; row++) {
        const y = Math.round(row * spacing + spacing / 2) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Draw Dots at intersections with dynamic cursor proximity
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
              const darkened = (op - backgroundOpacity) / (maxOpacity - backgroundOpacity);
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

      needsRender = false;
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= -proximityRadius && x <= width + proximityRadius &&
          y >= -proximityRadius && y <= height + proximityRadius) {
        mouseX = x;
        mouseY = y;
        isMouseActive = true;
      } else {
        isMouseActive = false;
      }

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(() => {
          render();
          animationFrameId = null;
        });
      }
    };

    const handlePointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
      isMouseActive = false;
      render();
    };

    // Observe size changes
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    updateSize();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [spacing, dotSize, proximityRadius, backgroundOpacity, maxOpacity, hoverDarken, dotColor]);

  return (
    <>
      {skyVariant === "standard" && (
        <div aria-hidden="true" className="growthic-hero-sky" />
      )}
      {skyVariant === "compact" && (
        <div aria-hidden="true" className="growthic-hero-sky-compact" />
      )}
      {skyVariant !== "none" && (
        <div aria-hidden="true" className="growthic-dawn-glow" />
      )}
      <div
        ref={containerRef}
        className={`absolute inset-x-0 top-0 pointer-events-none select-none overflow-hidden ${
          skyVariant === "standard" ? "h-[min(100%,900px)]" : "inset-y-0"
        } ${className}`}
        style={{
          opacity: 0.54,
          maskImage:
            "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.88) 52%, rgba(0, 0, 0, 0.34) 82%, rgba(0, 0, 0, 0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.88) 52%, rgba(0, 0, 0, 0.34) 82%, rgba(0, 0, 0, 0) 100%)",
        }}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </>
  );
}
