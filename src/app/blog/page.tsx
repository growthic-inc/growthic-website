import React from "react";
import BlogPageClient from "@/components/blog/BlogPageClient";

export const metadata = {
  title: "Blog & Insights",
  description:
    "Guides, playbooks, and product updates to help your team get more out of automation.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
