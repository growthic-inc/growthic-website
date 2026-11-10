import React from "react";
import type { Metadata } from "next";
import ContentEnginePageClient from "@/components/services/content-engine/ContentEnginePageClient";

export const metadata: Metadata = {
  title: "Content Engine | Growthic Services",
  description:
    "We turn scattered, one-off content into a system, a mix of organic social, produced video, and authentic in-house UGC that keeps working long after it's published.",
};

export default function ContentEngineServicePage() {
  return <ContentEnginePageClient />;
}
