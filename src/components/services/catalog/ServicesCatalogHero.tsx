"use client";

import React, { useState } from "react";
import ServicesCatalogGrid from "./ServicesCatalogGrid";
import { CatalogCategory } from "@/lib/services/servicesCatalogData";
import HeroBackground from "@/components/ui/HeroBackground";
import PageHero from "@/components/ui/PageHero";
import Marquee from "@/components/ui/Marquee";

export default function ServicesCatalogHero() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("All");

  return (
    <div className="relative w-full">
      {/* 1. STICKY LIGHT-BLUE BACKGROUND & OVERSIZED TRANSLUCENT DECORATIVE TYPOGRAPHY
          Pins to top: 0, covers the viewport, and stays fixed behind the service cards as you scroll */}
      <div className="sticky top-0 h-[100svh] w-full pointer-events-none -mb-[100svh] z-0 overflow-hidden select-none">
        <div className="relative w-full h-full min-h-[100svh] bg-surface">
          <HeroBackground skyVariant="standard" />
          {/* Giant decorative typography: "SERVICES / SERVICES /" */}
          <div className="absolute top-[410px] sm:top-[585px] md:top-[max(585px,66%)] left-0 w-full -translate-y-1/2 overflow-hidden whitespace-nowrap pointer-events-none">
            <Marquee duration={32}>
              <span className="shrink-0 pr-12 font-sans text-[clamp(80px,15vw,210px)] font-extrabold tracking-[-0.07em] leading-none text-brand/[0.07]">
                SERVICES / SERVICES / SERVICES / SERVICES /
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 pr-12 font-sans text-[clamp(80px,15vw,210px)] font-extrabold tracking-[-0.07em] leading-none text-brand/[0.07]"
              >
                SERVICES / SERVICES / SERVICES / SERVICES /
              </span>
            </Marquee>
          </div>
        </div>
      </div>

      {/* 2. FOREGROUND CONTENT: Shared Hero Header + Service Cards Stack */}
      <PageHero
        variant="standard"
        skyVariant="none"
        className="bg-transparent pb-20 sm:pb-28"
        title={
          <>
            A <span className="text-hero-accent">full-service</span>
            <br />
            digital innovation partner
          </>
        }
        subtitle="Five specialized growth systems engineered to turn market obscurity into category leadership and predictable revenue."
      >
        <div className="relative z-10 w-full mt-8 sm:mt-10">
          <ServicesCatalogGrid
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>
      </PageHero>
    </div>
  );
}
