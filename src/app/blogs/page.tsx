import React from "react";
import BlogPageClient from "@/components/blog/BlogPageClient";
import { getBlogPosts } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blogs and Insights",
  description:
    "Actionable frameworks, playbooks, and strategic teardowns on brand architecture, founder authority, and modern distribution.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getBlogPosts();
  return <BlogPageClient posts={posts} />;
}
