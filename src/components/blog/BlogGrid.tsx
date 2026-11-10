"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { recentPosts as fallbackPosts } from "@/lib/blogData";
import { BlogPost } from "@/lib/types";

interface BlogGridProps {
  posts?: BlogPost[];
  selectedCategory: string;
  searchQuery: string;
}

export default function BlogGrid({
  posts,
  selectedCategory,
  searchQuery,
}: BlogGridProps) {
  const activePosts = posts && posts.length > 0 ? posts : fallbackPosts;

  // Filter posts based on category and search query
  const filteredPosts = activePosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="relative w-full py-12 md:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-neutral-900">
            Recent{" "}
            <span className="italic font-serif text-[#1a46ef]">Blogs</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-xs leading-relaxed">
            Thought leadership & tactical breakdowns
            <br className="hidden sm:inline" /> from our growth engineers
          </p>
        </div>

        {/* 2-Column Responsive Card Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group flex flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-black/[0.06] p-4 sm:p-5 hover:shadow-xl hover:border-black/[0.12] transition-all duration-300"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative w-full aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100 mb-4 sm:mb-5">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-neutral-900 leading-snug tracking-tight group-hover:text-[#1a46ef] transition-colors duration-200 mb-2">
                    {post.title}
                  </h3>

                  {/* Card Metadata */}
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400 mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>By {post.author}</span>
                  </div>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-black/[0.04] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#1a46ef]">
                    {post.category}
                  </span>
                  <span className="text-xs text-neutral-400 group-hover:text-neutral-700 transition-colors">
                    {post.readTime} ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-neutral-500 text-sm">
              No articles found matching &quot;{searchQuery}&quot; in {selectedCategory}.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
