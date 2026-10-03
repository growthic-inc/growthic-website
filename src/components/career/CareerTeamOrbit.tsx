"use client";

import React, { useState, useEffect, useRef } from "react";

interface OrbitMember {
  id: string;
  name: string;
  image: string;
  initialAngle: number; // in degrees
}

// 1. INNER RING (3 members spaced evenly 120° apart)
const INNER_RING: OrbitMember[] = [
  {
    id: "in-1",
    name: "Lucas Reed",
    image:
      "https://framerusercontent.com/images/nnE1P2fZhh6ih0P0NZSx5g3QSGc.jpg?width=1000&height=1500",
    initialAngle: 210, // Top-Left (~10 o'clock)
  },
  {
    id: "in-2",
    name: "Charlotte Davis",
    image:
      "https://framerusercontent.com/images/tjmwpBO6hxnvGMgdwl5nfOkh0.jpg?width=1000&height=1498",
    initialAngle: 330, // Top-Right (~2 o'clock)
  },
  {
    id: "in-3",
    name: "Mia Anderson",
    image:
      "https://framerusercontent.com/images/tWyULVjdjNSHi1BpbJcss2ADP4.jpg?width=875&height=845",
    initialAngle: 90, // Bottom (6 o'clock)
  },
];

// 2. MIDDLE RING (4 members spaced evenly 90° apart)
const MIDDLE_RING: OrbitMember[] = [
  {
    id: "mid-1",
    name: "Noah Turner",
    image:
      "https://framerusercontent.com/images/QoDpEdcXl1a84eHPrVkBtnPE.jpg?width=1000&height=1500",
    initialAngle: 270, // Top (12 o'clock)
  },
  {
    id: "mid-2",
    name: "James Foster",
    image:
      "https://framerusercontent.com/images/dLvRZta569u1jdv5oyEG6TkGc.jpg?width=1000&height=1500",
    initialAngle: 0, // Right (3 o'clock)
  },
  {
    id: "mid-3",
    name: "Ava Mitchell",
    image:
      "https://framerusercontent.com/images/QdrHgLgia2MbIx5g48BR90F9LPY.jpg?width=1000&height=1500",
    initialAngle: 90, // Bottom (6 o'clock)
  },
  {
    id: "mid-4",
    name: "Sophia Carter",
    image:
      "https://framerusercontent.com/images/VX3qQtLozj4PUti7hmgRnQKDx4.jpg?width=1000&height=1258",
    initialAngle: 180, // Left (9 o'clock)
  },
];

// 3. OUTER RING (4 members spaced evenly 90° apart)
const OUTER_RING: OrbitMember[] = [
  {
    id: "out-1",
    name: "Olivia Bennett",
    image:
      "https://framerusercontent.com/images/HKHiJeyAI3A1jzLSu3bwptjjTq0.jpg?width=1000&height=899",
    initialAngle: 270, // Top (12 o'clock)
  },
  {
    id: "out-2",
    name: "Emma Wilson",
    image:
      "https://framerusercontent.com/images/B1iXVXfwBlZ7aUe4w3M6B5sE8.jpg?width=1000&height=1500",
    initialAngle: 0, // Right (3 o'clock)
  },
  {
    id: "out-3",
    name: "Liam Brooks",
    image:
      "https://framerusercontent.com/images/N50wEhrokghLB5YTTXJzVI8lYKI.jpg?width=1000&height=1500",
    initialAngle: 90, // Bottom (6 o'clock)
  },
  {
    id: "out-4",
    name: "Ethan Parker",
    image:
      "https://framerusercontent.com/images/o8ONw6OwXa77Uq96rEahrojqek.jpg?width=1000&height=1500",
    initialAngle: 180, // Left (9 o'clock)
  },
];

const ALL_ORBIT_MEMBERS = [
  ...INNER_RING.map((m) => ({ member: m, ring: "inner" as const })),
  ...MIDDLE_RING.map((m) => ({ member: m, ring: "middle" as const })),
  ...OUTER_RING.map((m) => ({ member: m, ring: "outer" as const })),
];

interface OrbitGeometry {
  rInner: number;
  rMiddle: number;
  rOuter: number;
  avatarSize: number;
  logoHeight: number;
}

const DEFAULT_GEOMETRY: OrbitGeometry = {
  rInner: 135,
  rMiddle: 245,
  rOuter: 355,
  avatarSize: 80,
  logoHeight: 30,
};

const getGeometry = (width: number): OrbitGeometry => {
  if (width >= 1024) {
    return {
      rInner: 135,
      rMiddle: 245,
      rOuter: 355,
      avatarSize: 80,
      logoHeight: 30,
    };
  }
  if (width >= 768) {
    return {
      rInner: 110,
      rMiddle: 200,
      rOuter: 290,
      avatarSize: 68,
      logoHeight: 26,
    };
  }
  if (width >= 640) {
    return {
      rInner: 88,
      rMiddle: 160,
      rOuter: 235,
      avatarSize: 56,
      logoHeight: 22,
    };
  }
  // Mobile (< 640px)
  return {
    rInner: 60,
    rMiddle: 110,
    rOuter: 160,
    avatarSize: 42,
    logoHeight: 18,
  };
};

export default function CareerTeamOrbit() {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [geometry, setGeometry] = useState<OrbitGeometry>(DEFAULT_GEOMETRY);

  const nodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const anglesRef = useRef({ inner: 0, middle: 0, outer: 0 });
  const isPausedRef = useRef(false);
  const lastTimeRef = useRef<number | null>(null);
  const geometryRef = useRef<OrbitGeometry>(geometry);

  // Smooth, subtle angular velocities (degrees per second)
  const SPEED_INNER = 8.0;
  const SPEED_MIDDLE = -6.0; // gentle reverse orbit
  const SPEED_OUTER = 4.5;

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    geometryRef.current = geometry;
  }, [geometry]);

  // Window resize handler for proportional orbit scaling across breakpoints
  useEffect(() => {
    const handleResize = () => {
      setGeometry(getGeometry(window.innerWidth));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Continuous animation loop with hover-to-pause and seamless resumption
  useEffect(() => {
    let animId: number;

    const animate = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }
      const delta = Math.min((time - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = time;

      if (!isPausedRef.current) {
        anglesRef.current.inner =
          (anglesRef.current.inner + SPEED_INNER * delta) % 360;
        anglesRef.current.middle =
          (anglesRef.current.middle + SPEED_MIDDLE * delta) % 360;
        anglesRef.current.outer =
          (anglesRef.current.outer + SPEED_OUTER * delta) % 360;
      }

      const { rInner, rMiddle, rOuter } = geometryRef.current;

      ALL_ORBIT_MEMBERS.forEach(({ member, ring }) => {
        const el = nodeRefs.current.get(member.id);
        if (el) {
          const ringAngle =
            ring === "inner"
              ? anglesRef.current.inner
              : ring === "middle"
              ? anglesRef.current.middle
              : anglesRef.current.outer;

          const currentRadius =
            ring === "inner" ? rInner : ring === "middle" ? rMiddle : rOuter;

          const rad = ((member.initialAngle + ringAngle) * Math.PI) / 180;
          const x = Math.cos(rad) * currentRadius;
          const y = Math.sin(rad) * currentRadius;

          // Pure translation keeps image 100% upright and centered on the circular path
          el.style.transform = `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px))`;
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="w-full pt-2 pb-16 sm:pb-24 md:pb-28 bg-white relative overflow-hidden flex flex-col items-center justify-center">
      <div
        className="relative flex items-center justify-center select-none -mt-4 sm:-mt-6"
        style={{
          width: `${geometry.rOuter * 2 + geometry.avatarSize + 48}px`,
          height: `${geometry.rOuter * 2 + geometry.avatarSize + 48}px`,
          maxWidth: "100%",
        }}
      >
        {/* Orbit Ring 3: Outer Path */}
        <div
          className="absolute rounded-full border border-neutral-300 pointer-events-none"
          style={{
            width: `${geometry.rOuter * 2}px`,
            height: `${geometry.rOuter * 2}px`,
          }}
        />

        {/* Orbit Ring 2: Middle Path */}
        <div
          className="absolute rounded-full border border-neutral-300 pointer-events-none"
          style={{
            width: `${geometry.rMiddle * 2}px`,
            height: `${geometry.rMiddle * 2}px`,
          }}
        />

        {/* Orbit Ring 1: Inner Path */}
        <div
          className="absolute rounded-full border border-neutral-300 pointer-events-none"
          style={{
            width: `${geometry.rInner * 2}px`,
            height: `${geometry.rInner * 2}px`,
          }}
        />

        {/* Center Growthic Logo (Clean, unobstructed in the center) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center select-none pointer-events-none">
          <img
            src="https://framerusercontent.com/images/YzBYLVWw8SPT9XLe3pyO3yXOU.png?width=7079&height=1534"
            alt="Growthic"
            style={{ height: `${geometry.logoHeight}px` }}
            className="w-auto object-contain select-none pointer-events-none"
            draggable={false}
          />
        </div>

        {/* Orbiting Profile Avatars (sit cleanly on path, remain upright) */}
        {ALL_ORBIT_MEMBERS.map(({ member, ring }) => {
          const isHovered = hoveredId === member.id;
          const currentRadius =
            ring === "inner"
              ? geometry.rInner
              : ring === "middle"
              ? geometry.rMiddle
              : geometry.rOuter;

          const initialRad = (member.initialAngle * Math.PI) / 180;
          const initialX = Math.cos(initialRad) * currentRadius;
          const initialY = Math.sin(initialRad) * currentRadius;

          return (
            <div
              key={member.id}
              ref={(el) => {
                if (el) nodeRefs.current.set(member.id, el);
                else nodeRefs.current.delete(member.id);
              }}
              className="absolute top-1/2 left-1/2 will-change-transform z-20 select-none"
              style={{
                width: `${geometry.avatarSize}px`,
                height: `${geometry.avatarSize}px`,
                transform: `translate(calc(-50% + ${initialX.toFixed(2)}px), calc(-50% + ${initialY.toFixed(2)}px))`,
              }}
              onMouseEnter={() => {
                setIsPaused(true);
                setHoveredId(member.id);
              }}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredId(null);
              }}
            >
              <div className="relative w-full h-full cursor-pointer group">
                {/* Circular Portrait Image sitting cleanly on the orbit track */}
                <div
                  className={`w-full h-full rounded-full overflow-hidden border-[3px] border-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] bg-neutral-100 transition-transform duration-200 ${
                    isHovered ? "scale-110" : "hover:scale-105"
                  }`}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                {/* Name Tooltip (always horizontal & upright above avatar) */}
                {isHovered && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-neutral-900/90 backdrop-blur-sm text-white text-[12px] font-medium rounded-md whitespace-nowrap shadow-lg pointer-events-none z-30">
                    {member.name}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
