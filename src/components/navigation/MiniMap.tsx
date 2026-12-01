"use client";

import React from "react";

interface MiniMapProps {
  currentProgress: number;
}

export function MiniMap({ currentProgress }: MiniMapProps) {
  // Map scroll progress (0 -> 1) to actual campus Z-axis position (16 -> -74)
  // Normalized to SVG coordinates (y: 82 at plaza start -> 18 at terrace)
  const clamped = Math.max(0, Math.min(1, currentProgress));
  const charY = 82 - clamped * 64;

  return (
    <div
      aria-label="Campus Mini-Map"
      className="fixed bottom-16 left-5 z-30 hidden sm:flex flex-col items-center pointer-events-none"
    >
      <div className="relative h-24 w-24 rounded-full border-2 border-white/90 bg-white/80 shadow-[0_10px_28px_rgba(23,43,58,0.14)] backdrop-blur-md overflow-hidden ring-1 ring-[#38BDF8]/30">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {/* Campus Ground */}
          <rect width="100" height="100" fill="#F1F5F9" />

          {/* Left & Right Landscape Planters */}
          <rect x="26" y="56" width="12" height="34" rx="2" fill="#BBF7D0" />
          <rect x="62" y="56" width="12" height="34" rx="2" fill="#BBF7D0" />

          {/* Main Building Footprint */}
          <rect x="16" y="14" width="68" height="40" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Reception & Studio Interior Zones */}
          <rect x="34" y="18" width="32" height="34" rx="1.5" fill="#F8FAFC" />

          {/* Central Pedestrian Walkway */}
          <rect x="43" y="52" width="14" height="40" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />

          {/* Entrance Doorway Marker */}
          <line x1="41" y1="54" x2="59" y2="54" stroke="#2563EB" strokeWidth="2.5" />

          {/* Destination Marker (Terrace / Discovery) */}
          <circle cx="50" cy="18" r="3" fill="#7C3AED" />

          {/* Live Character Position & Direction Arrow */}
          <g transform={`translate(50, ${charY})`}>
            <circle r="6" fill="#0EA5E9" fillOpacity="0.22" />
            <polygon points="0,-5 4,4 0,2 -4,4" fill="#2563EB" />
          </g>
        </svg>

        {/* Compass N Indicator */}
        <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] font-bold text-[#475569]">
          N
        </span>
      </div>
    </div>
  );
}
