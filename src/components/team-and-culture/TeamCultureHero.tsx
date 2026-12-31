"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroBackground from "@/components/ui/HeroBackground";
import { useAnimationActive } from "@/hooks/useAnimationActive";
import type { GalleryImageItem } from "@/lib/wordpress";

interface CollageCard {
  id: string;
  src: string;
  alt: string;
  /** Desktop percentage center coordinates within hero canvas */
  leftPct: number;
  topPct: number;
  /** Base desktop card dimensions at ~1440px viewport width */
  width: number;
  height: number;
  /** Depth factor: drives idle float amplitude, parallax multiplier, and layering */
  depth: number;
  zIndex: number;
  floatPhase: number;
}

const COLLAGE_CARDS: CollageCard[] = [
  {
    id: "team-outdoor",
    src: "/images/about/press/team-outdoor.jpg",
    alt: "Growthic team offsite portrait",
    leftPct: 11,
    topPct: 22,
    width: 248,
    height: 172,
    depth: 1.0,
    zIndex: 14,
    floatPhase: 0.2,
  },
  {
    id: "team-moment-1",
    src: "/images/career/team-moment-1.jpg",
    alt: "Growthic collaborative work session",
    leftPct: 88,
    topPct: 22,
    width: 244,
    height: 170,
    depth: 0.92,
    zIndex: 12,
    floatPhase: 1.4,
  },
  {
    id: "gallery-2",
    src: "/images/about/gallery-2.png",
    alt: "Growthic creative sprint",
    leftPct: 65,
    topPct: 15,
    width: 150,
    height: 104,
    depth: 0.45,
    zIndex: 6,
    floatPhase: 2.5,
  },
  {
    id: "gallery-1",
    src: "/images/about/gallery-1.png",
    alt: "Growthic culture moment",
    leftPct: 9,
    topPct: 53,
    width: 156,
    height: 108,
    depth: 0.52,
    zIndex: 7,
    floatPhase: 3.7,
  },
  {
    id: "awards-stage",
    src: "/images/about/press/awards-stage.jpg",
    alt: "Growthic leadership receiving industry recognition",
    leftPct: 91,
    topPct: 53,
    width: 162,
    height: 112,
    depth: 0.56,
    zIndex: 8,
    floatPhase: 4.8,
  },
  {
    id: "gallery-4",
    src: "/images/about/gallery-4.png",
    alt: "Growthic team at IMC",
    leftPct: 17,
    topPct: 80,
    width: 212,
    height: 148,
    depth: 0.78,
    zIndex: 10,
    floatPhase: 1.9,
  },
  {
    id: "team-celebration",
    src: "/images/about/press/team-celebration.jpg",
    alt: "Growthic team celebration",
    leftPct: 44,
    topPct: 84,
    width: 170,
    height: 118,
    depth: 0.64,
    zIndex: 9,
    floatPhase: 5.4,
  },
  {
    id: "team-group",
    src: "/images/team-and-culture/team-group.png",
    alt: "Growthic collective team photo",
    leftPct: 75,
    topPct: 81,
    width: 252,
    height: 176,
    depth: 0.98,
    zIndex: 14,
    floatPhase: 3.1,
  },
];

interface RoleCursor {
  id: string;
  label: string;
  color: string;
  leftPct: number;
  topPct: number;
  phase: number;
}

const ROLE_CURSORS: RoleCursor[] = [
  {
    id: "writers",
    label: "Writers",
    color: "#2E5EF0",
    leftPct: 23,
    topPct: 62,
    phase: 0.4,
  },
  {
    id: "designers",
    label: "Designers",
    color: "#2E5EF0",
    leftPct: 77,
    topPct: 61,
    phase: 2.9,
  },
];

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function CursorBadge({ cursor }: { cursor: RoleCursor }) {
  return (
    <div className="inline-flex items-start gap-0.5 select-none pointer-events-none">
      <svg
        width="16"
        height="18"
        viewBox="0 0 16 18"
        fill="none"
        className="-mt-3 -mr-0.5 shrink-0 drop-shadow-[0_2px_6px_rgba(17,24,39,0.2)]"
      >
        <path
          d="M1.5 1.5L6.2 15.2L8.7 9.8L14.3 7.6L1.5 1.5Z"
          fill={cursor.color}
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="px-2.5 py-1 rounded-pill text-[11px] font-medium tracking-wide text-white shadow-brand"
        style={{ backgroundColor: cursor.color }}
      >
        {cursor.label}
      </span>
    </div>
  );
}

/**
 * Spatial Canvas Collage hero for /team-and-culture:
 * Crisp unblurred floating photo cards (zero numbering overlays),
 * 2.5D inverse mouse parallax, subtle organic idle float,
 * scroll-driven radial fly-out, and elevated shadow on hover.
 */
export default function TeamCultureHero({
  galleryImages,
}: {
  galleryImages?: GalleryImageItem[];
}) {
  const cards = useMemo(() => {
    if (!galleryImages || galleryImages.length === 0) {
      return COLLAGE_CARDS;
    }
    return COLLAGE_CARDS.map((slot, idx) => {
      const wpImg = galleryImages[idx % galleryImages.length];
      return {
        ...slot,
        id: `${slot.id}-${wpImg.id || idx}`,
        src: wpImg.url,
        alt: wpImg.alt || slot.alt,
      };
    });
  }, [galleryImages]);
  const sectionRef = useRef<HTMLElement>(null);
  const { isActive, reducedMotion } = useAnimationActive(sectionRef);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(0);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [stageScale, setStageScale] = useState(1);

  const pointerRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scaleW = clamp(w / 1400, 0.58, 1.05);
      const scaleH = clamp(h / 900, 0.68, 1.05);
      setStageScale(Math.min(scaleW, scaleH));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      lastFrameRef.current = 0;
      cardWrapperRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "translate3d(-50%, -50%, 0)";
        el.style.opacity = "1";
      });
      cursorRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "translate3d(-50%, -50%, 0)";
        el.style.opacity = "1";
      });
      return;
    }

    if (!isActive) {
      lastFrameRef.current = 0;
      return;
    }

    let rafId = 0;

    const animate = (now: number) => {
      if (lastFrameRef.current > 0) {
        const dt = Math.min(0.05, Math.max(0, (now - lastFrameRef.current) / 1000));
        elapsedRef.current += dt;
      }
      lastFrameRef.current = now;

      const t = elapsedRef.current;
      const ptr = pointerRef.current;

      // Smooth pointer parallax tracking
      ptr.currentX += (ptr.targetX - ptr.currentX) * 0.08;
      ptr.currentY += (ptr.targetY - ptr.currentY) * 0.08;

      const sectionEl = sectionRef.current;
      const sectionH = sectionEl?.offsetHeight || 880;
      const scrollProgress = clamp(window.scrollY / (sectionH * 0.68), 0, 1);

      // Update floating photo cards
      COLLAGE_CARDS.forEach((card, idx) => {
        const el = cardWrapperRefs.current[idx];
        if (!el) return;

        // Subtle organic vertical bob
        const idleY = Math.sin(t * 1.15 + card.floatPhase) * (3.5 + card.depth * 2.5);

        // 2.5D inverse mouse parallax scaled by card depth
        const parallaxX = -ptr.currentX * 22 * card.depth;
        const parallaxY = -ptr.currentY * 16 * card.depth;

        // Radial scroll Z-axis fly-out (pure translation, scale & fade — zero blur)
        const dirX = card.leftPct - 50;
        const dirY = card.topPct - 42;
        const flyX = dirX * scrollProgress * 11;
        const flyY = dirY * scrollProgress * 8.5;
        const flyScale = 1 + scrollProgress * 0.55;
        const opacity = clamp(1 - scrollProgress * 1.2, 0, 1);

        el.style.transform = `translate3d(calc(-50% + ${(parallaxX + flyX).toFixed(2)}px), calc(-50% + ${(parallaxY + idleY + flyY).toFixed(2)}px), 0) scale(${flyScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      });

      // Update multiplayer role cursor badges
      ROLE_CURSORS.forEach((cursor, idx) => {
        const el = cursorRefs.current[idx];
        if (!el) return;

        const driftX = Math.sin(t * 0.85 + cursor.phase) * 14;
        const driftY = Math.cos(t * 1.05 + cursor.phase * 1.3) * 8;
        const parallaxX = -ptr.currentX * 12;
        const parallaxY = -ptr.currentY * 9;
        const opacity = clamp(1 - scrollProgress * 1.6, 0, 1);

        el.style.transform = `translate3d(calc(-50% + ${(driftX + parallaxX).toFixed(2)}px), calc(-50% + ${(driftY + parallaxY).toFixed(2)}px), 0)`;
        el.style.opacity = opacity.toFixed(3);
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      lastFrameRef.current = 0;
    };
  }, [isActive, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.targetX = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    pointerRef.current.targetY = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full min-h-[100svh] overflow-hidden bg-surface"
    >
      {/* Shared Light-Blue Sky & Blueprint Grid */}
      <HeroBackground skyVariant="standard" />

      {/* Unified Hero Headline (single H1 across desktop & mobile viewports) */}
      <div className="relative z-30 w-full max-w-4xl mx-auto px-5 pt-32 sm:pt-40 lg:pt-44 text-center xl:tall:max-w-[800px] xl:tall:px-4 xl:tall:pt-0 xl:tall:mx-0 xl:tall:absolute xl:tall:left-1/2 xl:tall:top-[47%] xl:tall:-translate-x-1/2 xl:tall:-translate-y-1/2 xl:tall:pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-style-h1 text-balance"
        >
          We are an unconventional collective of writers, designers, and
          strategists united by craft and{" "}
          <span className="text-hero-accent">extreme ownership</span>
        </motion.h1>

        <div className="mt-4 flex xl:tall:hidden items-center justify-center gap-4">
          {ROLE_CURSORS.map((cursor) => (
            <CursorBadge key={cursor.id} cursor={cursor} />
          ))}
        </div>
      </div>

      {/* Desktop (xl + tall, where the headline has room between the cards): Interactive Spatial Canvas Collage filling the full first screen */}
      <div className="hidden xl:tall:block relative w-full h-[100svh] min-h-[760px]">
        {/* Scattered Crisp Photo Cards (No Blur, No Numbers, Elevated on Hover) */}
        {cards.map((card, idx) => {
          const isHovered = hoveredId === card.id;
          const cardWidth = Math.round(card.width * stageScale);
          const cardHeight = Math.round(card.height * stageScale);

          return (
            <div
              key={card.id}
              ref={(el) => {
                cardWrapperRefs.current[idx] = el;
              }}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="absolute will-change-transform cursor-pointer"
              style={{
                left: `${card.leftPct}%`,
                top: `${card.topPct}%`,
                width: cardWidth,
                height: cardHeight,
                zIndex: isHovered ? 50 : card.zIndex,
                transform: "translate3d(-50%, -50%, 0)",
              }}
            >
              <div
                className={`relative w-full h-full rounded-[12px] overflow-hidden bg-white border transition-all duration-300 ease-out ${
                  isHovered
                    ? "-translate-y-1.5 scale-[1.06] border-[#2E5EF0]/25 shadow-[0_26px_54px_-12px_rgba(26,70,239,0.28),0_8px_20px_-6px_rgba(17,24,39,0.14)]"
                    : "border-black/[0.06] shadow-[0_12px_28px_-10px_rgba(17,24,39,0.18)]"
                }`}
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="320px"
                  draggable={false}
                  className="object-cover select-none pointer-events-none"
                />
              </div>
            </div>
          );
        })}

        {/* Subtle Drifting Role Cursor Pills */}
        {ROLE_CURSORS.map((cursor, idx) => (
          <div
            key={cursor.id}
            ref={(el) => {
              cursorRefs.current[idx] = el;
            }}
            className="absolute z-40 will-change-transform pointer-events-none"
            style={{
              left: `${cursor.leftPct}%`,
              top: `${cursor.topPct}%`,
              transform: "translate3d(-50%, -50%, 0)",
            }}
          >
            <CursorBadge cursor={cursor} />
          </div>
        ))}
      </div>

      {/* Smaller screens: Clean Floating Grid below shared Headline */}
      <div className="xl:tall:hidden relative z-10 px-5 pt-8 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 md:gap-5 max-w-[440px] md:max-w-4xl mx-auto">
          {cards.slice(0, 6).map((card, i) => (
            <div
              key={card.id}
              className={`relative rounded-[12px] overflow-hidden bg-white border border-black/[0.06] shadow-[0_10px_24px_-8px_rgba(17,24,39,0.16)] aspect-[1.44] transition-all duration-300 active:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(26,70,239,0.24)] ${
                i % 2 === 1 ? "translate-y-3" : ""
              }`}
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 48vw, 30vw"
                draggable={false}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
