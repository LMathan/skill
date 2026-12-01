"use client";

import React from "react";
import {
  MapPin,
  DoorOpen,
  UserCheck,
  Code2,
  Users,
  Package,
  Mail,
} from "lucide-react";

export const JOURNEY_STAGES = [
  { index: 0, num: "01", label: "Plaza", range: [0.0, 0.12], icon: MapPin },
  { index: 1, num: "02", label: "Entrance", range: [0.12, 0.18], icon: DoorOpen },
  { index: 2, num: "03", label: "Reception", range: [0.18, 0.27], icon: UserCheck },
  { index: 3, num: "04", label: "Development", range: [0.27, 0.53], icon: Code2 },
  { index: 4, num: "05", label: "Meeting", range: [0.53, 0.68], icon: Users },
  { index: 5, num: "06", label: "Products", range: [0.68, 0.85], icon: Package },
  { index: 6, num: "07", label: "Contact", range: [0.85, 1.0], icon: Mail },
];

interface JourneyTrackerProps {
  currentProgress: number;
  onJumpToScene: (sceneIndex: number) => void;
}

export function JourneyTracker({ currentProgress, onJumpToScene }: JourneyTrackerProps) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40 hidden xl:flex items-center gap-1.5 rounded-2xl bg-white/88 border border-white/80 px-3 py-1.5 shadow-[0_8px_28px_rgba(23,43,58,0.08)] backdrop-blur-md">
      {JOURNEY_STAGES.map((stg) => {
        const Icon = stg.icon;
        const isActive =
          currentProgress >= stg.range[0] && currentProgress < stg.range[1];
        const isPassed = currentProgress >= stg.range[1];

        return (
          <button
            key={stg.num}
            type="button"
            onClick={() => onJumpToScene(stg.index)}
            className={`group flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 transition-all cursor-pointer ${
              isActive
                ? "bg-gradient-to-b from-[#EFF6FF] to-[#ECFEFF] text-[#0284C7] ring-1 ring-[#38BDF8]/40"
                : isPassed
                ? "text-[#172B3A] hover:bg-[#F1F5F9]"
                : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172B3A]"
            }`}
          >
            <div className="flex items-center gap-1">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold transition-colors ${
                  isActive
                    ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-sm"
                    : isPassed
                    ? "bg-[#172B3A] text-white"
                    : "bg-[#E2E8F0] text-[#475569]"
                }`}
              >
                {isActive ? stg.num : <Icon className="h-2.5 w-2.5" />}
              </span>
            </div>
            <span className="text-[9px] font-semibold tracking-tight whitespace-nowrap">
              {stg.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
