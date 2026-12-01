"use client";

import React from "react";
import { Play } from "lucide-react";

interface StoryPanelProps {
  visible: boolean;
  onStartJourney: () => void;
}

export function StoryPanel({ visible, onStartJourney }: StoryPanelProps) {
  if (!visible) return null;

  return (
    <aside
      aria-label="Welcome to SkillForge Technologies"
      className="fixed bottom-24 left-3 right-3 md:bottom-auto md:right-auto md:left-8 md:top-1/2 md:-translate-y-1/2 z-30 md:w-[330px] rounded-2xl md:rounded-3xl border border-white/80 bg-white/88 p-4 md:p-6 shadow-[0_20px_45px_rgba(23,43,58,0.12)] backdrop-blur-xl text-[#172B3A] ring-1 ring-black/5 animate-in fade-in slide-in-from-left-4 duration-500"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2563EB]">
        WELCOME TO
      </p>
      <h1 className="mt-1.5 text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-[#172B3A]">
        SKILLFORGE{" "}
        <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#7C3AED] bg-clip-text text-transparent">
          TECHNOLOGIES
        </span>
      </h1>
      <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed font-medium">
        &ldquo;A virtual journey through our people, technology and solutions.&rdquo;
      </p>

      <button
        type="button"
        onClick={onStartJourney}
        className="mt-5 group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#6366F1] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,165,233,0.35)] hover:shadow-[0_10px_24px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
          <Play className="h-3 w-3 fill-current" />
        </span>
        <span>START THE JOURNEY</span>
      </button>
    </aside>
  );
}
