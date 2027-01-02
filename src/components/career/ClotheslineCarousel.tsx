"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useAnimationActive } from "@/hooks/useAnimationActive";

interface CardItem {
  id: string;
  image?: string;
  title?: string;
}

const defaultCards: CardItem[] = [
  { id: "team-imc", image: "/images/about/gallery-4.png", title: "Growthic Team at IMC" },
  { id: "team-celebration", image: "/images/about/press/team-celebration.jpg", title: "Team Celebration" },
  { id: "team-moment-1", image: "/images/career/team-moment-1.jpg", title: "Life at Growthic" },
  { id: "team-outdoor", image: "/images/about/press/team-outdoor.jpg", title: "Team Offsite" },
  { id: "team-awards", image: "/images/about/press/awards-stage.jpg", title: "Awards Stage" },
  { id: "team-gallery-1", image: "/images/about/gallery-1.png", title: "Culture Moment" },
  { id: "team-moment-2", image: "/images/career/team-moment-2.jpg", title: "Behind the Scenes" },
  { id: "team-gallery-2", image: "/images/about/gallery-2.png", title: "Creative Sprint" },
  { id: "team-gallery-3", image: "/images/about/gallery-3.png", title: "Team Huddle" },
];

function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

function pseudoRandom(seed: number): number {
  const t = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return t - Math.floor(t);
}

// Catenary curve math from Framer's Rope Curve Carousel
function getCurveMath(shape: number) {
  const isFlat = shape < 0.05;
  const n = isFlat ? 1 : Math.cosh(shape) - 1;
  return {
    depth: (r: number) => (isFlat ? 1 - r * r : 1 - (Math.cosh(shape * r) - 1) / n),
    lean: (r: number) => (isFlat ? -2 * r : -(shape * Math.sinh(shape * r)) / n),
  };
}

function calculateRopeLine(w: number, h: number, sag: number, topOffset: number) {
  const scale = clamp(w / 1280, 0.45, 1);
  const actualSag = sag * scale;
  const midX = w * 0.5;
  const curve = getCurveMath(1.1);
  const spread = (x: number) => Math.max(1, x < midX ? midX : w - midX);
  const normX = (x: number) => clamp((x - midX) / spread(x), -1.4, 1.4);

  return {
    y: (x: number) => topOffset + actualSag * curve.depth(normX(x)),
    tilt: (x: number) =>
      Math.atan((actualSag * curve.lean(normX(x))) / spread(x)) * (180 / Math.PI),
  };
}

function buildRopeSvgPath(line: { y: (x: number) => number }, w: number): string {
  let path = "";
  for (let i = 0; i <= 80; i++) {
    const x = -0.06 * w + (1.12 * w * i) / 80;
    path += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${line.y(x).toFixed(1)} `;
  }
  return path;
}

// Authentic Wooden Peg Clothespin Icon
function PegIcon({ color = "rgb(208, 114, 79)", metal = "rgb(228, 207, 166)" }) {
  return (
    <svg viewBox="0 0 18 50" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <path
        d="M4 0 H14 A2 2 0 0 1 16 2 V47 A3 3 0 0 1 13 50 H5 A3 3 0 0 1 2 47 V2 A2 2 0 0 1 4 0 Z"
        fill={color}
      />
      <path
        d="M4 0 H6 V50 H5 A3 3 0 0 1 2 47 V2 A2 2 0 0 1 4 0 Z"
        // eslint-disable-next-line growthic/no-raw-hex -- clothespin SVG highlight artwork
        fill="#fff"
        opacity="0.22"
      />
      <path
        d="M13 0 H14 A2 2 0 0 1 16 2 V47 A3 3 0 0 1 13 50 Z"
        // eslint-disable-next-line growthic/no-raw-hex -- clothespin SVG shadow artwork
        fill="#000"
        opacity="0.12"
      />
      <path
        d="M9 30 V49.5"
        // eslint-disable-next-line growthic/no-raw-hex -- clothespin SVG spring line artwork
        stroke="#000"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      <rect x="0.5" y="19" width="17" height="6" rx="2" fill={metal} />
      <path
        d="M4 19.6 V24.4 M7 19.6 V24.4 M10 19.6 V24.4 M13 19.6 V24.4"
        // eslint-disable-next-line growthic/no-raw-hex -- clothespin SVG metal ridges artwork
        stroke="#000"
        strokeOpacity="0.2"
        strokeWidth="0.7"
      />
      {/* eslint-disable-next-line growthic/no-raw-hex -- clothespin SVG metal shine artwork */}
      <rect x="1" y="19.3" width="16" height="1.3" rx="0.65" fill="#fff" opacity="0.55" />
    </svg>
  );
}

const AUTOPLAY_SPEED = -28.6;

export default function ClotheslineCarousel({ cards = defaultCards }: { cards?: CardItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [dims, setDims] = useState({ w: 1200, h: 480 });
  const { isActive, reducedMotion } = useAnimationActive(containerRef);

  // Physics state
  const stateRef = useRef({
    pos: 0,
    vel: AUTOPLAY_SPEED,
    velSmooth: AUTOPLAY_SPEED,
    lastTime: 0,
    dragging: false,
    captured: false,
    moved: 0,
    pid: -1,
    startX: 0,
    hover: false,
    primed: false,
    swing: new Float32Array(cards.length * 4),
    spin: new Float32Array(cards.length * 4),
  });

  const isMobile = dims.w > 0 && dims.w < 640;
  const cardWidth = Math.max(80, isMobile ? 190 : 240);
  const cardGap = 34;
  const step = cardWidth + cardGap;
  const totalCards = cards.length;
  // Slots calculated to wrap around seamlessly
  const repeatCount = dims.w > 0 ? Math.max(2, Math.ceil((dims.w + step * 4) / (totalCards * step))) : 3;
  const totalSlots = totalCards * repeatCount;

  // Peg geometry
  const pegW = 18;
  const pegH = 50;
  const pegGrip = 31;
  const pegRope = 12;
  const drop = pegGrip - pegRope;

  // Sagging rope line: Top starts higher up so clothespins are right near the top of the container
  const topAnchor = 35;
  const ropeLine = calculateRopeLine(dims.w || 1200, dims.h || 480, 85, topAnchor);
  const ropeSvgPath = dims.w > 0 ? buildRopeSvgPath(ropeLine, dims.w) : "";

  // ResizeObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth || 1200;
      const h = el.clientHeight || 480;
      setDims((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Main continuous physics & animation loop
  useEffect(() => {
    let animId: number;
    const st = stateRef.current;

    if (st.swing.length !== totalSlots) {
      st.swing = new Float32Array(totalSlots);
      st.spin = new Float32Array(totalSlots);
      // Intro sway impulses
      for (let i = 0; i < totalSlots; i++) {
        st.spin[i] = (pseudoRandom(i * 3 + 7) > 0.5 ? 1 : -1) * (20 + pseudoRandom(i + 19) * 22) * 0.8;
      }
    }

    const totalTrack = totalSlots * step;

    const positionCards = (includeSwing: boolean) => {
      for (let i = 0; i < totalSlots; i++) {
        const cardEl = cardElementsRef.current[i];
        if (!cardEl) continue;

        let slotPos = (i * step + st.pos + totalTrack / 2) % totalTrack;
        if (slotPos < 0) slotPos += totalTrack;

        const posX = dims.w / 2 + slotPos - totalTrack / 2;
        const lineY = ropeLine.y(posX);
        const lineTilt = ropeLine.tilt(posX) * 0.55;
        const naturalJitter = (pseudoRandom((i % totalCards) + 1) * 2 - 1) * 1.4;
        const sway = includeSwing ? st.swing[i] || 0 : 0;
        const totalRot = lineTilt + naturalJitter + sway;

        cardEl.style.transform = `translate3d(${(posX - cardWidth / 2).toFixed(2)}px, ${(lineY + drop).toFixed(2)}px, 0) rotate(${totalRot.toFixed(3)}deg)`;
      }
    };

    if (reducedMotion) {
      st.lastTime = 0;
      st.swing.fill(0);
      st.spin.fill(0);
      positionCards(false);
      return;
    }

    if (!isActive) {
      st.lastTime = 0;
      positionCards(true);
      return;
    }

    const tick = (now: number) => {
      if (!st.lastTime) {
        st.lastTime = now;
        positionCards(true);
        animId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - st.lastTime) / 1000));
      st.lastTime = now;

      // Autoplay target speed (negative moves left)
      const targetSpeed = st.hover && !st.dragging ? 0 : AUTOPLAY_SPEED;

      if (st.dragging) {
        st.vel *= Math.exp(-dt * 9);
      } else {
        st.vel += (targetSpeed - st.vel) * (1 - Math.exp(-dt * 2.2));
        st.pos += st.vel * dt;
      }

      const prevSmooth = st.velSmooth;
      st.velSmooth += (st.vel - st.velSmooth) * Math.min(1, dt * 9);
      const accelFactor = clamp(((st.velSmooth - prevSmooth) / dt) * 0.05 * 0.8, -500, 500);

      // Update damped harmonic sway oscillators for each slot
      for (let i = 0; i < totalSlots; i++) {
        let n = st.swing[i];
        let r = st.spin[i];
        r += (-28 * n - 1.3 * r + accelFactor) * dt;
        n = clamp(n + r * dt, -16, 16);
        st.swing[i] = n;
        st.spin[i] = r;
      }

      positionCards(true);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      st.lastTime = 0;
    };
  }, [dims.w, dims.h, totalSlots, step, cardWidth, drop, totalCards, ropeLine, isActive, reducedMotion]);

  // Pointer drag interactions with inertia
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const st = stateRef.current;
    st.moved = 0;
    st.dragging = true;
    st.pid = e.pointerId;
    st.startX = e.clientX;
    st.captured = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const st = stateRef.current;
    if (!st.dragging || e.pointerId !== st.pid) return;

    const dx = e.clientX - st.startX;
    st.startX = e.clientX;
    st.moved += Math.abs(dx);

    if (!st.captured && st.moved > 5) {
      try {
        containerRef.current?.setPointerCapture(e.pointerId);
      } catch {}
      st.captured = true;
      if (containerRef.current) containerRef.current.style.cursor = "grabbing";
    }

    st.pos += dx;
    st.vel = st.vel * 0.35 + dx * 28;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const st = stateRef.current;
    if (!st.dragging || e.pointerId !== st.pid) return;
    st.dragging = false;

    if (st.captured) {
      try {
        containerRef.current?.releasePointerCapture(e.pointerId);
      } catch {}
      st.captured = false;
      if (containerRef.current) containerRef.current.style.cursor = "grab";
    }

    st.vel = clamp(st.vel, -2200, 2200);
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Hanging cards carousel"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        stateRef.current.hover = true;
      }}
      onMouseLeave={() => {
        stateRef.current.hover = false;
        if (stateRef.current.dragging) {
          stateRef.current.dragging = false;
          if (containerRef.current) containerRef.current.style.cursor = "grab";
        }
      }}
      className="relative w-full h-[470px] sm:h-[500px] select-none cursor-grab active:cursor-grabbing overflow-hidden outline-none"
      style={{
        touchAction: "pan-y",
        WebkitMaskImage:
          // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
          "linear-gradient(90deg, transparent 0px, #000 72px, #000 calc(100% - 72px), transparent 100%)",
        maskImage:
          // eslint-disable-next-line growthic/no-raw-hex -- CSS alpha gradient mask
          "linear-gradient(90deg, transparent 0px, #000 72px, #000 calc(100% - 72px), transparent 100%)",
      }}
    >
      {/* Curved Hanging Rope SVG */}
      {ropeSvgPath && (
        <svg
          width={dims.w}
          height="100%"
          className="absolute left-0 top-0 overflow-visible pointer-events-none z-10"
        >
          {/* Rope shadow */}
          <path
            d={ropeSvgPath}
            fill="none"
            stroke="rgba(24, 18, 12, 0.08)"
            strokeWidth={3}
            transform="translate(0, 4)"
            strokeLinecap="round"
          />
          {/* Main rope cord */}
          <path
            d={ropeSvgPath}
            fill="none"
            stroke="rgb(168, 158, 146)"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          {/* Braided texture dashes */}
          <path
            d={ropeSvgPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth={0.8}
            strokeDasharray="2.5 3.2"
          />
        </svg>
      )}

      {/* Hanging Photo Cards on the Rope */}
      {Array.from({ length: totalSlots }).map((_, idx) => {
        const card = cards[idx % totalCards];
        return (
          <div
            key={idx}
            ref={(el) => {
              cardElementsRef.current[idx] = el;
            }}
            data-slot={idx}
            className="absolute left-0 top-0 will-change-transform z-20 group"
            style={{
              width: cardWidth,
              transformOrigin: `${cardWidth / 2}px ${-drop}px`,
              visibility: dims.w > 0 ? "visible" : "hidden",
            }}
          >
            {/* The Photo Card Body */}
            <div
              // eslint-disable-next-line growthic/no-raw-hex -- Polaroid physical paper mat frame tint
              className="relative rounded-[20px] overflow-hidden bg-[#ECE7E0] transition-shadow duration-500 ease-out group-hover:shadow-2xl"
              style={{
                aspectRatio: "0.8",
                boxShadow:
                  "0 1px 2px rgba(24, 18, 12, 0.063), 0 12px 24px -14px rgba(24, 18, 12, 0.234), 0 34px 64px -34px rgba(24, 18, 12, 0.270), inset 0 0 0 1px rgba(24, 18, 12, 0.045)",
              }}
            >
              {card.image && (
                <Image
                  src={card.image}
                  alt={card.title || "Growthic Culture Photo"}
                  fill
                  sizes="(max-width: 768px) 220px, 260px"
                  loading="eager"
                  draggable={false}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                />
              )}
              {/* Subtle inner shadow border */}
              <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] pointer-events-none" />
            </div>

            {/* Peg shadow on the card */}
            <div
              className="absolute z-30 pointer-events-none"
              style={{
                left: cardWidth / 2 - pegW * 0.75,
                top: 0,
                width: pegW * 1.5,
                height: 10,
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(24, 18, 12, 0.18), rgba(24, 18, 12, 0) 70%)",
              }}
            />

            {/* Wooden Peg Clothespin */}
            <div
              className="absolute z-40 pointer-events-none"
              style={{
                left: cardWidth / 2 - pegW / 2,
                top: -pegGrip,
                width: pegW,
                height: pegH,
              }}
            >
              <PegIcon />
            </div>
          </div>
        );
      })}
    </div>
  );
}
