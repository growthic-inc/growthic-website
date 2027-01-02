"use client";

import React from "react";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Marquee from "@/components/ui/Marquee";

const galleryImages = [
  { src: "/images/about/gallery-1.png", alt: "Growthic team culture moment 1" },
  { src: "/images/about/gallery-2.png", alt: "Growthic team celebration" },
  { src: "/images/about/gallery-3.png", alt: "Growthic evening team dinner" },
  { src: "/images/about/gallery-4.png", alt: "Growthic offsite gathering" },
  { src: "/images/about/gallery-5.png", alt: "Growthic workshop presentation" },
  { src: "/images/about/timeline-1.png", alt: "Growthic team collaboration" },
  { src: "/images/about/timeline-2.png", alt: "Growthic core values" },
];

export default function AboutHero() {
  return (
    <PageHero
      variant="standard"
      skyVariant="standard"
      className="min-h-screen md:min-h-[860px] lg:min-h-[920px] flex flex-col justify-between pb-0"
      title={
        <>
          Building brands
          <br />
          people <span className="text-hero-accent">remember</span>
        </>
      }
      subtitle="Most content gets scrolled past in two seconds. We build a lasting reputation and stories that stick."
    >
      {/* Horizontal Photo Marquee / Strip: Anchored near bottom of Hero */}
      <div className="relative z-10 w-full overflow-hidden mt-14 sm:mt-16 lg:mt-20 pb-4 sm:pb-8">
        <Marquee
          copies={2}
          duration={135}
          pauseOnHover
          scrollLabel="Team culture photo gallery"
          viewportClassName="px-4"
          segmentClassName="flex gap-4 sm:gap-6 pr-4 sm:pr-6"
        >
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className="relative w-[180px] sm:w-[220px] md:w-[260px] aspect-[3/4] rounded-[22px] overflow-hidden bg-neutral-200 border border-black/5 shadow-tok-md group shrink-0 transition-transform duration-base hover:scale-[1.02]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 260px"
                loading="eager"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-base" />
            </div>
          ))}
        </Marquee>
      </div>
    </PageHero>
  );
}
