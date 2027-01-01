"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";
import { useAnimationActive } from "@/hooks/useAnimationActive";

const YOUTUBE_VIDEO_ID = "KJNwgUPM8to";

export default function CultureVideoBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isActive, reducedMotion } = useAnimationActive(sectionRef);
  const wasPausedRef = useRef(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const sendPlayerCommand = useCallback((func: string, args: unknown[] = []) => {
    const targetWindow = iframeRef.current?.contentWindow;
    if (!targetWindow) return;
    targetWindow.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*"
    );
  }, []);

  const disableSubtitles = useCallback(() => {
    sendPlayerCommand("unloadModule", ["captions"]);
    sendPlayerCommand("unloadModule", ["cc"]);
    sendPlayerCommand("setOption", ["captions", "track", {}]);
    sendPlayerCommand("setOption", ["cc", "track", {}]);
  }, [sendPlayerCommand]);

  const registerYouTubeListeners = useCallback(() => {
    const targetWindow = iframeRef.current?.contentWindow;
    if (!targetWindow) return;
    targetWindow.postMessage(JSON.stringify({ event: "listening", id: 1 }), "*");
    sendPlayerCommand("addEventListener", ["onReady"]);
    sendPlayerCommand("addEventListener", ["onApiChange"]);
    sendPlayerCommand("addEventListener", ["onStateChange"]);
    disableSubtitles();
  }, [disableSubtitles, sendPlayerCommand]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== "string" ||
        !event.origin.includes("youtube.com")
      ) {
        return;
      }
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (
          data?.event === "onReady" ||
          data?.event === "onApiChange" ||
          data?.event === "onStateChange" ||
          data?.event === "initialDelivery"
        ) {
          disableSubtitles();
        }
      } catch {
        // Ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener("message", handleMessage);

    // Retry once YouTube initializes its async captions module
    const timers = [600, 1500, 3000].map((delay) =>
      setTimeout(() => {
        registerYouTubeListeners();
      }, delay)
    );

    return () => {
      window.removeEventListener("message", handleMessage);
      timers.forEach(clearTimeout);
    };
  }, [disableSubtitles, registerYouTubeListeners]);

  const toggleAudio = () => {
    const nextMuted = !isMuted;
    if (nextMuted) {
      sendPlayerCommand("mute");
    } else {
      sendPlayerCommand("unMute");
      sendPlayerCommand("setVolume", [100]);
      sendPlayerCommand("playVideo");
    }
    disableSubtitles();
    setIsMuted(nextMuted);
  };

  useEffect(() => {
    if (!isActive) {
      wasPausedRef.current = true;
      sendPlayerCommand("pauseVideo");
    } else if (wasPausedRef.current) {
      wasPausedRef.current = false;
      sendPlayerCommand("playVideo");
    }
  }, [isActive, sendPlayerCommand]);

  const embedSrc = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=${
    reducedMotion ? 0 : 1
  }&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[56.25vw] min-h-[400px] sm:min-h-[580px] lg:h-[92vh] lg:min-h-[860px] max-h-[1020px] overflow-hidden bg-brand-dark"
    >
      {/* Fallback Poster while YouTube Player initializes */}
      <Image
        src="/images/about/press/team-celebration.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-center opacity-50 pointer-events-none"
      />

      {/* Full-Bleed Responsive 16:9 YouTube Player Wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <iframe
          ref={iframeRef}
          src={embedSrc}
          onLoad={registerYouTubeListeners}
          title="Growthic Team and Culture Video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,177.78vh)] min-w-full min-h-full aspect-video border-0 pointer-events-none"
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
            <Volume2 className="w-4 h-4 text-brand-soft shrink-0" />
            <span>Sound On</span>
          </>
        )}
      </button>
    </section>
  );
}
