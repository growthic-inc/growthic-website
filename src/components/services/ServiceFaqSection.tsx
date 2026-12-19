"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/lib/types";
import { SHOW_FAQS } from "@/lib/features";

interface ServiceFaqSectionProps {
  serviceName: string;
  aeoSummary?: string;
  faqs?: FaqItem[];
}

/**
 * Renders WordPress-managed Service AEO summary & FAQ pairs visibly on the page
 * so Google and AI Answer Engines match visible content cleanly with FAQPage JSON-LD.
 */
export default function ServiceFaqSection({
  serviceName,
  aeoSummary,
  faqs = [],
}: ServiceFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!SHOW_FAQS) {
    return null;
  }

  if ((!faqs || faqs.length === 0) && !aeoSummary) {
    return null;
  }

  return (
    <section className="relative w-full py-16 sm:py-24 bg-white border-b border-neutral-100">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#050406] leading-[1.12] font-geist">
              <span className="font-inria italic font-bold text-[#2E5EF0]">
                {serviceName}
              </span>{" "}
              <br className="hidden sm:block" />
              Key Questions
            </h2>
            {aeoSummary && (
              <p className="mt-5 text-base sm:text-[17px] text-[#49505D] leading-[1.6]">
                {aeoSummary}
              </p>
            )}
          </div>

          {faqs && faqs.length > 0 && (
            <div className="lg:col-span-7 divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={`${faq.question}-${idx}`} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 text-left group cursor-pointer"
                    >
                      <h3 className="text-lg sm:text-xl font-medium text-[#111111] group-hover:text-[#2E5EF0] transition-colors">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-500 shrink-0 mt-1 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#2E5EF0]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-8 text-base text-[#49505D] leading-[1.6]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
