"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { demandAccelerationData, WorkflowStep } from "@/lib/services/demandAccelerationData";

function WorkflowStepColumn({
  step,
  index,
  total,
  scrollProgress,
}: {
  step: WorkflowStep;
  index: number;
  total: number;
  scrollProgress: MotionValue<number>;
}) {
  // Staggered descending starting offsets:
  // Column 1 starts highest (offset 20px, moves upward the least)
  // Column 2 starts lower (offset 80px, moves upward farther)
  // Column 3 starts lower (offset 140px, moves upward farther)
  // Column 4 starts lowest (offset 200px, moves upward the farthest)
  const startOffsets = [20, 80, 140, 200];

  // Shared scroll-progress window:
  // All four columns move concurrently into horizontal alignment at y = 0
  const y = useTransform(
    scrollProgress,
    [0.05, 0.65],
    [startOffsets[index], 0]
  );

  // Progressive fill of the blue indicator linked to timeline progression
  const stepStart = 0.05 + (index / total) * 0.55;
  const stepEnd = 0.05 + ((index + 1) / total) * 0.55;

  const barWidth = useTransform(
    scrollProgress,
    [stepStart, stepEnd],
    ["0%", `${step.percentage}%`]
  );

  // Smooth staggered opacity and color emphasis as each step activates
  const opacity = useTransform(
    scrollProgress,
    [Math.max(0, stepStart - 0.06), stepStart + 0.04],
    [0.45, 1]
  );

  const titleColor = useTransform(
    scrollProgress,
    [Math.max(0, stepStart - 0.05), stepStart + 0.04],
    ["#52525b", "#111111"]
  );

  return (
    <div className="relative flex-1 min-w-0">
      {/* Moving content container: animated via scroll transform y */}
      <motion.div
        style={{ y, opacity }}
        className="flex flex-col justify-between w-full h-[320px] sm:h-[340px] lg:h-[350px] px-3 sm:px-4 lg:px-6 py-2"
      >
        <div>
          <motion.h4
            style={{ color: titleColor }}
            className="text-base sm:text-xl lg:text-[25px] font-medium uppercase tracking-[-0.03em] leading-tight font-geist"
          >
            {step.title}
          </motion.h4>

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-[15px] text-[#49505D] leading-[1.4em] tracking-[-0.03em] font-geist">
            {step.description}
          </p>
        </div>

        {/* Progress Bar & Percentage: aligns horizontally across bottom at y = 0 */}
        <div className="mt-auto pt-8 space-y-2.5">
          <span className="block text-xs sm:text-[14px] font-medium text-black font-geist">
            {step.percentage}%
          </span>
          <div className="w-full h-2 rounded-[8px] bg-neutral-200/80 overflow-hidden">
            <motion.div
              style={{ width: barWidth }}
              className="h-full bg-[#2E5EF0] rounded-[8px]"
            />
          </div>
        </div>
      </motion.div>

      {/* Stationary vertical 1px divider between columns */}
      {index < total - 1 && (
        <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-[rgba(90,98,113,0.2)] pointer-events-none" />
      )}
    </div>
  );
}

export default function DemandAccelerationWorkflow() {
  const { workflow } = demandAccelerationData;
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll-linked progress for continuous, reversible vertical alignment transform
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 30%"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative w-full pt-20 sm:pt-28 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-white border-b border-neutral-100 overflow-hidden"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-12 mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1em] tracking-tight"
          >
            <span className="font-inria italic text-[#2E5EF0]">
              {workflow.headingHighlight}
            </span>
            <br />
            <span className="font-geist font-medium text-[#262121]">
              {workflow.headingPart2}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-[18px] text-neutral-600 max-w-lg lg:max-w-[45%] leading-[1.5em] font-geist"
          >
            {workflow.subtitle}
          </motion.p>
        </div>

        {/* 4 Process Step Columns side by side with Scroll-Linked Vertical Alignment */}
        <div className="overflow-x-auto pb-4 lg:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative min-w-[700px] sm:min-w-0 w-full min-h-[460px] sm:min-h-[490px] lg:min-h-[510px] flex flex-row">
            {workflow.steps.map((step, idx) => (
              <WorkflowStepColumn
                key={step.number}
                step={step}
                index={idx}
                total={workflow.steps.length}
                scrollProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
