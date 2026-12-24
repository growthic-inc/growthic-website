"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  tag: string;
  description: string;
  image?: string;
  alt?: string;
  imgClass?: string;
  isVision?: boolean;
}

const pastMilestones: Milestone[] = [
  {
    year: "2019-2020",
    title: "A Developer First",
    tag: "Origins & Technical Roots",
    description:
      "Started at the intersection of engineering and digital storytelling, building the systems mindset behind what we ship today.",
    image: "/images/about/timeline-1.png",
    alt: "Growthic early development foundation 2019-2020",
    imgClass: "object-cover object-top bg-[#f2f6ff]",
  },
  {
    year: "2021",
    title: "From Enterprise to Startup",
    tag: "Strategic Pivot",
    description:
      "Brought enterprise-grade execution and structured growth frameworks to ambitious startups ready to scale cleanly.",
    image: "/images/about/timeline-2.png",
    alt: "From Enterprise to Startup milestone 2021",
    imgClass: "object-cover object-[50%_20%]",
  },
  {
    year: "2022",
    title: "How Everything Started",
    tag: "Culture & Community",
    description:
      "Formalized our content-first brand model while anchoring Growthic in purposeful community impact beyond screens.",
    image: "/images/about/timeline-3.jpg",
    alt: "How Everything Started milestone 2022",
    imgClass: "object-cover object-center",
  },
  {
    year: "2023",
    title: "CTO Expertise",
    tag: "Systems Over Guesswork",
    description:
      "Combined technology leadership with creative production to turn scattered campaigns into repeatable demand engines.",
    image: "/images/career/team-moment-2.jpg",
    alt: "CTO Expertise milestone 2023",
    imgClass: "object-cover object-center",
  },
  {
    year: "2024",
    title: "To Our Present",
    tag: "Category Authority",
    description:
      "Expanded into full-stack brand architecture and distribution systems helping high-growth teams earn category leadership.",
    image: "/images/team-and-culture/team-group.png",
    alt: "Growthic team milestone 2024",
    imgClass: "object-cover object-top bg-[#f5f8ff]",
  },
  {
    year: "2025",
    title: "Compounding Brand Engines",
    tag: "Execution at Scale",
    description:
      "Scaled integrated editorial, founder authority, and demand pipelines across high-velocity technology and consumer brands.",
    image: "/images/career/team-moment-1.jpg",
    alt: "Growthic 2025 scaling impact",
    imgClass: "object-cover object-[50%_20%]",
  },
  {
    year: "2026",
    title: "Modern Growth Architecture",
    tag: "Today",
    description:
      "Combining human creative taste with disciplined distribution workflows to earn lasting brand trust.",
    image: "/images/about/press/awards-stage.jpg",
    alt: "Growthic 2026 leadership & recognition",
    imgClass: "object-cover object-[50%_20%] bg-[#0e1a3a]",
  },
];

const visionMilestone: Milestone = {
  year: "2034",
  title: "Our Vision Horizon",
  tag: "Where We Are Reaching",
  description:
    "Becoming the long-term growth partner ambitious companies rely on when reputation and trust matter most.",
  isVision: true,
};

const allMilestones: Milestone[] = [...pastMilestones, visionMilestone];

function VisionHorizonVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden border border-[#1a46ef]/15 bg-gradient-to-b from-[#e4f0ff] via-[#f4f8ff] to-white select-none ${
        compact
          ? "rounded-[18px] aspect-[16/10] w-full max-h-[210px] shadow-[0_8px_20px_rgba(26,70,239,0.06)]"
          : "w-full max-w-[440px] h-[250px] lg:h-[285px] rounded-[22px] shadow-[0_10px_30px_rgba(26,70,239,0.07)] group-hover:shadow-[0_18px_40px_rgba(26,70,239,0.13)] group-hover:-translate-y-1 transition-all duration-400"
      }`}
    >
      {/* Matching sitewide blueprint grid lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 85% at 50% 45%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.2) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 85% at 50% 45%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.2) 100%)",
        }}
      >
        <defs>
          <pattern
            id={compact ? "vision-grid-mobile" : "vision-grid-desktop"}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="22" x2="44" y2="22" stroke="rgb(0, 100, 194)" strokeWidth="0.85" opacity="0.12" />
            <line x1="22" y1="0" x2="22" y2="44" stroke="rgb(0, 100, 194)" strokeWidth="0.85" opacity="0.12" />
            <circle cx="22" cy="22" r="1.25" fill="rgb(0, 100, 194)" opacity="0.24" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#${compact ? "vision-grid-mobile" : "vision-grid-desktop"})`}
        />
      </svg>

      {/* Frosted blue watermark matching About Awards typography */}
      <div className="relative z-10 h-full flex items-center justify-center pb-5">
        <span
          className={`font-bold tracking-tight leading-none tabular-nums bg-gradient-to-b from-[#98c4fb] via-[#c7e0fd] to-transparent bg-clip-text text-transparent ${
            compact ? "text-[76px]" : "text-[96px] lg:text-[116px]"
          }`}
        >
          2034
        </span>
      </div>

      {/* Subtle Growthic trajectory arc echoing the timeline rail */}
      <svg
        aria-hidden="true"
        viewBox="0 0 440 140"
        className="absolute inset-x-0 bottom-0 w-full aspect-[440/140] pointer-events-none z-20"
      >
        <defs>
          <linearGradient id={compact ? "vision-fill-mobile" : "vision-fill-desktop"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a46ef" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#1a46ef" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 0 124 C 115 120, 215 84, 368 28 L 368 140 L 0 140 Z"
          fill={`url(#${compact ? "vision-fill-mobile" : "vision-fill-desktop"})`}
        />
        <path
          d="M 0 124 C 115 120, 215 84, 368 28"
          fill="none"
          stroke="#1a46ef"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 368 28 L 440 12"
          fill="none"
          stroke="#1a46ef"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="368" cy="28" r="9" fill="#dbeafe" />
        <circle cx="368" cy="28" r="4.5" fill="#1a46ef" />
      </svg>
    </div>
  );
}

export default function AboutTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const horizonGapRef = useRef<HTMLDivElement | null>(null);

  const [solidBeforeGapD, setSolidBeforeGapD] = useState("");
  const [dashedBridgeD, setDashedBridgeD] = useState("");
  const [solidAfterGapD, setSolidAfterGapD] = useState("");
  const [bridgeSpan, setBridgeSpan] = useState({ top: 0, height: 0, width: 1200 });
  const [activeRow, setActiveRow] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 80%"],
  });

  // Strict sequential handoff (anchored to 1) so no downstream segment starts ahead of the active tip
  const beforeProgress = useTransform(scrollYProgress, [0, 0.84, 1], [0, 1, 1]);
  const bridgeClipHeight = useTransform(
    scrollYProgress,
    [0, 0.84, 0.93, 1],
    [0, 0, Math.max(1, bridgeSpan.height), Math.max(1, bridgeSpan.height)]
  );
  const afterProgress = useTransform(scrollYProgress, [0, 0.93, 1], [0, 0, 1]);
  const afterOpacity = useTransform(scrollYProgress, [0, 0.928, 0.932, 1], [0, 0, 1, 1]);
  const terminalDotBg = useTransform(
    scrollYProgress,
    [0, 0.97, 1],
    ["#dbeafe", "#dbeafe", "#1a46ef"]
  );

  // Calculate exact continuous serpentine SVG path with dashed 2027-2033 horizon bridge
  const updatePath = useCallback(() => {
    if (!desktopContainerRef.current) return;
    const container = desktopContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const W = container.clientWidth;
    if (W <= 0) return;

    const R = 36;
    const strokeHalf = 1.5;
    const leftX = strokeHalf;
    const rightX = W - strokeHalf;

    let dBefore = `M ${leftX} 0`;

    pastMilestones.forEach((_, idx) => {
      const rowEl = rowRefs.current[idx];
      if (!rowEl) return;
      const rowRect = rowEl.getBoundingClientRect();
      const rowTop = rowRect.top - containerRect.top;
      const rowHeight = rowRect.height;
      const isEven = idx % 2 === 1;
      const turnHeight = 80;
      const contentHeight = Math.max(0, rowHeight - turnHeight);
      const contentBottom = rowTop + contentHeight;
      const turnMid = contentBottom + turnHeight / 2;

      if (!isEven) {
        // Rail on Left -> turn Left-to-Right
        dBefore += ` L ${leftX} ${turnMid - R}`;
        dBefore += ` A ${R} ${R} 0 0 0 ${leftX + R} ${turnMid}`;
        dBefore += ` L ${rightX - R} ${turnMid}`;
        dBefore += ` A ${R} ${R} 0 0 1 ${rightX} ${turnMid + R}`;
        dBefore += ` L ${rightX} ${rowTop + rowHeight}`;
      } else {
        // Rail on Right -> turn Right-to-Left
        dBefore += ` L ${rightX} ${turnMid - R}`;
        dBefore += ` A ${R} ${R} 0 0 1 ${rightX - R} ${turnMid}`;
        dBefore += ` L ${leftX + R} ${turnMid}`;
        dBefore += ` A ${R} ${R} 0 0 0 ${leftX} ${turnMid + R}`;
        dBefore += ` L ${leftX} ${rowTop + rowHeight}`;
      }
    });

    // Bridge gap sits after index 6 (2026, isEven=false -> ended on rightX)
    const bridgeX = rightX;
    let dBridge = "";
    let dAfter = "";
    let nextSpan = { top: 0, height: 0, width: W };

    if (horizonGapRef.current) {
      const gapRect = horizonGapRef.current.getBoundingClientRect();
      const gapTop = gapRect.top - containerRect.top;
      const gapBottom = gapRect.bottom - containerRect.top;
      dBridge = `M ${bridgeX} ${gapTop} L ${bridgeX} ${gapBottom}`;
      nextSpan = {
        top: gapTop,
        height: Math.max(0, gapBottom - gapTop),
        width: W + 16,
      };
    }

    const visionIdx = allMilestones.length - 1;
    const visionEl = rowRefs.current[visionIdx];
    if (visionEl) {
      const vRect = visionEl.getBoundingClientRect();
      const vTop = vRect.top - containerRect.top;
      const vBottom = vRect.bottom - containerRect.top;
      dAfter = `M ${bridgeX} ${vTop} L ${bridgeX} ${vBottom}`;
    }

    setSolidBeforeGapD(dBefore);
    setDashedBridgeD(dBridge);
    setBridgeSpan(nextSpan);
    setSolidAfterGapD(dAfter);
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

  const renderMilestoneRow = (item: Milestone, idx: number, isFinalVision = false) => {
    const isEven = idx % 2 === 1;
    const isHovered = activeRow === idx;

    const renderTextBlock = (alignRight: boolean) => (
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`flex flex-col justify-center space-y-3 py-2 ${
          alignRight ? "pl-4 lg:pl-8" : "pr-4 lg:pr-8"
        }`}
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span
            className={`font-bold tracking-tight leading-none tabular-nums ${
              isFinalVision
                ? "text-[44px] lg:text-[54px] text-[#1a46ef]"
                : "text-[38px] lg:text-[46px] text-[#1a46ef]"
            }`}
          >
            {item.year}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-300 ${
              isHovered
                ? "bg-[#1a46ef] text-white"
                : "bg-[#eef4ff] text-[#1a46ef]"
            }`}
          >
            {item.tag}
          </span>
        </div>
        <h3 className="text-[22px] lg:text-[26px] font-bold text-[#111111] tracking-tight">
          {item.title}
        </h3>
        <p className="text-[15px] lg:text-[16px] text-[#555566] leading-relaxed max-w-md">
          {item.description}
        </p>
      </motion.div>
    );

    const renderMediaBlock = (alignLeft: boolean) => (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full flex flex-col justify-center ${
          alignLeft ? "items-start" : "items-end"
        }`}
      >
        {isFinalVision ? (
          <VisionHorizonVisual />
        ) : (
          <div className="w-full max-w-[440px] h-[250px] lg:h-[285px] relative rounded-[22px] overflow-hidden bg-neutral-100 border border-black/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.06)] group-hover:shadow-[0_18px_40px_rgba(26,70,239,0.12)] group-hover:-translate-y-1 transition-all duration-400">
            <img
              src={item.image}
              alt={item.alt || item.title}
              className={`w-full h-full ${item.imgClass || "object-cover"} block transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        )}
      </motion.div>
    );

    return (
      <div
        key={item.year}
        ref={(el) => {
          rowRefs.current[idx] = el;
        }}
        onMouseEnter={() => setActiveRow(idx)}
        onMouseLeave={() => setActiveRow(null)}
        className="relative group"
      >
        {/* Row 0 Start Node */}
        {idx === 0 && (
          <div className="absolute -top-3.5 -left-[7px] w-[17px] h-[17px] rounded-full bg-[#1a46ef] ring-4 ring-blue-100 z-20" />
        )}

        {/* Per-Milestone Rail Node Dot */}
        <div
          className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[13px] h-[13px] rounded-full z-20 transition-all duration-300 border-2 border-white ${
            !isEven ? "-left-[5px]" : "-right-[5px]"
          } ${
            isHovered || isFinalVision
              ? "bg-[#1a46ef] ring-4 ring-blue-200 scale-125"
              : "bg-[#1a46ef]/85 ring-2 ring-blue-100"
          }`}
        />

        {/* Row Content Grid */}
        <div className="relative">
          <div
            className={`grid grid-cols-2 gap-10 lg:gap-14 items-center pt-10 sm:pt-12 pb-2 ${
              !isEven ? "pl-12 lg:pl-16 pr-0" : "pr-12 lg:pr-16 pl-0"
            }`}
          >
            {!isEven ? (
              <>
                {renderTextBlock(false)}
                {renderMediaBlock(false)}
              </>
            ) : (
              <>
                {renderMediaBlock(true)}
                {renderTextBlock(true)}
              </>
            )}
          </div>
        </div>

        {/* Turn Spacer or Terminal Dot */}
        {!isFinalVision ? (
          <div className="relative h-20 w-full pointer-events-none" />
        ) : (
          <div className="relative h-12 w-full">
            <motion.div
              className="absolute -bottom-2 -right-[7px] w-[17px] h-[17px] rounded-full z-20 ring-4 ring-blue-100 transition-colors duration-300"
              style={{ backgroundColor: terminalDotBg }}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-24 bg-white overflow-hidden">
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
          {/* DESKTOP VIEW: Continuous Serpentine S-Curve Line */}
          <div ref={desktopContainerRef} className="hidden md:block relative">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* 1. Solid serpentine track 2019 -> 2026 */}
              {solidBeforeGapD && (
                <>
                  <path
                    d={solidBeforeGapD}
                    fill="none"
                    stroke="#dbeafe"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    d={solidBeforeGapD}
                    fill="none"
                    stroke="#1a46ef"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ pathLength: beforeProgress }}
                  />
                </>
              )}

              {/* 2. Dashed Journey Corridor 2027 -> 2033 (clip reveal preserves crisp 7 9 dashes) */}
              {dashedBridgeD && (
                <>
                  <defs>
                    <clipPath id="about-timeline-bridge-clip">
                      <motion.rect
                        x={-8}
                        y={bridgeSpan.top}
                        width={bridgeSpan.width}
                        height={bridgeClipHeight}
                      />
                    </clipPath>
                  </defs>
                  <path
                    d={dashedBridgeD}
                    fill="none"
                    stroke="#dbeafe"
                    strokeWidth="3"
                    strokeDasharray="7 9"
                    strokeLinecap="round"
                  />
                  <path
                    d={dashedBridgeD}
                    fill="none"
                    stroke="#1a46ef"
                    strokeWidth="3"
                    strokeDasharray="7 9"
                    strokeLinecap="round"
                    clipPath="url(#about-timeline-bridge-clip)"
                  />
                </>
              )}

              {/* 3. Final Solid Rail into 2034 Vision */}
              {solidAfterGapD && (
                <>
                  <path
                    d={solidAfterGapD}
                    fill="none"
                    stroke="#dbeafe"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d={solidAfterGapD}
                    fill="none"
                    stroke="#1a46ef"
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{ pathLength: afterProgress, opacity: afterOpacity }}
                  />
                </>
              )}
            </svg>

            {/* Milestones 2019-2020 through 2026 */}
            {pastMilestones.map((item, idx) => renderMilestoneRow(item, idx, false))}

            {/* Journey Horizon Break (2027 - 2033) */}
            <div
              ref={horizonGapRef}
              className="relative h-40 sm:h-48 w-full flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#f4f8ff] border border-[#1a46ef]/20 shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#1a46ef] animate-pulse" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#1a46ef] tracking-wide uppercase">
                  Continuing The Journey · 2027 → 2033
                </span>
              </motion.div>
            </div>

            {/* 2034 Vision Milestone */}
            {renderMilestoneRow(visionMilestone, allMilestones.length - 1, true)}
          </div>

          {/* MOBILE VIEW: Vertical Timeline with Left Rail */}
          <div className="block md:hidden relative pl-6">
            <div className="absolute left-2 top-3 bottom-6 w-[3px] bg-[#dbeafe] rounded-full" />
            <motion.div
              className="absolute left-2 top-3 w-[3px] bg-[#1a46ef] rounded-full origin-top"
              style={{
                bottom: 24,
                scaleY: scrollYProgress,
                transformOrigin: "top",
              }}
            />

            <div className="space-y-12">
              {pastMilestones.map((item) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-6"
                >
                  <div className="absolute -left-[21px] top-1.5 w-[15px] h-[15px] rounded-full bg-[#1a46ef] ring-4 ring-blue-100 z-10" />

                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[30px] font-bold text-[#1a46ef] tracking-tight leading-none">
                        {item.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#eef4ff] text-[#1a46ef] text-[11px] font-medium">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-[19px] font-bold text-[#111111]">{item.title}</h3>
                    <p className="text-[14px] text-[#555566] leading-relaxed">
                      {item.description}
                    </p>

                    {item.image && (
                      <div className="rounded-[18px] overflow-hidden bg-neutral-100 border border-black/[0.06] shadow-[0_8px_20px_rgba(0,0,0,0.05)] aspect-[16/10] w-full max-h-[210px]">
                        <img
                          src={item.image}
                          alt={item.alt || item.title}
                          className={`w-full h-full ${item.imgClass || "object-cover"} block`}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Mobile Journey Horizon Break */}
              <div className="relative pl-6 py-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#f4f8ff] border border-[#1a46ef]/20">
                  <span className="w-2 h-2 rounded-full bg-[#1a46ef] animate-pulse" />
                  <span className="text-[11px] font-semibold text-[#1a46ef] tracking-wide uppercase">
                    Journey Continues · 2027 → 2033
                  </span>
                </div>
              </div>

              {/* Mobile 2034 Vision */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-6"
              >
                <div className="absolute -left-[21px] top-1.5 w-[15px] h-[15px] rounded-full bg-[#1a46ef] ring-4 ring-blue-100 z-10" />

                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-[32px] font-bold text-[#1a46ef] tracking-tight leading-none">
                      {visionMilestone.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#eef4ff] text-[#1a46ef] text-[11px] font-medium">
                      {visionMilestone.tag}
                    </span>
                  </div>
                  <h3 className="text-[19px] font-bold text-[#111111]">
                    {visionMilestone.title}
                  </h3>
                  <p className="text-[14px] text-[#555566] leading-relaxed">
                    {visionMilestone.description}
                  </p>

                  <VisionHorizonVisual compact />
                </div>

                <motion.div
                  className="absolute -left-[21px] -bottom-6 w-[15px] h-[15px] rounded-full ring-4 ring-blue-100 z-10 transition-colors duration-300"
                  style={{ backgroundColor: terminalDotBg }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
