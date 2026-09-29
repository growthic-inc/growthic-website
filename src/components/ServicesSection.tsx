"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";

interface ServiceItem {
  number: string;
  title: string;
  desc: string;
  image: string;
  accentBadge?: string;
  highlightStat?: string;
}

const servicesData: ServiceItem[] = [
  {
    number: "01",
    title: "Brand & Strategy",
    desc: "We manage your social platforms with strategic content, consistent branding, and audience-focused campaigns that drive growth.",
    image: "https://framerusercontent.com/images/f8IP80KTiRdtfNXaY4wrF2UEcT0.png",
    accentBadge: "Instagram ↑ 85%",
    highlightStat: "156k Reach",
  },
  {
    number: "02",
    title: "Content & Design",
    desc: "We craft engaging visuals, videos, and stories that capture attention and turn viewers into loyal followers.",
    image: "https://framerusercontent.com/images/f8IP80KTiRdtfNXaY4wrF2UEcT0.png",
    accentBadge: "Retention ↑ 92%",
    highlightStat: "2.4M Views",
  },
  {
    number: "03",
    title: "Personal Branding",
    desc: "We use targeted strategies and campaigns to increase reach, generate leads, and help your brand grow faster.",
    image: "https://framerusercontent.com/images/f8IP80KTiRdtfNXaY4wrF2UEcT0.png",
    accentBadge: "Influence ↑ 140%",
    highlightStat: "48k Network",
  },
  {
    number: "04",
    title: "Social & Organic Growth",
    desc: "Predictable algorithmic distribution, community building, and viral acquisition loops that compound over time.",
    image: "https://framerusercontent.com/images/f8IP80KTiRdtfNXaY4wrF2UEcT0.png",
    accentBadge: "TikTok ↑ 76%",
    highlightStat: "32.4k Visits",
  },
];

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse tilt interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 200 };
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0.2, rotateX: 32, y: 90 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -15% 0px" }}
      transition={{
        type: "spring",
        damping: 45,
        stiffness: 240,
        mass: 1,
        delay: index * 0.08,
      }}
      style={{
        transformPerspective: 1200,
        rotateX: tiltX,
        rotateY: tiltY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[900px] mx-auto rounded-[20px] bg-white border border-[#e1e1e1] shadow-sm hover:shadow-xl transition-shadow duration-300 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 overflow-hidden group"
    >
      {/* Subtle corner light sheen */}
      <div className="absolute -inset-px rounded-[20px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-blue-500/5 via-transparent to-blue-500/10" />

      {/* Left Column: Number Badge, Title, Description */}
      <div className="flex-1 space-y-5 z-10 w-full md:w-auto">
        {/* Pill Badge with number */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#e1e1e1] bg-white shadow-xs">
          <span className="text-[14px] font-semibold text-[#2346ef]">
            {item.number}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl sm:text-[28px] font-bold text-[#171717] font-sans tracking-tight">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#343434]/80 font-normal max-w-[420px]">
          {item.desc}
        </p>
      </div>

      {/* Right Column: 3D Isometric Glassmorphic Graphic */}
      <div className="w-full md:w-[460px] h-[260px] sm:h-[290px] relative rounded-[16px] overflow-hidden flex items-center justify-center shrink-0 z-10">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="eager"
        />
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white pt-20 pb-36 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row: Badge + Title on Left, Learn More button on Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="space-y-4 max-w-[580px]">
            {/* Category Badge with Network / 3-node icon */}
            <div className="flex items-center gap-2 text-[#575757]">
              <svg
                viewBox="0 0 20 20"
                width="20"
                height="20"
                className="w-5 h-5 fill-[#575757] shrink-0"
              >
                <path d="M 3.958 0 C 2.485 0 1.291 1.194 1.291 2.667 C 1.291 3.415 1.602 4.09 2.1 4.575 L 0 8.249 L 1.159 8.908 L 3.261 5.23 C 3.484 5.29 3.715 5.333 3.958 5.333 C 5.43 5.333 6.624 4.139 6.624 2.667 C 6.624 1.194 5.43 0 3.958 0 Z M 3.958 4 C 3.221 4 2.624 3.403 2.624 2.667 C 2.624 1.93 3.221 1.333 3.958 1.333 C 4.694 1.333 5.291 1.93 5.291 2.667 C 5.291 3.403 4.694 4 3.958 4 Z" />
                <path d="M 5.239 2 C 4.941 0.852 3.908 0 2.667 0 C 1.194 0 0 1.194 0 2.667 C 0 4.139 1.194 5.333 2.667 5.333 C 3.908 5.333 4.941 4.481 5.239 3.333 L 9.393 3.333 L 9.393 2 Z M 2.667 4 C 1.93 4 1.333 3.403 1.333 2.667 C 1.333 1.93 1.93 1.333 2.667 1.333 C 3.403 1.333 4 1.93 4 2.667 C 4 3.403 3.403 4 2.667 4 Z" />
                <path d="M 3.958 3.575 C 3.715 3.575 3.484 3.618 3.261 3.679 L 1.159 0 L 0 0.66 L 2.1 4.333 C 1.602 4.818 1.291 5.492 1.291 6.242 C 1.291 7.714 2.485 8.908 3.958 8.908 C 5.43 8.908 6.624 7.714 6.624 6.242 C 6.624 4.769 5.43 3.575 3.958 3.575 Z M 3.958 7.575 C 3.221 7.575 2.624 6.978 2.624 6.242 C 2.624 5.505 3.221 4.908 3.958 4.908 C 4.694 4.908 5.291 5.505 5.291 6.242 C 5.291 6.978 4.694 7.575 3.958 7.575 Z" />
              </svg>
              <span className="text-[14px] font-medium text-[#575757] tracking-tight">Our Services</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-[44px] font-medium tracking-tight text-[#1e1e1e] leading-[1.12] font-geist">
              Everything You Need to Win on{" "}
              <span className="font-inria italic font-bold text-[#2346ef]">
                Social Media
              </span>
            </h2>
          </div>

          {/* Learn More Button */}
          <div className="shrink-0 pb-1">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#1a46ef] text-white text-[15px] font-medium hover:bg-[#0038e0] transition-colors shadow-sm"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Vertical Stack of 4 Cards with 3D perspective fold-in */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 perspective-[1400px]">
          {servicesData.map((item, index) => (
            <ServiceCard key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
