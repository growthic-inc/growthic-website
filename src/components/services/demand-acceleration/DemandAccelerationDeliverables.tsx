"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  demandAccelerationData,
  DeliverableCard,
} from "@/lib/services/demandAccelerationData";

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

  // Local pointer coordinates inside the card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for following the cursor
  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 350 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 350 });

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

  const handleMouseLeave = () => {
    setIsHovered(false);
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
      onMouseLeave={handleMouseLeave}
      animate={{
        backgroundColor: isHovered
          ? card.hoverBgColor || "rgb(240, 249, 255)"
          : "rgb(240, 249, 255)",
        borderColor: "rgb(237, 237, 237)",
      }}
      className={`relative flex flex-col justify-end p-7 sm:p-8 rounded-[30px] border shadow-[0_2px_12px_rgba(46,94,240,0.02)] transition-all duration-300 min-h-[270px] sm:min-h-[286px] overflow-hidden select-none ${
        isWide ? "md:col-span-2" : "col-span-1"
      } ${
        isHovered
          ? "cursor-none shadow-[0_12px_32px_rgba(46,94,240,0.06)]"
          : "cursor-pointer"
      }`}
    >
      {/* 3D Sticker: Follows Cursor on Hover with Spring Physics, and Top-Right Watermark on Touch/Idle */}
      {card.sticker && (
        <div className="absolute top-5 right-5 w-16 h-16 sm:w-20 sm:h-20 opacity-30 md:hidden pointer-events-none">
          <Image
            src={card.sticker}
            alt=""
            width={80}
            height={80}
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Floating Sticker Cursor */}
      <AnimatePresence>
        {isHovered && card.sticker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{
              type: "spring",
              damping: 24,
              stiffness: 320,
            }}
            style={{
              left: smoothX,
              top: smoothY,
            }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center select-none"
          >
            <Image
              src={card.sticker}
              alt=""
              width={180}
              height={180}
              className="w-full h-full object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.16)]"
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Block: Heading and Subtext grouped together */}
      <div className="flex flex-col gap-3">
        <motion.h4
          animate={{
            color: isHovered ? "rgb(46, 94, 240)" : "rgb(0, 0, 0)",
          }}
          transition={{ duration: 0.2 }}
          className="text-xl sm:text-[24px] font-medium tracking-[-0.02em] leading-tight text-black font-sans"
        >
          {card.title}
        </motion.h4>

        <p className="text-base sm:text-[18px] font-medium text-black/80 leading-[1.5em] max-w-xl font-sans">
          {card.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function DemandAccelerationDeliverables() {
  const { deliverables } = demandAccelerationData;

  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-32 bg-white border-b border-neutral-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Title Block: 2 Columns */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-12 mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.1em] tracking-tight will-change-transform"
          >
            <span className="font-inria italic text-[#2E5EF0]">What We</span>
            <br />
            <span className="font-inria italic text-[#2E5EF0]">Build</span>{" "}
            <span className="font-geist font-medium text-[#262121]">
              for You
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-[18px] text-[rgb(111,108,117)] max-w-lg lg:max-w-[45%] lg:text-right leading-[28px] font-geist"
          >
            {deliverables.subtitle}
          </motion.p>
        </div>

        {/* Bento Grid: 1138px width matching Framer */}
        <div className="max-w-[1138px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {deliverables.cards.map((card, idx) => (
            <DeliverableCardItem key={idx} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
