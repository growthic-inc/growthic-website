import React from "react";
import { permanentRedirect, notFound } from "next/navigation";
import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import StructuredData from "@/components/seo/StructuredData";
import {
  CORE_SERVICE_SLUGS,
  getServiceRedirectTarget,
  getServiceRegistryEntry,
} from "@/lib/services/registry";
import {
  buildServiceRouteMetadata,
  resolveServiceRouteData,
} from "@/lib/services/resolveServiceRoute";

export async function generateStaticParams() {
  return CORE_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = getServiceRedirectTarget(slug) ?? slug;
  const config = getServiceRegistryEntry(canonicalSlug);

  if (config) {
    return buildServiceRouteMetadata(config);
  }

  return { title: "Service Not Found" };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const redirectSlug = getServiceRedirectTarget(slug);
  if (redirectSlug) {
    permanentRedirect(`/services/${redirectSlug}`);
  }

  const config = getServiceRegistryEntry(slug);
  if (!config) {
    notFound();
  }

  const { aeoSummary, faqs, jsonLd } = await resolveServiceRouteData(config);

  return (
    <>
      <StructuredData data={jsonLd} />
      <ServicePageTemplate
        slug={config.slug}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />
    </>
  );
}
