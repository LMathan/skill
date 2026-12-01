"use client";

import React from "react";

interface ExploreModeProps {
  exploreMode: boolean;
  onToggleExplore: () => void;
}

export function ExploreMode({ exploreMode, onToggleExplore }: ExploreModeProps) {
  return (
    <div className="fixed bottom-16 right-5 z-30 hidden sm:flex items-center gap-3">
      <button
        type="button"
        onClick={onToggleExplore}
        className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2 shadow-[0_8px_24px_rgba(23,43,58,0.1)] backdrop-blur-md transition-all cursor-pointer ${
          exploreMode
            ? "border-[#0EA5E9] bg-[#EFF6FF]/95 text-[#0284C7]"
            : "border-white/80 bg-white/82 text-[#334155] hover:bg-white"
        }`}
        title={exploreMode ? "Exit Free Walk Mode" : "Enable WASD Free Walk Mode"}
      >
        {/* WASD Keycap Cluster */}
        <div className="flex flex-col items-center gap-0.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#172B3A] text-[8px] font-bold text-white">
            W
          </span>
          <div className="flex gap-0.5">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-[#172B3A] text-[8px] font-bold text-white">
              A
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded bg-[#172B3A] text-[8px] font-bold text-white">
              S
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded bg-[#172B3A] text-[8px] font-bold text-white">
              D
            </span>
          </div>
        </div>

        <div className="text-left">
          <div className="text-[11px] font-bold leading-tight text-[#172B3A]">
            {exploreMode ? "Exit Explore" : "Explore Mode"}
          </div>
          <div className="text-[9px] font-medium text-[#64748B]">
            {exploreMode ? "Click to return" : "(Optional)"}
          </div>
        </div>
      </button>
    </div>
  );
}
