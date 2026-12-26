"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Utensils } from "lucide-react";

export default function SocialResponsibility() {
  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-32 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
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
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-4 text-base sm:text-lg text-[#49505D] font-normal leading-relaxed"
          >
            The brands we build fund the meals we serve. Alongside our client work, we spend time on local food drives and community support every month.
          </motion.p>
        </div>

        {/* Clean Light Editorial Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left Primary Story Image (constrained height + absolute image so portrait ratio never stretches the row) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 relative rounded-[24px] overflow-hidden border border-black/[0.06] bg-[#f4f8ff] h-[360px] sm:h-[420px] lg:h-[460px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] group"
          >
            <img
              src="/images/career/team-moment-1.jpg"
              alt="Growthic team serving meals at local community food drive"
              className="absolute inset-0 w-full h-full object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col gap-2.5 text-white">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-medium tracking-wide">
                In association with Robin Hood Army
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug max-w-lg">
                The brands we build fund the meals we serve.
              </h3>
            </div>
          </motion.div>

          {/* Right Stacked Impact Metric Cards matching Left Card Height */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:h-[460px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="flex-1 rounded-[24px] p-6 sm:p-7 bg-[#f4f8ff] border border-[#2E5EF0]/15 flex flex-col justify-between gap-4 shadow-[0_6px_24px_rgba(26,70,239,0.04)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2E5EF0]">
                    Per Client Engagement
                  </span>
                  <div className="mt-1.5 text-4xl sm:text-[44px] font-bold tracking-tight text-[#1a46ef] leading-none">
                    63 Meals
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#2E5EF0]/15 flex items-center justify-center shrink-0">
                  <Utensils className="w-5 h-5 text-[#2E5EF0]" />
                </div>
              </div>
              <p className="text-[15.5px] sm:text-base text-[#374151] leading-relaxed">
                On average, every client we work with contributes directly to 63 warm, high-nutrition meals served regularly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="flex-1 rounded-[24px] p-6 sm:p-7 bg-white border border-black/[0.08] flex flex-col justify-between gap-4 shadow-[0_6px_24px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#49505D]">
                    Ongoing Grassroots Drives
                  </span>
                  <div className="mt-1.5 text-4xl sm:text-[44px] font-bold tracking-tight text-[#111111] leading-none">
                    500+ People
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#f4f8ff] border border-[#2E5EF0]/15 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-[#2E5EF0]" />
                </div>
              </div>
              <p className="text-[15.5px] sm:text-base text-[#49505D] leading-relaxed">
                Fed regularly across local community drives organized hands-on by our team in association with Robin Hood Army.
              </p>
            </motion.div>
          </div>

          {/* Bottom Full-Width Community Manifesto Split Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-12 rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#f8faff] grid grid-cols-1 lg:grid-cols-12 lg:h-[360px] shadow-[0_6px_28px_rgba(0,0,0,0.03)]"
          >
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center gap-4">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-[#eef4ff] border border-[#2E5EF0]/15 text-[#1a46ef] text-xs font-semibold">
                Why It Matters To Us
              </span>
              <h3 className="text-2xl sm:text-[26px] font-medium tracking-tight text-[#171717] leading-[1.3]">
                A business that only serves its clients is thinking too small. Our local communities are as much our responsibility as the brands we build.{" "}
                <span className="font-inria italic font-bold text-[#2E5EF0]">
                  It&apos;s just how we&apos;re wired.
                </span>
              </h3>
              <p className="text-[15px] sm:text-base text-[#49505D] leading-relaxed">
                Growing a company means showing up offline too, sharing time, meals, and care with the neighborhoods around us.
              </p>
            </div>

            <div className="lg:col-span-6 relative h-[260px] sm:h-[320px] lg:h-full overflow-hidden">
              <img
                src="/images/career/team-moment-2.jpg"
                alt="Growthic team distributing warm food trays together"
                className="absolute inset-0 w-full h-full object-cover object-[50%_28%]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
