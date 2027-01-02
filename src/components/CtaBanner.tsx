"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import WaveShaderCanvas from "@/components/WaveShaderCanvas";

interface CtaBannerProps {
  className?: string;
  cardClassName?: string;
}

export default function CtaBanner({
  className,
  cardClassName = "",
}: CtaBannerProps = {}) {
  return (
    <section className={`bg-white ${className !== undefined ? className : "pt-6 pb-12"}`}>
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`relative w-full h-[500px] rounded-tok-xl overflow-hidden flex flex-col items-center justify-center text-center px-6 select-none bg-brand-navy ${cardClassName}`}
        >
          {/* Documented WaveShaderCanvas WebGL/Canvas2D artwork backdrop */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-brand-dark">
            {/* CSS base gradient matching obsidian-to-cobalt shader for instant render */}
            {/* eslint-disable-next-line growthic/no-raw-hex -- documented WaveShaderCanvas gradient stop match */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#010513] via-[#03123b] to-[#08309e]" />

            {/* High-Performance Continuous Animated Directional Fluid Canvas */}
            <div className="absolute inset-0 w-full h-full">
              <WaveShaderCanvas speed={8} />
            </div>
          </div>

          {/* Foreground Content Group */}
          <div className="relative z-10 flex flex-col items-center max-w-[680px] mx-auto">
            {/* Pill Badge */}
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-pill bg-white/[0.08] backdrop-blur-md text-white/90 text-sm font-medium tracking-[0.04em] uppercase mb-5 select-none border border-white/[0.08]">
              LET&apos;S TALK
            </div>

            {/* Main Headline */}
            <h3 className="text-style-h2-lg text-white mb-8">
              Turn Your Business Into A Brand People Remember
            </h3>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center px-7 py-3.5 rounded-pill bg-surface text-brand-dark font-medium text-lg hover:bg-neutral-100 transition-colors shadow-tok-sm select-none whitespace-nowrap"
              >
                <span className="relative inline-flex flex-col overflow-hidden">
                  <span className="inline-block transition-transform duration-300 ease-smooth group-hover:-translate-y-full">
                    Get Started
                  </span>
                  <span
                    className="absolute top-0 left-0 inline-block transition-transform duration-300 ease-smooth translate-y-full group-hover:translate-y-0 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    Get Started
                  </span>
                </span>
              </Link>

              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center px-7 py-3.5 rounded-pill bg-white/[0.10] hover:bg-white/[0.16] backdrop-blur-md text-white font-medium text-lg border border-white/[0.12] transition-colors select-none whitespace-nowrap"
              >
                <span className="relative inline-flex flex-col overflow-hidden">
                  <span className="inline-block transition-transform duration-300 ease-smooth group-hover:-translate-y-full">
                    Let&apos;s make it happen
                  </span>
                  <span
                    className="absolute top-0 left-0 inline-block transition-transform duration-300 ease-smooth translate-y-full group-hover:translate-y-0 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    Let&apos;s make it happen
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
