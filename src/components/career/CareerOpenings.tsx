"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface JobPosting {
  id: string;
  title: string;
  category: string;
  experience: string;
  badges: string[];
  link?: string;
}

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

const JOB_POSTINGS: JobPosting[] = [
  {
    id: "mid-ui-ux-designer",
    title: "Mid Level UI/UX Designer",
    category: "Designer",
    experience: "1 - 3 Years",
    badges: ["Verified", "Hybrid Flexible"],
    link: "#",
  },
  {
    id: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    category: "Marketing",
    experience: "1 - 3 Years",
    badges: ["High Salary", "Full Time"],
    link: "#",
  },
  {
    id: "junior-hr-executive",
    title: "Junior HR Executive",
    category: "Human Resources",
    experience: "1 - 2 Years",
    badges: ["New Listed", "On Site"],
    link: "#",
  },
  {
    id: "customer-support-associate",
    title: "Customer Support Associate",
    category: "Customer Support",
    experience: "2 - 3 Years",
    badges: ["Urgent Hiring", "Remote"],
    link: "#",
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager",
    category: "Sales",
    experience: "2 - 4 Years",
    badges: ["Hot Position", "Hybrid"],
    link: "#",
  },
  {
    id: "content-writer-editor",
    title: "Content Writer & Editor",
    category: "Content",
    experience: "2 - 4 Years",
    badges: ["New Listed", "Part Time"],
    link: "#",
  },
];

export default function CareerOpenings({
  initialJobs,
}: {
  initialJobs?: JobPosting[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("All Jobs");
  const [searchQuery, setSearchQuery] = useState("");

  const allJobs = initialJobs && initialJobs.length > 0 ? initialJobs : JOB_POSTINGS;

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
  }, [selectedCategory, searchQuery]);

  return (
    <section id="current-openings" className="w-full py-24 sm:py-32 bg-white">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Heading: Scroll-triggered subtle upward reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-[36px] sm:text-[48px] lg:text-[52px] font-medium text-[#262121] tracking-tight leading-[1.15]">
            Current{" "}
            <span className="font-inria italic font-bold text-[#2E5EF0]">
              Openings
            </span>
          </h2>
        </motion.div>

        {/* Search & Filter Card */}
        <div className="bg-transparent mb-12">
          {/* Search Bar */}
          <div className="relative flex items-center w-full h-[52px] rounded-lg bg-[#f5f5f4] border border-black/[0.08] focus-within:border-black/25 transition-colors">
            <Search className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter your required job"
              className="w-full h-full bg-transparent pl-12 pr-28 text-[15px] sm:text-[16px] text-[#040404] placeholder:text-[#999999] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {}}
              className="absolute right-1 top-1 bottom-1 px-6 rounded-[8px] bg-[#2E5EF0] hover:bg-[#204ad0] text-white text-[15px] font-medium transition-colors"
            >
              Search
            </button>
          </div>

          {/* Categories Row */}
          <div className="mt-6">
            <span className="block text-[13px] font-medium uppercase tracking-wider text-neutral-500 mb-3">
              Categories
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 sm:px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center rounded-[8px] text-[14.5px] font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#2E5EF0] text-white shadow-sm"
                        : "bg-[#f5f5f4] text-[#222222] hover:bg-[#eaeaea]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Job Cards List */}
        <div className="flex flex-col gap-4.5 sm:gap-5">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/career/${job.id}`}
                className="group relative block w-full bg-white border border-black/[0.06] hover:border-black/[0.14] rounded-xl p-6 sm:p-7 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer"
              >
                {/* Title */}
                <h3 className="text-[22px] sm:text-[26px] lg:text-[28px] font-medium text-[#040404] tracking-tight leading-snug group-hover:text-[#2E5EF0] transition-colors">
                  {job.title}
                </h3>

                {/* Bottom Row: Badges & Action */}
                <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/[0.04]">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-[8px] border border-black/10 text-[13px] sm:text-[14px] text-[#040404] font-normal">
                      {job.experience}
                    </span>
                    {job.badges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 rounded-[8px] border border-black/10 text-[13px] sm:text-[14px] text-[#040404] font-normal"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Read More / Apply Action */}
                  <div className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#2E5EF0] group-hover:text-[#204ad0] transition-colors">
                    <span>View & Apply</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-center py-16 px-4 bg-[#fafbfa] rounded-xl border border-black/[0.06]">
              <p className="text-[17px] font-medium text-[#333333]">
                No positions found matching your criteria.
              </p>
              <p className="text-[14px] text-neutral-500 mt-2">
                Try selecting &quot;All Jobs&quot; or clearing your search term.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All Jobs");
                  setSearchQuery("");
                }}
                className="mt-5 px-6 py-3 min-h-[44px] rounded-full bg-[#2E5EF0] text-white text-[15px] font-medium hover:bg-[#204ad0] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
