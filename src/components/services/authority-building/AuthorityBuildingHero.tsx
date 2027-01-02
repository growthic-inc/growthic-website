"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import PageHero from "@/components/ui/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";

export default function AuthorityBuildingHero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const {
    badge,
    title,
    subtitle,
    heroImage,
    floatingCards,
    categoryPills,
  } = authorityBuildingData;

  const appleCard = floatingCards.find((c) => c.position === "left");
  const spotifyCard = floatingCards.find((c) => c.position === "right");

  return (
    <PageHero
      variant="service"
      skyVariant="standard"
      className="pb-16 sm:pb-24 lg:pb-28"
      eyebrow={
        <Eyebrow icon="node" spinning>
          {badge}
        </Eyebrow>
      }
      title={title}
      subtitle={subtitle}
    >
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Hero Showcase Composition Stage */}
        <div className="relative w-full max-w-[1200px] mt-12 sm:mt-16 lg:mt-20 px-4 flex flex-col items-center">
          <div className="relative w-full max-w-[1100px] flex justify-center items-center min-h-[380px] sm:min-h-[480px] md:min-h-[540px]">
            {/* Hand with Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 300 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-[665px] aspect-[1.23/1] z-10"
              style={{
                maskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 68%, rgba(0, 0, 0, 0.35) 86%, rgba(0, 0, 0, 0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 68%, rgba(0, 0, 0, 0.35) 86%, rgba(0, 0, 0, 0) 100%)",
              }}
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 665px"
              />
            </motion.div>

            {/* Floating Apple Card (Left) */}
            {appleCard && (
              <motion.div
                initial={{ opacity: 0.001, scale: 0.8 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 1, scale: 1, y: [0, 20] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: {
                          type: "spring",
                          damping: 58,
                          stiffness: 400,
                          mass: 1,
                          delay: 0.8,
                        },
                        scale: {
                          type: "spring",
                          damping: 58,
                          stiffness: 400,
                          mass: 1,
                          delay: 0.8,
                        },
                        y: {
                          repeat: Infinity,
                          repeatType: "mirror",
                          duration: 2,
                          ease: [0.54, 0.01, 0.51, 1],
                        },
                      }
                }
                style={{
                  boxShadow:
                    "0px 1.4096px 0.65px 1.08px rgba(0, 0, 0, 0.04), 0px -0.867px 7.59px 0px rgba(0, 0, 0, 0.02), inset 0px 0.54px 1.08px 0px rgba(0, 0, 0, 0.03), 0px 4.337px 20px 10px rgba(0, 0, 0, 0.04)",
                }}
                className="absolute left-2 sm:left-4 md:left-8 lg:left-12 top-[24%] sm:top-[28%] md:top-[30%] z-30 bg-white rounded-[16px] sm:rounded-[20px] p-3.5 sm:p-4 flex items-center gap-3 w-[270px] sm:w-[330px] md:w-[378px] border border-black/[0.04]"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 bg-neutral-100 overflow-hidden relative">
                  <Image
                    src={appleCard.icon}
                    alt={appleCard.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-black tracking-tight leading-tight sm:leading-tight">
                      {appleCard.title}
                    </h4>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {appleCard.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-ink block leading-tight sm:leading-tight">
                      {appleCard.price}
                    </span>
                    <span className="text-xs text-ink-muted block mt-0.5">
                      {appleCard.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Floating Spotify Card (Right) */}
            {spotifyCard && (
              <motion.div
                initial={{ opacity: 0.001, scale: 0.8 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 1, scale: 1, y: [0, -25] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: {
                          type: "spring",
                          damping: 58,
                          stiffness: 400,
                          mass: 1,
                          delay: 0.8,
                        },
                        scale: {
                          type: "spring",
                          damping: 58,
                          stiffness: 400,
                          mass: 1,
                          delay: 0.8,
                        },
                        y: {
                          repeat: Infinity,
                          repeatType: "mirror",
                          duration: 2,
                          ease: [0.54, 0.01, 0.51, 1],
                        },
                      }
                }
                style={{
                  boxShadow:
                    "0px 1.4096px 0.65px 1.08px rgba(0, 0, 0, 0.04), 0px -0.867px 7.59px 0px rgba(0, 0, 0, 0.02), inset 0px 0.54px 1.08px 0px rgba(0, 0, 0, 0.03), 0px 4.337px 20px 10px rgba(0, 0, 0, 0.04)",
                }}
                className="absolute right-2 sm:right-4 md:right-8 lg:right-12 top-[54%] sm:top-[56%] md:top-[58%] -translate-y-1/2 z-30 bg-white rounded-[16px] sm:rounded-[20px] p-3.5 sm:p-4 flex items-center gap-3 w-[270px] sm:w-[330px] md:w-[378px] border border-black/[0.04]"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 bg-neutral-100 overflow-hidden relative">
                  <Image
                    src={spotifyCard.icon}
                    alt={spotifyCard.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-black tracking-tight leading-tight sm:leading-tight">
                      {spotifyCard.title}
                    </h4>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {spotifyCard.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-ink block leading-tight sm:leading-tight">
                      {spotifyCard.price}
                    </span>
                    <span className="text-xs text-ink-muted block mt-0.5">
                      {spotifyCard.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Centered White Card (Hook / Value Prop - Overlapping Seamlessly) */}
        <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-10 -mt-10 sm:-mt-14 md:-mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-t-[24px] sm:rounded-t-[32px] rounded-b-[20px] sm:rounded-b-[24px] px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14 border-0 outline-none flex flex-col items-center text-center gap-7 sm:gap-9"
          >
            {/* Heading */}
            <h2 className="font-geist text-2xl sm:text-3xl font-medium tracking-[-0.01em] text-ink leading-[1.28em] sm:leading-[1.28em] max-w-3xl text-balance">
              For leaders who&apos;ve built something great but{" "}
              <span className="font-inria italic font-bold text-brand-accent">
                remain invisible
              </span>{" "}
              outside their own company.
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-ink-muted max-w-[780px] leading-[1.55em] sm:leading-[1.55em] font-normal text-balance">
              We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust. The goal isn&apos;t visibility for its own sake; it&apos;s visibility that makes people choose you before they even talk to your sales team.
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
                  className="inline-block px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-sm font-medium select-none shadow-2xs cursor-default"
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
