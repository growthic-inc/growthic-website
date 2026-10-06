"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, ShieldAlert, Zap, ArrowUpRight } from "lucide-react";

const offences = [
  {
    code: "SEC-01",
    tag: "AWARENESS CITATION",
    title: "Invisible Branding",
    icon: "👻",
    description:
      "Your engineering is brilliant, but nobody knows you exist. You're losing market share to competitors with inferior tech simply because they are louder.",
    symptoms: ["Skyrocketing outbound CAC", "Lengthy sales cycles", "Unknown in key enterprise RFPs"],
    remedy: "Founder-led authority & organic distribution systems that build compounding inbound pipeline.",
  },
  {
    code: "SEC-02",
    tag: "POSITIONING INFRACTION",
    title: "The Jargon Trap",
    icon: "💤",
    description:
      "Your landing page and pitch deck sound like every corporate booth on the floor: 'AI-driven scalable paradigms'. Buyers zone out in under 5 seconds.",
    symptoms: ["High website bounce rate", "Indifferent demo calls", "Zero emotional brand recall"],
    remedy: "Sharp, provocative value proposition that speaks like a human and sells like an engine.",
  },
  {
    code: "SEC-03",
    tag: "DISTRIBUTION PENALTY",
    title: "Waterfall Content",
    icon: "📉",
    description:
      "Your team burns 4 weeks writing an exhaustive 20-page whitepaper that gets 14 downloads and dies. High creative effort, zero compound interest.",
    symptoms: ["Content team burnout", "Sporadic social activity", "Lack of multi-channel presence"],
    remedy: "Content atomization systems converting 1 long-form cornerstone asset into 30 micro-assets.",
  },
  {
    code: "SEC-04",
    tag: "CONVERSION MISDEMEANOR",
    title: "The Leaky Event Funnel",
    icon: "🕳️",
    description:
      "You spend lakhs on event passes and booth setups, collect 300 business cards, and send a generic follow-up email 2 weeks later when they've forgotten you.",
    symptoms: ["Cold booth leads", "Zero post-event pipeline", "Wasted sponsorship budgets"],
    remedy: "Automated event retargeting loops & rapid-fire personal LinkedIn connection funnels.",
  },
];

export default function ImcFineOffenceReport() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-2xl mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight text-[#0066CC] bg-[#0099FF]/[0.08] mb-4">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>OFFENCE REPORT · FIELD OBSERVATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.2]">
            Did our agents catch you committing these marketing crimes?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#1b1b1b]/65 tracking-tight leading-relaxed">
            Every product deserves visibility that actually generates revenue. Here are the 4 most common red flags tech companies get cited for at industry conferences.
          </p>
        </div>

        {/* 2x2 Offence Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {offences.map((offence, index) => (
            <motion.div
              key={offence.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group p-7 sm:p-8 rounded-[24px] bg-white border border-neutral-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between pb-5 border-b border-neutral-100">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{offence.icon}</span>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#0066CC] font-bold">
                        {offence.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#232323] tracking-[-0.03em] leading-snug">
                        {offence.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-neutral-100 text-neutral-500 font-semibold">
                    {offence.code}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm sm:text-[15px] text-[#1b1b1b]/70 leading-relaxed tracking-tight">
                  {offence.description}
                </p>

                {/* Classic Symptoms */}
                <div className="mt-5 pt-4 border-t border-neutral-100">
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                    Classic Symptoms:
                  </span>
                  <ul className="space-y-1.5">
                    {offence.symptoms.map((symptom, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Remedy Callout */}
              <div className="mt-6 pt-4 border-t border-neutral-100/80 flex items-start gap-2.5 bg-[#0099FF]/[0.03] p-3 rounded-xl border border-[#0099FF]/10">
                <Zap className="w-4 h-4 text-[#0099FF] shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-700 leading-snug">
                  <strong className="text-[#0066CC] font-semibold">The Growthic Cure:</strong>{" "}
                  {offence.remedy}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Action Note Linking to Services */}
        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-[#1b1b1b]/60">
          <span>Need full-stack growth systems instead of band-aids?</span>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 font-semibold text-[#1a46ef] hover:underline"
          >
            <span>Explore our Growth Services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
