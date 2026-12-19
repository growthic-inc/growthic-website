"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Magnetic from "@/components/Magnetic";

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMdUp, setIsMdUp] = useState(false);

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
              <svg
                viewBox="0 0 20 20"
                width="20"
                height="20"
                className="w-5 h-5 fill-[#575757] shrink-0"
              >
                <path d="M 3.958 0 C 2.485 0 1.291 1.194 1.291 2.667 C 1.291 3.415 1.602 4.09 2.1 4.575 L 0 8.249 L 1.159 8.908 L 3.261 5.23 C 3.484 5.29 3.715 5.333 3.958 5.333 C 5.43 5.333 6.624 4.139 6.624 2.667 C 6.624 1.194 5.43 0 3.958 0 Z M 3.958 4 C 3.221 4 2.624 3.403 2.624 2.667 C 2.624 1.93 3.221 1.333 3.958 1.333 C 4.694 1.333 5.291 1.93 5.291 2.667 C 5.291 3.403 4.694 4 3.958 4 Z" />
                <path d="M 5.239 2 C 4.941 0.852 3.908 0 2.667 0 C 1.194 0 0 1.194 0 2.667 C 0 4.139 1.194 5.333 2.667 5.333 C 3.908 5.333 4.941 4.481 5.239 3.333 L 9.393 3.333 L 9.393 2 Z M 2.667 4 C 1.93 4 1.333 3.403 1.333 2.667 C 1.333 1.93 1.93 1.333 2.667 1.333 C 3.403 1.333 4 1.93 4 2.667 C 4 3.403 3.403 4 2.667 4 Z" />
                <path d="M 3.958 3.575 C 3.715 3.575 3.484 3.618 3.261 3.679 L 1.159 0 L 0 0.66 L 2.1 4.333 C 1.602 4.818 1.291 5.492 1.291 6.242 C 1.291 7.714 2.485 8.908 3.958 8.908 C 5.43 8.908 6.624 7.714 6.624 6.242 C 6.624 4.769 5.43 3.575 3.958 3.575 Z M 3.958 7.575 C 3.221 7.575 2.624 6.978 2.624 6.242 C 2.624 5.505 3.221 4.908 3.958 4.908 C 4.694 4.908 5.291 5.505 5.291 6.242 C 5.291 6.978 4.694 7.575 3.958 7.575 Z" />
              </svg>
              <span className="text-[14px] font-medium text-[#575757] tracking-tight">Why choose us</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-[44px] font-medium tracking-tight text-[#171717] leading-[1.12] font-geist">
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
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#1a46ef] text-white text-[15px] font-medium hover:bg-[#0038e0] transition-colors shadow-sm block"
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
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 z-0"
            >
              <img
                src="https://framerusercontent.com/images/4NcnUGG4BB5O8cBgIYTKohgvTQ.png"
                alt="Authority Engine background"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Overlay shader/silk glow texture with animated shimmer */}
            <motion.div
              animate={{ opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 z-0 mix-blend-screen bg-cover bg-center pointer-events-none"
              style={{
                backgroundImage: `url('https://framerusercontent.com/images/ObhIprFHo9UeHmUzfXBJphCY.png')`,
              }}
            />

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-2xl font-normal font-sora text-white tracking-tight">
                Authority Engine
              </h3>
              <p className="text-[14px] leading-[1.5] text-white/90 font-normal">
                Executive thought leadership and category-defining positioning that turn founder expertise into industry trust.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Distribution Flywheel */}
          <div className="relative min-h-[530px] rounded-[14px] overflow-hidden flex flex-col justify-end p-8 bg-black text-white shadow-sm border border-neutral-900">
            {/* Rotating 3D Fan / Turbine Graphic */}
            <div className="absolute -top-[190px] left-1/2 -translate-x-1/2 w-[400px] h-[442px] pointer-events-none z-0">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative"
              >
                <img
                  src="https://framerusercontent.com/images/Ro5KnkmWDPEnld3hnFJ9vzXU3xY.png"
                  alt="Distribution Flywheel 3D turbine blades"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-2xl font-normal font-sora text-white tracking-tight">
                Distribution Flywheel
              </h3>
              <p className="text-[14px] leading-[1.5] text-white/90 font-normal">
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
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative"
              >
                <img
                  src="https://framerusercontent.com/images/pLuUcaj4KkrCFvFJLTXFnuPlFOo.png"
                  alt="Measurable Pipeline 3D chrome element"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="text-2xl font-normal font-sora text-[#171717] tracking-tight">
                Measurable Pipeline
              </h3>
              <p className="text-[14px] leading-[1.5] text-[#575757] font-normal">
                Full-funnel demand capture connecting attention directly to inbound inquiries, qualified leads, and brand equity.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
