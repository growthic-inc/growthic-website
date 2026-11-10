"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export default function EmployerBrandingCaseStudies() {
  const { caseStudies } = employerBrandingData;
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  return (
    <section className="relative w-full pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-28 lg:pb-36 bg-white border-b border-neutral-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header: Title + See all button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-tight text-[#050406] leading-tight font-geist"
          >
            {caseStudies.heading}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href={caseStudies.ctaHref}
              onMouseEnter={() => setIsBtnHovered(true)}
              onMouseLeave={() => setIsBtnHovered(false)}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2E5EF0] text-white text-sm sm:text-base font-medium shadow-[0_8px_20px_rgba(46,94,240,0.25)] hover:bg-[#2550d4] transition-all duration-300"
            >
              <span>{caseStudies.ctaText}</span>
              <ArrowUpRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  isBtnHovered ? "translate-x-0.5 -translate-y-0.5" : ""
                }`}
              />
            </Link>
          </motion.div>
        </div>

        {/* 2-Column Case Studies Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {caseStudies.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: idx * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group block"
            >
              <Link href={item.href} className="block">
                {/* Image Container with Hover Zoom */}
                <div className="relative aspect-[5/4] w-full rounded-[24px] sm:rounded-[30px] overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300" />
                </div>

                {/* Details Card Below Image */}
                <div className="mt-6 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-neutral-900 group-hover:text-[#2E5EF0] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
                        {item.description}
                      </p>
                    </div>

                    {/* Metric Highlight Badge */}
                    <div className="flex flex-col items-end shrink-0 text-right pl-2">
                      <span className="text-3xl sm:text-4xl font-bold text-[#2E5EF0] font-geist">
                        {item.metric}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-neutral-500 uppercase tracking-wider mt-0.5">
                        {item.metricLabel}
                      </span>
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
