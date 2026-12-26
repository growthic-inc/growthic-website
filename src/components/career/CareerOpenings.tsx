"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  MapPin,
  Briefcase,
  ChevronDown,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { JobPosting } from "@/lib/types";

const CATEGORIES = [
  "All Jobs",
  "Designer",
  "Developer",
  "Marketing",
  "Human Resources",
  "Customer Support",
  "Sales",
  "Content",
];

const CATEGORY_SUMMARIES: Record<string, string> = {
  Designer:
    "Shape visual systems, digital products, and brand stories across client and Growthic initiatives.",
  Developer:
    "Build fast, scalable web applications and interactive experiences with high engineering craft.",
  Marketing:
    "Own campaign execution, organic growth loops, and measurable demand programs for ambitious brands.",
  "Human Resources":
    "Help attract high-agency builders and sustain a culture rooted in clarity, trust, and ownership.",
  "Customer Support":
    "Partner closely with clients and users to resolve blockers fast and keep delivery smooth.",
  Sales:
    "Lead discovery conversations, build strategic partnerships, and grow long-term client relationships.",
  Content:
    "Craft high-clarity editorial, founder narratives, and content systems people genuinely want to read.",
};

const JOB_POSTINGS: JobPosting[] = [
  {
    id: "mid-ui-ux-designer",
    title: "Mid Level UI/UX Designer",
    category: "Designer",
    experience: "1 - 3 Years",
    badges: ["Active Hiring", "Hybrid Flexible"],
    link: "#",
  },
  {
    id: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    category: "Marketing",
    experience: "1 - 3 Years",
    badges: ["Active Hiring", "Full Time"],
    link: "#",
  },
  {
    id: "junior-hr-executive",
    title: "Junior HR Executive",
    category: "Human Resources",
    experience: "1 - 2 Years",
    badges: ["Active Hiring", "On Site"],
    link: "#",
  },
  {
    id: "customer-support-associate",
    title: "Customer Support Associate",
    category: "Customer Support",
    experience: "2 - 3 Years",
    badges: ["Active Hiring", "Remote"],
    link: "#",
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager",
    category: "Sales",
    experience: "2 - 4 Years",
    badges: ["Active Hiring", "Hybrid"],
    link: "#",
  },
  {
    id: "content-writer-editor",
    title: "Content Writer & Editor",
    category: "Content",
    experience: "2 - 4 Years",
    badges: ["Active Hiring", "Part Time"],
    link: "#",
  },
];

function formatJobSummary(job: JobPosting): string {
  if (job.description) {
    const clean = job.description
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (clean.length > 0) {
      return clean.length > 180 ? `${clean.slice(0, 177).trim()}...` : clean;
    }
  }
  return (
    CATEGORY_SUMMARIES[job.category] ||
    "Join our team of writers, designers, and strategists building brands people trust."
  );
}

export default function CareerOpenings({
  initialJobs,
}: {
  initialJobs?: JobPosting[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("All Jobs");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const allJobs = useMemo(
    () => (initialJobs && initialJobs.length > 0 ? initialJobs : JOB_POSTINGS),
    [initialJobs]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Jobs": allJobs.length };
    allJobs.forEach((job) => {
      counts[job.category] = (counts[job.category] || 0) + 1;
    });
    return counts;
  }, [allJobs]);

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const matchesCategory =
        selectedCategory === "All Jobs" ||
        job.category.toLowerCase() === selectedCategory.toLowerCase();

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query) ||
        job.badges.some((b) => b.toLowerCase().includes(query)) ||
        job.experience.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [allJobs, selectedCategory, searchQuery]);

  return (
    <section id="current-openings" className="w-full py-24 sm:py-32 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-14"
        >
          <h2 className="text-[36px] sm:text-[48px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15]">
            Current{" "}
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              Openings
            </span>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] text-[#555555] max-w-xl mx-auto leading-relaxed">
            Browse open roles, preview what you&apos;ll own, and apply directly in under two minutes.
          </p>
        </motion.div>

        {/* Search & Filter Container */}
        <div className="rounded-2xl bg-[#f7f9fc] border border-[#1a46ef]/10 p-5 sm:p-6 mb-8 sm:mb-10">
          {/* Search Bar */}
          <div className="relative flex items-center w-full h-[54px] rounded-xl bg-white border border-black/[0.08] focus-within:border-[#2E5EF0] focus-within:ring-2 focus-within:ring-[#2E5EF0]/15 transition-all">
            <Search className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, department, or experience..."
              className="w-full h-full bg-transparent pl-12 pr-36 text-[15px] sm:text-[16px] text-[#040404] placeholder:text-[#999999] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-[112px] p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {}}
              className="absolute right-1.5 top-1.5 bottom-1.5 px-6 rounded-[8px] bg-[#2E5EF0] hover:bg-[#204ad0] text-white text-[15px] font-medium transition-colors cursor-pointer"
            >
              Search
            </button>
          </div>

          {/* Categories Row + Live Count */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 sm:px-5 py-2.5 min-h-[44px] inline-flex items-center gap-2 rounded-[9px] text-[14.5px] font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#2E5EF0] text-white shadow-sm"
                        : "bg-white text-[#222222] border border-black/[0.07] hover:border-[#2E5EF0]/30 hover:text-[#2E5EF0]"
                    }`}
                  >
                    <span>{cat}</span>
                    {count > 0 && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full tabular-nums ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#eef4ff] text-[#1a46ef]"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <span className="text-sm text-[#555566] font-medium shrink-0 tabular-nums">
              Showing {filteredJobs.length} open{" "}
              {filteredJobs.length === 1 ? "role" : "roles"}
            </span>
          </div>
        </div>

        {/* Interactive Job Cards List */}
        <div className="flex flex-col gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, idx) => {
                const isExpanded = expandedJobId === job.id;
                const summary = formatJobSummary(job);

                return (
                  <motion.article
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative w-full bg-white border border-black/[0.08] hover:border-[#2E5EF0]/35 rounded-2xl p-6 sm:p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_36px_rgba(26,70,239,0.08)] transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      {/* Left Content */}
                      <div className="flex-1 min-w-0">
                        {/* Meta Pills Row */}
                        <div className="flex items-center gap-2.5 flex-wrap mb-3">
                          <span className="text-xs font-mono font-medium text-[#71747D]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-[#eef4ff] text-[#1a46ef] text-xs font-semibold">
                            {job.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1F9E5] text-[#258342] text-xs font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#36CB62]" />
                            Open
                          </span>
                        </div>

                        {/* Title */}
                        <Link
                          href={`/career/${job.id}`}
                          className="inline-block text-[22px] sm:text-[26px] lg:text-[28px] font-semibold text-[#040404] tracking-tight leading-snug group-hover:text-[#2E5EF0] transition-colors"
                        >
                          {job.title}
                        </Link>

                        {/* Meta Details */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px] sm:text-[14.5px] text-[#555566]">
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-4 h-4 text-[#2E5EF0]" />
                            {job.experience}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#2E5EF0]" />
                            Hybrid / New Delhi
                          </span>
                          {job.badges.map((badge, bIdx) => (
                            <span
                              key={bIdx}
                              className="inline-flex items-center px-3 py-1 rounded-[7px] bg-[#f5f7fa] border border-black/[0.06] text-[13px] text-[#2c2e35] font-medium"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Actions: Quick Role Preview + Primary Apply CTA */}
                      <div className="flex items-center gap-3 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedJobId((curr) =>
                              curr === job.id ? null : job.id
                            )
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-[10px] border border-black/[0.1] bg-white hover:bg-[#f5f8ff] hover:border-[#2E5EF0]/35 text-[14px] font-medium text-[#222222] transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "Hide Details" : "Quick Preview"}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-[#2E5EF0]" : ""
                            }`}
                          />
                        </button>

                        <Link
                          href={`/career/${job.id}`}
                          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-[10px] bg-[#2E5EF0] hover:bg-[#1a46ef] text-white text-[14.5px] sm:text-[15px] font-medium shadow-sm transition-all duration-200 hover:gap-2.5"
                        >
                          <span>View &amp; Apply</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Expandable Quick Preview Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <p className="text-[14.5px] sm:text-[15px] text-[#49505D] leading-relaxed max-w-3xl">
                              {summary}
                            </p>
                            <Link
                              href={`/career/${job.id}`}
                              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2E5EF0] hover:text-[#1a46ef] shrink-0"
                            >
                              <span>Full Role &amp; Application Form</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })
            ) : (
              <motion.div
                key="empty-jobs"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16 px-4 bg-[#f7f9fc] rounded-2xl border border-[#1a46ef]/10"
              >
                <p className="text-[18px] font-semibold text-[#111111]">
                  No positions found matching your criteria.
                </p>
                <p className="text-[15px] text-neutral-500 mt-2">
                  Try selecting &quot;All Jobs&quot; or clearing your search term.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Jobs");
                    setSearchQuery("");
                  }}
                  className="mt-5 px-6 py-3 min-h-[44px] rounded-full bg-[#2E5EF0] text-white text-[15px] font-medium hover:bg-[#204ad0] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
