"use client";

import React, { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Combined Career culture image set including the new team & onboarding images
const careerHeroImages = [
  "/images/career/team-moment-1.jpg",
  "/images/career/onboarding-4.png",
  "/images/career/team-moment-2.jpg",
  "/images/career/onboarding-2.png",
  "https://framerusercontent.com/images/nnE1P2fZhh6ih0P0NZSx5g3QSGc.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/tjmwpBO6hxnvGMgdwl5nfOkh0.jpg?width=1000&height=1498",
  "https://framerusercontent.com/images/dLvRZta569u1jdv5oyEG6TkGc.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/QoDpEdcXl1a84eHPrVkBtnPE.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/QdrHgLgia2MbIx5g48BR90F9LPY.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/N50wEhrokghLB5YTTXJzVI8lYKI.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/o8ONw6OwXa77Uq96rEahrojqek.jpg?width=1000&height=1500",
  "https://framerusercontent.com/images/VX3qQtLozj4PUti7hmgRnQKDx4.jpg?width=1000&height=1258",
  "https://framerusercontent.com/images/B1iXVXfwBlZ7aUe4w3M6B5sE8.jpg?width=1000&height=1500",
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  image: string;
  rotation: number;
  scale: number;
}

// Refined Smooth Image Trail Settings:
// - Image Scale: 126 (compact square card in 120–130 range)
// - Square 1:1 aspect ratio (126px width × 126px height)
// - Corner radius: 8px
// - Completely borderless outline
// - Deliberate Trail Spacing: 208px (prevents clumping / overlapping)
// - Lifecycle: SPAWN → FULLY VISIBLE & SHARP → SMOOTH OPACITY FADE → GONE
// - Max Images: 12
const CARD_SIZE = 126;
const CORNER_RADIUS = 8;
const TRAIL_SPACING = 208;
const MAX_TRAIL_IMAGES = 12;
const LIFETIME_MS = 460; // stable duration: remains sharp and fully visible before smooth fade

export default function CareerHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [trailItems, setTrailItems] = useState<TrailItem[]>([]);
  const lastSpawnPosRef = useRef<{ x: number; y: number } | null>(null);
  const imageIndexRef = useRef(0);
  const counterRef = useRef(0);

  // Spawn an image sticker along the cursor path
  const spawnSticker = useCallback(
    (spawnX: number, spawnY: number) => {
      const nextImg =
        careerHeroImages[imageIndexRef.current % careerHeroImages.length];
      imageIndexRef.current =
        (imageIndexRef.current + 1) % careerHeroImages.length;

      // Controlled subtle rotation (-7° to +7°)
      const rotation = (Math.random() * 2 - 1) * 7;
      // Controlled subtle scale variation (0.96 to 1.04)
      const scale = 1 + (Math.random() * 2 - 1) * 0.04;

      const newItem: TrailItem = {
        id: counterRef.current++,
        x: spawnX,
        y: spawnY,
        image: nextImg,
        rotation,
        scale,
      };

      setTrailItems((prev) => {
        const updated = [...prev, newItem];
        if (updated.length > MAX_TRAIL_IMAGES) {
          return updated.slice(updated.length - MAX_TRAIL_IMAGES);
        }
        return updated;
      });

      // Each image exits independently based on its own lifetime:
      // stays fully visible & sharp -> smooth opacity fade-out
      setTimeout(() => {
        setTrailItems((prev) => prev.filter((item) => item.id !== newItem.id));
      }, LIFETIME_MS);
    },
    []
  );

  // Cursor movement handler maintaining strict ~208px spacing between images
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      if (!lastSpawnPosRef.current) {
        lastSpawnPosRef.current = { x: currentX, y: currentY };
        spawnSticker(currentX, currentY);
        return;
      }

      const dx = currentX - lastSpawnPosRef.current.x;
      const dy = currentY - lastSpawnPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      // Strict Trail Spacing: only spawn once cursor has moved 208px
      if (dist >= TRAIL_SPACING) {
        lastSpawnPosRef.current = { x: currentX, y: currentY };
        spawnSticker(currentX, currentY);
      }
    },
    [spawnSticker]
  );

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-32 sm:pt-40 pb-20 overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(180deg, #aee8ff 0%, #b8e7ff 18%, #c6e8ff 42%, #d6eeff 68%, #eef7ff 88%, #ffffff 100%)",
      }}
    >
      {/* Blueprint Grid & Atmospheric Dot Pattern matching About & Blog pages */}
      <div className="absolute inset-0 pointer-events-none opacity-40 select-none z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="career-hero-grid"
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
                strokeWidth="0.8"
                opacity="0.10"
              />
              <line
                x1="30"
                y1="0"
                x2="30"
                y2="60"
                stroke="rgb(0, 100, 194)"
                strokeWidth="0.8"
                opacity="0.10"
              />
              <circle
                cx="30"
                cy="30"
                r="1.5"
                fill="rgb(0, 100, 194)"
                opacity="0.22"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#career-hero-grid)" />
        </svg>
      </div>

      {/* Smooth Image Trail Overlay Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
        <AnimatePresence>
          {trailItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: item.scale * 0.94,
                rotate: item.rotation,
              }}
              animate={{
                opacity: 1,
                scale: item.scale,
                rotate: item.rotation,
                transition: {
                  type: "spring",
                  stiffness: 420,
                  damping: 26,
                  mass: 0.3,
                },
              }}
              exit={{
                opacity: 0,
                transition: {
                  duration: 0.44,
                  ease: [0.35, 0, 0.25, 1], // smooth, steady opacity reduction: no sudden drop, no pop
                },
              }}
              style={{
                position: "absolute",
                left: item.x - CARD_SIZE / 2,
                top: item.y - CARD_SIZE / 2,
                width: `${CARD_SIZE}px`,
                height: `${CARD_SIZE}px`,
                aspectRatio: "1 / 1",
                borderRadius: `${CORNER_RADIUS}px`,
                overflow: "hidden",
                border: "none",
                outline: "none",
                pointerEvents: "none",
                boxShadow:
                  "0 12px 28px -4px rgba(0, 0, 0, 0.18), 0 4px 10px -2px rgba(0, 0, 0, 0.08)",
                willChange: "opacity",
              }}
            >
              <img
                src={item.image}
                alt="Growthic culture"
                className="w-full h-full object-cover object-center select-none pointer-events-none"
                style={{
                  width: "100%",
                  height: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: `${CORNER_RADIUS}px`,
                  display: "block",
                  border: "none",
                }}
                draggable={false}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Content Area: Static Clean Typography */}
      <div className="relative z-10 max-w-[1000px] mx-auto flex flex-col items-center">
        {/* Headline */}
        <h1 className="text-[42px] sm:text-[64px] lg:text-[72px] font-bold tracking-tight leading-[1.1] max-w-4xl text-center text-[#040404]">
          <span>Join the creative tribe</span>
          <br />
          <span className="font-sans font-bold text-black">at </span>
          <span className="font-inria italic font-bold text-[#2200ff]">Growthic</span>
        </h1>

        {/* Subtitle */}
        <p className="text-[18px] sm:text-[24px] lg:text-[28px] font-medium text-[#444444] mt-6 sm:mt-8 max-w-2xl leading-relaxed">
          Build category leaders alongside high-agency writers, designers, and growth strategists.
        </p>

        {/* Quick jump to openings button */}
        <div className="mt-10 sm:mt-12 flex items-center gap-4 z-20 pointer-events-auto">
          <a
            href="#current-openings"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2E5EF0] hover:bg-[#204ad0] text-white font-medium text-[15px] sm:text-[16px] shadow-[0_4px_20px_rgba(46,94,240,0.25)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Openings
          </a>
          <a
            href="#culture"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#222222] border border-black/10 font-medium text-[15px] sm:text-[16px] backdrop-blur-sm transition-all duration-200 hover:border-black/20"
          >
            Our Culture
          </a>
        </div>
      </div>
    </section>
  );
}
