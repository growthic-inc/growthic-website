"use client";

import React, { useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { CaseStudyItem } from "@/lib/types";

const NOISE_TEXTURE = "https://framerusercontent.com/images/hiGYz6grmhAHSeZuNKHEuchTGTw.png?width=2848&height=1588";

export default function CaseStudies({ items }: { items?: CaseStudyItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Exclusively use WordPress items - no fake mock cards
  const cards = useMemo(() => {
    return (items || []).slice(0, 3);
  }, [items]);

  if (cards.length === 0) return null;

  const card1 = cards[0];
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

  return (
    <section
      id="case-studies"
      ref={containerRef}
      className={hasMultiple ? "relative bg-white h-[320vh]" : "relative bg-white py-24 sm:py-32"}
    >
      {/* Pinned Viewport Container */}
      <div className={hasMultiple ? "sticky top-0 h-screen w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 overflow-hidden" : "w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 overflow-hidden"}>
        {/* Header Container */}
        <div className="w-full max-w-[1240px] text-center mb-6 sm:mb-8 shrink-0">
          <p className="text-[14px] sm:text-[15px] font-medium tracking-tight text-[#1a46ef] mb-2 uppercase">
            Proof of Execution
          </p>
          <h2
            className="text-[42px] sm:text-[56px] md:text-[68px] font-bold tracking-tight text-neutral-900 leading-none select-none"
            style={{
              background:
                "linear-gradient(180deg, #111115 0%, rgba(17,17,21,0.7) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Case Studies
          </h2>
        </div>

        {/* Center Cards Stacking Stage */}
        <div
          style={{ maxWidth: "min(1092px, calc((100vh - 170px) * 1.8615))" }}
          className="relative w-full aspect-[1264/679] shrink-0 flex items-center justify-center"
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
            <motion.div
              whileHover={{ scale: 1.012, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ backgroundColor: card1.bgColor || "#0c287a" }}
              className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
            >
              <Link href={card1.link || `/case-studies/${card1.slug}`} className="block w-full h-full relative">
                <img
                  src={card1.image}
                  alt={card1.title}
                  className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                  loading="eager"
                />
                <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold shadow">
                    {card1.title}
                  </span>
                  {card1.metrics && (
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0c287a] text-xs font-bold shadow">
                      {card1.metrics}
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
                <motion.div
                  whileHover={{ scale: 1.012, y: -4 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ backgroundColor: card2.bgColor || "#244712" }}
                  className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
                >
                  <Link href={card2.link || `/case-studies/${card2.slug}`} className="block w-full h-full relative">
                    <img
                      src={card2.image}
                      alt={card2.title}
                      className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                      loading="eager"
                    />
                    <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2">
                      <span className="px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold shadow">
                        {card2.title}
                      </span>
                      {card2.metrics && (
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#244712] text-xs font-bold shadow">
                          {card2.metrics}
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
              <motion.div
                whileHover={{ scale: 1.012, y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ backgroundColor: card3.bgColor || "#381e12" }}
                className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
              >
                <Link href={card3.link || `/case-studies/${card3.slug}`} className="block w-full h-full relative">
                  <img
                    src={card3.image}
                    alt={card3.title}
                    className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />
                  <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold shadow">
                      {card3.title}
                    </span>
                    {card3.metrics && (
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#381e12] text-xs font-bold shadow">
                        {card3.metrics}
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
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
