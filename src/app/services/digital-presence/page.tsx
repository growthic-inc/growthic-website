import React from "react";
import type { Metadata } from "next";
import DigitalPresencePageClient from "@/components/services/digital-presence/DigitalPresencePageClient";
import StructuredData from "@/components/seo/StructuredData";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const ROUTE_DEFAULTS = {
  slug: "digital-presence",
  name: digitalPresenceData.title,
  defaultTitle: "Digital Presence | Growthic Services",
  defaultDescription:
    "We build a digital home that converts a stranger's first impression into trust within seconds, fast, credible, and built to rank. This is the foundation every other solution sends its traffic back to.",
  deliverables: digitalPresenceData.deliverables.cards,
  steps: digitalPresenceData.workflow.steps,
  fallbackCaseStudies: digitalPresenceData.caseStudies.items,
};

export async function generateMetadata(): Promise<Metadata> {
  return buildServiceRouteMetadata(ROUTE_DEFAULTS);
}

export default async function DigitalPresencePage() {
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(ROUTE_DEFAULTS);

  return (
    <>
      <StructuredData data={jsonLd} />
      <DigitalPresencePageClient
        caseStudies={caseStudies}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
