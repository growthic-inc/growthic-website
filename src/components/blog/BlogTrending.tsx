"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { trendingPost as fallbackTrendingPost } from "@/lib/blogData";
import { BlogPost } from "@/lib/types";

interface BlogTrendingProps {
  post?: BlogPost;
}

export default function BlogTrending({ post }: BlogTrendingProps) {
  const currentPost = post || fallbackTrendingPost;

  return (
    <section className="relative w-full py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-neutral-900">
            Most{" "}
            <span className="italic font-serif text-[#1a46ef]">Trending</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-xs leading-relaxed">
            Featured insights
            <br className="hidden sm:inline" /> directly from our content studio
          </p>
        </div>

        {/* Featured Card */}
        <Link
          href={`/blogs/${currentPost.slug}`}
          className="group block bg-white rounded-2xl sm:rounded-3xl border border-black/[0.06] p-4 sm:p-6 md:p-8 hover:shadow-xl hover:border-black/[0.12] transition-all duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
            {/* Featured Image */}
            <div className="relative w-full aspect-square sm:aspect-[4/3] md:aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100">
              <Image
                src={currentPost.coverImage}
                alt={currentPost.title}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                priority
              />
            </div>

            {/* Featured Content */}
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-neutral-900 leading-snug tracking-tight group-hover:text-[#1a46ef] transition-colors duration-200">
                {currentPost.title}
              </h3>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400 mt-3 mb-4">
                <span>{currentPost.date}</span>
                <span>·</span>
                <span>By {currentPost.author}</span>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
                {currentPost.excerpt}
              </p>

              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-[#dcecfe] text-[#1e3a8a]">
                  {currentPost.category}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
