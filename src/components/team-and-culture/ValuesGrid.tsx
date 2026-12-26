"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Heart, TrendingUp, Clock } from "lucide-react";

interface ValueItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const values: ValueItem[] = [
  {
    icon: <Brain className="w-6 h-6 text-[#2E5EF0]" />,
    title: "Innovation",
    description:
      "Curiosity drives us forward, pushing every idea beyond safe defaults.",
  },
  {
    icon: <Heart className="w-6 h-6 text-[#2E5EF0]" />,
    title: "Empathy",
    description:
      "We build fast, never at the expense of the people behind the work.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#2E5EF0]" />,
    title: "Growth",
    description:
      "Every campaign, asset, and framework is built to compound trust and results.",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#2E5EF0]" />,
    title: "Time",
    description:
      "Every system we deploy gets sharper and more valuable over time.",
  },
];

export default function ValuesGrid() {
  return (
    <section className="relative w-full pt-16 sm:pt-24 pb-24 sm:pb-32 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#161616] leading-[1.1]"
          >
            What We{" "}
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              Stand For
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mt-4 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed"
          >
            These aren&apos;t just words on a wall. They guide how we build systems, ship client work, and collaborate every day.
          </motion.p>
        </div>

        {/* 4 Cards Grid with consistent horizontal baselines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {values.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col justify-start p-6 sm:p-7 rounded-[20px] bg-[#f4f8ff] hover:bg-[#ebf2ff] border border-[#2E5EF0]/12 hover:border-[#2E5EF0]/30 min-h-[240px] transition-[box-shadow,background-color,border-color] duration-300 hover:shadow-[0_14px_34px_rgba(26,70,239,0.08)]"
            >
              {/* Icon Container */}
              <div className="w-11 h-11 rounded-xl bg-white border border-[#2E5EF0]/10 shadow-2xs flex items-center justify-center shrink-0 mb-8">
                {item.icon}
              </div>

              {/* Top-aligned Text Block so headings line up across all 4 columns */}
              <div>
                <h3 className="text-xl sm:text-[22px] font-semibold text-[#111827] mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#49505D] font-normal">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
