import React from "react";
import TeamCultureHero from "@/components/team-and-culture/TeamCultureHero";
import ValuesGrid from "@/components/team-and-culture/ValuesGrid";
import CultureVideoBanner from "@/components/team-and-culture/CultureVideoBanner";
import SocialResponsibility from "@/components/team-and-culture/SocialResponsibility";
import BeliefsTicker from "@/components/team-and-culture/BeliefsTicker";
import JoinCultureCta from "@/components/team-and-culture/JoinCultureCta";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { getTeamCultureGalleryImages } from "@/lib/wordpress";
import { buildPageMetadata, getWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Team and Culture",
  description:
    "Explore the culture, shared operating values, and creative craftsmanship at Growthic. Meet our builders and learn how we work.",
  path: "/team-and-culture",
});

export default async function TeamAndCulturePage() {
  const galleryImages = await getTeamCultureGalleryImages();

  return (
    <div className="bg-white min-h-screen">
      <StructuredData
        data={getWebPageJsonLd({
          path: "/team-and-culture",
          type: "WebPage",
          name: "Team and Culture at Growthic",
          description:
            "Explore the culture, shared operating values, and creative craftsmanship at Growthic. Meet our builders and learn how we work.",
        })}
      />
      {/* 1. Hero: Spatial canvas photo collage, drifting role cursors & headline */}
      <TeamCultureHero galleryImages={galleryImages} />

      {/* 2. Values: 'What We Stand For' 4-card grid */}
      <ValuesGrid />

      {/* 3. Full-width Blueprint Video Section */}
      <CultureVideoBanner />

      {/* 4. Social Responsibility: Interactive glowing stacked sticky cards */}
      <SocialResponsibility />

      {/* 5. Beliefs: Dual-direction infinite marquee ticker with hover info cards */}
      <BeliefsTicker />

      {/* 6. Join Culture: 'Want To Be Part Of It?' team photo banner */}
      <JoinCultureCta />

      {/* 7. Site-wide Animated Fluid Shader CTA Banner */}
      <CtaBanner className="pt-0 pb-16 sm:pb-24" cardClassName="-mt-[2px]" />
    </div>
  );
}
