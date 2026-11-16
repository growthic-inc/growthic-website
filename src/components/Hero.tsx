"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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

  // Manual rotation via drag
  const [manualRotation, setManualRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, velocity: 0 });

  // Cursor hover incline tracking (Framer exact: baseTiltAngle: -12deg, mouseTiltIntensity: 10deg)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [smoothTilt, setSmoothTilt] = useState({ x: 0, y: 0 });

  // Floating "View" badge following cursor on hover
  const [isHovered, setIsHovered] = useState(false);
  const [badgePos, setBadgePos] = useState({ x: 0, y: 0 });
  const [smoothBadgePos, setSmoothBadgePos] = useState({ x: 0, y: 0 });

  // Scrollytelling Pinned Runway (240vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scrollytelling Transitions:
  // 1. Headline sits in the middle of the screen at scroll 0, then scrolls completely UP and OFF the viewport (-100vh)
  const headlineY = useTransform(scrollYProgress, [0, 0.20], ["0vh", "-100vh"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.12, 0.18], [1, 0.2, 0]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.20], [1, 0.88]);
  const headlinePointerEvents = useTransform(scrollYProgress, (p) => (p > 0.15 ? "none" : "auto"));
  const headlineDisplay = useTransform(scrollYProgress, (p) => (p >= 0.18 ? "none" : "flex"));

  // 2. 3D Ring starts lower down below the centered headline, then glides up to dead center to take the stage
  const ringY = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [380, 0, 0, -40]);

  // 3. Ring revolves a full 360 degrees while centered on screen
  const scrollRotateY = useTransform(scrollYProgress, [0.18, 0.88], [0, -360]);

  // 4. Atmospheric Dawn-to-Day Multi-Stop Gradient (seamless across the entire hero)
  const bgGradient = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [
      "linear-gradient(180deg, rgba(45, 114, 235, 0.45) 0%, rgba(98, 177, 255, 0.55) 28%, rgba(186, 225, 255, 0.72) 58%, rgba(235, 246, 255, 0.9) 82%, #ffffff 100%)",
      "linear-gradient(180deg, rgba(56, 189, 248, 0.4) 0%, rgba(125, 211, 252, 0.5) 32%, rgba(200, 235, 255, 0.65) 62%, #ffffff 100%)",
      "linear-gradient(180deg, rgba(186, 230, 253, 0.25) 0%, rgba(224, 242, 254, 0.4) 38%, #ffffff 75%, #ffffff 100%)",
      "linear-gradient(180deg, #ffffff 0%, #ffffff 40%, #ffffff 100%)",
    ]
  );

  // Atmospheric Dawn Sun Glow
  const dawnGlowOpacity = useTransform(scrollYProgress, [0, 0.4, 0.75], [0.8, 0.35, 0]);
  const dawnGlowScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.25]);
  const dawnGlowY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);

  // Blueprint Grid & Coordinate Dots
  const gridOpacity = useTransform(scrollYProgress, [0, 0.65], [0.44, 0]);

  // Cursor Hover Incline Tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -((e.clientY / window.innerHeight) * 2 - 1);
      setMousePos({ x: normX, y: normY });
      setBadgePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth lerp loop for cursor incline and floating badge
  useEffect(() => {
    let animId: number;
    const lerp = () => {
      setSmoothTilt((prev) => ({
        x: prev.x + (mousePos.x - prev.x) * 0.08,
        y: prev.y + (mousePos.y - prev.y) * 0.08,
      }));
      setSmoothBadgePos((prev) => ({
        x: prev.x + (badgePos.x - prev.x) * 0.16,
        y: prev.y + (badgePos.y - prev.y) * 0.16,
      }));
      animId = requestAnimationFrame(lerp);
    };
    animId = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(animId);
  }, [mousePos, badgePos]);

  // Pointer drag handling for 3D carousel
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragRef.current.startX = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragRef.current.startX;
    dragRef.current.startX = e.clientX;
    dragRef.current.velocity = deltaX * 0.22;
    setManualRotation((prev) => prev + deltaX * 0.22);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Inertia momentum decay loop after drag release
  useEffect(() => {
    let animId: number;
    const loop = () => {
      if (!isDragging && Math.abs(dragRef.current.velocity) > 0.02) {
        setManualRotation((prev) => prev + dragRef.current.velocity);
        dragRef.current.velocity *= 0.92;
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isDragging]);

  // Framer exact 3D tilt calculation:
  // baseTiltAngle = -12deg, mouseTiltIntensity = 10deg
  const tiltX = -12 + smoothTilt.y * 10;
  const tiltYOffset = smoothTilt.x * 10;

  return (
    <div ref={containerRef} className="relative w-full h-[240vh] select-none">
      {/* Sticky Pinned Viewport (Single unified canvas, zero seams, zero clipping) */}
      <motion.div
        style={{ background: bgGradient }}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center relative"
      >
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
            opacity: useTransform(scrollYProgress, [0, 0.45, 0.85], [0.5, 0.2, 0]),
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[900px] sm:w-[1400px] h-[300px] rounded-full bg-gradient-to-t from-white/80 via-sky-100/30 to-transparent blur-2xl pointer-events-none z-0"
        />

        {/* Blueprint Coordinate Grid Overlay */}
        <motion.div
          style={{ opacity: gridOpacity }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="framer-grid-hero-unified" width="60" height="60" patternUnits="userSpaceOnUse">
                <line x1="0" y1="30" x2="60" y2="30" stroke="rgb(0, 100, 194)" strokeWidth="0.8" opacity="0.12" />
                <line x1="30" y1="0" x2="30" y2="60" stroke="rgb(0, 100, 194)" strokeWidth="0.8" opacity="0.12" />
                <circle cx="30" cy="30" r="1.5" fill="rgb(0, 100, 194)" opacity="0.25" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#framer-grid-hero-unified)" />
          </svg>
        </motion.div>

        {/* Hero Headline: Positioned in the middle of the screen, smoothly scrolls UP and disappears completely */}
        <motion.div
          style={{
            display: headlineDisplay,
            pointerEvents: headlinePointerEvents,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4"
        >
          <motion.div
            style={{
              y: headlineY,
              opacity: headlineOpacity,
              scale: headlineScale,
            }}
            className="w-full max-w-4xl px-4 text-center will-change-transform"
          >
            <h1 className="text-[54px] sm:text-[76px] md:text-[88px] font-bold text-black tracking-[-0.03em] leading-[1.04] mb-0 font-sans">
              Making
            </h1>
            <h1 className="text-[54px] sm:text-[76px] md:text-[88px] font-bold text-black tracking-[-0.03em] leading-[1.04] mb-4 sm:mb-5 font-sans">
              Brands{" "}
              <span className="font-serif italic font-normal text-[#2200ff]">
                Grow
              </span>
            </h1>

            <p className="text-[16px] sm:text-[20px] font-medium leading-[1.38] text-neutral-800 max-w-xl mx-auto">
              You run the business. We turn it into a brand<br className="hidden sm:inline" />
              {" "}with content, distribution, and systems that scale.
            </p>
          </motion.div>
        </motion.div>

        {/* 3D Cylindrical Photo Ring:
            - Centered in the viewport
            - Starts slightly lower (ringY = 160px), rises smoothly to center (ringY = 0px) as text disappears
            - Revolves 360° across the scrollytelling runway
        */}
        <motion.div
          style={{
            y: ringY,
          }}
          className="relative w-full max-w-5xl mx-auto h-[242px] sm:h-[286px] flex items-center justify-center [perspective:1400px] z-20 overflow-visible"
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              handlePointerUp();
              setIsHovered(false);
            }}
            className={`w-full h-full flex items-center justify-center overflow-visible ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d] overflow-visible">
              {/* Outer tilt frame controlled by real-time cursor hover incline */}
              <div
                style={{
                  transform: `rotateX(${tiltX}deg) rotateY(${tiltYOffset}deg)`,
                  transformStyle: "preserve-3d",
                  transition: isDragging ? "none" : "transform 0.12s ease-out",
                }}
                className="w-full h-full flex items-center justify-center"
              >
                {/* Inner revolving cylinder controlled by scroll & drag */}
                <motion.div
                  style={{
                    rotateY: scrollRotateY,
                  }}
                  className="w-full h-full flex items-center justify-center [transform-style:preserve-3d]"
                >
                  <div
                    style={{
                      transform: `rotateY(${manualRotation}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {orbitImages.map((src, idx) => {
                      const angle = (idx * 360) / orbitImages.length;
                      return (
                        <div
                          key={idx}
                          className="absolute w-[248px] sm:w-[363px] h-[123px] sm:h-[178px] overflow-hidden bg-black select-none pointer-events-none rounded-[4px]"
                          style={{
                            transform: `rotateY(${angle}deg) translateZ(363px)`,
                            transformStyle: "preserve-3d",
                            boxShadow: "0 14px 32px -8px rgba(0, 35, 110, 0.26)",
                          }}
                        >
                          {/* Outer Face */}
                          <div className="absolute inset-0 w-full h-full" style={{ transformStyle: "preserve-3d" }}>
                            <img
                              src={src}
                              alt={`Cylinder Showcase ${idx + 1}`}
                              className="w-full h-full object-cover pointer-events-none select-none"
                              loading="eager"
                            />
                          </div>

                          {/* Inner Face */}
                          <div
                            className="absolute inset-0 w-full h-full"
                            style={{
                              transform: "rotateY(180deg)",
                              transformStyle: "preserve-3d",
                            }}
                          >
                            <img
                              src={src}
                              alt={`Cylinder Showcase Back ${idx + 1}`}
                              className="w-full h-full object-cover pointer-events-none select-none"
                              loading="eager"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating "View" cursor badge */}
        {isHovered && !isDragging && (
          <div
            style={{
              position: "fixed",
              left: smoothBadgePos.x,
              top: smoothBadgePos.y,
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              zIndex: 9999,
            }}
            className="bg-black text-white text-[12px] font-medium px-3.5 py-1.5 rounded-full shadow-lg transition-opacity duration-200"
          >
            View
          </div>
        )}
      </motion.div>
    </div>
  );
}
