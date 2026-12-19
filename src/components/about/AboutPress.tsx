"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PressCard {
  id: string;
  image: string;
  headline: string;
  outlet: string;
  outletType: "pti" | "business_outline" | "theprint" | "springworks";
  colSpan: string;
  aspectRatio: string;
}

const pressItems: PressCard[] = [
  {
    id: "press-1",
    image: "/images/about/press/founder-feature.png",
    headline: "Why Growthic is the Marketing Agency Everyone's Talking about",
    outlet: "Press Trust of India",
    outletType: "pti",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[2/1]",
  },
  {
    id: "press-2",
    image: "/images/about/press/awards-stage.png",
    headline: "Growthic Earns Spot Among Top Companies at Business Elite Awards",
    outlet: "Business Outline",
    outletType: "business_outline",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3]",
  },
  {
    id: "press-3",
    image: "/images/about/press/team-outdoor.png",
    headline: "Growthic to hire 50+ people in 2025 as a part of its growth strategy",
    outlet: "ThePrint",
    outletType: "theprint",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3]",
  },
  {
    id: "press-4",
    image: "/images/about/press/team-celebration.png",
    headline: "Growthic has been recognized as TSOW certified best workplace",
    outlet: "Springworks",
    outletType: "springworks",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[2/1]",
  },
];

function BrandLogo({ type }: { type: PressCard["outletType"] }) {
  switch (type) {
    case "pti":
      return (
        <span className="font-serif font-black tracking-wider text-[11px] sm:text-xs text-neutral-800 uppercase">
          Press Trust of India
        </span>
      );
    case "business_outline":
      return (
        <div className="flex flex-col leading-none">
          <span className="font-serif italic font-extrabold text-[#c02626] text-xs sm:text-[13px] tracking-tight">
            Business Outline
          </span>
          <span className="text-[8px] text-neutral-400 font-sans tracking-tight">
            Connecting Business
          </span>
        </div>
      );
    case "theprint":
      return (
        <div className="flex items-baseline font-serif">
          <span className="text-[#dc2626] font-bold text-xs sm:text-sm tracking-tight">
            The
          </span>
          <span className="text-neutral-900 font-bold text-xs sm:text-sm tracking-tight">
            Print
          </span>
        </div>
      );
    case "springworks":
      return (
        <div className="flex items-center gap-0.5 text-neutral-800 font-medium text-xs sm:text-sm tracking-tight font-sans">
          <span>springw</span>
          <span className="text-[#2563eb] text-sm leading-none font-bold">✱</span>
          <span>rks</span>
        </div>
      );
  }
}

export default function AboutPress() {
  return (
    <section className="relative z-10 w-full pt-4 pb-16 sm:pt-5 sm:pb-20 md:pt-6 md:pb-24 bg-white overflow-hidden">
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
          {/* Asymmetrical Bento Grid - Aligned to Site Horizontal Margins */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10">
          {pressItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${item.colSpan} flex flex-col justify-between bg-[#f6f8fb] border border-black/[0.04] rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 hover:border-black/[0.08] hover:shadow-lg transition-all duration-300 group`}
            >
              {/* Media Image */}
              <div
                className={`relative w-full ${item.aspectRatio} rounded-xl md:rounded-2xl overflow-hidden bg-neutral-100 mb-4 sm:mb-5`}
              >
                <Image
                  src={item.image}
                  alt={item.headline}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority={index === 0}
                />
              </div>

              {/* Text & Publication info */}
              <div className="flex flex-col flex-1 justify-between gap-4">
                <h4 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-neutral-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                  {item.headline}
                </h4>

                <div className="pt-3 sm:pt-4 border-t border-black/[0.04] flex items-center justify-between">
                  <BrandLogo type={item.outletType} />
                  <span className="text-neutral-400 group-hover:text-neutral-700 transition-colors text-sm font-medium">
                    ↗
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
