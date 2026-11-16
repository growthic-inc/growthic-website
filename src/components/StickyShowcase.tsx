"use client";

import React from "react";

export default function StickyShowcase() {
  const pillars = ["Shaping – Identity", "Refining Vision", "Building ©BRAND", "Inventing"];

  return (
    <section className="py-20 bg-[#040409] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Horizontal Ticker */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pb-16 border-b border-white/10">
          {pillars.map((p, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-sm sm:text-base font-bold tracking-wider uppercase font-geist">
                {p}
              </span>
              {idx < pillars.length - 1 && <span className="text-neutral-600">•</span>}
            </div>
          ))}
        </div>

        {/* Core Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-16">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              End-to-End Brand Growth. Zero Guesswork.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              Most brands fail because of fragmented tactics, inconsistent execution, and weak distribution. Growthic fixes that. We do not just produce content, we build growth systems.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://framerusercontent.com/images/cJcrGpFbfDoKmVwqVEPgq3HYggU.png?width=1672&height=941"
              alt="VIDORA Growth Engine"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
