"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useTransform, useSpring, useMotionValue } from "framer-motion";
import { CATALOG_SERVICES, CatalogServiceItem } from "@/lib/services/servicesCatalogData";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";

const SOLUTION_ROUTE_MAP: Record<string, string> = {
  "01": "/services/authority-building",
  "02": "/services/digital-presence",
  "03": "/services/content-engine",
  "04": "/services/demand-acceleration",
  "05": "/services/employer-branding",
};

function ServiceCard({ item, index }: { item: CatalogServiceItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const href = SOLUTION_ROUTE_MAP[item.number] || item.link || "/services";

  // Mouse tilt interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 200 };
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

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
      initial={{ opacity: 0.65, rotateX: 18, y: 48 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: "spring",
        damping: 34,
        stiffness: 280,
        mass: 0.8,
        delay: index * 0.05,
      }}
      style={{
        transformPerspective: 1200,
        rotateX: tiltX,
        rotateY: tiltY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full max-w-[920px] mx-auto"
    >
      <Link
        href={href}
        className="relative w-full rounded-[20px] bg-surface border border-ink/10 shadow-tok-sm hover:shadow-tok-lg hover:border-ink/15 transition-all duration-base p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 overflow-hidden group"
      >
        {/* Subtle corner light sheen */}
        <div className="absolute -inset-px rounded-[20px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-brand/5 via-transparent to-brand/10" />

        {/* Left Column: Number Badge, Status, Title, Description */}
        <div className="flex-1 space-y-4 z-10 w-full md:w-auto">
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center px-3.5 py-1 rounded-pill border border-ink/10 bg-surface shadow-2xs">
              <span className="text-sm font-semibold text-brand">
                {item.number}
              </span>
            </div>
            <span className="text-sm font-medium text-ink-subtle tracking-tight">
              {item.status}
            </span>
          </div>

          {/* Title */}
          <div className="flex items-center gap-2.5">
            <h3 className="text-2xl sm:text-3xl font-bold text-ink group-hover:text-brand transition-colors font-sans tracking-tight">
              {item.title}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-ink/40 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg leading-relaxed text-ink-secondary/85 font-normal max-w-[440px]">
            {item.description}
          </p>

          {/* Best For */}
          <p className="text-sm font-medium text-ink-subtle">
            Best for: <span className="text-ink">{item.bestFor}</span>
          </p>
        </div>

        {/* Right Column: Unique Solution Visual */}
        <div
          style={{ backgroundColor: item.color }}
          className="w-full md:w-[400px] h-[230px] sm:h-[260px] relative rounded-[16px] overflow-hidden shrink-0 z-10 border border-black/[0.05]"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>
      </Link>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white pt-20 pb-36 overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Header row: Badge + Title on Left, Learn More button on Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="space-y-4 max-w-[580px]">
            <Eyebrow icon="node">Our Solutions</Eyebrow>

            {/* Headline */}
            <h2 className="text-style-h2-lg">
              Everything You Need to Scale{" "}
              <span className="text-hero-accent">
                Your Brand
              </span>
            </h2>
          </div>

          {/* Explore Solutions Button */}
          <div className="shrink-0 pb-1">
            <Button href="/services" size="lg">
              Learn More
            </Button>
          </div>
        </div>

        {/* Vertical Stack of 5 Solutions Cards with 3D perspective fold-in */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 perspective-[1400px]">
          {CATALOG_SERVICES.map((item, index) => (
            <ServiceCard key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
