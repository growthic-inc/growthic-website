"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const cultureCards = [
  {
    id: 0,
    title: (
      <>
        We’re Fast,
        <br />
        Not Furious
      </>
    ),
    description:
      "We move quickly, but with empathy, not at the cost of people or quality.",
  },
  {
    id: 1,
    title: (
      <>
        We’re Fast,
        <br />
        Not Furious
      </>
    ),
    description:
      "We move quickly, but with empathy, not at the cost of people or quality.",
  },
  {
    id: 2,
    title: (
      <>
        We’re Fast,
        <br />
        Not Furious
      </>
    ),
    description:
      "We move quickly, but with empathy, not at the cost of people or quality.",
  },
  {
    id: 3,
    title: (
      <>
        We’re Fast,
        <br />
        Not Furious
      </>
    ),
    description:
      "We move quickly, but with empathy, not at the cost of people or quality.",
  },
];

export default function CareerCulture() {
  const runwayRef = useRef<HTMLElement>(null);

  // Single shared scroll progress controlling all cards across the Culture section
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Overdamped smooth spring directly driven by scroll progress with zero bounce
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 38,
    stiffness: 280,
    mass: 0.1,
  });

  const TRAVEL = 240;

  // Shared continuous scroll timeline:
  // Card 1 (idx 0): Anchor card, resting at 0
  const card0Y = useTransform(smoothProgress, () => 0);

  // Card 2 (idx 1): Moves upward from 240px into position [0.00 -> 0.40]
  const card1Y = useTransform(
    smoothProgress,
    [0.0, 0.18, 0.32, 0.4],
    [TRAVEL, 84, 19, 0]
  );

  // Card 3 (idx 2): Begins upward movement at 0.22 (before Card 2 stops) into position by 0.62
  const card2Y = useTransform(
    smoothProgress,
    [0.22, 0.4, 0.54, 0.62],
    [TRAVEL, 84, 19, 0]
  );

  // Card 4 (idx 3): Begins upward movement at 0.44 (before Card 3 stops) into position by 0.84
  const card3Y = useTransform(
    smoothProgress,
    [0.44, 0.62, 0.76, 0.84],
    [TRAVEL, 84, 19, 0]
  );

  const cardTransforms = [
    { y: card0Y },
    { y: card1Y },
    { y: card2Y },
    { y: card3Y },
  ];

  return (
    <section
      id="culture"
      ref={runwayRef}
      className="relative w-full py-20 sm:py-28 lg:py-0 lg:h-[220vh] bg-white"
    >
      {/* Pinned Viewport on Desktop for Scroll-Driven Assembly */}
      <div className="w-full lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-visible">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Section Header */}
          <div className="text-center max-w-[800px] mx-auto mb-14 sm:mb-20">
            <h2 className="text-[36px] sm:text-[48px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15]">
              Not Your Ordinary
              <br />
              <span className="font-inria italic font-bold text-[#2E5EF0]">
                9-To-Whatever
              </span>
            </h2>
            <p className="mt-5 text-[16px] sm:text-[18px] text-[#555555] leading-relaxed max-w-[700px] mx-auto font-normal">
              Our mission is to provide tailored solutions with a focus on
              transparency, dependability, and client satisfaction.
            </p>
          </div>

          {/* Desktop 4-Column Scroll-Driven Assembly into Final Horizontal Row */}
          <div className="hidden lg:grid grid-cols-4 gap-6 items-start w-full max-w-[1140px] mx-auto">
            {cultureCards.map((card, idx) => {
              const transform = cardTransforms[idx];
              return (
                <motion.div
                  key={card.id}
                  style={{
                    y: transform.y,
                  }}
                  className="w-full"
                >
                  <div className="group bg-[#fcfdfc] border border-[rgba(27,39,43,0.14)] hover:border-[#2E5EF0]/25 rounded-[12px] p-7 sm:p-8 min-h-[285px] sm:min-h-[295px] flex flex-col justify-start shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(46,94,240,0.08)] hover:-translate-y-1 cursor-pointer">
                    {/* Quote Icon */}
                    <div className="w-10 h-10 rounded-full bg-[#1f2426] flex items-center justify-center mb-5 shadow-sm">
                      <svg
                        viewBox="0 0 23 16"
                        className="w-4 h-3 fill-white"
                        aria-hidden="true"
                      >
                        <path d="M 2.24 8.96 C 1.003 8.96 0 7.957 0 6.72 L 0 2.24 C 0 1.003 1.003 0 2.24 0 L 7.36 0 C 8.597 0 9.6 1.003 9.6 2.24 L 9.6 8 C 9.6 9.737 9.25 11.23 8.301 12.558 C 7.37 13.861 5.932 14.908 3.949 15.898 C 3.641 16.067 3.264 16.055 2.968 15.865 C 2.672 15.675 2.504 15.338 2.529 14.987 C 2.555 14.636 2.77 14.327 3.091 14.182 C 4.948 13.252 6.069 12.379 6.739 11.442 C 7.239 10.742 7.526 9.95 7.632 8.96 Z M 15.04 8.96 C 13.803 8.96 12.8 7.957 12.8 6.72 L 12.8 2.24 C 12.8 1.003 13.803 0 15.04 0 L 20.16 0 C 21.397 0 22.4 1.003 22.4 2.24 L 22.4 8 C 22.4 9.737 22.05 11.23 21.1 12.558 C 20.17 13.861 18.732 14.908 16.75 15.898 C 16.442 16.062 16.07 16.046 15.778 15.856 C 15.485 15.667 15.318 15.334 15.341 14.986 C 15.365 14.638 15.575 14.331 15.89 14.182 C 17.748 13.252 18.869 12.379 19.539 11.442 C 20.039 10.742 20.325 9.95 20.432 8.96 Z" />
                      </svg>
                    </div>

                    <h3 className="text-[20px] font-bold text-[#111111] group-hover:text-[#2E5EF0] transition-colors duration-200 leading-tight mb-3">
                      {card.title}
                    </h3>

                    <p className="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tablet / Mobile Clean Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-6 max-w-xl mx-auto">
            {cultureCards.map((card) => (
              <div
                key={card.id}
                className="group bg-[#fcfdfc] border border-[rgba(27,39,43,0.14)] hover:border-[#2E5EF0]/25 rounded-[12px] p-7 min-h-[260px] flex flex-col justify-start shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-[#1f2426] flex items-center justify-center mb-4">
                  <svg viewBox="0 0 23 16" className="w-4 h-3 fill-white" aria-hidden="true">
                    <path d="M 2.24 8.96 C 1.003 8.96 0 7.957 0 6.72 L 0 2.24 C 0 1.003 1.003 0 2.24 0 L 7.36 0 C 8.597 0 9.6 1.003 9.6 2.24 L 9.6 8 C 9.6 9.737 9.25 11.23 8.301 12.558 C 7.37 13.861 5.932 14.908 3.949 15.898 C 3.641 16.067 3.264 16.055 2.968 15.865 C 2.672 15.675 2.504 15.338 2.529 14.987 C 2.555 14.636 2.77 14.327 3.091 14.182 C 4.948 13.252 6.069 12.379 6.739 11.442 C 7.239 10.742 7.526 9.95 7.632 8.96 Z M 15.04 8.96 C 13.803 8.96 12.8 7.957 12.8 6.72 L 12.8 2.24 C 12.8 1.003 13.803 0 15.04 0 L 20.16 0 C 21.397 0 22.4 1.003 22.4 2.24 L 22.4 8 C 22.4 9.737 22.05 11.23 21.1 12.558 C 20.17 13.861 18.732 14.908 16.75 15.898 C 16.442 16.062 16.07 16.046 15.778 15.856 C 15.485 15.667 15.318 15.334 15.341 14.986 C 15.365 14.638 15.575 14.331 15.89 14.182 C 17.748 13.252 18.869 12.379 19.539 11.442 C 20.039 10.742 20.325 9.95 20.432 8.96 Z" />
                  </svg>
                </div>

                <h3 className="text-[19px] font-bold text-[#111111] group-hover:text-[#2E5EF0] transition-colors duration-200 mb-2">
                  {card.title}
                </h3>

                <p className="text-[14px] text-[#555555] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
