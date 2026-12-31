"use client";

import React from "react";
import PageHero from "@/components/ui/PageHero";

export default function CaseStudyHero() {
  return (
    <PageHero
      variant="standard"
      skyVariant="compact"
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
