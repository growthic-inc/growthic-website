"use client";

import React from "react";
import Image from "next/image";
import { MessageSquare, Repeat2, Eye } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudyContentBuckets({ cs }: { cs: CaseStudyItem }) {
  if (!cs.postScreenshots || cs.postScreenshots.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-[#f8faff] border-y border-neutral-200/60">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0] mb-2">
            {cs.postProofEyebrow || "Execution in Action"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            {cs.postProofTitle || "Defined Content Buckets & Post Performance"}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            {cs.postProofSubtitle ||
              "High-converting content pillars engineered to balance industry depth, personal storytelling, and viral reach."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {cs.postScreenshots.map((post, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Header Bar */}
              <div className="px-6 py-4 bg-white border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2E5EF0]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    {post.bucket || `Pillar ${idx + 1}`}
                  </span>
                </div>
                {post.metric && (
                  <span className="px-3 py-1 rounded-full bg-[#2E5EF0]/10 text-[#2E5EF0] text-xs font-bold">
                    {post.metric}
                  </span>
                )}
              </div>

              {/* Post Visual Card / Screenshot */}
              <div
                className={`relative overflow-hidden ${
                  post.fit === "contain"
                    ? "min-h-[240px] max-h-[420px] bg-[#f8fafc] flex items-center justify-center p-4"
                    : "aspect-[16/10] bg-neutral-100"
                }`}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={900}
                  height={600}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={
                    post.fit === "contain"
                      ? "max-w-full max-h-[380px] w-auto h-auto object-contain rounded-lg shadow-xs border border-neutral-200/60 transition-transform duration-500 group-hover:scale-[1.02]"
                      : "w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  }
                />
              </div>

              {/* Footer Engagement Metrics Bar */}
              <div className="p-5 flex items-center justify-between text-xs text-neutral-500 bg-neutral-50/50 mt-auto">
                <p className="font-semibold text-neutral-800 text-sm truncate mr-4">
                  {post.title}
                </p>
                <div className="flex items-center gap-4 shrink-0">
                  {post.impressions && (
                    <span className="flex items-center gap-1 font-medium text-neutral-700">
                      <Eye className="w-3.5 h-3.5 text-[#2E5EF0]" />
                      {post.impressions}
                    </span>
                  )}
                  {post.comments && (
                    <span className="flex items-center gap-1 font-medium text-neutral-700">
                      <MessageSquare className="w-3.5 h-3.5 text-neutral-400" />
                      {post.comments}
                    </span>
                  )}
                  {post.reposts && (
                    <span className="flex items-center gap-1 font-medium text-neutral-700">
                      <Repeat2 className="w-3.5 h-3.5 text-neutral-400" />
                      {post.reposts}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
