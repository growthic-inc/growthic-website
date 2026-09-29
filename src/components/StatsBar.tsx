"use client";

import React from "react";
import { heroMetrics } from "@/lib/mockData";

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md">
      {heroMetrics.map((item, idx) => (
        <div
          key={idx}
          className="p-4 text-center rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.12] transition-colors"
        >
          <div className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {item.value}
          </div>
          <div className="mt-1 text-xs font-mono uppercase tracking-wider text-zinc-400">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
