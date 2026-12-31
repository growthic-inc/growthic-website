import React from "react";
import { permanentRedirect, notFound } from "next/navigation";
import type { Metadata } from "next";
import ContentEnginePageClient from "@/components/services/content-engine/ContentEnginePageClient";
import EmployerBrandingPageClient from "@/components/services/employer-branding/EmployerBrandingPageClient";
import AuthorityBuildingPageClient from "@/components/services/authority-building/AuthorityBuildingPageClient";
import DigitalPresencePageClient from "@/components/services/digital-presence/DigitalPresencePageClient";
import DemandAccelerationPageClient from "@/components/services/demand-acceleration/DemandAccelerationPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import { contentEngineData } from "@/lib/services/contentEngineData";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";
import { employerBrandingData } from "@/lib/services/employerBrandingData";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

const CORE_ROUTE_MAP = {
  "authority-building": {
    slug: "authority-building",
    name: authorityBuildingData.title,
    defaultTitle: "Authority Building | Services",
    defaultDescription: authorityBuildingData.subtitle,
    deliverables: authorityBuildingData.deliverables.cards,
    steps: authorityBuildingData.workflow.steps,
    fallbackCaseStudies: authorityBuildingData.caseStudies.items,
  },
  "content-engine": {
    slug: "content-engine",
    name: contentEngineData.title,
    defaultTitle: "Content Engine | Services",
    defaultDescription: contentEngineData.subtitle,
    deliverables: contentEngineData.deliverables.cards,
    steps: contentEngineData.workflow.steps,
    fallbackCaseStudies: contentEngineData.caseStudies.items,
  },
  "demand-acceleration": {
    slug: "demand-acceleration",
    name: demandAccelerationData.title,
    defaultTitle: "Demand Acceleration | Services",
    defaultDescription: demandAccelerationData.subtitle,
    deliverables: demandAccelerationData.deliverables.cards,
    steps: demandAccelerationData.workflow.steps,
    fallbackCaseStudies: demandAccelerationData.caseStudies.items,
  },
  "digital-presence": {
    slug: "digital-presence",
    name: digitalPresenceData.title,
    defaultTitle: "Digital Presence | Services",
    defaultDescription: digitalPresenceData.subtitle,
    deliverables: digitalPresenceData.deliverables.cards,
    steps: digitalPresenceData.workflow.steps,
    fallbackCaseStudies: digitalPresenceData.caseStudies.items,
  },
  "employer-branding": {
    slug: "employer-branding",
    name: employerBrandingData.title,
    defaultTitle: "Employer Branding | Services",
    defaultDescription: employerBrandingData.subtitle,
    deliverables: employerBrandingData.deliverables.cards,
    steps: employerBrandingData.workflow.steps,
    fallbackCaseStudies: employerBrandingData.caseStudies.items,
  },
} as const;

export async function generateStaticParams() {
  return Object.keys(CORE_ROUTE_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = slug === "digital-presence-2" ? "digital-presence" : slug;

  if (canonicalSlug in CORE_ROUTE_MAP) {
    return buildServiceRouteMetadata(
      CORE_ROUTE_MAP[canonicalSlug as keyof typeof CORE_ROUTE_MAP]
    );
  }

  return { title: "Service Not Found" };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "digital-presence-2") {
    permanentRedirect("/services/digital-presence");
  }

  if (!(slug in CORE_ROUTE_MAP)) {
    notFound();
  }

  const config = CORE_ROUTE_MAP[slug as keyof typeof CORE_ROUTE_MAP];
  const { caseStudies, aeoSummary, faqs, jsonLd } =
    await resolveServiceRouteData(config);

  const clientProps = { caseStudies, aeoSummary, faqs };
  return (
    <>
      <StructuredData data={jsonLd} />
      {slug === "content-engine" && (
        <ContentEnginePageClient {...clientProps} />
      )}
      {slug === "employer-branding" && (
        <EmployerBrandingPageClient {...clientProps} />
      )}
      {slug === "authority-building" && (
        <AuthorityBuildingPageClient {...clientProps} />
      )}
      {slug === "digital-presence" && (
        <DigitalPresencePageClient {...clientProps} />
      )}
      {slug === "demand-acceleration" && (
        <DemandAccelerationPageClient {...clientProps} />
      )}
    </>
  );
}
