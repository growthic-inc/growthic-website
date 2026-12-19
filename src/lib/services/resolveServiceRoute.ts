import type { Metadata } from "next";
import { buildPageMetadata, getServiceJsonLd } from "@/lib/seo";
import { getCaseStudiesForService, getServiceSeoConfig } from "@/lib/wordpress";
import { FaqItem, ServiceCaseStudyCard } from "@/lib/types";

interface ServiceRouteDefaults {
  slug: string;
  name: string;
  defaultTitle: string;
  defaultDescription: string;
  deliverables: { title: string; description: string }[];
  steps: { number: string; title: string; description: string }[];
  fallbackCaseStudies: ServiceCaseStudyCard[];
}

export async function buildServiceRouteMetadata(
  defaults: ServiceRouteDefaults
): Promise<Metadata> {
  const wpSeo = await getServiceSeoConfig(defaults.slug);

  const title = wpSeo?.seoTitle || defaults.defaultTitle;
  const description =
    wpSeo?.seoDescription || wpSeo?.aeoSummary || defaults.defaultDescription;

  return buildPageMetadata({
    title,
    description,
    path: `/services/${defaults.slug}`,
    image: wpSeo?.seoImage,
    type: "website",
  });
}

export async function resolveServiceRouteData(defaults: ServiceRouteDefaults) {
  const [caseStudies, wpSeo] = await Promise.all([
    getCaseStudiesForService(defaults.slug, {
      limit: 2,
      fallbackItems: defaults.fallbackCaseStudies,
    }),
    getServiceSeoConfig(defaults.slug),
  ]);

  const faqs: FaqItem[] = wpSeo?.faqs ?? [];
  const aeoSummary = wpSeo?.aeoSummary;
  const jsonLd = getServiceJsonLd({
    name: defaults.name,
    description: aeoSummary || wpSeo?.seoDescription || defaults.defaultDescription,
    slug: defaults.slug,
    serviceType: defaults.name,
    deliverables: defaults.deliverables,
    steps: defaults.steps,
    faqs,
  });

  return {
    caseStudies,
    faqs,
    aeoSummary,
    jsonLd,
  };
}
