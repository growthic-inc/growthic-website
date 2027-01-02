"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChartDataPoint } from "@/lib/types";

export default function TrajectoryChart({
  data,
  title = "Performance Trajectory",
  subtitle = "Month-on-Month Growth Curve",
}: {
  data: ChartDataPoint[];
  title?: string;
  subtitle?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length < 2) return null;

  const width = 800;
  const height = 320;
  const paddingX = 60;
  const paddingY = 50;

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values) * 0.85;
  const maxVal = Math.max(...values) * 1.15;

  const points = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2);
    const y =
      height -
      paddingY -
      ((d.value - minVal) / (maxVal - minVal || 1)) * (height - paddingY * 2);
    return { x, y, ...d };
  });

  // Generate smooth SVG curve path (Catmull-Rom or Cubic Bezier)
  const pathD = points.reduce((acc, point, i, arr) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const prev = arr[i - 1];
    const cp1x = prev.x + (point.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (point.x - prev.x) / 2;
    const cp2y = point.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${point.x} ${point.y}`;
  }, "");

  // Area path for gradient fill under the line
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <div className="w-full bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h4 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
            {title}
          </h4>
          <p className="text-xs sm:text-sm text-neutral-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-brand animate-pulse" />
          <span className="text-xs font-semibold text-neutral-700 uppercase tracking-wider">
            Verified Trajectory Data
          </span>
        </div>
      </div>

      <div className="relative w-full aspect-[800/360] select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              {/* eslint-disable-next-line growthic/no-raw-hex -- SVG data-visualization chart stop */}
              <stop offset="0%" stopColor="#2E5EF0" stopOpacity="0.28" />
              {/* eslint-disable-next-line growthic/no-raw-hex -- SVG data-visualization chart stop */}
              <stop offset="100%" stopColor="#2E5EF0" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              {/* eslint-disable-next-line growthic/no-raw-hex -- SVG data-visualization chart stop */}
              <stop offset="0%" stopColor="#60a5fa" />
              {/* eslint-disable-next-line growthic/no-raw-hex -- SVG data-visualization chart stop */}
              <stop offset="50%" stopColor="#2E5EF0" />
              {/* eslint-disable-next-line growthic/no-raw-hex -- SVG data-visualization chart stop */}
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const y = height - paddingY - pct * (height - paddingY * 2);
            return (
              <line
                key={idx}
                x1={paddingX}
                y1={y}
                x2={width - paddingX}
                y2={y}
                // eslint-disable-next-line growthic/no-raw-hex -- SVG chart gridline stroke
                stroke="#f1f5f9"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Area Fill */}
          <motion.path
            d={areaD}
            fill="url(#chartGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* Smooth Line */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* Data Points and Milestones */}
          {points.map((p, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Milestone label badge above dot */}
                {p.label && (
                  <g>
                    <rect
                      x={p.x - 55}
                      y={p.y - 34}
                      width="110"
                      height="22"
                      rx="11"
                      // eslint-disable-next-line growthic/no-raw-hex -- SVG chart tooltip fill
                      fill="#0f172a"
                      className="shadow-md"
                    />
                    <text
                      x={p.x}
                      y={p.y - 20}
                      textAnchor="middle"
                      // eslint-disable-next-line growthic/no-raw-hex -- SVG chart tooltip text fill
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {p.label}
                    </text>
                  </g>
                )}

                {/* Outer ring */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? 8 : 5}
                  // eslint-disable-next-line growthic/no-raw-hex -- SVG chart marker fill
                  fill="#ffffff"
                  // eslint-disable-next-line growthic/no-raw-hex -- SVG chart marker stroke
                  stroke="#2E5EF0"
                  strokeWidth={isHovered ? 3.5 : 2.5}
                  className="transition-all duration-200"
                />

                {/* Month label along bottom */}
                <text
                  x={p.x}
                  y={height - paddingY + 22}
                  textAnchor="middle"
                  // eslint-disable-next-line growthic/no-raw-hex -- SVG chart axis label fill
                  fill="#64748b"
                  fontSize="11"
                  fontWeight="500"
                >
                  {p.month}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredIdx !== null && (
          <div
            className="absolute -top-3 transform -translate-x-1/2 -translate-y-full bg-neutral-900 text-white text-xs px-3 py-1.5 rounded-lg shadow-xl pointer-events-none z-30 flex items-center gap-2 whitespace-nowrap"
            style={{
              left: `${(points[hoveredIdx].x / width) * 100}%`,
              top: `${(points[hoveredIdx].y / height) * 100}%`,
            }}
          >
            <span className="font-semibold">{points[hoveredIdx].month}:</span>
            <span className="text-brand-soft font-bold">
              {points[hoveredIdx].value.toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
