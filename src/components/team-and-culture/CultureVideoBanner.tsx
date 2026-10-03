"use client";

import React from "react";

export default function CultureVideoBanner() {
  return (
    <section className="relative w-full h-[650px] sm:h-[850px] lg:h-[1129px] overflow-hidden bg-white">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center block"
        src="/videos/team-and-culture/video-transition.mp4"
      />
    </section>
  );
}
