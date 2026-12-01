"use client";

import React from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

interface ExteriorHeroSectionProps {
  onEnterOffice: () => void;
  onExploreMode: () => void;
}

export function ExteriorHeroSection({
  onEnterOffice,
  onExploreMode,
}: ExteriorHeroSectionProps) {
  return (
    <section
      id="hero-exterior"
      aria-label="SkillForge Headquarters Exterior"
      className="relative z-10 flex min-h-screen flex-col justify-center px-6 pt-28 pb-16 lg:px-14 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="pointer-events-auto max-w-2xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-7 sm:p-10 shadow-xl backdrop-blur-md">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#218C83]/15 border border-[#218C83]/30">
              <Sparkles className="h-3.5 w-3.5 text-[#218C83]" />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
              VIRTUAL HEADQUARTERS // PERUNDURAI R&amp;D
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-5xl lg:text-[54px] leading-[1.08]">
            WE DON&apos;T JUST BUILD TECHNOLOGY.
            <br />
            <span className="brand-accent-text">WE BUILD WHAT&apos;S NEXT.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#526B7A] sm:text-lg">
            From software engineering to intelligent automation, we transform ambitious ideas into meaningful digital products.
          </p>

          {/* Interactive CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnterOffice}
              className="group inline-flex items-center gap-3 rounded-full bg-[#218C83] px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C] hover:scale-[1.02] cursor-pointer"
            >
              <span>ENTER SKILLFORGE</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onExploreMode}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E9E7] bg-white px-6 py-4 text-sm font-semibold text-[#172B3A] shadow-sm transition-colors hover:border-[#218C83] hover:text-[#218C83] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#218C83]" />
              <span>Free Explore (WASD)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#526B7A]">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-[#CBD5E1] p-1 bg-white/60">
          <span className="h-2 w-0.5 animate-bounce rounded-full bg-[#218C83]" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
          Scroll to enter headquarters
        </span>
      </div>
    </section>
  );
}
