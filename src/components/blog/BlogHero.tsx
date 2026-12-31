"use client";

import React from "react";
import { Search } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

interface BlogHeroProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function BlogHero({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: BlogHeroProps) {
  return (
    <PageHero
      variant="standard"
      skyVariant="compact"
      className="pb-16 md:pb-20"
      title={
        <>
          Updates,
          <br />
          inspiration, and <span className="text-hero-accent">more</span>
        </>
      }
      subtitle={
        <>
          Frameworks, playbooks, and strategic breakdowns
          <br className="hidden sm:inline" /> to turn brand presence into measurable growth.
        </>
      }
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mt-7 mb-7">
          <div className="relative flex items-center">
            <Search className="absolute z-10 left-4 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full pl-11 pr-4 py-2.5 rounded-pill bg-white/75 backdrop-blur-md border border-neutral-300/80 text-sm text-ink placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-tok-sm"
            />
          </div>
        </div>

        {/* Category Filter Chips (hidden when there are no real categories) */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-pill text-xs sm:text-sm font-medium transition-all duration-fast cursor-pointer ${
                    isActive
                      ? "bg-brand text-white shadow-brand"
                      : "bg-white/70 text-ink-muted hover:text-ink hover:bg-white border border-border backdrop-blur-sm"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </PageHero>
  );
}
