import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/wordpress";
import ArticleDetail from "@/components/blog/ArticleDetail";
import { mapYoastToMetadata } from "@/lib/seo";
import YoastSchema from "@/components/seo/YoastSchema";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getBlogPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: "Article Not Found | Growthic",
    };
  }

  return mapYoastToMetadata(post.yoast, {
    title: `${post.title} | Growthic`,
    description: post.excerpt,
    path: `/blogs/${resolvedParams.slug}`,
    image: post.coverImage,
    type: "article",
    publishedTime: post.date,
    author: post.author,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = await getBlogPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <YoastSchema yoast={post.yoast} />
      <ArticleDetail post={post} />
    </>
  );
}
