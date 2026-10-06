"use client";

import React from "react";
import { Star } from "lucide-react";

const clientLogos = [
  { src: "/images/contact/logos/logo-1.svg", alt: "Client Logo 1" },
  { src: "/images/contact/logos/logo-2.svg", alt: "Client Logo 2" },
  { src: "/images/contact/logos/logo-3.svg", alt: "Client Logo 3" },
  { src: "/images/contact/logos/logo-4.svg", alt: "Client Logo 4" },
  { src: "/images/contact/logos/logo-5.svg", alt: "Client Logo 5" },
  { src: "/images/contact/logos/logo-6.svg", alt: "Client Logo 6" },
];

export default function ImcFineSocialProof() {
  return (
    <section className="relative w-full py-14 sm:py-16 bg-white overflow-hidden border-b border-neutral-100">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Header Label */}
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <div className="flex items-center gap-1.5 text-[#FACC15]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#FACC15] stroke-[#FACC15]" />
            ))}
          </div>
          <p className="text-xs sm:text-sm font-semibold tracking-[-0.03em] uppercase text-[#1b1b1b]/50">
            Trusted by 200+ brands, tech leaders &amp; venture-backed scaleups
          </p>
        </div>

        {/* Seamless Infinite Marquee Ticker */}
        <div
          className="relative w-full overflow-hidden opacity-75 select-none py-2"
          style={{
            maskImage:
              "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)",
            WebkitMaskImage:
              "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)",
          }}
        >
          <div
            className="flex items-center shrink-0 w-max hover:[animation-play-state:paused]"
            style={{
              animation: "marqueeImcLogos 24s linear infinite",
            }}
          >
            <div className="flex items-center gap-16 pr-16 shrink-0">
              {clientLogos.map((logo, idx) => (
                <img
                  key={idx}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                />
              ))}
            </div>
            <div className="flex items-center gap-16 pr-16 shrink-0" aria-hidden="true">
              {clientLogos.map((logo, idx) => (
                <img
                  key={`clone-${idx}`}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeImcLogos {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
