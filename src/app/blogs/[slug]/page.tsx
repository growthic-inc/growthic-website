import React from "react";
import { cookies, draftMode } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/wordpress";
import ArticleDetail from "@/components/blog/ArticleDetail";
import { getBlogPostJsonLd, mapYoastToMetadata } from "@/lib/seo";
import YoastSchema from "@/components/seo/YoastSchema";
import StructuredData from "@/components/seo/StructuredData";
import DraftPreviewBanner from "@/components/seo/DraftPreviewBanner";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

async function resolveBlogPost(slug: string) {
  const { isEnabled: isDraft } = await draftMode();
  const draftId = isDraft
    ? (await cookies()).get("growthic_draft_id")?.value
    : undefined;
  const post = await getBlogPostBySlug(slug, { draft: isDraft, draftId });
  return { post, isDraft };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const { post, isDraft } = await resolveBlogPost(resolvedParams.slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return mapYoastToMetadata(post.yoast, {
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${resolvedParams.slug}`,
    image: post.coverImage,
    type: "article",
    publishedTime: post.publishedAtIso || post.date,
    author: post.author,
    noindex: isDraft,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { post, isDraft } = await resolveBlogPost(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 6);

  const sanitizedPost = {
    ...post,
    content: sanitizeRichHtml(post.content),
  };

  return (
    <>
      {post.yoast?.schema ? (
        <YoastSchema yoast={post.yoast} />
      ) : (
        <StructuredData
          data={getBlogPostJsonLd({
            slug: resolvedParams.slug,
            title: post.title,
            description: post.excerpt,
            image: post.coverImage,
            author: post.author,
            datePublished: post.publishedAtIso || post.date,
            category: post.category || undefined,
          })}
        />
      )}
      <ArticleDetail post={sanitizedPost} relatedPosts={relatedPosts} />
      {isDraft && <DraftPreviewBanner redirectPath={`/blogs/${resolvedParams.slug}`} />}
    </>
  );
}
