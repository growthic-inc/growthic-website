"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Magnetic from "@/components/Magnetic";

const metricsData = [
  {
    id: "metric-1",
    value: "98%",
    label: "High accuracy real-time system outputs",
    nodeLeft: "16.67%",
  },
  {
    id: "metric-2",
    value: "240+",
    label: "Automated workflows with refined enterprise",
    nodeLeft: "50%",
  },
  {
    id: "metric-3",
    value: "12.6M+",
    label: "Total client-facing interactions and actionable insights",
    nodeLeft: "83.33%",
  },
];

export default function RealPerformanceMetrics() {
  const runwayRef = useRef<HTMLDivElement>(null);

  // 1. Scroll progression for the pinned section
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Smooth, fluid spring physics for organic scroll response
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 24,
    stiffness: 160,
    mass: 0.2,
  });

  // 2. Horizontal line fill progress: 0% to 100% across the full runway
  const lineScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  // 3. Metric 1 (Point 1 at 16.67%): Reveals upward when line arrives (~0.10 to 0.22)
  const metric1Y = useTransform(smoothProgress, [0.10, 0.22], [42, 0]);
  const metric1Opacity = useTransform(smoothProgress, [0.10, 0.22], [0, 1]);
  const node1Border = useTransform(smoothProgress, [0.12, 0.18], ["#d4d4d8", "#111111"]);
  const node1Scale = useTransform(smoothProgress, [0.12, 0.17, 0.23], [1, 1.35, 1]);

  // 4. Metric 2 (Point 2 at 50%): Reveals upward when line arrives (~0.42 to 0.54)
  const metric2Y = useTransform(smoothProgress, [0.42, 0.54], [42, 0]);
  const metric2Opacity = useTransform(smoothProgress, [0.42, 0.54], [0, 1]);
  const node2Border = useTransform(smoothProgress, [0.44, 0.50], ["#d4d4d8", "#111111"]);
  const node2Scale = useTransform(smoothProgress, [0.44, 0.49, 0.55], [1, 1.35, 1]);

  // 5. Metric 3 (Point 3 at 83.33%): Reveals upward when line arrives (~0.74 to 0.86)
  const metric3Y = useTransform(smoothProgress, [0.74, 0.86], [42, 0]);
  const metric3Opacity = useTransform(smoothProgress, [0.74, 0.86], [0, 1]);
  const node3Border = useTransform(smoothProgress, [0.76, 0.82], ["#d4d4d8", "#111111"]);
  const node3Scale = useTransform(smoothProgress, [0.76, 0.81, 0.87], [1, 1.35, 1]);

  // 6. CTA Button fade-in once metrics are established
  const ctaOpacity = useTransform(smoothProgress, [0.80, 0.94], [0.3, 1]);
  const ctaY = useTransform(smoothProgress, [0.80, 0.94], [16, 0]);

  return (
    <section ref={runwayRef} className="relative w-full h-[280vh] bg-white">
      {/* Pinned Sticky Viewport: Remains pinned until line reaches 100% */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 bg-white select-none">
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center">
          {/* Growth Signals Badge with Infinite 360° Clockwise Linear Rotation */}
          <div className="inline-flex items-center gap-2 text-[#555566] text-[14px] font-normal mb-6 select-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, ease: "linear", repeat: Infinity }}
              className="w-4 h-4 flex items-center justify-center shrink-0"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#555566]"
              >
                <circle cx="12" cy="5" r="2.5" />
                <circle cx="5.9" cy="15.5" r="2.5" />
                <circle cx="18.1" cy="15.5" r="2.5" />
                <line x1="10.8" y1="7.1" x2="7.1" y2="13.4" />
                <line x1="8.4" y1="15.5" x2="15.6" y2="15.5" />
                <line x1="16.9" y1="13.4" x2="13.2" y2="7.1" />
              </svg>
            </motion.div>
            <span>Growth Signals</span>
          </div>

          {/* Main Heading: 48px, Font Weight 400 */}
          <h2
            className="text-[32px] sm:text-[40px] md:text-[48px] font-normal text-[#111111] tracking-[-0.02em] leading-[1.15] max-w-4xl mx-auto mb-14 sm:mb-16 [text-wrap:balance]"
            style={{ fontWeight: 400, textWrap: "balance" }}
          >
            Real performance metrics powered by intelligent systems and{" "}
            <span className="text-[#1a46ef]">scalable automation</span>
          </h2>

          {/* Metrics Progression Container */}
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
            {/* Horizontal Line with 3 Points: Fills continuously from left to right */}
            <div className="relative w-full h-4 mb-8 flex items-center">
              {/* Subtle background track line spanning across full width */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[1.5px] bg-neutral-200" />

              {/* Active progressive dark fill line */}
              <motion.div
                style={{
                  scaleX: lineScaleX,
                  transformOrigin: "left",
                }}
                className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[1.5px] bg-[#111111]"
              />

              {/* 3 Nodes centered above each metric column */}
              <div className="relative z-10 w-full grid grid-cols-3 gap-4 sm:gap-8">
                {/* Point 1 (above Metric 1: 98%) */}
                <div className="flex justify-center items-center">
                  <motion.div
                    style={{
                      borderColor: node1Border,
                      scale: node1Scale,
                    }}
                    className="w-2.5 h-2.5 rounded-full border-[1.5px] bg-white transition-colors"
                  />
                </div>

                {/* Point 2 (above Metric 2: 240+) */}
                <div className="flex justify-center items-center">
                  <motion.div
                    style={{
                      borderColor: node2Border,
                      scale: node2Scale,
                    }}
                    className="w-2.5 h-2.5 rounded-full border-[1.5px] bg-white transition-colors"
                  />
                </div>

                {/* Point 3 (above Metric 3: 12.6M+) */}
                <div className="flex justify-center items-center">
                  <motion.div
                    style={{
                      borderColor: node3Border,
                      scale: node3Scale,
                    }}
                    className="w-2.5 h-2.5 rounded-full border-[1.5px] bg-white transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* 3 Metric Columns: Progressively reveal upward as the line reaches each point */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {/* Metric 1 (98%) */}
              <motion.div
                style={{
                  y: metric1Y,
                  opacity: metric1Opacity,
                }}
                className="flex flex-col items-center"
              >
                <div
                  className="text-[32px] sm:text-[44px] md:text-[48px] font-normal text-[#111111] tracking-tight leading-none"
                  style={{ fontWeight: 400 }}
                >
                  {metricsData[0].value}
                </div>
                <p className="text-[12px] sm:text-[14px] md:text-[15px] text-[#666677] leading-relaxed mt-3 max-w-[220px]">
                  {metricsData[0].label}
                </p>
              </motion.div>

              {/* Metric 2 (240+) */}
              <motion.div
                style={{
                  y: metric2Y,
                  opacity: metric2Opacity,
                }}
                className="flex flex-col items-center"
              >
                <div
                  className="text-[32px] sm:text-[44px] md:text-[48px] font-normal text-[#111111] tracking-tight leading-none"
                  style={{ fontWeight: 400 }}
                >
                  {metricsData[1].value}
                </div>
                <p className="text-[12px] sm:text-[14px] md:text-[15px] text-[#666677] leading-relaxed mt-3 max-w-[220px]">
                  {metricsData[1].label}
                </p>
              </motion.div>

              {/* Metric 3 (12.6M+) */}
              <motion.div
                style={{
                  y: metric3Y,
                  opacity: metric3Opacity,
                }}
                className="flex flex-col items-center"
              >
                <div
                  className="text-[32px] sm:text-[44px] md:text-[48px] font-normal text-[#111111] tracking-tight leading-none"
                  style={{ fontWeight: 400 }}
                >
                  {metricsData[2].value}
                </div>
                <p className="text-[12px] sm:text-[14px] md:text-[15px] text-[#666677] leading-relaxed mt-3 max-w-[220px]">
                  {metricsData[2].label}
                </p>
              </motion.div>
            </div>
          </div>

          {/* CTA Button */}
          <motion.div
            style={{
              opacity: ctaOpacity,
              y: ctaY,
            }}
            className="mt-12 sm:mt-14 flex justify-center"
          >
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full bg-[#1a46ef] hover:bg-blue-600 text-white font-medium text-[15px] transition-all shadow-[0_4px_16px_rgba(26,70,239,0.25)] hover:shadow-[0_6px_22px_rgba(26,70,239,0.35)] active:scale-95 inline-block"
              >
                Let&apos;s connect
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
