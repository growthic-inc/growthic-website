"use client";

import React from "react";
import ContentEngineHero from "./ContentEngineHero";
import ServiceDeliverables from "../ServiceDeliverables";
import ServiceUnlock from "../ServiceUnlock";
import ServiceStatsBar from "../ServiceStatsBar";
import ServiceWorkflow from "../ServiceWorkflow";
import ServiceCaseStudies from "../ServiceCaseStudies";
import ServiceFaqSection from "../ServiceFaqSection";
import CtaBanner from "@/components/CtaBanner";
import { contentEngineData } from "@/lib/services/contentEngineData";
import { FaqItem, ServiceCaseStudyCard } from "@/lib/types";

interface ContentEnginePageClientProps {
  caseStudies?: ServiceCaseStudyCard[];
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export default function ContentEnginePageClient({
  caseStudies,
  aeoSummary,
  faqs,
}: ContentEnginePageClientProps) {
  const { deliverables, unlock, stats, workflow, caseStudies: csConfig } =
    contentEngineData;

  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-clip">
      <ContentEngineHero />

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

      <ServiceCaseStudies
        heading={csConfig.heading}
        ctaText={csConfig.ctaText}
        ctaHref="/case-studies"
        items={caseStudies ?? csConfig.items}
      />

      <ServiceFaqSection
        serviceName={contentEngineData.title}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />

      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
