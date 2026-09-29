"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

interface CaseStudyItem {
  id: string;
  title: string;
  image: string;
  link: string;
  bgColor: string;
}

const caseStudiesData: CaseStudyItem[] = [
  {
    id: "stim",
    title: "STIM",
    image: "https://framerusercontent.com/images/l3Izv6WZLn9zodZjq0rIFfkkZA.png?width=1264&height=679",
    link: "/services",
    bgColor: "#0c287a",
  },
  {
    id: "crystal",
    title: "CRYSTAL",
    image: "https://framerusercontent.com/images/FPw6RLkNIufGSHAl0mHWDmHkg.png?width=1264&height=679",
    link: "/services",
    bgColor: "#244712",
  },
  {
    id: "init",
    title: "INIT",
    image: "https://framerusercontent.com/images/cI1qWOyaYaQqH9R3P41ahyWJwo.png?width=1264&height=679",
    link: "/services",
    bgColor: "#381e12",
  },
];

const NOISE_TEXTURE = "https://framerusercontent.com/images/hiGYz6grmhAHSeZuNKHEuchTGTw.png?width=2848&height=1588";

export default function CaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track overall scroll progress through the runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // PHASE 1: Card 1 tilts & scales down as Card 2 arrives
  const card1Rotate = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], [0, 0, -3.2, -3.2]);
  const card1Scale = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], [1, 1, 0.94, 0.94]);

  // PHASE 2: Card 2 glides up from below (130% -> 0%) between 0.15 and 0.45
  // Completely hidden (opacity: 0) until it starts entering
  const card2Y = useTransform(scrollYProgress, [0, 0.15, 0.45, 1], ["130%", "130%", "0%", "0%"]);
  const card2Opacity = useTransform(scrollYProgress, [0, 0.14, 0.20, 1], [0, 0, 1, 1]);
  // Tilts & scales down as Card 3 arrives between 0.52 and 0.82
  const card2Rotate = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], [0, 0, 2.5, 2.5]);
  const card2Scale = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], [1, 1, 0.95, 0.95]);

  // PHASE 3: Card 3 glides up from below (130% -> 0%) between 0.52 and 0.82
  // Completely hidden (opacity: 0) until it starts entering
  const card3Y = useTransform(scrollYProgress, [0, 0.52, 0.82, 1], ["130%", "130%", "0%", "0%"]);
  const card3Opacity = useTransform(scrollYProgress, [0, 0.51, 0.57, 1], [0, 0, 1, 1]);

  return (
    <section
      id="case-studies"
      ref={containerRef}
      className="relative bg-white h-[320vh]"
    >
      {/* Pinned Viewport Container: Locks to screen so cards stack cleanly without premature unpinning */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Header Container */}
        <div className="text-center relative z-0 mb-[-25px] sm:mb-[-45px] shrink-0 pointer-events-none select-none">
          {/* Subtitle "Our Recent Work" */}
          <p className="text-[18px] sm:text-[22px] md:text-[24px] font-normal text-[#5c5c5c] tracking-[-0.14px] leading-tight mb-2 font-sans">
            Our Recent Work
          </p>

          {/* Giant Watermark Headline "Case Study" */}
          <h2
            className="text-[60px] sm:text-[100px] md:text-[150px] lg:text-[185px] font-bold tracking-tight leading-[0.88] text-center"
            style={{
              fontFamily: "var(--font-sora), sans-serif",
              backgroundImage:
                "linear-gradient(180deg, rgba(20, 20, 20, 0.28) 0%, rgba(20, 20, 20, 0.08) 55%, rgba(0, 0, 0, 0) 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
            }}
          >
            Case Study
          </h2>
        </div>

        {/* Center Cards Stacking Stage: Strict 1264/679 aspect ratio scaled responsively to viewport height so content is never cropped */}
        <div
          style={{ maxWidth: "min(1092px, calc((100vh - 170px) * 1.8615))" }}
          className="relative w-full aspect-[1264/679] shrink-0 flex items-center justify-center"
        >
          {/* CARD 1: STIM (Solid opaque card, base of stack) */}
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
              style={{ backgroundColor: caseStudiesData[0].bgColor }}
              className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
            >
              <Link href="/services" className="block w-full h-full relative">
                <img
                  src={caseStudiesData[0].image}
                  alt="STIM Case Study"
                  className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-overlay bg-cover bg-center"
                  style={{ backgroundImage: `url('${NOISE_TEXTURE}')` }}
                />
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.08]" />
              </Link>
            </motion.div>
          </motion.div>

          {/* CARD 2: CRYSTAL (100% Opaque, physically slides over Card 1) */}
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
                style={{ backgroundColor: caseStudiesData[1].bgColor }}
                className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
              >
                <Link href="/services" className="block w-full h-full relative">
                  <img
                    src={caseStudiesData[1].image}
                    alt="CRYSTAL Case Study"
                    className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-overlay bg-cover bg-center"
                    style={{ backgroundImage: `url('${NOISE_TEXTURE}')` }}
                  />
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.08]" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CARD 3: INIT (100% Opaque, physically slides over Card 2, stays in center) */}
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
              style={{ backgroundColor: caseStudiesData[2].bgColor }}
              className="w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer border border-black/10 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-300"
            >
              <Link href="/services" className="block w-full h-full relative">
                <img
                  src={caseStudiesData[2].image}
                  alt="INIT Case Study"
                  className="w-full h-full object-contain block transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-overlay bg-cover bg-center"
                  style={{ backgroundImage: `url('${NOISE_TEXTURE}')` }}
                />
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.08]" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
