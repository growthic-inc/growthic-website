import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutMetrics from "@/components/about/AboutMetrics";
import AboutAwards from "@/components/about/AboutAwards";
import AboutPress from "@/components/about/AboutPress";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Growthic",
  description:
    "Learn about Growthic's journey, milestones, and how we engineer modern brand architecture and distribution systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      <StructuredData
        data={getWebPageJsonLd({
          path: "/about",
          type: "AboutPage",
          name: "About Growthic",
          description:
            "Learn about Growthic's journey, milestones, and how we engineer modern brand architecture and distribution systems.",
        })}
      />
      {/* 1. Hero Section with Atmosphere Gradient & Culture Photo Strip */}
      <AboutHero />

      {/* 2. Interactive Serpentine S-Curve Milestone Timeline (2019-2024) */}
      <AboutTimeline />

      {/* 3. Performance Metrics & Let's Connect CTA */}
      <AboutMetrics />

      {/* 4. Awards & Recognition Section */}
      <AboutAwards />

      {/* 5. Press & Media Coverage Bento Grid */}
      <AboutPress />

      {/* 6. Standard Reusable CTA Banner with Animated Wave Motion */}
      <CtaBanner />
    </div>
  );
}
