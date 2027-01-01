"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useAnimationActive } from "@/hooks/useAnimationActive";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Magnetic from "@/components/Magnetic";
import GrowthicNodeIcon from "@/components/ui/GrowthicNodeIcon";

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMdUp, setIsMdUp] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isActive } = useAnimationActive(sectionRef);
  const loopActive = !prefersReducedMotion && isActive;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Track scroll position across the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 28,
    stiffness: 110,
    mass: 0.6,
  });

  // Vertical rise animation for cards as user scrolls down
  // Disabled horizontal spread on mobile (<768px) where cards are stacked 1-per-row
  const cardsY = useTransform(smoothProgress, [0, 1], [120, 0]);
  const cardsOpacity = useTransform(smoothProgress, [0, 0.3, 1], [0.25, 0.85, 1]);

  // Desktop 3-column converge animation: Card 1 shifts in from x: 380 -> 0; Card 3 shifts in from x: -380 -> 0
  const card1X = useTransform(smoothProgress, [0.1, 0.95], [isMdUp ? 380 : 0, 0]);
  const card3X = useTransform(smoothProgress, [0.1, 0.95], [isMdUp ? -380 : 0, 0]);

  return (
    <section id="why-choose-us-section" ref={sectionRef} className="relative bg-white pt-24 pb-36 overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Header row: Badge + Title on Left, Learn More button on Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="space-y-4 max-w-[530px]">
            {/* Category Badge with Network / 3-node icon */}
            <div className="flex items-center gap-2 text-[#575757]">
              <GrowthicNodeIcon className="w-5 h-5 fill-[#575757] shrink-0" />
              <span className="text-[16px] font-medium text-[#575757] tracking-tight">Why choose us</span>
            </div>

            {/* Headline */}
            <h2 className="text-[38px] sm:text-[50px] font-medium tracking-tight text-[#171717] leading-[1.12] font-geist">
              Content + Systems = <br />
              Predictable{" "}
              <span className="font-inria italic font-bold text-[#2700ff]">
                Scale
              </span>
            </h2>
          </div>

          {/* Learn More Button */}
          <div className="shrink-0 pb-1">
            <Magnetic strength={0.3}>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#1a46ef] text-white text-[16.5px] font-medium hover:bg-[#0038e0] transition-colors shadow-sm block"
              >
                Learn More
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* 3 Animated Fact Cards Container */}
        <motion.div
          style={{ y: cardsY, opacity: cardsOpacity }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {/* Card 1: Authority Engine */}
          <motion.div
            style={{ x: card1X }}
            className="relative min-h-[530px] rounded-[14px] overflow-hidden flex flex-col justify-end p-8 bg-[#0b0c26] text-white shadow-sm border border-neutral-800/60 group"
          >
            {/* Background silk gradient image with subtle breathing scale effect */}
            <motion.div
              animate={!loopActive ? undefined : { scale: [1, 1.04, 1] }}
              transition={
                !loopActive
                  ? undefined
                  : { duration: 10, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute inset-0 z-0"
            >
              <Image
                src="/images/home/why-authority-bg.png"
                alt="Authority Engine background"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </motion.div>

            {/* Overlay shader/silk glow texture with animated shimmer */}
            <motion.div
              animate={!loopActive ? undefined : { opacity: [0.35, 0.65, 0.35] }}
              transition={
                !loopActive
                  ? undefined
                  : { duration: 7, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute inset-0 z-0 mix-blend-screen bg-cover bg-center pointer-events-none"
              style={{
                backgroundImage: `url('/images/home/why-authority-glow.png')`,
              }}
            />

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-[26px] sm:text-[28px] font-normal font-sora text-white tracking-tight">
                Authority Engine
              </h3>
              <p className="text-[16px] leading-[1.55] text-white/90 font-normal">
                Executive thought leadership and category-defining positioning that turn founder expertise into industry trust.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Distribution Flywheel */}
          <div className="relative min-h-[530px] rounded-[14px] overflow-hidden flex flex-col justify-end p-8 bg-black text-white shadow-sm border border-neutral-900">
            {/* Rotating 3D Fan / Turbine Graphic */}
            <div className="absolute -top-[190px] left-1/2 -translate-x-1/2 w-[400px] h-[442px] pointer-events-none z-0">
              <motion.div
                animate={!loopActive ? undefined : { rotate: 360 }}
                transition={
                  !loopActive
                    ? undefined
                    : { duration: 16, repeat: Infinity, ease: "linear" }
                }
                className="w-full h-full relative"
              >
                <Image
                  src="/images/home/why-turbine.png"
                  alt="Distribution Flywheel 3D turbine blades"
                  fill
                  sizes="400px"
                  className="object-contain"
                />
              </motion.div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-[26px] sm:text-[28px] font-normal font-sora text-white tracking-tight">
                Distribution Flywheel
              </h3>
              <p className="text-[16px] leading-[1.55] text-white/90 font-normal">
                Repurposing frameworks turning single insights into dozens of high-performing video clips, visual decks, and newsletters.
              </p>
            </div>
          </div>

          {/* Card 3: Measurable Pipeline */}
          <motion.div
            style={{ x: card3X }}
            className="relative min-h-[530px] rounded-[14px] overflow-hidden flex flex-col justify-end p-8 bg-white text-[#171717] shadow-sm border border-[#e5e5e5]"
          >
            {/* Rotating 3D Chrome Curved Loop */}
            <div className="absolute -top-[140px] -right-[90px] w-[345px] h-[348px] pointer-events-none z-0">
              <motion.div
                animate={!loopActive ? undefined : { rotate: -360 }}
                transition={
                  !loopActive
                    ? undefined
                    : { duration: 16, repeat: Infinity, ease: "linear" }
                }
                className="w-full h-full relative"
              >
                <Image
                  src="/images/home/why-pipeline-loop.png"
                  alt="Measurable Pipeline 3D chrome element"
                  fill
                  sizes="345px"
                  className="object-contain"
                />
              </motion.div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-[26px] sm:text-[28px] font-normal font-sora text-[#171717] tracking-tight">
                Measurable Pipeline
              </h3>
              <p className="text-[16px] leading-[1.55] text-[#575757] font-normal">
                Full-funnel demand capture connecting attention directly to inbound inquiries, qualified leads, and brand equity.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
