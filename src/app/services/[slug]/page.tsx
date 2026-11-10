import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getServiceBySlug, getServices } from "@/lib/wordpress";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import ContentEnginePageClient from "@/components/services/content-engine/ContentEnginePageClient";
import EmployerBrandingPageClient from "@/components/services/employer-branding/EmployerBrandingPageClient";
import AuthorityBuildingPageClient from "@/components/services/authority-building/AuthorityBuildingPageClient";
import DigitalPresencePageClient from "@/components/services/digital-presence/DigitalPresencePageClient";
import DemandAccelerationPageClient from "@/components/services/demand-acceleration/DemandAccelerationPageClient";

export async function generateStaticParams() {
  const services = await getServices();
  const slugs = services.map((s) => ({ slug: s.slug }));
  if (!slugs.some((s) => s.slug === "content-engine")) {
    slugs.push({ slug: "content-engine" });
  }
  if (!slugs.some((s) => s.slug === "employer-branding")) {
    slugs.push({ slug: "employer-branding" });
  }
  if (!slugs.some((s) => s.slug === "authority-building")) {
    slugs.push({ slug: "authority-building" });
  }
  if (!slugs.some((s) => s.slug === "digital-presence")) {
    slugs.push({ slug: "digital-presence" });
  }
  if (!slugs.some((s) => s.slug === "digital-presence-2")) {
    slugs.push({ slug: "digital-presence-2" });
  }
  if (!slugs.some((s) => s.slug === "demand-acceleration")) {
    slugs.push({ slug: "demand-acceleration" });
  }
  return slugs;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  const title = service ? `${service.title} | Growthic Services` : "Service | Growthic";
  const description =
    service?.tagline ||
    service?.description ||
    "High-impact personal branding, content engineering, and growth architecture services by Growthic.";

  return buildPageMetadata({
    title,
    description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;

  if (resolvedParams.slug === "content-engine") {
    return <ContentEnginePageClient />;
  }

  if (resolvedParams.slug === "employer-branding") {
    return <EmployerBrandingPageClient />;
  }

  if (resolvedParams.slug === "authority-building") {
    return <AuthorityBuildingPageClient />;
  }

  if (
    resolvedParams.slug === "digital-presence" ||
    resolvedParams.slug === "digital-presence-2"
  ) {
    return <DigitalPresencePageClient />;
  }

  if (resolvedParams.slug === "demand-acceleration") {
    return <DemandAccelerationPageClient />;
  }

  const service = await getServiceBySlug(resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {service.description}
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
                    <h4 className="text-sm font-semibold text-white">{feature}</h4>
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
          <h3 className="text-xl font-bold text-white">How We Deploy This Framework</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 01</span>
              <h4 className="mt-2 text-base font-bold text-white">Audit & Strategy</h4>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Deep-dive analysis of audience patterns and competitive white-spaces.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 02</span>
              <h4 className="mt-2 text-base font-bold text-white">Sprint Production</h4>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Rapid asset prototyping, scripting, and editorial approval workflow.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono text-[#2e5ef0]">STEP 03</span>
              <h4 className="mt-2 text-base font-bold text-white">Scale & Compound</h4>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">Systemized multi-channel syndication and conversion funnel tracking.</p>
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <div className="p-10 rounded-3xl bg-gradient-to-r from-[#0b0c2b] to-[#040409] border border-white/[0.1] text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">Ready to deploy {service.title}?</h3>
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
