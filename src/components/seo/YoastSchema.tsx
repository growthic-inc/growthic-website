import React from "react";
import { sanitizeHeadlessUrls } from "@/lib/seo";

export default function YoastSchema({ yoast }: { yoast?: any }) {
  if (!yoast?.schema) return null;

  // Sanitize any WordPress host URLs into the frontend domain
  const cleanSchema = sanitizeHeadlessUrls(yoast.schema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanSchema) }}
    />
  );
}
