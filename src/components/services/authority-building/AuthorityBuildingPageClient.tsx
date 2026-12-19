"use client";

import React from "react";
import AuthorityBuildingHero from "./AuthorityBuildingHero";
import ServiceDeliverables from "../ServiceDeliverables";
import ServiceUnlock from "../ServiceUnlock";
import ServiceStatsBar from "../ServiceStatsBar";
import ServiceWorkflow from "../ServiceWorkflow";
import ServiceCaseStudies from "../ServiceCaseStudies";
import ServiceFaqSection from "../ServiceFaqSection";
import CtaBanner from "@/components/CtaBanner";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import { FaqItem, ServiceCaseStudyCard } from "@/lib/types";

interface AuthorityBuildingPageClientProps {
  caseStudies?: ServiceCaseStudyCard[];
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export default function AuthorityBuildingPageClient({
  caseStudies,
  aeoSummary,
  faqs,
}: AuthorityBuildingPageClientProps) {
  const { deliverables, unlock, stats, workflow, caseStudies: csConfig } =
    authorityBuildingData;

  return (
    <div className="bg-white min-h-screen text-[#111111] overflow-x-clip">
      <AuthorityBuildingHero />

      <ServiceDeliverables
        headingVariant="authority"
        headingHighlight={deliverables.headingHighlight}
        headingPart2={deliverables.headingPart2}
        subtitle={deliverables.subtitle}
        cards={deliverables.cards}
      />

      <ServiceUnlock
        headingPart1={unlock.headingPart1}
        headingPart2={unlock.headingPart2}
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
        serviceName={authorityBuildingData.title}
        aeoSummary={aeoSummary}
        faqs={faqs}
      />

      <CtaBanner className="pt-0 pb-16 sm:pb-24" />
    </div>
  );
}
