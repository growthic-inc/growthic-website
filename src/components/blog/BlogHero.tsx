"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { blogCategories } from "@/lib/blogData";

interface BlogHeroProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function BlogHero({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: BlogHeroProps) {
  return (
    <section className="relative w-full pt-36 sm:pt-40 md:pt-44 pb-16 md:pb-20 overflow-hidden bg-gradient-to-b from-[#cae7fc] via-[#e2f1fd]/80 to-white">
      {/* Blueprint Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal tracking-[-0.02em] text-[#111111] leading-[1.1] select-none">
          Updates,
          <br />
          inspiration, and{" "}
          <span className="italic font-serif font-normal text-[#1a46ef]">
            more
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-neutral-600 max-w-lg mx-auto leading-relaxed">
          Guides, playbooks, and product updates to
          <br className="hidden sm:inline" /> help your team get more out of automation
        </p>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mt-7 mb-7">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-300/80 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1a46ef]/20 focus:border-[#1a46ef] transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {blogCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#1a46ef] text-white shadow-sm"
                    : "bg-[#dcecfe] hover:bg-[#cfe5fc] text-[#1e3a8a]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
