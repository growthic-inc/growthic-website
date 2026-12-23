"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CaseStudyProject } from "@/lib/caseStudyData";

interface CaseStudyGridProps {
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

export default function CaseStudyGrid({ projects }: CaseStudyGridProps) {
  return (
    <section className="relative w-full pt-8 sm:pt-12 pb-24 sm:pb-32 bg-white overflow-x-clip">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 flex flex-col items-center">
        {/* ================= 2-COLUMN PROJECTS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
