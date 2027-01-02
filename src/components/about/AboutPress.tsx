"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PressCard {
  id: string;
  image: string;
  imagePosition?: string;
  headline: string;
  outlet: string;
  outletType: "pti" | "business_outline" | "theprint" | "springworks";
  href: string;
  colSpan: string;
  aspectRatio: string;
}

const pressItems: PressCard[] = [
  {
    id: "press-1",
    image: "/images/about/press/founder-feature.png",
    imagePosition: "object-[center_65%]",
    headline: "Why Growthic is the Marketing Agency Everyone's Talking about",
    outlet: "Press Trust of India",
    outletType: "pti",
    href: "https://www.ptinews.com/press-release/why-growthic-is-the-marketing-agency-everyone-s-talking-about/2793763",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[2/1]",
  },
  {
    id: "press-2",
    image: "/images/about/press/awards-stage.jpg",
    imagePosition: "object-center",
    headline: "Growthic Earns Spot Among Top Companies at Business Elite Awards",
    outlet: "Business Outline",
    outletType: "business_outline",
    href: "https://businessoutline.in/business-outline-announces-the-business-elite/",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3]",
  },
  {
    id: "press-3",
    image: "/images/about/press/team-outdoor.jpg",
    imagePosition: "object-center",
    headline: "Growthic to hire 50+ people in 2025 as a part of its growth strategy",
    outlet: "ThePrint",
    outletType: "theprint",
    href: "https://theprint.in/ani-press-releases/growthic-to-hire-50-people-in-2025-as-a-part-of-its-growth-strategy/2438225/",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3]",
  },
  {
    id: "press-4",
    image: "/images/about/press/team-celebration.jpg",
    imagePosition: "object-[center_45%]",
    headline: "Growthic has been recognized as TSOW certified best workplace",
    outlet: "Springworks",
    outletType: "springworks",
    href: "https://www.linkedin.com/posts/springrole_were-thrilled-to-announce-that-growthic-activity-7376594129033613312-U7Er",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[2/1]",
  },
];

const pressLogos: Record<
  PressCard["outletType"],
  { src: string; width: number; height: number; className: string }
> = {
  pti: {
    src: "/images/about/press/logos/pti.png",
    width: 446,
    height: 38,
    className: "h-[20px] sm:h-[24px] md:h-[26px] w-auto max-w-full object-contain object-left",
  },
  business_outline: {
    src: "/images/about/press/logos/business-outline.png",
    width: 1000,
    height: 276,
    className: "h-[34px] sm:h-[38px] md:h-[42px] w-auto max-w-full object-contain object-left",
  },
  theprint: {
    src: "/images/about/press/logos/theprint.png",
    width: 800,
    height: 149,
    className: "h-[28px] sm:h-[32px] md:h-[36px] w-auto max-w-full object-contain object-left",
  },
  springworks: {
    src: "/images/about/press/logos/springworks.png",
    width: 719,
    height: 129,
    className: "h-[32px] sm:h-[36px] md:h-[40px] w-auto max-w-full object-contain object-left",
  },
};

function BrandLogo({
  type,
  outlet,
}: {
  type: PressCard["outletType"];
  outlet: string;
}) {
  const logo = pressLogos[type];

  return (
    <div className="min-w-0 flex items-center">
      <Image
        src={logo.src}
        alt={outlet}
        width={logo.width}
        height={logo.height}
        className={logo.className}
      />
    </div>
  );
}

export default function AboutPress() {
  return (
    <section className="relative z-10 w-full pt-4 pb-16 sm:pt-5 sm:pb-20 md:pt-6 md:pb-24 bg-surface overflow-hidden">
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
          {/* Asymmetrical Bento Grid - Aligned to Site Horizontal Margins */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10">
          {pressItems.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.headline} (${item.outlet})`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${item.colSpan} flex flex-col justify-between bg-surface-tint border border-black/[0.04] rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 hover:border-black/[0.08] hover:shadow-lg transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
            >
              {/* Media Image */}
              <div
                className={`relative w-full ${item.aspectRatio} rounded-xl md:rounded-2xl overflow-hidden bg-neutral-100 mb-4 sm:mb-5`}
              >
                <Image
                  src={item.image}
                  alt={item.headline}
                  fill
                  className={`object-cover ${item.imagePosition ?? "object-center"} group-hover:scale-[1.02] transition-transform duration-500 ease-out`}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority={index === 0}
                />
              </div>

              {/* Text & Publication info */}
              <div className="flex flex-col flex-1 justify-between gap-4">
                <h4 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-ink leading-snug sm:leading-snug md:leading-snug lg:leading-snug line-clamp-2 group-hover:text-brand transition-colors duration-200">
                  {item.headline}
                </h4>

                <div className="pt-3 sm:pt-4 border-t border-black/[0.04] flex items-center justify-between gap-4 min-h-[40px] sm:min-h-[44px]">
                  <BrandLogo type={item.outletType} outlet={item.outlet} />
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-neutral-400 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-sm font-medium"
                  >
                    ↗
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
