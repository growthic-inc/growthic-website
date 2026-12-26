"use client";

import React, { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const YOUTUBE_VIDEO_ID = "KJNwgUPM8to";

export default function CultureVideoBanner() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const sendPlayerCommand = (func: string, args: unknown[] = []) => {
    const targetWindow = iframeRef.current?.contentWindow;
    if (!targetWindow) return;
    targetWindow.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*"
    );
  };

  const toggleAudio = () => {
    const nextMuted = !isMuted;
    if (nextMuted) {
      sendPlayerCommand("mute");
    } else {
      sendPlayerCommand("unMute");
      sendPlayerCommand("setVolume", [100]);
      sendPlayerCommand("playVideo");
    }
    setIsMuted(nextMuted);
  };

  const embedSrc = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`;

  return (
    <section className="relative w-full h-[300px] sm:h-[520px] lg:h-[760px] overflow-hidden bg-[#060913]">
      {/* Fallback Poster while YouTube Player initializes */}
      <img
        src="/images/about/press/team-celebration.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none"
      />

      {/* Full-Bleed Responsive 16:9 YouTube Player Wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <iframe
          ref={iframeRef}
          src={embedSrc}
          title="Growthic Team and Culture Video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,534px)] sm:w-[max(100%,925px)] lg:w-[max(100%,1352px)] aspect-video border-0 pointer-events-none"
        />
      </div>

      {/* Audio Toggle Button anchored inside the video container only */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isMuted ? "Turn on video audio" : "Mute video audio"}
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
