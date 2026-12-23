"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

// Framer's exact 6 showcase images for the 3D cylinder
const orbitImages = [
  "https://framerusercontent.com/images/D2BTUd8HSVrNIyzbaniv6EbuMI.webp?width=1080&height=429",
  "https://framerusercontent.com/images/cJcrGpFbfDoKmVwqVEPgq3HYggU.png?width=1672&height=941",
  "https://framerusercontent.com/images/BhElKmpAH3HWOGRvmCqI3yiKIg.webp?width=1080&height=450",
  "https://framerusercontent.com/images/TAoQ6tUf4vmAmYHqU7buK0c6qQ.png?width=961&height=817",
  "https://framerusercontent.com/images/82xKZ6hfxsEN79CKXRBP6JSkrc.png?width=961&height=899",
  "https://framerusercontent.com/images/5865TDeJhpEzkZ7HdsvW0hDpc.png?width=955&height=817",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Drag interaction states & MotionValues (zero React re-renders)
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dragRotation = useMotionValue(0);
  const dragRef = useRef({ startX: 0, totalMove: 0, velocity: 0 });

  // Cursor hover tracking MotionValues (zero React re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const badgeX = useMotionValue(0);
  const badgeY = useMotionValue(0);

  // Physics springs for hover tilt & cursor follower badge
  const springTiltX = useSpring(
    useTransform(mouseY, (v) => -12 + v * 8),
    { damping: 24, stiffness: 140 }
  );
  const springTiltY = useSpring(
    useTransform(mouseX, (v) => v * 8),
    { damping: 24, stiffness: 140 }
  );
  const springBadgeX = useSpring(badgeX, { damping: 26, stiffness: 200 });
  const springBadgeY = useSpring(badgeY, { damping: 26, stiffness: 200 });

  // Scrollytelling Pinned Runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 1. Continuous 3D Cylinder Rotation:
  // Revolves a full crisp turn across the compact 2-3 scroll runway
  const rawScrollRotateY = useTransform(scrollYProgress, [0, 1], [0, -360], { clamp: true });
  const smoothScrollRotateY = useSpring(rawScrollRotateY, {
    damping: 28,
    stiffness: 150,
    mass: 0.2,
  });

  // Combined rotation: scroll rotation + manual user drag
  const totalRotateY = useTransform(
    [smoothScrollRotateY, dragRotation],
    ([scroll, drag]) => (scroll as number) + (drag as number)
  );

  // 2. 3D Ring vertical glide:
  // Starts comfortably below the headline (275px) with zero overlap on load,
  // waits until the headline clears upward (~0.10-0.18), then glides smoothly to center.
  const rawRingY = useTransform(
    scrollYProgress,
    [0, 0.10, 0.36, 0.86, 1],
    [295, 270, 0, 0, -36],
    { clamp: true }
  );
  const ringY = useSpring(rawRingY, { damping: 28, stiffness: 130, mass: 0.22 });

  // 3. Headline parallax & fade (clears fast upward before the ring rises into center)
  const headlineY = useTransform(scrollYProgress, [0, 0.20, 1], ["0px", "-70px", "-70px"], { clamp: true });
  const headlineOpacity = useTransform(
    scrollYProgress,
    (p) => (p <= 0 ? 1 : p >= 0.18 ? 0 : 1 - p / 0.18)
  );
  const headlineVisibility = useTransform(scrollYProgress, (p) =>
    p >= 0.18 ? "hidden" : "visible"
  );
  const headlineScale = useTransform(scrollYProgress, [0, 0.20, 1], [1, 0.95, 0.95], { clamp: true });
  const headlinePointerEvents = useTransform(scrollYProgress, (p) =>
    p > 0.16 ? "none" : "auto"
  );

  // 4. Consistent Atmospheric Gradient Fade (pure GPU opacity transition over #ffffff)
  // Always include explicit offset 1 -> 0 keyframes so WAAPI ViewTimeline never falls back to initial opacity.
  const bgOpacity = useTransform(scrollYProgress, [0, 0.4, 0.85, 1], [1, 0.55, 0, 0]);

  // Atmospheric Dawn Sun Glow
  const dawnGlowOpacity = useTransform(scrollYProgress, [0, 0.4, 0.75, 1], [0.8, 0.35, 0, 0]);
  const dawnGlowScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1.25, 1.25]);
  const dawnGlowY = useTransform(scrollYProgress, [0, 0.6, 1], [0, -60, -60]);

  // Atmospheric Horizon Light Bloom
  const horizonGlowOpacity = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], [0.5, 0.2, 0, 0]);

  // Blueprint Grid & Coordinate Dots (~15% higher contrast at scroll 0, fades cleanly to 0)
  const gridOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.52, 0, 0]);

  // Global mousemove tracking updating MotionValues directly (no React setState re-renders)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseX.set(normX);
      mouseY.set(normY);
      badgeX.set(e.clientX);
      badgeY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, badgeX, badgeY]);

  // Pointer drag handling for 3D carousel (clicks without drag open Case Studies)
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragRef.current.startX = e.clientX;
    dragRef.current.totalMove = 0;
    dragRef.current.velocity = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragRef.current.startX;
    dragRef.current.startX = e.clientX;
    dragRef.current.totalMove += Math.abs(deltaX);
    dragRef.current.velocity = deltaX * 0.22;
    dragRotation.set(dragRotation.get() + deltaX * 0.22);
  };

  const handlePointerUp = (shouldNavigate = false) => {
    const wasClick = isDragging && dragRef.current.totalMove < 6;
    setIsDragging(false);
    if (shouldNavigate && wasClick) {
      router.push("/our-work");
    }
  };

  // Inertia momentum decay loop after drag release
  useEffect(() => {
    let animId: number;
    const loop = () => {
      if (!isDragging && Math.abs(dragRef.current.velocity) > 0.02) {
        dragRotation.set(dragRotation.get() + dragRef.current.velocity);
        dragRef.current.velocity *= 0.92;
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isDragging, dragRotation]);

  return (
    <div ref={containerRef} className="relative w-full h-[155vh] sm:h-[170vh] select-none">
      {/* Sticky Pinned Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-white">
        {/* Consistent Cobalt-to-White Sky Gradient Layer */}
        <motion.div
          style={{
            opacity: bgOpacity,
            background:
              "linear-gradient(180deg, rgba(45, 114, 235, 0.45) 0%, rgba(98, 177, 255, 0.55) 28%, rgba(186, 225, 255, 0.72) 58%, rgba(235, 246, 255, 0.9) 82%, #ffffff 100%)",
          }}
          className="absolute inset-0 pointer-events-none z-0 will-change-[opacity]"
        />
        {/* Atmospheric Dawn Sun Glow */}
        <motion.div
          style={{
            opacity: dawnGlowOpacity,
            scale: dawnGlowScale,
            y: dawnGlowY,
          }}
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1200px] h-[480px] rounded-full bg-gradient-to-b from-blue-400/25 via-sky-300/15 to-transparent blur-3xl pointer-events-none z-0"
        />

        {/* Atmospheric Horizon Light Bloom */}
        <motion.div
          style={{
            opacity: horizonGlowOpacity,
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[900px] sm:w-[1400px] h-[300px] rounded-full bg-gradient-to-t from-white/80 via-sky-100/30 to-transparent blur-2xl pointer-events-none z-0"
        />

        {/* Blueprint Coordinate Grid Overlay with soft bottom fade */}
        <motion.div
          style={{
            opacity: gridOpacity,
            maskImage:
              "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.85) 55%, rgba(0, 0, 0, 0.3) 84%, rgba(0, 0, 0, 0) 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.85) 55%, rgba(0, 0, 0, 0.3) 84%, rgba(0, 0, 0, 0) 100%)",
          }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="framer-grid-hero-unified"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="30"
                  x2="60"
                  y2="30"
                  stroke="rgb(0, 100, 194)"
                  strokeWidth="0.9"
                  opacity="0.135"
                />
                <line
                  x1="30"
                  y1="0"
                  x2="30"
                  y2="60"
                  stroke="rgb(0, 100, 194)"
                  strokeWidth="0.9"
                  opacity="0.135"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="1.6"
                  fill="rgb(0, 100, 194)"
                  opacity="0.28"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#framer-grid-hero-unified)" />
          </svg>
        </motion.div>

        {/* Hero Headline: Centered on initial load, slowly fades away and drifts up with zero reflow */}
        <motion.div
          style={{
            pointerEvents: headlinePointerEvents,
            opacity: headlineOpacity,
            visibility: headlineVisibility,
            y: headlineY,
            scale: headlineScale,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 pt-16 pb-[22vh] sm:pt-20 sm:pb-[26vh] will-change-transform"
        >
          <div className="w-full max-w-4xl px-4 text-center">
            <h1 className="text-[58px] sm:text-[84px] md:text-[98px] font-bold text-black tracking-[-0.03em] leading-[1.04] mb-0 font-sans">
              Making
            </h1>
            <h1 className="text-[58px] sm:text-[84px] md:text-[98px] font-bold text-black tracking-[-0.03em] leading-[1.04] mb-4 sm:mb-5 font-sans">
              Brands{" "}
              <span className="font-serif italic font-normal text-[#2200ff]">
                Grow
              </span>
            </h1>

            <p className="text-[18px] sm:text-[22px] font-medium leading-[1.38] text-neutral-800 max-w-2xl mx-auto">
              You run the business. We turn it into a brand
              <br className="hidden sm:inline" /> with content, distribution,
              and systems that scale.
            </p>
          </div>
        </motion.div>

        {/* 3D Cylindrical Photo Ring:
            - Starts at ringY = 340px (comfortably below the headline, clearly visible, zero overlap)
            - Glides up to dead center (ringY = 0px) as headline slowly fades away
            - Keeps revolving continuously with scroll (both scroll down and scroll up)
        */}
        <motion.div
          style={{
            y: ringY,
          }}
          className="relative w-full max-w-5xl mx-auto h-[180px] sm:h-[286px] flex items-center justify-center [perspective:1100px] sm:[perspective:1400px] z-20 overflow-visible will-change-transform"
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={() => handlePointerUp(true)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              handlePointerUp(false);
              setIsHovered(false);
            }}
            style={{ touchAction: "pan-y" }}
            className={`w-full h-full flex items-center justify-center overflow-visible select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d] overflow-visible">
              {/* Outer tilt frame driven by spring-smoothed cursor inclination */}
              <motion.div
                style={{
                  rotateX: springTiltX,
                  rotateY: springTiltY,
                  transformStyle: "preserve-3d",
                }}
                className="w-full h-full flex items-center justify-center [transform-style:preserve-3d]"
              >
                {/* Inner revolving cylinder driven continuously by scroll + manual drag */}
                <motion.div
                  style={{
                    rotateY: totalRotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="w-full h-full flex items-center justify-center [transform-style:preserve-3d] will-change-transform"
                >
                  {orbitImages.map((src, idx) => {
                    const angle = (idx * 360) / orbitImages.length;
                    return (
                      <div
                        key={idx}
                        className="hero-ring-card absolute w-[162px] sm:w-[363px] h-[90px] sm:h-[178px] overflow-hidden bg-black select-none pointer-events-none rounded-[4px] will-change-transform"
                        style={{
                          transform: `rotateY(${angle}deg) translateZ(var(--hero-ring-radius))`,
                          transformStyle: "preserve-3d",
                          boxShadow: "0 14px 32px -8px rgba(0, 35, 110, 0.22)",
                        }}
                      >
                        {/* Outer Face */}
                        <div
                          className="absolute inset-0 w-full h-full"
                          style={{
                            transformStyle: "preserve-3d",
                            backfaceVisibility: "hidden",
                          }}
                        >
                          <img
                            src={src}
                            alt={`Cylinder Showcase ${idx + 1}`}
                            className="w-full h-full object-cover pointer-events-none select-none"
                            loading="eager"
                            draggable={false}
                          />
                        </div>

                        {/* Inner Face */}
                        <div
                          className="absolute inset-0 w-full h-full"
                          style={{
                            transform: "rotateY(180deg)",
                            transformStyle: "preserve-3d",
                            backfaceVisibility: "hidden",
                          }}
                        >
                          <img
                            src={src}
                            alt={`Cylinder Showcase Back ${idx + 1}`}
                            className="w-full h-full object-cover pointer-events-none select-none"
                            loading="eager"
                            draggable={false}
                          />
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Floating "View" cursor badge (desktop hover pointers only) */}
        <motion.div
          style={{
            position: "fixed",
            left: springBadgeX,
            top: springBadgeY,
            x: "-50%",
            y: "-50%",
            pointerEvents: "none",
            zIndex: 9999,
            opacity: isHovered && !isDragging ? 1 : 0,
          }}
          className="hidden md:block bg-black text-white text-[12px] font-medium px-3.5 py-1.5 rounded-full shadow-lg pointer-events-none transition-opacity duration-200"
        >
          View
        </motion.div>
      </div>
    </div>
  );
}
