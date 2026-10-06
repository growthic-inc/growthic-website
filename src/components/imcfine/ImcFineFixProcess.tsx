"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Flame, ArrowUpRight, Check } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Vitals Triage",
    desc: "We look at your headline, LinkedIn founder profile, and primary call-to-action with fresh, ruthless eyes.",
    deliverable: "Instant clarity on how the market actually perceives your offer.",
  },
  {
    num: "02",
    title: "Spot the Biggest Leak",
    desc: "We identify the single friction point that makes potential buyers bounce instead of booking a call.",
    deliverable: "Pinpointing the 80/20 leverage point in your current funnel.",
  },
  {
    num: "03",
    title: "Immediate Prescription",
    desc: "You walk away with 1 specific, non-obvious change you can test today to dramatically increase conversions.",
    deliverable: "Zero fluff. Actionable copy or positioning you can deploy immediately.",
  },
];

export default function ImcFineFixProcess() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight text-[#0066CC] bg-[#0099FF]/[0.08] mb-4">
            <Flame className="w-3.5 h-3.5 text-[#0099FF]" />
            <span>NO FLUFF · HIGH-VELOCITY LEVERAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.2]">
            How the 5-Minute Marketing Fix Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#1b1b1b]/65 tracking-tight leading-relaxed">
            No 40-page generic audit decks. No endless pitch meetings. Just direct, battle-tested diagnosis from the team behind 250+ viral brand campaigns.
          </p>
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((st, idx) => (
            <motion.div
              key={st.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="p-7 sm:p-8 rounded-[24px] bg-[#FBFBFB] border border-neutral-200/80 hover:border-neutral-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-bold text-[#0099FF]/40 block mb-4">
                  {st.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#232323] tracking-[-0.03em] mb-3">
                  {st.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#1b1b1b]/70 leading-relaxed tracking-tight">
                  {st.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs text-neutral-600 font-medium leading-snug">
                  {st.deliverable}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Row Linking to Contact and Blogs */}
        <div className="mt-14 p-6 sm:p-8 rounded-[24px] bg-[#0099FF]/[0.04] border border-[#0099FF]/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-semibold text-[#232323] tracking-tight">
              Want a comprehensive 1-on-1 growth audit?
            </h4>
            <p className="text-xs sm:text-sm text-[#1b1b1b]/60 mt-0.5">
              Book a live 15-minute diagnostic session with our principal growth strategists.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/blogs"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-medium border border-neutral-200 transition-colors"
            >
              Read Playbooks
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-white text-xs sm:text-sm font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-1.5"
            >
              <span>Book 15-Min Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
