import React from "react";
import BlogPageClient from "@/components/blog/BlogPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { getBlogPosts } from "@/lib/wordpress";
import { buildPageMetadata, getCollectionPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blogs and Insights",
  description:
    "Actionable frameworks, playbooks, and strategic teardowns on brand architecture, founder authority, and modern distribution.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getBlogPosts();
  return (
    <>
      <StructuredData
        data={getCollectionPageJsonLd({
          path: "/blogs",
          name: "Growthic Blogs & Strategic Insights",
          description:
            "Actionable frameworks, playbooks, and strategic teardowns on brand architecture, founder authority, and modern distribution.",
          items: posts.map((post) => ({
            name: post.title,
            description: post.excerpt,
            path: `/blogs/${post.slug}`,
            image: post.coverImage,
          })),
        })}
      />
      <BlogPageClient posts={posts} />
    </>
  );
}
