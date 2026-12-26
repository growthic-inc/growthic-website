"use client";

import React from "react";

export default function CultureVideoBanner() {
  return (
    <section className="relative w-full h-[300px] sm:h-[520px] lg:h-[760px] overflow-hidden bg-[#060913]">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/about/press/team-celebration.jpg"
        className="w-full h-full object-cover object-center block"
        src="/videos/team-and-culture/video-transition.mp4"
      />
    </section>
  );
}
