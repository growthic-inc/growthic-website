"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlogPost } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";

const POSTS_PER_PAGE = 6;

interface BlogGridProps {
  posts?: BlogPost[];
  selectedCategory: string;
  searchQuery: string;
}

export default function BlogGrid({
  posts = [],
  selectedCategory,
  searchQuery,
}: BlogGridProps) {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset visible pagination slice when active filters change
    setVisibleCount(POSTS_PER_PAGE);
  }, [selectedCategory, searchQuery, posts]);

  // Filter posts based on category and search query
  const filteredPosts = posts.filter((post) => {
    const postCats =
      post.categories && post.categories.length > 0
        ? post.categories
        : post.category
        ? [post.category]
        : [];
    const matchesCategory =
      selectedCategory === "All" ||
      postCats.some(
        (cat) => cat.toLowerCase() === selectedCategory.toLowerCase()
      );
    const matchesSearch =
      searchQuery.trim() === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <section className="relative w-full py-12 md:py-20 bg-surface overflow-x-clip">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.1 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-12"
        >
          <SectionHeading title="Recent " accent="Blogs" />
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-xs leading-relaxed sm:leading-relaxed">
            Thought leadership & tactical breakdowns
            <br className="hidden sm:inline" /> from our growth engineers
          </p>
        </motion.div>

        {/* 2-Column Responsive Card Grid */}
        {visiblePosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {visiblePosts.map((post, idx) => {
                const displayCategory =
                  post.category && post.category.toLowerCase() !== "uncategorized"
                    ? post.category
                    : "";

                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      type: "spring",
                      bounce: 0,
                      duration: 0.9,
                      delay: (idx % 2) * 0.12,
                    }}
                  >
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="group flex flex-col justify-between h-full bg-white rounded-2xl sm:rounded-3xl border border-black/[0.06] p-4 sm:p-5 hover:shadow-xl hover:border-black/[0.12] transition-all duration-300"
                    >
                      <div>
                        {/* Card Image */}
                        <div className="relative w-full aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100 mb-4 sm:mb-5">
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>

                        {/* Card Title */}
                        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-neutral-900 leading-snug sm:leading-snug md:leading-snug tracking-tight group-hover:text-brand transition-colors duration-200 mb-2">
                          {post.title}
                        </h3>

                        {/* Card Metadata */}
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400 mb-3">
                          <span>{post.date}</span>
                          <span>·</span>
                          <span>By {post.author}</span>
                        </div>

                        {/* Excerpt */}
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed sm:leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-black/[0.04] flex items-center justify-between">
                        {displayCategory ? (
                          <span className="text-xs font-medium text-brand">
                            {displayCategory}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs text-neutral-400 group-hover:text-neutral-700 transition-colors inline-flex items-center gap-1">
                          <span>{post.readTime}</span>
                          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + POSTS_PER_PAGE)}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Load more articles
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-neutral-500 text-sm">
              {searchQuery.trim()
                ? selectedCategory !== "All"
                  ? `No articles found matching "${searchQuery}" in ${selectedCategory}.`
                  : `No articles found matching "${searchQuery}".`
                : selectedCategory !== "All"
                ? `No articles found in ${selectedCategory}.`
                : "No additional articles available."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
