"use client";

import React from "react";
import Image from "next/image";
import { Mic, MessageCircle, Quote } from "lucide-react";
import { CaseStudyItem } from "@/lib/types";

export default function CaseStudySocialProof({ cs }: { cs: CaseStudyItem }) {
  const hasPodcasts = cs.podcastCovers && cs.podcastCovers.length > 0;
  const hasComments = cs.socialComments && cs.socialComments.length > 0;
  const hasSpeaking = cs.speakingPhotos && cs.speakingPhotos.length > 0;

  if (!hasPodcasts && !hasComments && !hasSpeaking) return null;

  return (
    <section className="py-16 sm:py-24 bg-surface-tint/60 border-t border-neutral-200/60">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 space-y-16 sm:space-y-24">
        {/* 1. Podcast / Media Feature Section (if present) */}
        {hasPodcasts && (
          <div className="space-y-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <Mic className="w-4 h-4 text-brand" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Media Expansion
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-neutral-900">
                {cs.podcastTitle || "Featured Appearances & Media"}
              </h3>
              {cs.podcastDescription && (
                <p className="text-sm text-neutral-500 mt-2">
                  {cs.podcastDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {cs.podcastCovers!.map((pod, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
                >
                  {pod.image && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-tint flex items-center justify-center p-2">
                      <Image
                        src={pod.image}
                        alt={pod.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500 rounded-lg"
                      />
                    </div>
                  )}
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      {pod.episode && (
                        <span className="inline-block mb-2.5 px-2.5 py-0.5 bg-brand/10 rounded-full text-xs font-semibold text-brand tracking-wide">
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

        {/* 1b. Speaking & Event Photos (if present) */}
        {hasSpeaking && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-bold tracking-tight text-neutral-900">
                {cs.speakingTitle || "Speaking & Panels"}
              </h3>
              {cs.speakingDescription && (
                <p className="text-sm text-neutral-500 mt-2">
                  {cs.speakingDescription}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cs.speakingPhotos!.map((photo, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm"
                >
                  <Image
                    src={photo}
                    alt={`${cs.speakingTitle || cs.title} photo ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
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
                <MessageCircle className="w-4 h-4 text-brand" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Industry Resonance
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-neutral-900">
                {cs.socialCommentsTitle || "Audience & Peer Recognition"}
              </h3>
              {cs.socialCommentsDescription && (
                <p className="text-sm text-neutral-500 mt-2">
                  {cs.socialCommentsDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cs.socialComments!.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
                >
                  <Quote className="w-6 h-6 text-neutral-200 absolute top-4 right-4 pointer-events-none" />

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed sm:leading-relaxed italic relative z-10 mb-6 pr-7">
                    &ldquo;{item.comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 mt-auto">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand to-brand-soft flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs">
                      {item.author.charAt(0)}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-neutral-900 truncate">
                        {item.author}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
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
