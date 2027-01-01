"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ArrowUpRight } from "lucide-react";
import { ServiceCaseStudyCard } from "@/lib/types";

interface ServiceCaseStudiesProps {
  heading?: string;
  ctaText?: string;
  ctaHref?: string;
  items: ServiceCaseStudyCard[];
  variant?: "light" | "dark";
}

/**
 * Shared Case Studies showcase section used across all Service pages.
 * Consumes normalized ServiceCaseStudyCard items resolved via WP service_line pins & tags.
 */
export default function ServiceCaseStudies({
  heading = "View Our Work",
  ctaText = "See all work",
  ctaHref = "/our-work",
  items,
  variant = "light",
}: ServiceCaseStudiesProps) {
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  if (!items || items.length === 0) {
    return null;
  }

  const isDark = variant === "dark";

  return (
    <section
      className={`relative w-full pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-28 lg:pb-36 ${
        isDark
          ? "bg-transparent border-t border-white/10 mt-16"
          : "bg-white border-b border-neutral-100"
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Header: Title + See all button matching Framer zn + H/B + RollingText button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.45, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12 sm:mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 150 }}
            animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: prefersReducedMotion, amount: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", bounce: 0.2, duration: 0.4 }
            }
            className={`text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-tight leading-tight font-geist will-change-transform ${
              isDark ? "text-white" : "text-[#050406]"
            }`}
          >
            {heading}
          </motion.h2>

          <Link
            href={ctaHref}
            onMouseEnter={() => setIsBtnHovered(true)}
            onMouseLeave={() => setIsBtnHovered(false)}
            className="group relative inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 min-h-[48px] rounded-full bg-[#2E5EF0] text-white text-[15px] sm:text-base font-medium shadow-[0_8px_20px_rgba(46,94,240,0.25)] hover:bg-[#2550d4] transition-colors duration-300 overflow-hidden"
          >
            <span className="relative block h-[1.4em] overflow-hidden">
              <motion.span
                animate={{ y: isBtnHovered ? "-100%" : "0%" }}
                transition={{ duration: 0.4, ease: [0.82, 0.08, 0.29, 1] }}
                className="block leading-[1.4em]"
              >
                {ctaText}
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: isBtnHovered ? "-100%" : "0%" }}
                transition={{ duration: 0.4, ease: [0.82, 0.08, 0.29, 1] }}
                className="block leading-[1.4em]"
              >
                {ctaText}
              </motion.span>
            </span>

            <span className="w-10 h-10 rounded-full bg-white text-[#0B0B0C] flex items-center justify-center shrink-0">
              <ArrowUpRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  isBtnHovered ? "translate-x-0.5 -translate-y-0.5" : ""
                }`}
              />
            </span>
          </Link>
        </motion.div>

        {/* 2-Column Case Studies Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {items.map((item, idx) => (
            <motion.div
              key={`${item.href}-${item.title}-${idx}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: [0.44, 0, 0.56, 1],
              }}
              className="group block"
            >
              <Link
                href={item.href}
                className={`block p-3.5 sm:p-4 rounded-[20px] transition-all duration-300 ${
                  isDark
                    ? "bg-white/[0.03] border border-white/10 hover:border-white/20"
                    : "bg-[#F7FCFF] border border-[#E5F2FC] shadow-[0_4px_20px_rgba(46,94,240,0.03)] hover:shadow-[0_12px_32px_rgba(46,94,240,0.08)]"
                }`}
              >
                <div className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                <div className="px-2 pt-6 pb-2 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-2xl sm:text-[28px] font-medium transition-colors duration-300 ${
                        isDark
                          ? "text-white group-hover:text-[#60A5FA]"
                          : "text-[#0B0B0C] group-hover:text-[#2E5EF0]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm sm:text-base leading-relaxed max-w-md line-clamp-2 ${
                        isDark ? "text-zinc-400" : "text-[#6A6E6E]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-8 pt-6 border-t flex items-baseline justify-between gap-4 ${
                      isDark ? "border-white/10" : "border-[#E5F2FC]"
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[38px] sm:text-[42px] font-medium leading-none font-geist tracking-tight block ${
                          isDark ? "text-white" : "text-[#0B0B0C]"
                        }`}
                      >
                        {item.metric}
                      </span>
                      <span
                        className={`text-sm font-normal block mt-1 ${
                          isDark ? "text-zinc-400" : "text-[#6A6E6E]"
                        }`}
                      >
                        {item.metricLabel}
                      </span>
                    </div>

                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isDark
                          ? "bg-white/10 border-white/15 text-white group-hover:bg-[#2E5EF0] group-hover:border-[#2E5EF0]"
                          : "bg-white border-[#D0E6F8] text-[#2E5EF0] group-hover:bg-[#2E5EF0] group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
