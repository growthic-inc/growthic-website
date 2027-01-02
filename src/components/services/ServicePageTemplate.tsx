"use client";

import React from "react";
import AuthorityBuildingHero from "./authority-building/AuthorityBuildingHero";
import ContentEngineHero from "./content-engine/ContentEngineHero";
import DemandAccelerationHero from "./demand-acceleration/DemandAccelerationHero";
import DigitalPresenceHero from "./digital-presence/DigitalPresenceHero";
import EmployerBrandingHero from "./employer-branding/EmployerBrandingHero";
import ServiceDeliverables from "./ServiceDeliverables";
import ServiceUnlock from "./ServiceUnlock";
import ServiceStatsBar from "./ServiceStatsBar";
import ServiceWorkflow from "./ServiceWorkflow";
import ServiceFaqSection from "./ServiceFaqSection";
import CtaBanner from "@/components/CtaBanner";
import { SHOW_FAQS } from "@/lib/features";
import {
  CoreServiceSlug,
  getServiceRegistryEntry,
} from "@/lib/services/registry";
import { FaqItem } from "@/lib/types";

const HERO_COMPONENTS: Record<CoreServiceSlug, React.ComponentType> = {
  "authority-building": AuthorityBuildingHero,
  "content-engine": ContentEngineHero,
  "demand-acceleration": DemandAccelerationHero,
  "digital-presence": DigitalPresenceHero,
  "employer-branding": EmployerBrandingHero,
};

interface ServicePageTemplateProps {
  slug: CoreServiceSlug;
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export default function ServicePageTemplate({
  slug,
  aeoSummary,
  faqs,
}: ServicePageTemplateProps) {
  const entry = getServiceRegistryEntry(slug);
  if (!entry) return null;

  const Hero = HERO_COMPONENTS[slug];
  const { deliverables, unlock, stats, workflow } = entry.data;

  return (
    <div className="bg-surface min-h-screen text-ink overflow-x-clip">
      <Hero />

      <ServiceDeliverables
        headingVariant={entry.deliverablesHeadingVariant}
        headingPart1={deliverables.headingPart1}
        headingHighlight={deliverables.headingHighlight}
        headingPart2={deliverables.headingPart2}
        subtitle={deliverables.subtitle}
        cards={deliverables.cards}
      />

      <ServiceUnlock
        headingPart1={unlock.headingPart1}
        headingHighlight={unlock.headingHighlight}
        headingPart2={unlock.headingPart2}
        highlightInline={entry.unlockHighlightInline}
        subtitle={unlock.subtitle}
        ctaText={unlock.ctaText}
        ctaHref={unlock.ctaHref}
        items={unlock.items}
      />

      <ServiceStatsBar stats={stats} />

      <ServiceWorkflow
        headingHighlight={workflow.headingHighlight}
        headingPart2={workflow.headingPart2}
        subtitle={workflow.subtitle}
        steps={workflow.steps}
      />

      <ServiceFaqSection
        serviceName={entry.data.title}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />

      <CtaBanner
        className={
          SHOW_FAQS ? "pt-0 pb-16 sm:pb-24" : "pt-12 sm:pt-16 pb-16 sm:pb-24"
        }
      />
    </div>
  );
}
