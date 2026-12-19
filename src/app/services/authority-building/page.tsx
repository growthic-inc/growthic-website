import React from "react";
import type { Metadata } from "next";
import AuthorityBuildingPageClient from "@/components/services/authority-building/AuthorityBuildingPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const ROUTE_DEFAULTS = {
  slug: "authority-building",
  name: authorityBuildingData.title,
  defaultTitle: "Authority Building | Growthic Services",
  defaultDescription:
    "We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust.",
  deliverables: authorityBuildingData.deliverables.cards,
  steps: authorityBuildingData.workflow.steps,
  fallbackCaseStudies: authorityBuildingData.caseStudies.items,
};

export async function generateMetadata(): Promise<Metadata> {
  return buildServiceRouteMetadata(ROUTE_DEFAULTS);
}

export default async function AuthorityBuildingPage() {
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(ROUTE_DEFAULTS);

  return (
    <>
      <StructuredData data={jsonLd} />
      <AuthorityBuildingPageClient
        caseStudies={caseStudies}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
