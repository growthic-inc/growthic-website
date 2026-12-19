import React from "react";
import type { Metadata } from "next";
import ContentEnginePageClient from "@/components/services/content-engine/ContentEnginePageClient";
import StructuredData from "@/components/seo/StructuredData";
import { contentEngineData } from "@/lib/services/contentEngineData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const ROUTE_DEFAULTS = {
  slug: "content-engine",
  name: contentEngineData.title,
  defaultTitle: "Content Engine | Growthic Services",
  defaultDescription:
    "We turn scattered, one-off content into a system, a mix of organic social, produced video, and authentic in-house UGC that keeps working long after it's published.",
  deliverables: contentEngineData.deliverables.cards,
  steps: contentEngineData.workflow.steps,
  fallbackCaseStudies: contentEngineData.caseStudies.items,
};

export async function generateMetadata(): Promise<Metadata> {
  return buildServiceRouteMetadata(ROUTE_DEFAULTS);
}

export default async function ContentEngineServicePage() {
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(ROUTE_DEFAULTS);

  return (
    <>
      <StructuredData data={jsonLd} />
      <ContentEnginePageClient
        caseStudies={caseStudies}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
