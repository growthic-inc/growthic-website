"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface GlowCardProps {
  image: string;
  alt: string;
  index: number;
}

function GlowCard({ image, alt, index }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`sticky top-20 sm:top-24 lg:top-[120px] w-full aspect-[1287/738] rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] overflow-visible transition-transform duration-300 ${
        index === 3 ? "mb-0" : "mb-16 sm:mb-20 lg:mb-24"
      }`}
      style={{
        zIndex: index + 1,
      }}
    >
      {/* Outer Glow Border Layer */}
      <div
        className="absolute inset-0 rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] pointer-events-none transition-opacity duration-300 z-20"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.25), transparent 70%)`,
        }}
      />

      {/* Card Image - Alpha-aware drop shadow prevents rectangular corner artifacts on curved PNGs */}
      <img
        src={image}
        alt={alt}
        draggable={false}
        className="w-full h-full object-cover object-center select-none block drop-shadow-[0_18px_38px_rgba(0,0,0,0.14)]"
      />
    </div>
  );
}

const socialCards = [
  {
    image: "/images/team-and-culture/social-card-1.png",
    alt: "Growthic Social Responsibility 1",
  },
  {
    image: "/images/team-and-culture/social-card-2.png",
    alt: "Growthic Social Responsibility 2",
  },
  {
    image: "/images/team-and-culture/social-card-3.png",
    alt: "Growthic Social Responsibility 3",
  },
  {
    image: "/images/team-and-culture/social-card-4.png",
    alt: "Growthic Social Responsibility 4",
  },
];

export default function SocialResponsibility() {
  return (
    <section className="relative w-full pt-20 sm:pt-28 pb-8 sm:pb-10 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 sm:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#161616] leading-[1.1]"
          >
            Our Social{" "}
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              Responsibility
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed"
          >
            Growing a company means showing up offline too. We spend time on community drives, food support, and local work outside our regular week.
          </motion.p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative pb-0">
          {socialCards.map((card, idx) => (
            <GlowCard
              key={card.image}
              image={card.image}
              alt={card.alt}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
