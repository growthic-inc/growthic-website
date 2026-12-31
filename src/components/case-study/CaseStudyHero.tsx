"use client";

import React from "react";
import PageHero from "@/components/ui/PageHero";

export default function CaseStudyHero() {
  return (
    <PageHero
      variant="standard"
      align="center"
      skyVariant="compact"
      className="pt-36 sm:pt-44 lg:pt-48 pb-16 sm:pb-24"
      title={
        <>
          Selected <span className="text-hero-accent">work</span>
          <br className="hidden sm:inline" /> with clear direction
        </>
      }
      subtitle="A documented record of founder authority, distribution systems, and validated pipeline engineered for category leaders."
    />
  );
}
