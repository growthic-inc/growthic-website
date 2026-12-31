import React from "react";
import { cn } from "@/lib/utils";

interface ArticleBodyProps {
  html: string;
  variant?: "article" | "case-study" | "job";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<ArticleBodyProps["variant"]>, string> = {
  article: [
    "text-[17px] sm:text-[18px] text-[#1b1b1b]/82 leading-[1.75] tracking-[-0.01em]",
    "[&_h2]:text-2xl [&_h2]:sm:text-[28px] [&_h2]:font-semibold [&_h2]:text-[#232323] [&_h2]:tracking-[-0.03em] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:leading-tight",
    "[&_h3]:text-xl [&_h3]:sm:text-[22px] [&_h3]:font-semibold [&_h3]:text-[#232323] [&_h3]:tracking-[-0.02em] [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:leading-snug",
    "[&_p]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_li]:mb-2",
    "[&_blockquote]:my-8 [&_blockquote]:rounded-2xl [&_blockquote]:bg-neutral-50/80 [&_blockquote]:border [&_blockquote]:border-neutral-200/80 [&_blockquote]:p-6 [&_blockquote]:sm:p-8 [&_blockquote]:italic [&_blockquote]:text-[#232323]",
    "[&_a]:text-[#2E5EF0] [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:opacity-80",
    "[&_strong]:font-semibold [&_strong]:text-[#232323]",
    "[&_img]:rounded-2xl [&_img]:my-8 [&_img]:max-w-full [&_img]:h-auto",
  ].join(" "),
  "case-study": [
    "text-base sm:text-[17px] text-neutral-700 leading-[1.75]",
    "[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-[#121218] [&_h2]:mt-8 [&_h2]:mb-3",
    "[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-[#121218] [&_h3]:mt-6 [&_h3]:mb-2.5",
    "[&_p]:mb-5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-5 [&_li]:mb-1.5",
    "[&_blockquote]:my-6 [&_blockquote]:pl-4 [&_blockquote]:border-l-2 [&_blockquote]:border-[#2E5EF0] [&_blockquote]:italic [&_blockquote]:text-[#121218]",
    "[&_a]:text-[#2E5EF0] [&_a]:underline [&_a:hover]:opacity-80",
    "[&_strong]:font-semibold [&_strong]:text-[#121218]",
    "[&_img]:rounded-2xl [&_img]:my-6 [&_img]:max-w-full [&_img]:h-auto",
  ].join(" "),
  job: [
    "text-[#222222]",
    "[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-6 [&_h2]:mb-3",
    "[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3",
    "[&_p]:text-neutral-600 [&_p]:leading-relaxed [&_p]:mb-4",
    "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4",
    "[&_li]:text-neutral-600 [&_li]:mb-1.5",
    "[&_a]:text-[#2E5EF0] [&_a]:underline [&_a:hover]:opacity-80",
    "[&_strong]:font-semibold [&_strong]:text-[#111111]",
  ].join(" "),
};

/**
 * Shared rich-text renderer expecting HTML that has already been sanitized on the server.
 */
export default function ArticleBody({
  html,
  variant = "article",
  className,
}: ArticleBodyProps) {
  if (!html) return null;

  return (
    <div
      className={cn(
        "[&_iframe]:w-full [&_iframe]:h-auto [&_iframe]:aspect-video [&_iframe]:rounded-2xl [&_iframe]:my-8 [&_iframe]:border-0",
        VARIANT_CLASSES[variant],
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
