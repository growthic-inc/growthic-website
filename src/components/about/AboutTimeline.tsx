"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const milestones: Milestone[] = [
  {
    year: "2019-2020",
    title: "A Developer First",
    description:
      "We start with your ideas and vision, shaping the concept that lays the foundation for your future space.",
    image: "/images/about/timeline-1-developer.png",
    alt: "Growthic early development foundation 2019-2020",
  },
  {
    year: "2021",
    title: "From Enterprise to Startup",
    description:
      "We tackle every detail with expert planning, selecting high-integrity materials, and maintaining master engineering.",
    image: "/images/about/timeline-2.png",
    alt: "From Enterprise to Startup milestone 2021",
  },
  {
    year: "2022",
    title: "How Everything Started",
    description:
      "Our dedication crafting fine design led to with exceptional quality standards and exceptional craftsmanship.",
    image: "/images/about/timeline-3.jpg",
    alt: "How Everything Started milestone 2022",
  },
  {
    year: "2023",
    title: "CTO Expertise",
    description:
      "We infuse each project with unique architectural elements to elevate the way you experience space.",
    image: "/images/about/timeline-4.png",
    alt: "CTO Expertise milestone 2023",
  },
  {
    year: "2024",
    title: "To Our Present",
    description:
      "We complete every detail to deliver a seamless final harmony for you to enjoy.",
    image: "/images/about/timeline-5.png",
    alt: "To Our Present milestone 2024",
  },
];

export default function AboutTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [pathD, setPathD] = useState("");

  // Scroll progression: maps scroll position as the timeline passes through the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 75%"],
  });

  // Terminal node dot transition: lights up in dark blue once the scroll-synced line reaches the end
  const terminalDotBg = useTransform(scrollYProgress, [0.96, 1], ["#dbeafe", "#1a46ef"]);

  // Calculate the continuous serpentine S-curve SVG path based on responsive row dimensions
  const updatePath = useCallback(() => {
    if (!desktopContainerRef.current) return;
    const container = desktopContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const W = container.clientWidth;
    if (W <= 0) return;

    const R = 36; // Curve radius matching the serpentine bends
    const strokeHalf = 1.5; // Center of the 3px stroke
    const leftX = strokeHalf;
    const rightX = W - strokeHalf;

    let d = `M ${leftX} 0`;

    milestones.forEach((_, idx) => {
      const rowEl = rowRefs.current[idx];
      if (!rowEl) return;
      const rowRect = rowEl.getBoundingClientRect();
      const rowTop = rowRect.top - containerRect.top;
      const rowHeight = rowRect.height;
      const isEven = idx % 2 === 1;
      const isLast = idx === milestones.length - 1;

      // Bottom connector spacer height: 80px for intermediate turns, 64px for terminal tail
      const turnHeight = isLast ? 64 : 80;
      const contentHeight = Math.max(0, rowHeight - turnHeight);
      const contentBottom = rowTop + contentHeight;

      if (!isEven) {
        // Rail on Left
        const turnMid = contentBottom + 40;
        if (!isLast) {
          d += ` L ${leftX} ${turnMid - R}`;
          // Smooth curve down & right to horizontal line
          d += ` A ${R} ${R} 0 0 0 ${leftX + R} ${turnMid}`;
          // Horizontal line to right
          d += ` L ${rightX - R} ${turnMid}`;
          // Smooth curve right & down into right rail
          d += ` A ${R} ${R} 0 0 1 ${rightX} ${turnMid + R}`;
          d += ` L ${rightX} ${rowTop + rowHeight}`;
        } else {
          // Final row: straight down to terminal dot
          d += ` L ${leftX} ${rowTop + rowHeight}`;
        }
      } else {
        // Rail on Right
        const turnMid = contentBottom + 40;
        if (!isLast) {
          d += ` L ${rightX} ${turnMid - R}`;
          // Smooth curve down & left to horizontal line
          d += ` A ${R} ${R} 0 0 1 ${rightX - R} ${turnMid}`;
          // Horizontal line to left
          d += ` L ${leftX + R} ${turnMid}`;
          // Smooth curve left & down into left rail
          d += ` A ${R} ${R} 0 0 0 ${leftX} ${turnMid + R}`;
          d += ` L ${leftX} ${rowTop + rowHeight}`;
        } else {
          d += ` L ${rightX} ${rowTop + rowHeight}`;
        }
      }
    });

    setPathD(d);
  }, []);

  useEffect(() => {
    updatePath();

    window.addEventListener("resize", updatePath);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && desktopContainerRef.current) {
      ro = new ResizeObserver(() => {
        updatePath();
      });
      ro.observe(desktopContainerRef.current);
    }

    const t1 = setTimeout(updatePath, 150);
    const t2 = setTimeout(updatePath, 600);

    return () => {
      window.removeEventListener("resize", updatePath);
      ro?.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [updatePath]);

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* DESKTOP VIEW: Continuous Serpentine S-Curve Line */}
        <div ref={desktopContainerRef} className="hidden md:block relative">
          {/* Scroll-Synced Continuum Serpentine SVG Path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            {pathD && (
              <>
                {/* 1. Complete Timeline Connector: Always visible in light blue */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#dbeafe"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 2. Scroll-Linked Progress Line: Progressively filled in dark Growthic blue */}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#1a46ef"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: scrollYProgress }}
                />
              </>
            )}
          </svg>

          {milestones.map((item, idx) => {
            const isEven = idx % 2 === 1; // idx 1, 3 are Even (Image Left, Text Right, Line Right)
            const isLast = idx === milestones.length - 1;

            return (
              <div
                key={item.year}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="relative"
              >
                {/* 1. First Row Start Node Dot */}
                {idx === 0 && (
                  <div className="absolute -top-3.5 -left-[7px] w-[17px] h-[17px] rounded-full bg-[#1a46ef] ring-4 ring-blue-100 z-20" />
                )}

                {/* 2. Main Row Content */}
                <div className="relative">
                  <div
                    className={`grid grid-cols-2 gap-10 lg:gap-14 items-stretch pt-10 sm:pt-14 md:pt-16 pb-2 sm:pb-3 ${
                      !isEven ? "pl-12 lg:pl-16 pr-0" : "pr-12 lg:pr-16 pl-0"
                    }`}
                  >
                    {!isEven ? (
                      /* Odd Rows: Text on Left, Image on Right */
                      <>
                        <div className="flex flex-col justify-center space-y-4 py-4">
                          <span className="text-[44px] lg:text-[56px] font-bold text-[#1a46ef] tracking-tight block leading-none">
                            {item.year}
                          </span>
                          <h3 className="text-[22px] lg:text-[26px] font-bold text-[#111111] tracking-tight">
                            {item.title}
                          </h3>
                          <p className="text-[15px] lg:text-[16px] text-[#555566] leading-relaxed max-w-md">
                            {item.description}
                          </p>
                        </div>

                        <div className="w-full h-full flex flex-col justify-end items-end">
                          <div className="w-full h-full min-h-[380px] sm:min-h-[440px] md:min-h-[480px] lg:min-h-[520px] xl:min-h-[540px] relative rounded-[28px] overflow-hidden bg-neutral-100 border border-black/5 shadow-[0_12px_36px_rgba(0,0,0,0.06)] group">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className="w-full h-full object-cover object-center block transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Even Rows: Image on Left, Text on Right */
                      <>
                        <div className="w-full h-full flex flex-col justify-end items-start">
                          <div className="w-full h-full min-h-[380px] sm:min-h-[440px] md:min-h-[480px] lg:min-h-[520px] xl:min-h-[540px] relative rounded-[28px] overflow-hidden bg-neutral-100 border border-black/5 shadow-[0_12px_36px_rgba(0,0,0,0.06)] group">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className="w-full h-full object-cover object-center block transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col justify-center space-y-4 py-4">
                          <span className="text-[44px] lg:text-[56px] font-bold text-[#1a46ef] tracking-tight block leading-none">
                            {item.year}
                          </span>
                          <h3 className="text-[22px] lg:text-[26px] font-bold text-[#111111] tracking-tight">
                            {item.title}
                          </h3>
                          <p className="text-[15px] lg:text-[16px] text-[#555566] leading-relaxed max-w-md">
                            {item.description}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* 3. Bottom Connector / Serpentine Turn Spacer (Preserves exact layout dimensions) */}
                {!isLast ? (
                  <div className="relative h-20 w-full pointer-events-none" />
                ) : (
                  /* 4. Terminal Tail Spacer & Final Node Dot */
                  <div className="relative h-16 w-full">
                    <motion.div
                      className="absolute -bottom-3 -left-[7px] w-[17px] h-[17px] rounded-full z-20 ring-4 ring-blue-100 transition-colors duration-300"
                      style={{ backgroundColor: terminalDotBg }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE VIEW: Vertical Timeline with Left Rail */}
        <div className="block md:hidden relative pl-6">
          {/* Complete base rail in light blue */}
          <div className="absolute left-2 top-3 bottom-6 w-[3px] bg-[#dbeafe] rounded-full" />

          {/* Scroll-synced progress rail in dark Growthic blue */}
          <motion.div
            className="absolute left-2 top-3 w-[3px] bg-[#1a46ef] rounded-full origin-top"
            style={{
              bottom: 24,
              scaleY: scrollYProgress,
              transformOrigin: "top",
            }}
          />

          <div className="space-y-16">
            {milestones.map((item, idx) => {
              const isLast = idx === milestones.length - 1;

              return (
                <div key={item.year} className="relative pl-6">
                  {/* Node Dot on Rail */}
                  <div className="absolute -left-[21px] top-1.5 w-[15px] h-[15px] rounded-full bg-[#1a46ef] ring-4 ring-blue-100 z-10" />

                  {/* Milestone Content */}
                  <div className="space-y-4">
                    <span className="text-[34px] font-bold text-[#1a46ef] tracking-tight block leading-none">
                      {item.year}
                    </span>
                    <h3 className="text-[20px] font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#555566] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="rounded-[24px] overflow-hidden bg-neutral-100 border border-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] aspect-[4/3] w-full">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover object-center block"
                      />
                    </div>
                  </div>

                  {/* Terminal dot on last item */}
                  {isLast && (
                    <motion.div
                      className="absolute -left-[21px] -bottom-8 w-[15px] h-[15px] rounded-full ring-4 ring-blue-100 z-10 transition-colors duration-300"
                      style={{ backgroundColor: terminalDotBg }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

