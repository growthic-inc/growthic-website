"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { DeliverableCard } from "@/lib/services/authorityBuildingData";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ServiceDeliverablesProps {
  headingPart1?: string;
  headingHighlight: string;
  headingPart2?: string;
  headingVariant?: "authority" | "default";
  subtitle: string;
  cards: DeliverableCard[];
}

function DeliverableCardItem({
  card,
  index,
}: {
  card: DeliverableCard;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isWide = card.span === 2;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics matching Framer cursor transition (stiffness: 500, damping: 60)
  const smoothX = useSpring(mouseX, { damping: 60, stiffness: 500, mass: 1 });
  const smoothY = useSpring(mouseY, { damping: 60, stiffness: 500, mass: 1 });

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.jump(x);
    mouseY.jump(y);
    smoothX.jump(x);
    smoothY.jump(y);
    setIsHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        backgroundColor: isHovered
          ? card.hoverBgColor || "rgb(224, 248, 255)"
          : "rgb(240, 249, 255)",
        borderColor: "rgb(237, 237, 237)",
      }}
      className={`relative flex flex-col justify-end p-7 sm:p-8 rounded-[30px] border shadow-[0_4px_20px_rgba(46,94,240,0.02)] transition-shadow duration-300 min-h-[260px] sm:min-h-[278px] overflow-hidden select-none ${
        isWide ? "md:col-span-2 lg:col-span-2" : "col-span-1"
      } ${
        isHovered
          ? "cursor-none shadow-[0_12px_32px_rgba(46,94,240,0.08)]"
          : "cursor-default"
      }`}
    >
      {/* Mobile / Touch Subtle Top-Right Sticker Watermark */}
      {card.sticker && (
        <div className="absolute top-5 right-5 w-16 h-16 opacity-30 md:hidden pointer-events-none">
          <Image
            src={card.sticker}
            alt=""
            width={64}
            height={64}
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* GPU-Accelerated Floating Sticker Cursor */}
      <AnimatePresence>
        {isHovered && card.sticker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{
              type: "spring",
              damping: 60,
              stiffness: 500,
              mass: 1,
            }}
            style={{
              x: smoothX,
              y: smoothY,
            }}
            className="pointer-events-none absolute top-0 left-0 z-30 select-none will-change-transform hidden md:block"
          >
            <div className="-translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
              <Image
                src={card.sticker}
                alt=""
                width={160}
                height={160}
                className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.14)]"
                draggable={false}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Typography */}
      <div className="flex flex-col gap-3.5">
        <motion.h4
          animate={{
            color: isHovered ? "rgb(46, 94, 240)" : "rgb(0, 0, 0)",
          }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          className="text-xl sm:text-[24px] font-medium tracking-[-0.02em]"
        >
          {card.title}
        </motion.h4>

        <p className="text-base sm:text-[18px] font-medium text-black/80 leading-[1.5em]">
          {card.description}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Shared Bento Deliverables Grid with GPU sticker cursor tracking across all Service pages.
 */
export default function ServiceDeliverables({
  headingPart1 = "What We",
  headingHighlight,
  headingPart2 = "for You",
  headingVariant = "default",
  subtitle,
  cards,
}: ServiceDeliverablesProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-32 bg-white border-b border-neutral-100">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Title Block matching Framer H + B repeatable scroll reveal */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-12 mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 150 }}
            animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: prefersReducedMotion, amount: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", bounce: 0.2, duration: 0.4 }
            }
            className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1em] tracking-tight will-change-transform"
          >
            {headingVariant === "authority" ? (
              <>
                <span className="font-inria italic text-[#2200FF]">What We</span>
                <br />
                <span className="font-inria italic text-[#2200FF]">Build</span>{" "}
                <span className="font-geist font-medium text-[#262121]">
                  {headingPart2}
                </span>
              </>
            ) : (
              <>
                <span className="font-inria italic text-[#2200FF]">
                  {headingPart1}
                </span>
                <br />
                <span className="font-inria italic text-[#2200FF]">
                  {headingHighlight}
                </span>{" "}
                <span className="font-geist font-medium text-[#262121]">
                  {headingPart2}
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }
            }
            className="text-base sm:text-[18px] text-neutral-600 max-w-lg lg:max-w-[45%] leading-[1.5em]"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* 3-Column Balanced Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {cards.map((card, idx) => (
            <DeliverableCardItem key={`${card.title}-${idx}`} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
