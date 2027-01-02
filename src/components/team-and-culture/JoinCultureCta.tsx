"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RollingText from "@/components/ui/RollingText";
import SectionHeading, { SectionAccent } from "@/components/ui/SectionHeading";

export default function JoinCultureCta() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <section className="relative w-full pt-6 sm:pt-8 pb-0 bg-surface">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <SectionHeading
            align="center"
            title={
              <>
                Want To Be <br className="hidden sm:block" />
                <SectionAccent>Part</SectionAccent> Of It?
              </>
            }
            subtitle={
              <>
                We are always looking for sharp writers, designers, editors,{" "}
                <br />
                and strategists who care deeply about craft and ownership.
              </>
            }
          />
        </motion.div>

        {/* Team Group Hero Banner Container - Clean transparent image touching the CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          <Image
            src="/images/team-and-culture/team-group.png"
            alt="Growthic Team Culture"
            width={1440}
            height={782}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="w-full h-auto block select-none"
          />

          {/* Floating Action Pill Button to Apply / Explore Roles */}
          <div className="absolute bottom-3 right-3 sm:bottom-8 sm:right-8 z-20">
            <Link
              href="/career"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="inline-flex items-center gap-2 sm:gap-2.5 px-4 py-2 sm:px-6 sm:py-3.5 rounded-full bg-white/95 hover:bg-white hover:opacity-90 text-neutral-900 font-medium text-xs sm:text-base shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-neutral-200/80 backdrop-blur-md transition-all duration-300 hover:shadow-2xl active:scale-95 group"
            >
              <RollingText text="Explore Open Roles" isHovered={isHovered} />
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
