import React from "react";
import type { Metadata } from "next";
import EmployerBrandingPageClient from "@/components/services/employer-branding/EmployerBrandingPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { employerBrandingData } from "@/lib/services/employerBrandingData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const ROUTE_DEFAULTS = {
  slug: "employer-branding",
  name: employerBrandingData.title,
  defaultTitle: "Employer Branding | Growthic Services",
  defaultDescription:
    "We make your company a place top talent actively wants to join, using the same personal branding, video, and PR playbook that builds customer trust, pointed instead at the people you're hiring.",
  deliverables: employerBrandingData.deliverables.cards,
  steps: employerBrandingData.workflow.steps,
  fallbackCaseStudies: employerBrandingData.caseStudies.items,
};

export async function generateMetadata(): Promise<Metadata> {
  return buildServiceRouteMetadata(ROUTE_DEFAULTS);
}

export default async function EmployerBrandingPage() {
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(ROUTE_DEFAULTS);

  return (
    <>
      <StructuredData data={jsonLd} />
      <EmployerBrandingPageClient
        caseStudies={caseStudies}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
