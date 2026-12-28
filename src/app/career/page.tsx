import React from "react";
import CareerHero from "@/components/career/CareerHero";
import CareerPerks from "@/components/career/CareerPerks";
import CareerCulture from "@/components/career/CareerCulture";
import CareerOpenings from "@/components/career/CareerOpenings";
import CareerOpenApplication from "@/components/career/CareerOpenApplication";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { getCareerGalleryImages, getJobOpenings } from "@/lib/wordpress";
import { buildPageMetadata, getCollectionPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers at Growthic",
  description:
    "Join our high-agency team of brand architects, writers, designers, and growth engineers building category leaders.",
  path: "/career",
});

export default async function CareerPage() {
  const [jobs, galleryImages] = await Promise.all([
    getJobOpenings(),
    getCareerGalleryImages(),
  ]);

  return (
    <div className="bg-white min-h-screen">
      <StructuredData
        data={getCollectionPageJsonLd({
          path: "/career",
          name: "Careers at Growthic",
          description:
            "Join our high-agency team of brand architects, writers, designers, and growth engineers building category leaders.",
          items: jobs.map((job) => ({
            name: job.title,
            description: `${job.category} (${job.experience})`,
            path: `/career/${job.id}`,
          })),
        })}
      />
      {/* 1. Hero Section: Blueprint grid, headline & hanging clothesline carousel */}
      <CareerHero galleryImages={galleryImages} />

      {/* 2. Perks & Benefits: 'The Little Big Things' 2x2 Grid */}
      <CareerPerks />

      {/* 3. Culture & Manifesto: 'Not Your Ordinary 9-To-Whatever' Staggered Steps */}
      <CareerCulture />

      {/* 4. Current Openings: Search & Filter Tabs + Job Postings Cards */}
      <CareerOpenings initialJobs={jobs} />

      {/* 5. Open Application Callout */}
      <CareerOpenApplication />

      {/* 6. Site-wide Reusable CTA Banner */}
      <CtaBanner className="pt-2 pb-12" />
    </div>
  );
}
