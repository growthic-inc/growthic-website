"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import WaveShaderCanvas from "@/components/WaveShaderCanvas";

export default function CtaBanner() {
  return (
    <section className="bg-white pt-6 pb-12">
      <div className="max-w-[1200px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-[500px] rounded-[24px] overflow-hidden flex flex-col items-center justify-center text-center px-6 select-none bg-[#030e2c]"
        >
          {/* Framer CTA Background Container (framer-xjod9v equivalent: inset -392px 0 -393px) */}
          <div
            className="absolute pointer-events-none z-0 overflow-hidden"
            style={{
              top: "-392px",
              bottom: "-393px",
              left: 0,
              right: 0,
            }}
          >
            {/* Framer Base Smooth Gradient Image */}
            <img
              src="https://framerusercontent.com/images/xseooX1Sl3K4zM0FXuFbLzuDtPE.png?width=2896&height=2042"
              alt="Footer CTA Background"
              className="absolute inset-0 w-full h-full pointer-events-none select-none"
              style={{
                display: "block",
                objectPosition: "center",
                objectFit: "fill",
              }}
              loading="eager"
            />

            {/* Framer Animated Wave Shader Canvas (framer-13hwc7r-container equivalent) */}
            <div
              className="absolute left-0 right-0 pointer-events-none"
              style={{
                height: "579px",
                top: "calc(50.8171% - 289.5px)",
                opacity: 0.28,
              }}
            >
              <div className="w-full h-full relative overflow-hidden">
                <WaveShaderCanvas speed={1.2} />
              </div>
            </div>
          </div>

          {/* Foreground Content Group (framer-j4jkzt & framer-vbrucz) */}
          <div className="relative z-10 flex flex-col items-center max-w-[643px] mx-auto">
            {/* Pill Badge */}
            <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-white/[0.12] backdrop-blur-md text-white text-[12px] font-medium tracking-[0.04em] uppercase mb-5 select-none border border-white/10">
              LET&apos;S TALK
            </div>

            {/* Main Headline */}
            <h3 className="text-3xl sm:text-5xl md:text-[48px] font-medium text-white tracking-[-0.01em] leading-[1.16] mb-8 font-sans">
              Lorem ippsum is simply dummy text of the printing
            </h3>

            {/* Action Buttons (framer-chr1kx) */}
            <div className="flex flex-row items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center px-7 py-3 rounded-full bg-white text-[#040409] font-medium text-[15px] hover:bg-neutral-100 transition-colors shadow-sm select-none"
              >
                <span className="relative inline-flex flex-col overflow-hidden">
                  <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    Get Started
                  </span>
                  <span
                    className="absolute top-0 left-0 inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    Get Started
                  </span>
                </span>
              </Link>

              <Link
                href="/demo"
                className="group relative inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/[0.12] hover:bg-white/[0.18] backdrop-blur-md text-white font-medium text-[15px] border border-white/15 transition-colors select-none"
              >
                <span className="relative inline-flex flex-col overflow-hidden">
                  <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    Watch Demo
                  </span>
                  <span
                    className="absolute top-0 left-0 inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    Watch Demo
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
