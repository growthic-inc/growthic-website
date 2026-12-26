"use client";

import React from "react";
import EmployerBrandingHero from "./EmployerBrandingHero";
import ServiceDeliverables from "../ServiceDeliverables";
import ServiceUnlock from "../ServiceUnlock";
import ServiceStatsBar from "../ServiceStatsBar";
import ServiceWorkflow from "../ServiceWorkflow";
import ServiceFaqSection from "../ServiceFaqSection";
import { SHOW_FAQS } from "@/lib/features";
import CtaBanner from "@/components/CtaBanner";
import { employerBrandingData } from "@/lib/services/employerBrandingData";
import { FaqItem, ServiceCaseStudyCard } from "@/lib/types";

interface EmployerBrandingPageClientProps {
  caseStudies?: ServiceCaseStudyCard[];
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export default function EmployerBrandingPageClient({
  aeoSummary,
  faqs,
}: EmployerBrandingPageClientProps) {
  const { deliverables, unlock, stats, workflow } = employerBrandingData;

  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-clip">
      <EmployerBrandingHero />

      <ServiceDeliverables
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
        highlightInline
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
        serviceName={employerBrandingData.title}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />

      <CtaBanner className={SHOW_FAQS ? "pt-0 pb-16 sm:pb-24" : "pt-12 sm:pt-16 pb-16 sm:pb-24"} />
    </div>
  );
}
