"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";
import PageHero from "@/components/ui/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";

export default function DigitalPresenceHero() {
  const {
    badge,
    title,
    subtitle,
    galleryCards,
    hookHeading,
    hookParagraph,
    categoryPills,
  } = digitalPresenceData;

  // Duplicate cards for seamless infinite marquee loop
  const marqueeCards = [...galleryCards, ...galleryCards, ...galleryCards];

  return (
    <PageHero
      variant="service"
      align="center"
      skyVariant="standard"
      className="pb-16 sm:pb-24 lg:pb-28"
      eyebrow={
        <Eyebrow icon="node" spinning>
          {badge}
        </Eyebrow>
      }
      title={title}
      subtitle={subtitle}
      subtitleClassName="text-ink/85"
    >
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Gallery Carousel Stage (Website Designs Ticker) */}
        <div className="relative w-full mt-10 sm:mt-14 lg:mt-16 pb-12 sm:pb-16 lg:pb-[74px] overflow-hidden">
          {/* Horizontal Edge Fade Mask */}
          <div
            className="relative w-full flex items-center justify-start overflow-hidden py-2"
            style={{
              maskImage:
                "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 10%, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 10%, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%)",
            }}
          >
            <motion.div
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 28,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-6 sm:gap-8 flex-nowrap shrink-0 will-change-transform"
            >
              {marqueeCards.map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  className="relative w-[300px] sm:w-[360px] md:w-[375px] h-[340px] sm:h-[400px] shrink-0 rounded-[10px] overflow-hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-black/[0.04] group transition-transform duration-300 hover:scale-[1.01]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 300px, 375px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Card Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Centered White Card (Hook / Value Prop - Sits Cleanly Below Gallery with Gap) */}
        <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-[16px] px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16 border-0 outline-none flex flex-col items-center text-center gap-6 sm:gap-8 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
          >
            {/* Heading */}
            <h2 className="font-geist text-2xl sm:text-[30px] font-medium tracking-[-0.01em] text-[#262626] leading-[1.28em] max-w-3xl text-balance">
              For brands whose website{" "}
              <span className="font-inria italic font-bold text-[#2200FF]">
                undersells
              </span>{" "}
              everything else they&apos;re great at.
            </h2>

            {/* Description */}
            <p className="text-base sm:text-[19px] text-[#575757] max-w-[780px] leading-[1.55em] font-normal text-balance">
              {hookParagraph}
            </p>

            {/* Category Tags in horizontal row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-1 sm:mt-2">
              {categoryPills.map((pill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  style={{
                    backgroundColor: pill.bgColor,
                    borderColor: pill.borderColor,
                    color: pill.textColor,
                  }}
                  className="inline-block px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-[14px] font-medium select-none shadow-2xs cursor-default"
                >
                  {pill.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageHero>
  );
}
