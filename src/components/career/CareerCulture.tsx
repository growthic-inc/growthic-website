"use client";

import React from "react";

const cultureCards = [
  {
    id: 0,
    colClass: "col-start-1",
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
    colClass: "col-start-2",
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
    colClass: "col-start-3",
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
    colClass: "col-start-4",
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

function CultureCard({
  card,
}: {
  card: (typeof cultureCards)[number];
}) {
  return (
    <div className="pointer-events-auto bg-[#FCFDFC] border border-[rgba(27,39,43,0.85)] rounded-[10px] p-[30px] min-h-[300px] flex flex-col items-start justify-start gap-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(46,94,240,0.08)]">
      {/* 56px Dark Quote Icon Circle (Opening double-quote rotated 180° matching Framer) */}
      <div className="w-[56px] h-[56px] rounded-full bg-[#1f2426] flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 23 16"
          className="w-[23px] h-[16px] fill-white rotate-180"
          aria-hidden="true"
        >
          <path d="M 2.24 8.96 C 1.003 8.96 0 7.957 0 6.72 L 0 2.24 C 0 1.003 1.003 0 2.24 0 L 7.36 0 C 8.597 0 9.6 1.003 9.6 2.24 L 9.6 8 C 9.6 9.737 9.25 11.23 8.301 12.558 C 7.37 13.861 5.932 14.908 3.949 15.898 C 3.641 16.067 3.264 16.055 2.968 15.865 C 2.672 15.675 2.504 15.338 2.529 14.987 C 2.555 14.636 2.77 14.327 3.091 14.182 C 4.948 13.252 6.069 12.379 6.739 11.442 C 7.239 10.742 7.526 9.95 7.632 8.96 Z M 15.04 8.96 C 13.803 8.96 12.8 7.957 12.8 6.72 L 12.8 2.24 C 12.8 1.003 13.803 0 15.04 0 L 20.16 0 C 21.397 0 22.4 1.003 22.4 2.24 L 22.4 8 C 22.4 9.737 22.05 11.23 21.1 12.558 C 20.17 13.861 18.732 14.908 16.75 15.898 C 16.442 16.062 16.07 16.046 15.778 15.856 C 15.485 15.667 15.318 15.334 15.341 14.986 C 15.365 14.638 15.575 14.331 15.89 14.182 C 17.748 13.252 18.869 12.379 19.539 11.442 C 20.039 10.742 20.325 9.95 20.432 8.96 Z" />
        </svg>
      </div>

      <div className="space-y-2.5 text-left">
        <h3 className="text-[22px] font-bold text-[#2E5EF0] leading-tight">
          {card.title}
        </h3>

        <p className="text-[16px] sm:text-[17px] text-[#262626] leading-[1.45]">
          {card.description}
        </p>
      </div>
    </div>
  );
}

export default function CareerCulture() {
  return (
    <section
      id="culture"
      className="relative w-full pt-20 sm:pt-28 pb-16 sm:pb-24 bg-white"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header: Scrolls naturally off top before sticky cards align */}
        <div className="text-center max-w-[800px] mx-auto mb-16 sm:mb-24">
          <h2 className="text-[36px] sm:text-[48px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15]">
            Not Your Ordinary
            <br />
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              9-To-Whatever
            </span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] text-[#555555] leading-relaxed max-w-[700px] mx-auto font-normal">
            At Growthic, we&apos;re obsessed with two things: pushing creative
            boundaries and growing alongside the people we build with.
          </p>
        </div>

        {/* DESKTOP: 4 Sticky-Row Staircase (Each card rises & sticks cleanly at top-[150px] into a aligned 4-col row) */}
        <div className="hidden lg:flex flex-col gap-[30px] w-full">
          {cultureCards.map((card) => (
            <div
              key={card.id}
              className="sticky top-[150px] z-[1] w-full grid grid-cols-4 gap-[30px] pointer-events-none"
            >
              <div className={card.colClass}>
                <CultureCard card={card} />
              </div>
            </div>
          ))}
        </div>

        {/* TABLET / MOBILE: Clean 1/2-Col Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-6 max-w-xl mx-auto">
          {cultureCards.map((card) => (
            <CultureCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
