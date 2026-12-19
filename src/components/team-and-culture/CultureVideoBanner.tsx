"use client";

import React from "react";

export default function CultureVideoBanner() {
  return (
    <section className="relative w-full h-[320px] sm:h-[600px] lg:h-[960px] overflow-hidden bg-white">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="w-full h-full object-cover object-center block"
        src="/videos/team-and-culture/video-transition.mp4"
      />
    </section>
  );
}
