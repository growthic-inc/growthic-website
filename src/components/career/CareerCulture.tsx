"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

const cultureCards = [
  {
    id: 0,
    number: "01",
    range: [0.02, 0.26] as [number, number],
    title: (
      <>
        We’re Fast,
        <br />
        Not Furious
      </>
    ),
    description:
      "We move quickly, but with empathy, never at the cost of people or quality.",
  },
  {
    id: 1,
    number: "02",
    range: [0.18, 0.42] as [number, number],
    title: (
      <>
        No
        <br />
        Micromanagement
      </>
    ),
    description:
      "We hire adults, and treat them like adults. You’ll own what you build.",
  },
  {
    id: 2,
    number: "03",
    range: [0.34, 0.58] as [number, number],
    title: (
      <>
        No &ldquo;Fake&rdquo;
        <br />
        Fun
      </>
    ),
    description:
      "No forced corporate karaoke! Culture should be organic, not awkward.",
  },
  {
    id: 3,
    number: "04",
    range: [0.5, 0.74] as [number, number],
    title: (
      <>
        We Grow
        <br />
        Together
      </>
    ),
    description:
      "Better ideas, bigger impact, and yes, bigger paycheques. We don’t wait till appraisal season.",
  },
];

function CultureCard({ card }: { card: (typeof cultureCards)[number] }) {
  return (
    <div className="bg-[#FCFDFC] border border-black/[0.09] hover:border-[#2E5EF0]/35 rounded-[16px] p-6 xl:p-7 min-h-[290px] xl:min-h-[310px] flex flex-col items-start justify-between gap-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_16px_38px_rgba(26,70,239,0.09)] overflow-hidden">
      <div className="w-full flex items-center justify-between">
        {/* 52px Dark Quote Icon Circle (Opening double-quote rotated 180 deg) */}
        <div className="w-[52px] h-[52px] rounded-full bg-[#171717] flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 23 16"
            className="w-[21px] h-[15px] fill-white rotate-180"
            aria-hidden="true"
          >
            <path d="M 2.24 8.96 C 1.003 8.96 0 7.957 0 6.72 L 0 2.24 C 0 1.003 1.003 0 2.24 0 L 7.36 0 C 8.597 0 9.6 1.003 9.6 2.24 L 9.6 8 C 9.6 9.737 9.25 11.23 8.301 12.558 C 7.37 13.861 5.932 14.908 3.949 15.898 C 3.641 16.067 3.264 16.055 2.968 15.865 C 2.672 15.675 2.504 15.338 2.529 14.987 C 2.555 14.636 2.77 14.327 3.091 14.182 C 4.948 13.252 6.069 12.379 6.739 11.442 C 7.239 10.742 7.526 9.95 7.632 8.96 Z M 15.04 8.96 C 13.803 8.96 12.8 7.957 12.8 6.72 L 12.8 2.24 C 12.8 1.003 13.803 0 15.04 0 L 20.16 0 C 21.397 0 22.4 1.003 22.4 2.24 L 22.4 8 C 22.4 9.737 22.05 11.23 21.1 12.558 C 20.17 13.861 18.732 14.908 16.75 15.898 C 16.442 16.062 16.07 16.046 15.778 15.856 C 15.485 15.667 15.318 15.334 15.341 14.986 C 15.365 14.638 15.575 14.331 15.89 14.182 C 17.748 13.252 18.869 12.379 19.539 11.442 C 20.039 10.742 20.325 9.95 20.432 8.96 Z" />
          </svg>
        </div>

        <span className="text-xs font-mono font-semibold text-[#1a46ef]/55 tracking-wider">
          {card.number}
        </span>
      </div>

      <div className="space-y-3 text-left w-full min-w-0">
        <h3 className="text-[19px] xl:text-[21px] font-bold text-[#2E5EF0] leading-tight tracking-tight">
          {card.title}
        </h3>

        <p className="text-[16px] sm:text-[17px] text-[#333642] leading-[1.5]">
          {card.description}
        </p>
      </div>
    </div>
  );
}

function ScrollRevealCultureCard({
  card,
  progress,
}: {
  card: (typeof cultureCards)[number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, card.range, [0, 1], { clamp: true });
  const y = useTransform(progress, card.range, [68, 0], { clamp: true });
  const scale = useTransform(progress, card.range, [0.96, 1], { clamp: true });

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="will-change-transform"
    >
      <CultureCard card={card} />
    </motion.div>
  );
}

export default function CareerCulture() {
  const runwayRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring physics eliminate abrupt sticky starts/stops across mouse wheels and trackpads
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.28,
    restDelta: 0.0001,
  });

  return (
    <section id="culture" className="relative w-full bg-white">
      {/* DESKTOP: Centered Pinned Runway so cards anchor in the center of large screens without empty bottom space */}
      <div ref={runwayRef} className="hidden lg:block relative h-[220vh]">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center pt-20 pb-8">
          <div className="w-full max-w-[1280px] mx-auto px-10">
            {/* Section Header */}
            <div className="text-center max-w-[800px] mx-auto mb-12 xl:mb-16">
              <h2 className="text-[48px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15]">
                Not Your Ordinary
                <br />
                <span className="font-inria italic font-bold text-[#2E5EF0]">
                  9-To-Whatever
                </span>
              </h2>
              <p className="mt-4 text-[18px] text-[#555555] leading-relaxed max-w-[700px] mx-auto font-normal">
                At Growthic, we&apos;re obsessed with two things: pushing creative
                boundaries and growing alongside the people we build with.
              </p>
            </div>

            {/* Smooth Staggered 4-Column Row Centered Vertically */}
            <div className="grid grid-cols-4 gap-6 xl:gap-[30px] w-full">
              {cultureCards.map((card) => (
                <ScrollRevealCultureCard
                  key={card.id}
                  card={card}
                  progress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TABLET / MOBILE: Clean 1/2-Col Responsive Grid */}
      <div className="block lg:hidden py-20 sm:py-24 px-5 sm:px-10">
        <div className="text-center max-w-[800px] mx-auto mb-12">
          <h2 className="text-[36px] sm:text-[44px] font-medium text-[#262121] tracking-tight leading-[1.15]">
            Not Your Ordinary
            <br />
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              9-To-Whatever
            </span>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] text-[#555555] leading-relaxed max-w-[700px] mx-auto font-normal">
            At Growthic, we&apos;re obsessed with two things: pushing creative
            boundaries and growing alongside the people we build with.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          {cultureCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <CultureCard card={card} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
