"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ContactGridBackground from "@/components/contact/ContactGridBackground";
import CtaBanner from "@/components/CtaBanner";
import { BlogPost } from "@/lib/types";
import { recentPosts } from "@/lib/blogData";

interface ArticleDetailProps {
  post: BlogPost;
}

// Social platform icons matching Framer
function SocialIcon({ type }: { type: "x" | "linkedin" | "instagram" | "dribbble" | "behance" }) {
  switch (type) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8v-8.37M7.86 6.3a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "dribbble":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-14.88 8.16" />
          <path d="M8.53 2.74c3.6 5.4 5.34 11.37 5.75 18.98" />
        </svg>
      );
    case "behance":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M22 7h-7v2h7V7zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.037 0-4.962-2.062-4.962-5.111 0-3.174 2.016-5.189 4.887-5.189 3.011 0 4.674 2.115 4.674 5.25v.85h-7.147c.106 1.488 1.059 2.2 2.378 2.2 1.077 0 1.839-.519 2.158-1m-4.762-4h4.636c-.083-1.127-.803-1.782-2.196-1.782-1.332 0-2.228.675-2.44 1.782M8.88 12.564c1.196-.549 1.9-1.543 1.9-2.738 0-2.164-1.688-3.326-4.22-3.326H0v14h6.818c2.652 0 4.542-1.326 4.542-3.69 0-1.748-1.042-3.23-2.48-3.746zM2.842 8.796h3.447c1.182 0 1.93.58 1.93 1.624 0 1.071-.78 1.65-1.93 1.65H2.842V8.796zm3.727 9.408H2.842V14.36h3.727c1.378 0 2.247.608 2.247 1.922 0 1.285-.869 1.922-2.247 1.922z" />
        </svg>
      );
  }
}

// Render formatted content blocks (supporting headings, blockquotes, and paragraphs)
function FormattedArticleContent({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <div className="flex flex-col">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Level 2 Heading
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="text-2xl sm:text-[28px] font-semibold text-[#232323] tracking-[-0.03em] mt-10 mb-4 leading-tight"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        // Level 3 Heading
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="text-xl sm:text-[22px] font-semibold text-[#232323] tracking-[-0.02em] mt-8 mb-3 leading-snug"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        // Blockquote
        if (trimmed.startsWith("> ")) {
          const quoteLines = trimmed.split("\n");
          const quoteText = quoteLines[0].replace(/^>\s+/, "").replace(/^["“]|["”]$/g, "");
          const authorLine = quoteLines[1]?.replace(/^>\s+/, "");

          return (
            <blockquote
              key={idx}
              className="my-8 rounded-2xl bg-neutral-50/80 border border-neutral-200/80 p-6 sm:p-8 italic text-[17px] sm:text-[18px] text-[#232323] leading-relaxed shadow-sm"
            >
              <p>&ldquo;{quoteText}&rdquo;</p>
              {authorLine && (
                <footer className="mt-4 not-italic font-semibold text-sm text-[#1b1b1b]/80">
                  {authorLine}
                </footer>
              )}
            </blockquote>
          );
        }

        // Italic dialogue / quote paragraph
        if (trimmed.startsWith('"') || trimmed.startsWith('“')) {
          return (
            <p
              key={idx}
              className="text-[17px] sm:text-[18px] text-[#1b1b1b]/90 leading-[1.75] font-normal tracking-[-0.01em] mb-6 italic pl-4 border-l-2 border-[#0099FF]/40"
            >
              {trimmed}
            </p>
          );
        }

        // Regular paragraph
        return (
          <p
            key={idx}
            className="text-[17px] sm:text-[18px] text-[#1b1b1b]/80 leading-[1.75] font-normal tracking-[-0.01em] mb-6"
          >
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export default function ArticleDetail({ post }: ArticleDetailProps) {
  // Filter out current post from more insights
  const moreInsights = recentPosts.filter((p) => p.slug !== post.slug).slice(0, 6);

  return (
    <article className="relative w-full bg-white">
      {/* ================= 1. HERO SECTION WITH SKY-BLUE GRADIENT & DOT MATRIX ================= */}
      <div
        className="relative w-full pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.74) 48.56%, rgb(255, 255, 255) 100%)",
        }}
      >
        {/* Interactive Canvas Dot Grid */}
        <ContactGridBackground />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Breadcrumbs */}
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.7, delay: 0.1 }}
            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1b1b1b]/60 mb-5"
          >
            <Link href="/blogs" className="hover:text-[#232323] transition-colors">
              Blog
            </Link>
            <span>/</span>
            <Link
              href={`/blogs`}
              className="hover:text-[#232323] transition-colors"
            >
              {post.category}
            </Link>
            <span>/</span>
            <span className="text-[#232323] truncate max-w-[200px] sm:max-w-md">
              {post.title}
            </span>
          </motion.nav>

          {/* Article Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.18] max-w-4xl"
          >
            {post.title}
          </motion.h1>

          {/* Date & Author */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#1b1b1b]/60 mt-4 tracking-tight"
          >
            <span>{post.date}</span>
            <span>·</span>
            <span>By {post.author}</span>
          </motion.div>

          {/* Featured Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.9, bounce: 0.1, delay: 0.35 }}
            className="mt-10 sm:mt-12 rounded-[24px] sm:rounded-[32px] overflow-hidden border border-neutral-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-neutral-900 aspect-[16/9] sm:aspect-[2.1/1] relative w-full"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>

      {/* ================= 2. ARTICLE READING BODY ================= */}
      <section className="relative w-full bg-white">
        <div className="max-w-[760px] mx-auto px-6 pt-12 pb-20">
          {/* Main Prose Content */}
          <FormattedArticleContent content={post.content} />

          {/* Follow Me Card (Matching Reference Design) */}
          <div className="mt-14 p-6 sm:p-7 rounded-[20px] bg-neutral-50/70 border border-neutral-200/80 max-w-sm">
            <h4 className="text-[18px] font-semibold text-[#232323] tracking-tight">
              Follow Growthic for insights
            </h4>
            <p className="text-sm text-[#1b1b1b]/60 mt-1.5 mb-5 leading-relaxed">
              Tactical playbooks and frameworks on brand architecture, distribution, and authority scaling.
            </p>
            <div className="flex items-center gap-2.5">
              {(["x", "linkedin", "instagram", "dribbble", "behance"] as const).map((platform, i) => (
                <motion.a
                  key={platform}
                  href={`#`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-full bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-700 hover:text-black hover:border-black/30 transition-colors shadow-sm"
                  aria-label={platform}
                >
                  <SocialIcon type={platform} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. MORE INSIGHTS SECTION ================= */}
      <section className="relative w-full bg-white pb-24 sm:pb-32 border-t border-neutral-100 pt-16 sm:pt-20">
        <div className="max-w-[760px] mx-auto px-6">
          {/* Header Row */}
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#232323]">
              More insights
            </h3>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#1b1b1b]/60 hover:text-[#232323] transition-colors group"
            >
              <span>View all</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* List of Insight Cards */}
          <div className="flex flex-col gap-3 sm:gap-3.5">
            {moreInsights.map((insight) => (
              <Link
                key={insight.id}
                href={`/blogs/${insight.slug}`}
                className="group flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-[20px] border border-neutral-200/80 hover:border-neutral-300 bg-white hover:shadow-md transition-all duration-200"
              >
                {/* Left thumbnail & title info */}
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden bg-neutral-100 shrink-0 border border-neutral-100">
                    <Image
                      src={insight.coverImage}
                      alt={insight.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h4 className="text-base sm:text-[17px] font-semibold text-[#232323] group-hover:text-[#0099FF] transition-colors leading-snug truncate">
                      {insight.title}
                    </h4>
                    <span className="text-xs sm:text-sm text-[#1b1b1b]/50 mt-1 font-medium">
                      {insight.date}
                    </span>
                  </div>
                </div>

                {/* Right arrow */}
                <div className="shrink-0 text-neutral-400 group-hover:text-[#232323] pr-2 transition-colors">
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. FLUID SHADER CTA BANNER ================= */}
      <CtaBanner />
    </article>
  );
}
