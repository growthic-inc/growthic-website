"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaqItem } from "@/lib/types";
import { faqsData } from "@/lib/mockData";

export default function FaqAccordion({ items }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = items && items.length > 0 ? items : faqsData;

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq-section" className="relative bg-white pt-24 sm:pt-[140px] md:pt-[155px] pb-20 sm:pb-[120px] md:pb-[144px] overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16 space-y-3">
          <h2 className="text-3xl sm:text-5xl md:text-[48px] font-medium tracking-tight text-[#040409] font-sans leading-[1.16]">
            Frequently Asked Questions
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#696a6e] max-w-[456px] mx-auto leading-normal font-sans">
            A quick look at how Growthic works, what it connects with, and how it fits into your growth process.
          </p>
        </div>

        {/* Clean Accordion List */}
        <div className="max-w-[868px] mx-auto w-full">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-[#d9d9d9] transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full py-6 sm:py-7 flex items-center justify-between text-left gap-6 group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[18px] sm:text-[20px] font-medium text-[#040409] tracking-tight group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <div className="shrink-0 flex items-center justify-center w-6 h-6">
                    <motion.svg
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      viewBox="0 0 24 24"
                      className="w-4 h-4 text-[#040409]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </motion.svg>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-[15px] sm:text-[16px] text-[#696a6e] leading-relaxed pb-7 font-sans">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
