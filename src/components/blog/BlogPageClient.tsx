"use client";

import React, { useState } from "react";
import BlogHero from "@/components/blog/BlogHero";
import BlogTrending from "@/components/blog/BlogTrending";
import BlogGrid from "@/components/blog/BlogGrid";
import CtaBanner from "@/components/CtaBanner";
import { BlogPost } from "@/lib/types";

interface BlogPageClientProps {
  posts?: BlogPost[];
}

export default function BlogPageClient({ posts = [] }: BlogPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const trendingPost = posts.length > 0 ? posts[0] : undefined;
  const gridPosts = posts.length > 1 ? posts.slice(1) : posts;

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Blog Hero with Blueprint Sky Gradient, Search, and Category Filters */}
      <BlogHero
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* 2. Most Trending Featured Article Section */}
      <BlogTrending post={trendingPost} />

      {/* 3. Recent Blogs 2-Column Responsive Card Grid */}
      <BlogGrid
        posts={gridPosts}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
      />

      {/* 4. Shared CtaBanner with WebGL Wave Shader & Slide-Up Buttons */}
      <CtaBanner />
    </div>
  );
}
