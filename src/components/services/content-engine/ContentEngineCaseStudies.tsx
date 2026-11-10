"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contentEngineData } from "@/lib/services/contentEngineData";

export default function ContentEngineCaseStudies() {
  const { caseStudies } = contentEngineData;
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  return (
    <section className="relative w-full pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-28 lg:pb-36 bg-white border-b border-neutral-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header: Title + See all button (framer-1hqe0ni) */}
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

        {/* 2-Column Case Studies Showcase (framer-opkKs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {caseStudies.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group flex flex-col justify-between p-6 sm:p-7 rounded-[20px] bg-[#f7fcff] border border-[#e1effa] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(46,94,240,0.08)] hover:border-[#badefa] transition-all duration-300"
            >
              <div>
                {/* Featured Image (framer-ntcjin) */}
                <div className="relative w-full aspect-[5/4] rounded-[16px] overflow-hidden bg-neutral-100 mb-6 sm:mb-7">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Title (framer-7q62gd) */}
                <h3 className="text-2xl sm:text-[28px] font-medium text-[#0B0B0C] tracking-[-0.02em]">
                  {item.title}
                </h3>

                {/* Short Description (framer-1xopm6g) */}
                <p className="mt-3 text-base text-[#6A6E6E] leading-[1.4em]">
                  {item.description}
                </p>
              </div>

              {/* Bottom Result Metric (framer-a548ic) */}
              <div className="mt-8 pt-6 border-t border-neutral-200/60 flex items-baseline justify-between">
                <div>
                  <div className="text-3xl sm:text-[42px] font-medium tracking-[-0.02em] text-[#0B0B0C] leading-[1.1em]">
                    {item.metric}
                  </div>
                  <div className="text-xs sm:text-[14px] text-[#6A6E6E] font-normal mt-0.5">
                    {item.metricLabel}
                  </div>
                </div>

                <Link
                  href={item.href}
                  className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 group-hover:bg-[#2E5EF0] group-hover:text-white group-hover:border-[#2E5EF0] transition-colors duration-300 shadow-xs"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
