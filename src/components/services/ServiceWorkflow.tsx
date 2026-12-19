"use client";

import React from "react";
import { motion } from "framer-motion";
import { WorkflowStep } from "@/lib/services/authorityBuildingData";

interface ServiceWorkflowProps {
  headingHighlight: string;
  headingPart2: string;
  subtitle: string;
  steps: WorkflowStep[];
}

const STEP_DELAYS = [0.05, 0.14, 0.22, 0.3];
const STEP_PADDING_CLASSES = [
  "lg:pt-[90px] pt-0",
  "lg:pt-[188px] pt-0",
  "lg:pt-[300px] pt-0",
  "lg:pt-[390px] pt-0",
];
const FRAMER_WORKFLOW_EASE = [0.35, 0, 0, 1] as const;

function WorkflowStepColumn({
  step,
  index,
}: {
  step: WorkflowStep;
  index: number;
}) {
  const delay = STEP_DELAYS[index] ?? 0.08 * index;
  const paddingClass = STEP_PADDING_CLASSES[index] ?? "pt-0";

  return (
    <div className="relative flex-1 min-w-0 flex flex-col lg:flex-row border-t border-[rgba(90,98,113,0.18)] lg:border-t-0">
      {/* Stationary 1px vertical divider on desktop matching Framer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.55,
          delay,
          ease: FRAMER_WORKFLOW_EASE,
        }}
        className="hidden lg:block w-[1px] self-stretch min-h-[622px] bg-[rgba(90,98,113,0.2)] shrink-0"
      />

      {/* Staggered cascading column (90px -> 188px -> 300px -> 390px on desktop, clean stacked row on mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.55,
          delay,
          ease: FRAMER_WORKFLOW_EASE,
        }}
        className={`flex-1 min-w-0 px-1 sm:px-4 ${paddingClass} py-6 lg:pb-4 flex flex-col justify-between`}
      >
        <div className="flex flex-col justify-between lg:min-h-[232px]">
          <div>
            <h4 className="text-lg sm:text-xl lg:text-[25px] font-medium uppercase tracking-[-0.03em] leading-snug text-black">
              {step.title}
            </h4>

            <p className="mt-3 sm:mt-4 text-sm lg:text-[15px] text-[#49505D] leading-[1.5em] tracking-[-0.02em]">
              {step.description}
            </p>
          </div>

          <div className="mt-6 lg:mt-auto lg:pt-10 space-y-2.5 sm:space-y-3">
            <span className="block text-xs sm:text-[14px] font-medium text-black uppercase tracking-[-0.03em] leading-none">
              {step.percentage}%
            </span>
            <div className="w-full h-2 rounded-[8px] bg-neutral-100 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: `${step.percentage}%` }}
                viewport={{ once: true, amount: 0 }}
                transition={{
                  duration: 0.8,
                  delay: delay + 0.15,
                  ease: FRAMER_WORKFLOW_EASE,
                }}
                className="h-full bg-[#2E5EF0] rounded-[8px]"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Shared 4-Column Staggered Cascading Workflow section across all Service pages.
 */
export default function ServiceWorkflow({
  headingHighlight,
  headingPart2,
  subtitle,
  steps,
}: ServiceWorkflowProps) {
  return (
    <section
      id="workflow"
      className="relative w-full pt-16 sm:pt-24 lg:pt-[157px] pb-16 sm:pb-24 lg:pb-28 bg-white border-b border-neutral-100 overflow-x-clip"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-12 mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1em] tracking-tight">
            <span className="font-inria italic text-[#2E5EF0]">
              {headingHighlight}
            </span>
            <br />
            <span className="font-geist font-medium text-[#262121]">
              {headingPart2}
            </span>
          </h2>

          <p className="text-base sm:text-[18px] text-neutral-600 max-w-lg lg:max-w-[45%] leading-[1.5em]">
            {subtitle}
          </p>
        </motion.div>

        <div>
          <div className="relative w-full flex flex-col lg:flex-row items-stretch pt-2 lg:pt-[60px] border-b border-[rgba(90,98,113,0.18)] lg:border-b-0">
            {steps.map((step, idx) => (
              <WorkflowStepColumn key={step.number} step={step} index={idx} />
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: FRAMER_WORKFLOW_EASE }}
              className="hidden lg:block w-[1px] self-stretch min-h-[622px] bg-[rgba(90,98,113,0.2)] shrink-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
