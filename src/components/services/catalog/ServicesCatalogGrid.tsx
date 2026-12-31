"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CATALOG_CATEGORIES,
  CATALOG_SERVICES,
  CatalogCategory,
} from "@/lib/services/servicesCatalogData";

function ArrowDiagonalIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

interface ServicesCatalogGridProps {
  activeCategory: CatalogCategory;
  onSelectCategory: (category: CatalogCategory) => void;
}

export default function ServicesCatalogGrid({
  activeCategory,
  onSelectCategory,
}: ServicesCatalogGridProps) {
  const filteredServices =
    activeCategory === "All"
      ? CATALOG_SERVICES
      : CATALOG_SERVICES.filter((svc) => svc.category === activeCategory);

  return (
    <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
      {/* Category Filter Toolbar - Centered below subtitle */}
      <div className="flex items-center justify-center gap-2 flex-wrap mb-6 sm:mb-8">
        {CATALOG_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-[9px] text-[13.5px] sm:text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#151515] text-white shadow-sm"
                  : "bg-[#ECEDEF] text-[#51545B] hover:bg-[#E2E3E6] hover:-translate-y-0.5"
              }`}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#39D66F] animate-pulse" />
              )}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Service Cards Stack */}
      <div className="flex flex-col gap-10 sm:gap-14 w-full">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.article
              key={service.number}
              layout
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full bg-white border border-[#E9EAED] rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:border-[#D5D9E2] hover:shadow-[0_14px_38px_rgba(0,40,120,0.07)] transition-all duration-300 p-3.5 sm:p-4 md:p-5"
            >
              {/* TWO-COLUMN HORIZONTAL LAYOUT
                  Left: ~65% (col-span-7 or 8 on desktop)
                  Right: ~35% (col-span-5 or 4 on desktop) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* LEFT COLUMN: ~65% width */}
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between p-2 sm:p-3 md:p-4">
                  <div>
                    {/* Top Meta Badges */}
                    <div className="flex items-center gap-2.5 flex-wrap mb-4 sm:mb-5">
                      <span className="text-xs font-mono font-medium text-[#71747D] mr-1">
                        {service.number}
                      </span>
                      <span className="bg-[#EFEFF0] text-[#4E5056] px-3 py-1 rounded-[7px] text-xs font-semibold tracking-wide">
                        {service.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-[#E1F9E5] text-[#258342] px-3 py-1 rounded-[7px] text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#36CB62]" />
                        {service.status}
                      </span>
                    </div>

                    {/* Service Heading */}
                    <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#17191F] tracking-[-0.025em] leading-[1.12] mb-3.5">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[15px] sm:text-base leading-[1.6] text-[#5B5E68] max-w-[560px] mb-6">
                      {service.description}
                    </p>

                    {/* Service Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 border border-[#E8E9EC] rounded-[7px] text-[#5B5E68] text-xs sm:text-[12.5px] font-medium leading-none whitespace-nowrap transition-colors duration-200 hover:border-[#0051FF] hover:text-[#0051FF] hover:bg-[#F5F7FF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Partition: Divider + BEST FOR + Action CTA */}
                  <div>
                    {/* Thin Horizontal Divider */}
                    <div className="border-t border-[#EDEEF0] pt-4 mb-5">
                      <span className="block text-[11px] uppercase font-bold text-[#8A8D98] tracking-[0.06em] mb-1.5">
                        BEST FOR
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-[#2C2E35] leading-relaxed block">
                        {service.bestFor}
                      </span>
                    </div>

                    {/* Action Row */}
                    <div className="flex items-center gap-4 pt-1 flex-wrap">
                      <Link
                        href={service.link}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[46px] bg-[#0051FF] hover:bg-[#003FD1] text-white rounded-[10px] text-[14.5px] sm:text-[15px] font-semibold tracking-[-0.01em] transition-all duration-200 hover:gap-3.5 hover:-translate-y-0.5 shadow-sm"
                      >
                        <span>View service</span>
                        <ArrowDiagonalIcon className="w-4 h-4" />
                      </Link>
                      <span className="text-[13.5px] text-[#71747D]">
                        Let&apos;s build something great
                      </span>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: ~35% width - Clean Uncluttered Service Visual */}
                <Link
                  href={service.link}
                  aria-label={`View ${service.title}`}
                  className="lg:col-span-5 xl:col-span-4 relative block min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] rounded-[14px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051FF] focus-visible:ring-offset-2"
                  style={{ backgroundColor: service.color }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {filteredServices.length === 0 && (
          <div className="text-center py-16 text-[#858891] text-sm bg-white/80 rounded-[20px] border border-[#E9EAED]">
            No services found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
