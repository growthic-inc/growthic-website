"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyBeforeAfter({ cs }: { cs: CaseStudyItem }) {
  const hasTable = cs.beforeAfter && cs.beforeAfter.length > 0;
  const hasVisual = !!cs.beforeAfterImage;
  if (!hasTable && !hasVisual) return null;

  return (
    <section className="py-16 sm:py-20 bg-surface-card border-t border-neutral-200/60">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-2">
            The Transformation Matrix
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Before vs. After Growthic
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            Measurable operational shifts and visible platform positioning side by side.
          </p>
        </div>

        {hasVisual && (
          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-surface border border-neutral-200/80 shadow-md">
            <div className="p-3 sm:p-6 bg-surface-tint flex items-center justify-center">
              <Image
                src={cs.beforeAfterImage!}
                alt={cs.beforeAfterCaption || `${cs.title} visual evidence`}
                width={1100}
                height={700}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="w-full h-auto max-h-[560px] object-contain rounded-xl"
              />
            </div>
            {cs.beforeAfterCaption && (
              <p className="px-6 py-4 text-xs sm:text-sm text-neutral-600 border-t border-neutral-100 text-center">
                {cs.beforeAfterCaption}
              </p>
            )}
          </div>
        )}

        {hasTable && (
        <div className="max-w-4xl mx-auto bg-surface rounded-3xl border border-neutral-200/80 shadow-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 sm:px-8 py-4 bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider">
            <div className="col-span-4 sm:col-span-4">Metric / Dimension</div>
            <div className="col-span-3 sm:col-span-3 text-neutral-400">Before</div>
            <div className="col-span-1 hidden sm:block text-center text-neutral-500">→</div>
            <div className="col-span-5 sm:col-span-4 text-brand-soft">After Growthic</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-100">
            {cs.beforeAfter!.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 px-6 sm:px-8 py-4 sm:py-5 items-center hover:bg-neutral-50/80 transition-colors"
              >
                <div className="col-span-4 sm:col-span-4 font-bold text-neutral-900 text-sm sm:text-base">
                  {item.metric}
                </div>
                <div className="col-span-3 sm:col-span-3 text-neutral-500 text-xs sm:text-sm">
                  {item.before}
                </div>
                <div className="col-span-1 hidden sm:flex justify-center text-neutral-300">
                  <ArrowRight className="w-4 h-4 text-brand" />
                </div>
                <div className="col-span-5 sm:col-span-4 font-semibold text-emerald-600 text-xs sm:text-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>{item.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
