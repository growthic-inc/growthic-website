import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCaseStudiesForService,
  getServiceBySlug,
  getServiceSeoConfig,
  getServices,
} from "@/lib/wordpress";
import { buildPageMetadata, getServiceJsonLd } from "@/lib/seo";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import ContentEnginePageClient from "@/components/services/content-engine/ContentEnginePageClient";
import EmployerBrandingPageClient from "@/components/services/employer-branding/EmployerBrandingPageClient";
import AuthorityBuildingPageClient from "@/components/services/authority-building/AuthorityBuildingPageClient";
import DigitalPresencePageClient from "@/components/services/digital-presence/DigitalPresencePageClient";
import DemandAccelerationPageClient from "@/components/services/demand-acceleration/DemandAccelerationPageClient";
import ServiceCaseStudies from "@/components/services/ServiceCaseStudies";
import ServiceFaqSection from "@/components/services/ServiceFaqSection";
import { SHOW_FAQS } from "@/lib/features";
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
    defaultTitle: "Authority Building | Growthic Services",
    defaultDescription: authorityBuildingData.subtitle,
    deliverables: authorityBuildingData.deliverables.cards,
    steps: authorityBuildingData.workflow.steps,
    fallbackCaseStudies: authorityBuildingData.caseStudies.items,
  },
  "content-engine": {
    slug: "content-engine",
    name: contentEngineData.title,
    defaultTitle: "Content Engine | Growthic Services",
    defaultDescription: contentEngineData.subtitle,
    deliverables: contentEngineData.deliverables.cards,
    steps: contentEngineData.workflow.steps,
    fallbackCaseStudies: contentEngineData.caseStudies.items,
  },
  "demand-acceleration": {
    slug: "demand-acceleration",
    name: demandAccelerationData.title,
    defaultTitle: "Demand Acceleration | Growthic Services",
    defaultDescription: demandAccelerationData.subtitle,
    deliverables: demandAccelerationData.deliverables.cards,
    steps: demandAccelerationData.workflow.steps,
    fallbackCaseStudies: demandAccelerationData.caseStudies.items,
  },
  "digital-presence": {
    slug: "digital-presence",
    name: digitalPresenceData.title,
    defaultTitle: "Digital Presence | Growthic Services",
    defaultDescription: digitalPresenceData.subtitle,
    deliverables: digitalPresenceData.deliverables.cards,
    steps: digitalPresenceData.workflow.steps,
    fallbackCaseStudies: digitalPresenceData.caseStudies.items,
  },
  "employer-branding": {
    slug: "employer-branding",
    name: employerBrandingData.title,
    defaultTitle: "Employer Branding | Growthic Services",
    defaultDescription: employerBrandingData.subtitle,
    deliverables: employerBrandingData.deliverables.cards,
    steps: employerBrandingData.workflow.steps,
    fallbackCaseStudies: employerBrandingData.caseStudies.items,
  },
} as const;

export async function generateStaticParams() {
  const services = await getServices();
  const slugs = services.map((s) => ({ slug: s.slug }));
  for (const coreSlug of [
    "content-engine",
    "employer-branding",
    "authority-building",
    "digital-presence",
    "digital-presence-2",
    "demand-acceleration",
  ]) {
    if (!slugs.some((s) => s.slug === coreSlug)) {
      slugs.push({ slug: coreSlug });
    }
  }
  return slugs;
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

  const [service, wpSeo] = await Promise.all([
    getServiceBySlug(slug),
    getServiceSeoConfig(slug),
  ]);

  const title =
    wpSeo?.seoTitle ||
    (service ? `${service.title} | Growthic Services` : "Service | Growthic");
  const description =
    wpSeo?.seoDescription ||
    wpSeo?.aeoSummary ||
    service?.tagline ||
    service?.description ||
    "High-impact personal branding, content engineering, and growth architecture services by Growthic.";

  return buildPageMetadata({
    title,
    description,
    path: `/services/${canonicalSlug}`,
    image: wpSeo?.seoImage,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const canonicalSlug = slug === "digital-presence-2" ? "digital-presence" : slug;

  if (canonicalSlug in CORE_ROUTE_MAP) {
    const config = CORE_ROUTE_MAP[canonicalSlug as keyof typeof CORE_ROUTE_MAP];
    const { caseStudies, aeoSummary, faqs, jsonLd } =
      await resolveServiceRouteData(config);

    const clientProps = { caseStudies, aeoSummary, faqs };
    return (
      <>
        <StructuredData data={jsonLd} />
        {canonicalSlug === "content-engine" && (
          <ContentEnginePageClient {...clientProps} />
        )}
        {canonicalSlug === "employer-branding" && (
          <EmployerBrandingPageClient {...clientProps} />
        )}
        {canonicalSlug === "authority-building" && (
          <AuthorityBuildingPageClient {...clientProps} />
        )}
        {canonicalSlug === "digital-presence" && (
          <DigitalPresencePageClient {...clientProps} />
        )}
        {canonicalSlug === "demand-acceleration" && (
          <DemandAccelerationPageClient {...clientProps} />
        )}
      </>
    );
  }

  const [service, dynamicCaseStudies, wpSeo] = await Promise.all([
    getServiceBySlug(slug),
    getCaseStudiesForService(slug, { limit: 2 }),
    getServiceSeoConfig(slug),
  ]);

  if (!service) {
    notFound();
  }

  const faqs = wpSeo?.faqs ?? [];
  const aeoSummary = wpSeo?.aeoSummary;
  const jsonLd = getServiceJsonLd({
    name: service.title,
    description: aeoSummary || wpSeo?.seoDescription || service.description || service.tagline,
    slug,
    serviceType: service.title,
    deliverables: (service.features || []).map((title) => ({
      title,
      description: "Engineered for high retention, consistency, and clear conversion attribution.",
    })),
    faqs,
  });

  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <StructuredData data={jsonLd} />
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        {/* Hero */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-zinc-500 uppercase">{service.number}</span>
            <span className="w-1 h-1 rounded-full bg-[#bae64b]" />
            <span className="text-xs font-mono text-[#bae64b] uppercase">Service Blueprint</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            {service.title}
          </h1>
          <p className="mt-4 text-xl text-zinc-300 font-mono">{service.tagline}</p>
          <p className="mt-6 text-base text-zinc-400 leading-relaxed max-w-3xl">
            {aeoSummary || service.description}
          </p>
        </div>

        {/* Deliverables Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white/[0.02] border border-white/[0.08] mb-16">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#bae64b]" />
            <span>Core Deliverables & Methodology</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.features?.map((feature, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#bae64b] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{feature}</h3>
                    <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                      Engineered for high retention, consistency, and clear conversion attribution.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps */}
        <div className="mb-16 space-y-6">
          <h2 className="text-xl font-bold text-white">How We Deploy This Framework</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 01</span>
              <h3 className="mt-2 text-base font-bold text-white">Audit & Strategy</h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Deep-dive analysis of audience patterns and competitive white-spaces.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 02</span>
              <h3 className="mt-2 text-base font-bold text-white">Sprint Production</h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Rapid asset prototyping, scripting, and editorial approval workflow.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 03</span>
              <h3 className="mt-2 text-base font-bold text-white">Scale & Compound</h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Systemized multi-channel syndication and conversion funnel tracking.</p>
            </div>
          </div>
        </div>

        {/* Dynamic Case Studies matched to this WP service_line */}
        <ServiceCaseStudies items={dynamicCaseStudies} variant="dark" />

        {/* Dynamic FAQs if managed in WordPress */}
        {SHOW_FAQS && (faqs.length > 0 || aeoSummary) && (
          <div className="mt-12 rounded-3xl overflow-hidden">
            <ServiceFaqSection
              serviceName={service.title}
              aeoSummary={aeoSummary}
              faqs={faqs}
            />
          </div>
        )}

        {/* CTA Card */}
        <div className="mt-12 p-10 rounded-3xl bg-gradient-to-r from-[#0b0c2b] to-[#040409] border border-white/[0.1] text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Ready to deploy {service.title}?</h2>
          <p className="mt-3 text-zinc-400 text-sm max-w-md mx-auto">
            Book an intro call with our creative director to discuss goals and timeline.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-wide hover:bg-zinc-200 transition-colors"
            >
              <span>Book Strategy Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
