"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";

export default function DemandAccelerationCaseStudies() {
  const { caseStudies } = demandAccelerationData;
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
              <Link
                href={item.href}
                className="block p-3.5 sm:p-4 rounded-[20px] bg-[#F7FCFF] border border-[#E5F2FC] shadow-[0_4px_20px_rgba(46,94,240,0.03)] hover:shadow-[0_12px_32px_rgba(46,94,240,0.08)] transition-all duration-300"
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative aspect-[5/4] w-full rounded-[16px] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                {/* Details Below Image */}
                <div className="px-2 pt-6 pb-2 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-[28px] font-medium text-[#0B0B0C] group-hover:text-[#2E5EF0] transition-colors duration-300 font-geist">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#6A6E6E] leading-relaxed max-w-md font-geist">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Metric Row */}
                  <div className="mt-8 pt-6 border-t border-[#E5F2FC] flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-[38px] sm:text-[42px] font-medium leading-none text-[#0B0B0C] font-geist tracking-tight block">
                        {item.metric}
                      </span>
                      <span className="text-sm font-normal text-[#6A6E6E] block mt-1 font-geist">
                        {item.metricLabel}
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white border border-[#D0E6F8] flex items-center justify-center text-[#2E5EF0] group-hover:bg-[#2E5EF0] group-hover:text-white transition-all duration-300">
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
