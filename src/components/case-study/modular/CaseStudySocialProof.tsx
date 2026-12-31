"use client";

import React from "react";
import Image from "next/image";
import { Mic, MessageCircle, Quote } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudySocialProof({ cs }: { cs: CaseStudyItem }) {
  const hasPodcasts = cs.podcastCovers && cs.podcastCovers.length > 0;
  const hasComments = cs.socialComments && cs.socialComments.length > 0;

  if (!hasPodcasts && !hasComments) return null;

  return (
    <section className="py-16 sm:py-24 bg-[#fafbfe] border-t border-neutral-200/60">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 space-y-16 sm:space-y-24">
        {/* 1. Podcast Feature Section (if present) */}
        {hasPodcasts && (
          <div className="space-y-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <Mic className="w-4 h-4 text-[#2E5EF0]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0]">
                  Media Expansion
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-neutral-900">
                {cs.podcastTitle || "The Podcast That Grew With His Brand"}
              </h3>
              <p className="text-sm text-neutral-500 mt-2">
                {cs.podcastDescription ||
                  "A consistent LinkedIn presence opened doors to podcast invitations, founder roundtables, and nationwide panels."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {cs.podcastCovers!.map((pod, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f4f6fa] flex items-center justify-center p-2">
                    <Image
                      src={pod.image}
                      alt={pod.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500 rounded-lg"
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      {pod.episode && (
                        <span className="inline-block mb-2.5 px-2.5 py-0.5 bg-[#2E5EF0]/10 rounded-full text-[11px] font-semibold text-[#2E5EF0] tracking-wide">
                          {pod.episode}
                        </span>
                      )}
                      <h4 className="font-bold text-neutral-900 text-base">
                        {pod.title}
                      </h4>
                      {pod.guest && (
                        <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                          {pod.guest}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. LinkedIn Peer & Executive Comment Wall */}
        {hasComments && (
          <div className="space-y-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-4 h-4 text-[#2E5EF0]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0]">
                  Industry Resonance
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-neutral-900">
                {cs.socialCommentsTitle || "Corporate Visibility & Peer Recognition"}
              </h3>
              <p className="text-sm text-neutral-500 mt-2">
                {cs.socialCommentsDescription ||
                  "As presence grew, industry leaders, partners, and team members began engaging, reposting, and validating authority."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cs.socialComments!.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
                >
                  <Quote className="w-6 h-6 text-neutral-200 absolute top-4 right-4 pointer-events-none" />

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed italic relative z-10 mb-6 pr-7">
                    &ldquo;{item.comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 mt-auto">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#2E5EF0] to-[#60a5fa] flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs">
                      {item.author.charAt(0)}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-neutral-900 truncate">
                        {item.author}
                      </p>
                      <p className="text-[11px] text-neutral-500 truncate">
                        {item.role}
                      </p>
                    </div>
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
