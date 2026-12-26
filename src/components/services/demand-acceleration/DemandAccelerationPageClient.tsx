"use client";

import React from "react";
import DemandAccelerationHero from "./DemandAccelerationHero";
import ServiceDeliverables from "../ServiceDeliverables";
import ServiceUnlock from "../ServiceUnlock";
import ServiceStatsBar from "../ServiceStatsBar";
import ServiceWorkflow from "../ServiceWorkflow";
import ServiceFaqSection from "../ServiceFaqSection";
import { SHOW_FAQS } from "@/lib/features";
import CtaBanner from "@/components/CtaBanner";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import { FaqItem, ServiceCaseStudyCard } from "@/lib/types";

interface DemandAccelerationPageClientProps {
  caseStudies?: ServiceCaseStudyCard[];
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export default function DemandAccelerationPageClient({
  aeoSummary,
  faqs,
}: DemandAccelerationPageClientProps) {
  const { deliverables, unlock, stats, workflow } = demandAccelerationData;

  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-clip">
      <DemandAccelerationHero />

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

      <ServiceFaqSection
        serviceName={demandAccelerationData.title}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />

      <CtaBanner className={SHOW_FAQS ? "pt-0 pb-16 sm:pb-24" : "pt-12 sm:pt-16 pb-16 sm:pb-24"} />
    </div>
  );
}
