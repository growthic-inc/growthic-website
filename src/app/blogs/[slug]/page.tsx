import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/wordpress";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Share2 } from "lucide-react";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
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
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>

        {/* Post Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 text-xs font-mono text-zinc-400 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-[#bae64b]/10 text-[#bae64b] font-semibold border border-[#bae64b]/20">
              {post.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Cover Image */}
        <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-12 bg-zinc-900 border border-white/[0.08]">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Content Body */}
        <div className="prose prose-invert prose-zinc max-w-none text-zinc-300 leading-relaxed space-y-6 text-base sm:text-lg border-b border-white/[0.08] pb-16">
          <div className="whitespace-pre-line">{post.content}</div>
        </div>

        {/* Author Footer */}
        <div className="pt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/[0.1] flex items-center justify-center font-bold text-white text-sm">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-white">{post.author}</p>
              <p className="text-xs text-zinc-500 font-mono">Growthic Editorial</p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold uppercase hover:bg-zinc-200 transition-colors"
          >
            <span>Discuss This Playbook</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
