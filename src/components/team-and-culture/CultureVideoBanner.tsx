"use client";

import React, { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function CultureVideoBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (video.paused) {
      video.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <section className="relative w-full h-[300px] sm:h-[520px] lg:h-[760px] overflow-hidden bg-[#060913]">
      {/* Background Video (local copy of Framer team highlight reel, H.264 + AAC audio) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        poster="/images/about/press/team-celebration.jpg"
        className="w-full h-full object-cover object-center block"
        src="/videos/team-and-culture/video-transition.mp4"
      />

      {/* Audio Toggle Button anchored on the video only */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isMuted ? "Unmute culture video audio" : "Mute culture video audio"}
        aria-pressed={!isMuted}
        className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 z-20 inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-xs sm:text-sm font-medium border border-white/20 backdrop-blur-md shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
      >
        {isMuted ? (
          <>
            <VolumeX className="w-4 h-4 text-white/90 shrink-0" />
            <span>Sound Off</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-[#60a5fa] shrink-0" />
            <span>Sound On</span>
          </>
        )}
      </button>
    </section>
  );
}
