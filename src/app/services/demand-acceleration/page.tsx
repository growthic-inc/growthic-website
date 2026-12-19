import React from "react";
import type { Metadata } from "next";
import DemandAccelerationPageClient from "@/components/services/demand-acceleration/DemandAccelerationPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const ROUTE_DEFAULTS = {
  slug: "demand-acceleration",
  name: demandAccelerationData.title,
  defaultTitle: "Demand Acceleration | Growthic Services",
  defaultDescription:
    "For businesses that need pipeline now, not eventually. We convert attention into measurable demand through performance campaigns, OTT/TV placements, and outdoor advertising backed by creative built to perform.",
  deliverables: demandAccelerationData.deliverables.cards,
  steps: demandAccelerationData.workflow.steps,
  fallbackCaseStudies: demandAccelerationData.caseStudies.items,
};

export async function generateMetadata(): Promise<Metadata> {
  return buildServiceRouteMetadata(ROUTE_DEFAULTS);
}

export default async function DemandAccelerationPage() {
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(ROUTE_DEFAULTS);

  return (
    <>
      <StructuredData data={jsonLd} />
      <DemandAccelerationPageClient
        caseStudies={caseStudies}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
