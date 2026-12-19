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
    icon: <Brain className="w-6 h-6 text-[#1A46EF]" />,
    title: "Innovation",
    description: "Innovation leads to progression and progression leads to change",
  },
  {
    icon: <Heart className="w-6 h-6 text-[#1A46EF]" />,
    title: "Empathy",
    description: "We move fast, but never at the expense of craft or quality.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#1A46EF]" />,
    title: "Growth",
    description: "Every campaign, asset, and framework is engineered to compound pipeline over time.",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#1A46EF]" />,
    title: "Time",
    description: "Every system we deploy gets better over time.",
  },
];

export default function ValuesGrid() {
  return (
    <section className="relative w-full pt-20 sm:pt-24 pb-28 sm:pb-36 lg:pb-[147px] bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#161616] leading-[1.1]"
          >
            What We Stand For
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed"
          >
            These aren&apos;t just words on a wall. They&apos;re the principles that drive every system we build and every client we work with.
          </motion.p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: "spring",
                duration: 0.7,
                bounce: 0.1,
                delay: 0.1 + idx * 0.1,
              }}
              whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-[24px] bg-[#F0F9FF] hover:bg-[#E7F5FF] border-[4px] border-[#D6EFFF] min-h-[250px] transition-[box-shadow,background-color] duration-300 hover:shadow-lg"
            >
              {/* Icon Container */}
              <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              {/* Text Block */}
              <div className="mt-14">
                <h3 className="text-xl sm:text-[22px] font-semibold text-[#111827] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-neutral-600 font-normal">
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
