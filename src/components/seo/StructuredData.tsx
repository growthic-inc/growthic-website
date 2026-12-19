import React from "react";

interface StructuredDataProps {
  data: Record<string, any> | Record<string, any>[];
}

/**
 * Server-rendered JSON-LD script block for Google Search & AI Answer Engines.
 */
export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
