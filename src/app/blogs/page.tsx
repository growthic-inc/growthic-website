import React from "react";
import Link from "next/link";
import { getBlogPosts } from "@/lib/wordpress";
import { ArrowUpRight, Calendar, Clock, Sparkles } from "lucide-react";

export const metadata = {
  title: "Blogs & Insights",
  description: "Tactical playbooks on content distribution, brand engineering, and organic growth.",
};

export default async function BlogsPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
            Insights & Playbooks
          </span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Field Notes from the Frontier of Digital Growth.
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            No fluff. Just transparent breakdowns of algorithm shifts, video retention mechanics, and brand frameworks.
          </p>
        </div>

        {/* Featured Post */}
        {posts[0] && (
          <div className="mb-16">
            <Link
              href={`/blogs/${posts[0].slug}`}
              className="group block rounded-3xl overflow-hidden bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-6 sm:p-10">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900">
                  <img
                    src={posts[0].coverImage}
                    alt={posts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-mono text-[#bae64b]">
                    Featured Insight
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                    <span className="text-[#bae64b]">{posts[0].category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {posts[0].readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold text-white group-hover:text-[#bae64b] transition-colors leading-snug">
                    {posts[0].title}
                  </h2>
                  <p className="text-zinc-400 text-sm leading-relaxed">{posts[0].excerpt}</p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-white group-hover:translate-x-1 transition-transform">
                    <span>Read Full Playbook</span>
                    <ArrowUpRight className="w-4 h-4 text-[#bae64b]" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Remaining Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.slug}`}
              className="group rounded-3xl overflow-hidden bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.2] transition-colors flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
                    <span className="text-[#bae64b]">{post.category}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#bae64b] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>{post.date}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
