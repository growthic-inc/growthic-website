import React from "react";
import BlogPageClient from "@/components/blog/BlogPageClient";
import { getBlogPosts } from "@/lib/wordpress";

export const metadata = {
  title: "Blogs & Insights",
  description:
    "Guides, playbooks, and product updates to help your team get more out of automation.",
};

export default async function BlogsPage() {
  const posts = await getBlogPosts();
  return <BlogPageClient posts={posts} />;
}
