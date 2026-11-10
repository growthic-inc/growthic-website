import React from "react";
import CareerHero from "@/components/career/CareerHero";
import CareerPerks from "@/components/career/CareerPerks";
import CareerCulture from "@/components/career/CareerCulture";
import CareerOpenings from "@/components/career/CareerOpenings";
import CareerOpenApplication from "@/components/career/CareerOpenApplication";
import CareerTeamOrbit from "@/components/career/CareerTeamOrbit";
import CtaBanner from "@/components/CtaBanner";
import { getJobOpenings } from "@/lib/wordpress";

export const metadata = {
  title: "Career",
  description:
    "Join the creative tribe at Growthic. Explore current job openings, our culture, and company perks.",
};

export default async function CareerPage() {
  const jobs = await getJobOpenings();

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section: Sky Atmosphere Gradient & Headline */}
      <CareerHero />

      {/* 2. Perks & Benefits: 'The Little Big Things' 2x2 Grid */}
      <CareerPerks />

      {/* 3. Culture & Manifesto: 'Not Your Ordinary 9-To-Whatever' Staggered Steps */}
      <CareerCulture />

      {/* 4. Current Openings: Search & Filter Tabs + Job Postings Cards */}
      <CareerOpenings initialJobs={jobs} />

      {/* 5. Open Application Callout */}
      <CareerOpenApplication />

      {/* 6. Team Orbit Showcase: Concentric Rings & Member Avatars */}
      <CareerTeamOrbit />

      {/* 7. Site-wide Reusable CTA Banner */}
      <CtaBanner />
    </div>
  );
}
