"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function JoinCultureCta() {
  return (
    <section className="relative w-full pt-6 sm:pt-8 pb-0 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#161616] leading-[1.12]"
          >
            Want To Be <br className="hidden sm:block" />
            <span className="font-serif italic font-bold text-[#1A46EF]">
              Part{" "}
            </span>
            <span className="text-[#0f0c09]">Of It?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed"
          >
            Our mission is to provide tailored solutions with a focus on transparency, dependability, and client satisfaction.
          </motion.p>
        </div>

        {/* Team Group Hero Banner Container - Clean transparent image touching the CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          <img
            src="/images/team-and-culture/team-group.png"
            alt="Growthic Team Culture"
            className="w-full h-auto block select-none"
          />

          {/* Floating Action Pill Button to Apply / Explore Roles */}
          <div className="absolute bottom-6 right-4 sm:bottom-8 sm:right-8 z-20">
            <Link
              href="/career"
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/95 hover:bg-white text-neutral-900 font-medium text-sm sm:text-base shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-neutral-200/80 backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 group"
            >
              <span>Explore Open Roles</span>
              <ArrowUpRight className="w-4 h-4 text-[#1A46EF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
