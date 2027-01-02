"use client";

import React, { useMemo, useState } from "react";
import BlogHero from "@/components/blog/BlogHero";
import BlogTrending from "@/components/blog/BlogTrending";
import BlogGrid from "@/components/blog/BlogGrid";
import CtaBanner from "@/components/CtaBanner";
import { BlogPost } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";

interface BlogPageClientProps {
  posts?: BlogPost[];
}

export default function BlogPageClient({ posts = [] }: BlogPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const real: string[] = [];
    for (const post of posts) {
      const list =
        post.categories && post.categories.length > 0
          ? post.categories
          : post.category
          ? [post.category]
          : [];
      for (const raw of list) {
        const trimmed = raw.trim();
        if (!trimmed || trimmed.toLowerCase() === "uncategorized") continue;
        const key = trimmed.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          real.push(trimmed);
        }
      }
    }
    return real.length > 0 ? ["All", ...real] : [];
  }, [posts]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : "All";
  const isFiltering = searchQuery.trim() !== "" || activeCategory !== "All";
  const trendingPost = !isFiltering && posts.length > 0 ? posts[0] : undefined;
  const gridPosts = isFiltering
    ? posts
    : posts.length > 1
    ? posts.slice(1)
    : [];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Blog Hero with Blueprint Sky Gradient, Search, and Category Filters */}
      <BlogHero
        categories={categories}
        selectedCategory={activeCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {posts.length === 0 ? (
        <section className="w-full py-20 md:py-28 bg-white">
          <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 text-center">
            <div className="max-w-lg mx-auto rounded-3xl border border-black/[0.06] bg-neutral-50/60 px-6 py-12">
              <SectionHeading
                variant="compact"
                align="center"
                title="No articles published yet"
                subtitle="New playbooks and insights will appear here as soon as they are published."
              />
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* 2. Most Trending Featured Article Section */}
          {trendingPost && <BlogTrending post={trendingPost} />}

          {/* 3. Recent Blogs 2-Column Responsive Card Grid */}
          {(gridPosts.length > 0 || isFiltering) && (
            <BlogGrid
              posts={gridPosts}
              selectedCategory={activeCategory}
              searchQuery={searchQuery}
            />
          )}
        </>
      )}

      {/* 4. Shared CtaBanner with WebGL Wave Shader & Slide-Up Buttons */}
      <CtaBanner />
    </div>
  );
}
