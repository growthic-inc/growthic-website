"use client";

import React from "react";
import { Quote } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyLegacyBar({ cs }: { cs: CaseStudyItem }) {
  if (!cs.legacyStats && !cs.quote) return null;

  return (
    <section className="py-12 bg-surface">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="rounded-3xl bg-brand-legacy text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Background & Quote */}
            <div className="lg:col-span-7 space-y-6">
              {(cs.clientName || cs.clientCompany || cs.title) && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-soft">
                    Client Background
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {cs.clientName || cs.clientCompany || cs.title}
                  </h3>
                </div>
              )}

              {cs.quote && (
                <div className="relative pl-6 border-l-2 border-brand">
                  <Quote className="w-6 h-6 text-brand opacity-40 absolute -top-1 left-1" />
                  <p className="text-lg sm:text-xl font-medium leading-relaxed sm:leading-relaxed italic text-neutral-100">
                    &ldquo;{cs.quote}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Right: 3 Key Legacy Numbers */}
            {cs.legacyStats && cs.legacyStats.length > 0 && (
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6">
                {cs.legacyStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:bg-white/[0.1] transition-colors"
                  >
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-neutral-300 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
