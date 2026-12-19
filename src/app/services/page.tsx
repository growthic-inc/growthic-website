import React from "react";
import type { Metadata } from "next";
import ServicesMainPageClient from "@/components/services/catalog/ServicesMainPageClient";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getServicesCatalogJsonLd } from "@/lib/seo";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import { contentEngineData } from "@/lib/services/contentEngineData";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export const metadata: Metadata = buildPageMetadata({
  title: "Services | Growthic - Brand, Content & Demand Architecture",
  description:
    "Explore Growthic's specialized capabilities across authority building, digital presence, content engines, demand acceleration, and employer branding.",
  path: "/services",
});

export default function ServicesPage() {
  const catalogJsonLd = getServicesCatalogJsonLd([
    {
      name: authorityBuildingData.title,
      description: authorityBuildingData.subtitle,
      slug: authorityBuildingData.slug,
    },
    {
      name: contentEngineData.title,
      description: contentEngineData.subtitle,
      slug: contentEngineData.slug,
    },
    {
      name: demandAccelerationData.title,
      description: demandAccelerationData.subtitle,
      slug: demandAccelerationData.slug,
    },
    {
      name: digitalPresenceData.title,
      description: digitalPresenceData.subtitle,
      slug: digitalPresenceData.slug,
    },
    {
      name: employerBrandingData.title,
      description: employerBrandingData.subtitle,
      slug: employerBrandingData.slug,
    },
  ]);

  return (
    <>
      <StructuredData data={catalogJsonLd} />
      <ServicesMainPageClient />
    </>
  );
}
