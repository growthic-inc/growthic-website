"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CaseStudyProject } from "@/lib/caseStudyData";

interface CaseStudyGridProps {
  projects: CaseStudyProject[];
}

function ProjectCard({ project }: { project: CaseStudyProject }) {
  const isInternal = project.link.startsWith("/");

  const cardInner = (
    <>
      {/* 1. Image Wrap */}
      <div className="w-full bg-surface rounded-[16px] p-1 border border-neutral-200/70 shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300 group-hover:border-brand/25 group-hover:shadow-[0_10px_28px_rgba(46,94,240,0.08)]">
        <div className="relative w-full aspect-[1.31646] rounded-[12px] overflow-hidden bg-neutral-100">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.02]"
            />
          )}
          {project.highlight && (
            <div className="absolute top-3 left-3 px-3.5 py-1.5 bg-black/80 backdrop-blur-md rounded-full text-xs font-semibold text-white tracking-wide">
              {project.highlight}
            </div>
          )}
        </div>
      </div>

      {/* 2. Content Bar with Subtle Color Shift & Soft Arrow Nudge */}
      <div className="w-full bg-surface rounded-[16px] px-5 py-3 mt-2.5 border border-neutral-200/70 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex items-center justify-between gap-3 transition-all duration-300 group-hover:border-brand/25 group-hover:shadow-[0_10px_28px_rgba(46,94,240,0.08)]">
        <span className="text-lg sm:text-xl font-medium leading-[1.3] sm:leading-[1.3] text-ink group-hover:text-brand tracking-[-0.02em] transition-colors duration-300 ease-out">
          {project.title}
        </span>

        <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-ink/60 group-hover:bg-surface-tint group-hover:text-brand transition-all duration-300 ease-out">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[17px] h-[17px] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </span>
      </div>
    </>
  );

  const wrapperProps = {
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
    <section className="relative w-full pt-8 sm:pt-12 pb-24 sm:pb-32 bg-surface overflow-x-clip">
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
