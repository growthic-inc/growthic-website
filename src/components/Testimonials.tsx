"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TestimonialItem } from "@/lib/types";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: "amira",
    quote:
      "“From strategy to execution, Growthic brought clarity and craftsmanship. Every touchpoint they designed felt purposeful. The new branding has completely shifted how customers perceive us.”",
    name: "Amira El-Sayed",
    role: "Head of Brand, Lume",
    avatar:
      "https://framerusercontent.com/images/4pZhIvGAm8c5QN9ISgttKOeFoBA.png?width=1200&height=1200",
  },
  {
    id: "david",
    quote:
      "“Working with Growthic felt like having an in-house creative team. They understood our product, audience, and vision from day one. The final website helped us triple our demo signups in the first month.”",
    name: "David Chen",
    role: "Founder, NovaTech",
    avatar:
      "https://framerusercontent.com/images/GS7HuOVJOBQp6fKrWKy8uGltpc.png?width=1200&height=1200",
  },
  {
    id: "jenna",
    quote:
      "“Growthic didn't just deliver a visual identity, they captured our mission in every detail. Their process was collaborative, thoughtful, and creatively sharp. We have never felt more confident in our brand.”",
    name: "Jenna Morales",
    role: "Marketing Director",
    avatar:
      "https://framerusercontent.com/images/MUBiGkGyF67EYSJsc8McEKPvUk.png?width=1200&height=1200",
  },
];

export default function Testimonials({ items }: { items?: TestimonialItem[] }) {
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = useMemo(() => {
    if (items && items.length > 0) {
      return items.map((it, idx) => ({
        id: it.id || String(idx),
        quote: it.quote,
        name: it.author,
        role: it.company ? `${it.role}, ${it.company}` : it.role,
        avatar:
          it.avatar ||
          testimonialsData[idx % testimonialsData.length]?.avatar ||
          "https://framerusercontent.com/images/4pZhIvGAm8c5QN9ISgttKOeFoBA.png?width=1200&height=1200",
      }));
    }
    return testimonialsData;
  }, [items]);

  // Duplicate items into two identical sets for a mathematically seamless infinite loop
  const singleSet = [...testimonials, ...testimonials];
  const duplicatedList = [...singleSet, ...singleSet];

  return (
    <section id="testimonials" className="relative bg-white pt-24 pb-36 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row: "Built on Trust" on Left, Description on Right (aligned with overall grid) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl md:text-[62px] font-bold tracking-tight text-black font-sans leading-none">
              Built on{" "}
              <span className="font-inria italic font-normal text-[#2346ef]">
                Trust
              </span>
            </h2>
          </div>
          <p className="text-[15px] sm:text-[16px] text-black leading-[1.6] max-w-[420px] text-left md:text-right font-normal">
            We are a creative design agency fueled by imagination and driven by purpose.
          </p>
        </div>

        {/* Testimonials Body: Layered Blue Card on Left + Ticker Sliding Behind It */}
        <div className="relative w-full h-[500px] flex items-center">
          {/* LEFT: Royal Blue Brand Card (Elevated z-20, Aligned with Website Grid) */}
          <div className="relative z-20 shrink-0 w-full sm:w-[350px] lg:w-[360px] h-[500px] rounded-[16px] bg-[#1a3892] p-8 sm:p-9 flex flex-col justify-between items-center text-center text-white shadow-xl select-none">
            {/* Logo */}
            <div className="w-full flex justify-center pt-2">
              <img
                src="https://framerusercontent.com/images/zgStZXTeDHTPSru0WehArhufdaY.png?width=7079&height=1535"
                alt="GROWTHIC"
                className="w-[135px] h-auto object-contain"
                loading="eager"
              />
            </div>

            {/* Central Headline */}
            <h4 className="text-[28px] sm:text-[32px] font-medium leading-[1.22] text-white tracking-tight max-w-[280px]">
              Helping the world with content &amp; design
            </h4>

            {/* Bottom Stars & Review Count */}
            <div className="space-y-2 pb-2">
              {/* 5 Solid White Stars */}
              <div className="flex items-center justify-center gap-1.5 text-white">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="w-5 h-5 fill-white text-white"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Review count */}
              <p className="text-[17px] sm:text-[18px] font-semibold text-white/95 tracking-tight">
                56+ reviews
              </p>
            </div>
          </div>

          {/* RIGHT / BEHIND: Continuous Marquee Ticker Sliding Underneath the Blue Card */}
          <div
            className="absolute left-[240px] sm:left-[270px] lg:left-[280px] right-[-100px] top-0 bottom-0 z-10 overflow-hidden cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 80px, black calc(100% - 60px), transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 80px, black calc(100% - 60px), transparent 100%)",
            }}
          >
            <div
              data-paused={isPaused}
              className="animate-testimonial-ticker flex items-center gap-5 will-change-transform w-max h-[500px] pl-20"
            >
              {duplicatedList.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="w-[380px] sm:w-[440px] h-[500px] rounded-[16px] bg-[#f7f7f7] p-8 sm:p-9 flex flex-col justify-between shrink-0 border border-neutral-100 hover:bg-[#f2f2f2] transition-colors duration-300 select-none"
                >
                  {/* Top Quote & Orange Quote Mark */}
                  <div className="space-y-6">
                    {/* Orange Quotation Mark Icon */}
                    <div className="w-5 h-4">
                      <svg
                        viewBox="0 0 17 11"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                      >
                        <path
                          d="M0 11V5.72C0 1.90667 2.15333 0 6.46 0L7.31 1.7C4.70333 2.04 3.4 3.06 3.4 4.76H7.14V11H0ZM9.86 11V5.72C9.86 1.90667 12.0133 0 16.32 0L17.17 1.7C14.5633 2.04 13.26 3.06 13.26 4.76H17V11H9.86Z"
                          fill="#ff5c35"
                        />
                      </svg>
                    </div>

                    {/* Testimonial Quote */}
                    <p className="text-[18px] sm:text-[20px] font-normal leading-[1.42] text-black tracking-tight font-sans">
                      {item.quote}
                    </p>
                  </div>

                  {/* Bottom User Profile */}
                  <div className="flex items-center gap-3.5 pt-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-[45px] h-[45px] rounded-full object-cover shrink-0 border border-black/5"
                      loading="eager"
                    />
                    <div>
                      <p className="text-[16px] font-bold text-black leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[14px] text-black/50 tracking-tight mt-0.5 font-normal">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
