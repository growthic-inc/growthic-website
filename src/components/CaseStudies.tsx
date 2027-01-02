"use client";

import React, { useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { CaseStudyItem } from "@/lib/types";

const NOISE_TEXTURE = "/images/home/case-study-noise.png";

function CaseStudyStackCard({
  card,
  defaultBg,
}: {
  card: CaseStudyItem;
  defaultBg: string;
}) {
  const bg = card.bgColor || defaultBg;
  return (
    <motion.div
      whileHover={{ scale: 1.012, y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ backgroundColor: bg }}
      className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
    >
      <Link
        href={card.link || `/our-work/${card.slug}`}
        className="block w-full h-full relative"
      >
        {(card.homepageImage || card.image) && (
          <Image
            src={card.homepageImage || card.image}
            alt={card.title}
            fill
            sizes="(max-width: 768px) 95vw, 1100px"
            className="object-cover object-[center_20%] transition-transform duration-600 ease-out group-hover:scale-[1.02]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />
        <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 rounded-pill bg-black/75 backdrop-blur-md text-white text-sm font-semibold shadow">
              {card.title}
            </span>
            {card.metrics && (
              <span
                style={{ color: bg }}
                className="px-3.5 py-1.5 rounded-pill bg-white/95 backdrop-blur-md text-sm font-bold shadow"
              >
                {card.metrics}
              </span>
            )}
          </div>
          {card.category && (
            <span className="hidden sm:inline-block text-base font-medium text-white/90 drop-shadow">
              {card.category}
            </span>
          )}
        </div>
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-overlay bg-cover bg-center"
          style={{ backgroundImage: `url('${NOISE_TEXTURE}')` }}
        />
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.08]" />
      </Link>
    </motion.div>
  );
}

export default function CaseStudies({ items }: { items?: CaseStudyItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Exclusively use WordPress items - no fake mock cards
  const cards = useMemo(() => {
    return (items || []).slice(0, 3);
  }, [items]);

  const card1 = cards[0] || null;
  const card2 = cards[1] || null;
  const card3 = cards[2] || null;
  const hasMultiple = cards.length >= 2;

  // Track overall scroll progress through the runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // PHASE 1: Card 1 tilts & scales down as Card 2 arrives
  const card1Rotate = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], [0, 0, -3.2, -3.2]);
  const card1Scale = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], [1, 1, 0.94, 0.94]);

  // PHASE 2: Card 2 glides up from below (130% -> 0%) between 0.15 and 0.45
  const card2Y = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], ["130%", "130%", "0%", "0%"]);
  const card2Opacity = useTransform(scrollYProgress, [0, 0.14, 0.20, 1], [0, 0, 1, 1]);
  // Tilts & scales down as Card 3 arrives between 0.52 and 0.82
  const card2Rotate = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], [0, 0, 2.5, 2.5]);
  const card2Scale = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], [1, 1, 0.95, 0.95]);

  // PHASE 3: Card 3 glides up from below (130% -> 0%) between 0.52 and 0.82
  const card3Y = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], ["130%", "130%", "0%", "0%"]);
  const card3Opacity = useTransform(scrollYProgress, [0, 0.51, 0.57, 1], [0, 0, 1, 1]);

  if (!card1) return null;

  return (
    <section
      id="case-studies"
      ref={containerRef}
      className={hasMultiple ? "relative bg-white h-[320vh]" : "relative bg-white py-24 sm:py-32"}
    >
      {/* Pinned Viewport Container: Locks to screen so cards overlap the bottom fade of Case Study watermark */}
      <div
        className={
          hasMultiple
            ? "sticky top-0 h-screen w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 overflow-hidden"
            : "w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 overflow-hidden"
        }
      >
        {/* Header Container */}
        <div className="text-center relative z-0 mb-[-18px] sm:mb-[-38px] lg:mb-[-48px] shrink-0 pointer-events-none select-none">
          {/* Subtitle "Our Recent Work" */}
          <p className="text-lg sm:text-2xl font-normal text-ink-muted tracking-[-0.14px] leading-tight sm:leading-tight mb-2 font-sans">
            Our Recent Work
          </p>

          {/* Giant Frosted Watermark Headline "Case Study" (documented gradient sky artwork) */}
          <h2
            // eslint-disable-next-line growthic/no-raw-hex, growthic/no-arbitrary-px-text -- documented decorative sky gradient watermark artwork
            className="text-6xl sm:text-8xl lg:text-[180px] font-bold tracking-tight leading-[0.88] sm:leading-[0.88] text-center bg-gradient-to-b from-[#bfe0fb] via-[#d6ebfd]/70 to-transparent bg-clip-text text-transparent opacity-90 select-none font-sans"
          >
            Case Study
          </h2>
        </div>

        {/* Center Cards Stacking Stage */}
        <div
          style={{ maxWidth: "min(1092px, calc((100vh - 230px) * 1.8615))" }}
          className="relative z-10 w-full aspect-[1264/679] shrink-0 flex items-center justify-center"
        >
          {/* CARD 1 */}
          <motion.div
            style={{
              rotate: card1Rotate,
              scale: card1Scale,
              transformOrigin: "center center",
            }}
            className="absolute inset-0 z-10"
          >
            {/* eslint-disable-next-line growthic/no-raw-hex -- per-case-study card backdrop fallback color */}
            <CaseStudyStackCard card={card1} defaultBg="#0c287a" />
          </motion.div>

          {/* CARD 2 */}
          {card2 && (
            <motion.div
              style={{
                y: card2Y,
                opacity: card2Opacity,
                transformOrigin: "center center",
              }}
              className="absolute inset-0 z-20"
            >
              <motion.div
                style={{
                  rotate: card2Rotate,
                  scale: card2Scale,
                  transformOrigin: "center center",
                }}
                className="w-full h-full"
              >
                {/* eslint-disable-next-line growthic/no-raw-hex -- per-case-study card backdrop fallback color */}
                <CaseStudyStackCard card={card2} defaultBg="#244712" />
              </motion.div>
            </motion.div>
          )}

          {/* CARD 3 */}
          {card3 && (
            <motion.div
              style={{
                y: card3Y,
                opacity: card3Opacity,
                transformOrigin: "center center",
              }}
              className="absolute inset-0 z-30"
            >
              {/* eslint-disable-next-line growthic/no-raw-hex -- per-case-study card backdrop fallback color */}
              <CaseStudyStackCard card={card3} defaultBg="#381e12" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
