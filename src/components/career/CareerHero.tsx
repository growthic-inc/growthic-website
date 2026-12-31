"use client";

import React from "react";
import ClotheslineCarousel from "./ClotheslineCarousel";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import type { GalleryImageItem } from "@/lib/wordpress";

export default function CareerHero({
  galleryImages,
}: {
  galleryImages?: GalleryImageItem[];
}) {
  const cards =
    galleryImages && galleryImages.length > 0
      ? galleryImages.map((img, i) => ({
          id: img.id || `career-wp-${i}`,
          image: img.url,
          title: img.alt,
        }))
      : undefined;

  return (
    <PageHero
      variant="standard"
      align="center"
      skyVariant="standard"
      className="min-h-[680px] md:min-h-[740px] lg:min-h-[780px] flex flex-col justify-start pt-28 sm:pt-32 pb-2 sm:pb-4"
      title={
        <>
          Join the creative tribe
          <br />
          at <span className="text-hero-accent">Growthic</span>
        </>
      }
      subtitle="Work alongside writers, designers, and strategists building brands people genuinely trust."
      actions={
        <>
          <Button href="#current-openings" variant="primary">
            Explore Openings
          </Button>
          <Button href="#culture" variant="secondary">
            Our Culture
          </Button>
        </>
      }
    >
      {/* Rope Curve Carousel directly beneath the Career hero headline & actions */}
      <div className="relative z-10 w-full mt-2 sm:mt-4 md:mt-6">
        <ClotheslineCarousel cards={cards} />
      </div>
    </PageHero>
  );
}
