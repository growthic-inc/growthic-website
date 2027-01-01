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
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const allJobs = useMemo(
    () => (initialJobs ? initialJobs.filter((j) => !j.isExpired) : []),
    [initialJobs]
  );

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return allJobs;

    return allJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query) ||
        job.badges.some((b) => b.toLowerCase().includes(query)) ||
        job.experience.toLowerCase().includes(query)
    );
  }, [allJobs, searchQuery]);

  return (
    <section id="current-openings" className="w-full py-12 sm:py-16 bg-surface">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 sm:mb-10"
        >
          <h2 className="text-style-h2-lg text-ink">
            Current{" "}
            <span className="font-inria italic font-bold text-brand">
              Openings
            </span>
          </h2>
          <p className="mt-4 text-style-body-lg text-ink-muted max-w-xl mx-auto">
            Browse open roles, preview what you&apos;ll own, and apply directly in under two minutes.
          </p>
        </motion.div>

        {/* Search Toolbar */}
        <div className="rounded-2xl bg-surface-tint border border-brand/10 p-4 sm:p-5 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Search Bar */}
          <div className="relative flex items-center w-full sm:w-auto sm:flex-1 shrink-0 h-[54px] rounded-xl bg-surface border border-black/[0.08] focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 transition-all">
            <Search className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, department, or experience..."
              className="w-full h-full bg-transparent pl-12 pr-36 text-sm sm:text-base text-ink placeholder:text-ink-subtle focus:outline-none"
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
              className="absolute right-1.5 top-1.5 bottom-1.5 px-6 rounded-[8px] bg-brand hover:bg-brand-hover text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Search
            </button>
          </div>

          <span className="text-sm text-ink-muted font-medium shrink-0 tabular-nums px-1">
            Showing {filteredJobs.length} open{" "}
            {filteredJobs.length === 1 ? "role" : "roles"}
          </span>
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
                    className="group relative w-full bg-surface border border-black/[0.08] hover:border-brand/35 rounded-2xl p-6 sm:p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_36px_rgba(26,70,239,0.08)] transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      {/* Left Content */}
                      <div className="flex-1 min-w-0">
                        {/* Meta Pills Row */}
                        <div className="flex items-center gap-2.5 flex-wrap mb-3">
                          <span className="text-xs font-mono font-medium text-ink-subtle">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-surface-tint text-brand text-xs font-semibold">
                            {job.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Open
                          </span>
                        </div>

                        {/* Title */}
                        <Link
                          href={`/career/${job.id}`}
                          className="inline-block text-xl sm:text-2xl lg:text-3xl font-semibold text-ink tracking-tight leading-snug group-hover:text-brand transition-colors"
                        >
                          {job.title}
                        </Link>

                        {/* Meta Details (only real, verified fields from CMS) */}
                        {(job.experience ||
                          job.location ||
                          job.badges.filter(
                            (b) =>
                              b.toLowerCase() !==
                              (job.location || "").toLowerCase()
                          ).length > 0) && (
                          <div className="mt-3.5 flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-ink-muted">
                            {job.experience && (
                              <span className="inline-flex items-center gap-1.5">
                                <Briefcase className="w-4 h-4 text-brand" />
                                {job.experience}
                              </span>
                            )}
                            {job.location && (
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-brand" />
                                {job.location}
                              </span>
                            )}
                            {job.badges
                              .filter(
                                (badge) =>
                                  badge.toLowerCase() !==
                                  (job.location || "").toLowerCase()
                              )
                              .map((badge, bIdx) => (
                                <span
                                  key={bIdx}
                                  className="inline-flex items-center px-3 py-1 rounded-[7px] bg-surface-tint border border-black/[0.06] text-xs text-ink-secondary font-medium"
                                >
                                  {badge}
                                </span>
                              ))}
                          </div>
                        )}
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
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-[10px] border border-black/[0.1] bg-surface hover:bg-surface-tint hover:border-brand/35 text-sm font-medium text-ink transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "Hide Details" : "Quick Preview"}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-brand" : ""
                            }`}
                          />
                        </button>

                        <Link
                          href={`/career/${job.id}`}
                          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-[10px] bg-brand hover:bg-brand-hover text-white text-sm sm:text-base font-medium shadow-sm transition-all duration-200 hover:gap-2.5"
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
                            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                              {summary}
                            </p>
                            <Link
                              href={`/career/${job.id}`}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover shrink-0"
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
            ) : allJobs.length === 0 ? (
              <motion.div
                key="no-openings"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16 px-6 bg-surface-tint rounded-2xl border border-brand/10"
              >
                <p className="text-lg font-semibold text-ink">
                  No open positions right now.
                </p>
                <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-md mx-auto leading-relaxed">
                  We aren&apos;t actively hiring for listed roles today, but we&apos;re always glad to meet strong writers, designers, and strategists. Send your portfolio to{" "}
                  <a
                    href="mailto:hr@thegrowthic.com"
                    className="text-brand font-medium underline underline-offset-2"
                  >
                    hr@thegrowthic.com
                  </a>
                  .
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="empty-jobs"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16 px-4 bg-surface-tint rounded-2xl border border-brand/10"
              >
                <p className="text-lg font-semibold text-ink">
                  No positions found matching your criteria.
                </p>
                <p className="text-sm sm:text-base text-neutral-500 mt-2">
                  Try adjusting or clearing your search term.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-5 px-6 py-3 min-h-[44px] rounded-full bg-brand text-white text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer"
                >
                  Clear Search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
