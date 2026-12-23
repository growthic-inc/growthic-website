"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";
import BlueprintGridOverlay, { HERO_SKY_STYLE } from "@/components/ui/BlueprintGridOverlay";

export default function CaseStudyHero({ cs }: { cs: CaseStudyItem }) {
  const headline = cs.headline || cs.title;

  return (
    <section className="relative pt-24 sm:pt-32 pb-14 overflow-hidden">
      {/* Background Atmosphere matching Homepage */}
      <div
        className="absolute top-0 inset-x-0 h-[620px] pointer-events-none -z-10"
        style={HERO_SKY_STYLE}
      >
        <BlueprintGridOverlay />
      </div>

      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-600 hover:text-[#2E5EF0] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Our Work</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative Headline & Metric */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2E5EF0]/10 text-[#2E5EF0] border border-[#2E5EF0]/20">
                Our Work
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium text-neutral-600 bg-white border border-neutral-200/80 shadow-xs">
                {cs.category}
              </span>
              {cs.year && (
                <span className="text-xs font-medium text-neutral-400">
                  • {cs.year}
                </span>
              )}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#040404] leading-[1.08]">
              {headline}
            </h1>

            {/* Subhead / Client Intro */}
            {cs.subtitle && (
              <p className="text-base sm:text-lg text-neutral-600 font-normal leading-relaxed max-w-xl">
                {cs.subtitle}
              </p>
            )}

            {/* Primary Impact Callout Banner */}
            <div className="pt-2">
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-white border border-black/8 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#2E5EF0]/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 text-[#2E5EF0]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#040404]">
                        {cs.metrics}
                      </span>
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#16a34a]/15 text-[#16a34a] text-xs font-bold">
                        ↑
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 mt-0.5">
                      {cs.heroMetricLabel || "Primary Business Impact"}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-10 bg-neutral-200" />

                <div className="text-xs text-neutral-500">
                  <span className="font-semibold text-neutral-800 block">
                    Presented by
                  </span>
                  <span className="text-[#2E5EF0] font-semibold text-sm">
                    GROWTHIC
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-black/10 shadow-2xl bg-neutral-100 group">
              <img
                src={cs.image}
                alt={cs.title}
                className="w-full h-auto max-h-[520px] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />

              {/* Floating Profile / Client Tag */}
              {cs.clientName && (
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-black/5 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {cs.clientAvatar && (
                      <img
                        src={cs.clientAvatar}
                        alt={cs.clientName}
                        className="w-12 h-12 rounded-xl object-contain sm:object-cover border border-neutral-200/80 shrink-0 bg-white p-0.5 shadow-sm"
                      />
                    )}
                    <div>
                      <p className="text-sm font-bold text-neutral-900">
                        {cs.clientName}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {cs.clientRole || "Client Partner"}
                        {cs.clientCompany ? ` • ${cs.clientCompany}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#2E5EF0]/10 flex items-center justify-center text-[#2E5EF0]">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
