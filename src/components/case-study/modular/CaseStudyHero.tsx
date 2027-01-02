"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";

export default function CaseStudyHero({ cs }: { cs: CaseStudyItem }) {
  const headline = cs.headline || cs.title;

  return (
    <section className="relative pt-24 sm:pt-32 pb-14 overflow-hidden bg-surface">
      {/* Shared Atmospheric Sky & Blueprint Grid (z-0 inside bg-surface section, fixing B3) */}
      <HeroBackground skyVariant="compact" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-600 hover:text-brand transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Our Work</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative Headline & Metric */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Eyebrow variant="pill">
                Our Work
              </Eyebrow>
              {cs.category && (
                <span className="px-3 py-1 rounded-pill text-xs font-medium text-ink-muted bg-surface border border-border shadow-tok-sm">
                  {cs.category}
                </span>
              )}
              {cs.year && (
                <span className="text-xs font-medium text-neutral-400">
                  • {cs.year}
                </span>
              )}
            </div>

            {/* Headline */}
            <h1 className="text-style-h1-compact">
              {headline}
            </h1>

            {/* Subhead / Client Intro */}
            {cs.subtitle && (
              <p className="text-style-body-lg max-w-xl">
                {cs.subtitle}
              </p>
            )}

            {/* Primary Impact Callout Banner */}
            {(cs.metrics || cs.heroMetricLabel) && (
              <div className="pt-2">
                <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-white border border-black/8 shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-brand" />
                    </div>
                    <div>
                      {cs.metrics && (
                        <div className="flex items-center gap-2">
                          <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                            {cs.metrics}
                          </span>
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-600/15 text-emerald-600 text-xs font-bold">
                            ↑
                          </span>
                        </div>
                      )}
                      {cs.heroMetricLabel && (
                        <p className="text-xs sm:text-sm font-medium text-neutral-500 mt-0.5">
                          {cs.heroMetricLabel}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="hidden sm:block w-px h-10 bg-neutral-200" />

                  <div className="text-xs text-neutral-500">
                    <span className="font-semibold text-neutral-800 block">
                      Presented by
                    </span>
                    <span className="text-brand font-semibold text-sm">
                      GROWTHIC
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Visual Showcase Card */}
          {(cs.image || cs.clientName) && (
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-black/10 shadow-2xl bg-neutral-100 group">
                {cs.image && (
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    width={900}
                    height={700}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    priority
                    className="w-full h-auto max-h-[520px] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                )}

                {/* Floating Profile / Client Tag */}
                {cs.clientName && (
                  <div className={`${cs.image ? "absolute bottom-4 left-4 right-4" : "m-4"} p-4 rounded-xl bg-white/95 backdrop-blur-md border border-black/5 shadow-lg flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      {cs.clientAvatar && (
                        <Image
                          src={cs.clientAvatar}
                          alt={cs.clientName}
                          width={48}
                          height={48}
                          sizes="48px"
                          className="w-12 h-12 rounded-xl object-contain sm:object-cover border border-neutral-200/80 shrink-0 bg-white p-0.5 shadow-sm"
                        />
                      )}
                      <div>
                        <p className="text-sm font-bold text-neutral-900">
                          {cs.clientName}
                        </p>
                        {(cs.clientRole || cs.clientCompany) && (
                          <p className="text-xs text-neutral-500">
                            {cs.clientRole || ""}
                            {cs.clientRole && cs.clientCompany ? " • " : ""}
                            {cs.clientCompany || ""}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
