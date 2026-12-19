"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CaseStudyCategory,
  caseStudyCategories,
  CaseStudyProject,
} from "@/lib/caseStudyData";

interface CaseStudyGridProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  projects: CaseStudyProject[];
}

function ProjectCard({ project }: { project: CaseStudyProject }) {
  const [isHovered, setIsHovered] = useState(false);
  const isInternal = project.link.startsWith("/");

  const cardInner = (
    <>
      {/* 1. Image Wrap (framer-yzbhwz) */}
      <div className="w-full bg-white rounded-[16px] p-1 border border-neutral-200/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        <div className="relative w-full aspect-[1.31646] rounded-[12px] overflow-hidden bg-neutral-100">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
          />
          {project.highlight && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full text-[11px] font-semibold text-white tracking-wide">
              {project.highlight}
            </div>
          )}
          {project.client && (
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-md text-[12px] font-medium text-neutral-900 shadow-sm">
              {project.client}
            </div>
          )}
        </div>
      </div>

      {/* 2. Content Bar with Rolling Title & Sliding Arrow */}
      <div className="w-full bg-white rounded-[16px] px-5 py-2.5 mt-2.5 border border-neutral-200/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex items-center justify-between transition-shadow duration-300 group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        <div className="relative h-[30px] overflow-hidden flex flex-col justify-start">
          <motion.div
            animate={{ y: isHovered ? -30 : 0 }}
            transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
            className="flex flex-col"
          >
            <span className="h-[30px] leading-[30px] text-[20px] font-medium text-[#121218] tracking-[-0.02em]">
              {project.title}
            </span>
            <span className="h-[30px] leading-[30px] text-[20px] font-medium text-[#2E5EF0] tracking-[-0.02em]">
              {project.title}
            </span>
          </motion.div>
        </div>

        <div className="w-[30px] h-[30px] overflow-hidden relative flex items-center justify-center shrink-0">
          <motion.div
            animate={{
              x: isHovered ? [0, 20, -20, 0] : 0,
              y: isHovered ? [0, -20, 20, 0] : 0,
            }}
            transition={{ duration: 0.42, ease: [0.33, 1, 0.68, 1] }}
            className="w-[18px] h-[18px]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke={isHovered ? "#2E5EF0" : "#121218"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-full"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </motion.div>
        </div>
      </div>
    </>
  );

  const wrapperProps = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    className: "group flex flex-col w-full text-decoration-none select-none cursor-pointer",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {isInternal ? (
        <Link href={project.link} {...wrapperProps}>
          {cardInner}
        </Link>
      ) : (
        <a href={project.link} target="_blank" rel="noopener noreferrer" {...wrapperProps}>
          {cardInner}
        </a>
      )}
    </motion.div>
  );
}

export default function CaseStudyGrid({
  activeCategory,
  onSelectCategory,
  projects,
}: CaseStudyGridProps) {
  const [visibleCount, setVisibleCount] = useState(6);
  const displayedProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  const categories = useMemo(() => {
    const set = new Set<string>(["All projects"]);
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    caseStudyCategories.forEach((c) => set.add(c));
    return Array.from(set);
  }, [projects]);

  return (
    <section className="relative w-full pt-12 sm:pt-14 pb-24 sm:pb-32 bg-white overflow-x-clip">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 flex flex-col items-center">
        {/* ================= TABS COMPONENT (framer-1fbrszy & framer-vwe9k8) ================= */}
        <div className="w-full flex justify-center mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-0 max-w-full select-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    setVisibleCount(6); // reset pagination on category filter
                  }}
                  className={`px-5 py-2.5 min-h-[42px] inline-flex items-center justify-center rounded-[8px] text-[14px] font-medium tracking-[-0.02em] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#2E5EF0] text-white shadow-[0px_2px_4px_-2px_rgba(97,100,107,0.5),0px_4px_8px_-4px_rgba(97,100,107,0.5)]"
                      : "bg-transparent text-[#121218] hover:bg-[#EDEEF1]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= 2-COLUMN PROJECTS GRID (framer-1ozd8wt) ================= */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ================= LOAD MORE BUTTON (framer-1px83d7) ================= */}
        {hasMore && (
          <div className="mt-12 sm:mt-16 flex justify-center">
            <motion.button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 4)}
              initial={{
                background: "linear-gradient(180deg, #F7F7F8 0%, #EDEEF1 100%)",
              }}
              whileHover={{
                background:
                  "linear-gradient(180deg, rgb(255, 255, 255) 0%, rgb(237, 238, 241) 100%)",
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="cursor-pointer w-[122px] h-[40px] rounded-[8px] flex items-center justify-center text-[14px] font-medium text-[#121218] tracking-[-0.01em] select-none"
              style={{
                border: "1px solid #E0E2E6",
                boxShadow:
                  "inset 0px 2px 0px 0px #ffffff, 0px 2px 4px -2px #C9CDD2, 0px 4px 8px -4px #E0E2E6",
              }}
            >
              Load More
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
