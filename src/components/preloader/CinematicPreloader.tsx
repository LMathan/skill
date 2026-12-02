"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Code2,
  Cpu,
  CircuitBoard,
  Cog,
  Megaphone,
  Check,
  ArrowRight,
} from "lucide-react";
import { useProgress } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CinematicPreloaderProps {
  onEnter: () => void;
  isReady?: boolean;
}

const STAGES = [
  { id: "env", label: "Loading Environment", range: [0, 25] },
  { id: "assets", label: "Preparing 3D Assets", range: [25, 50] },
  { id: "character", label: "Initializing Character", range: [50, 75] },
  { id: "journey", label: "Preparing Your Journey", range: [75, 100] },
];

const SERVICES = [
  {
    id: "soft-dev",
    title: "Software\nDevelopment",
    shortTitle: "Software Development",
    icon: Code2,
    gradient: "from-[#6366F1] to-[#8B5CF6]",
    desktopPosition: "top-[18%] -left-4 md:-left-8 lg:-left-12",
  },
  {
    id: "ai-ml",
    title: "AI &\nMachine Learning",
    shortTitle: "AI & Machine Learning",
    icon: Cpu,
    gradient: "from-[#8B5CF6] to-[#A855F7]",
    desktopPosition: "top-[58%] -left-8 md:-left-14 lg:-left-20",
  },
  {
    id: "embedded",
    title: "Embedded\nSystems & IoT",
    shortTitle: "Embedded Systems & IoT",
    icon: CircuitBoard,
    gradient: "from-[#3B82F6] to-[#06B6D4]",
    desktopPosition: "top-[14%] -right-4 md:-right-8 lg:-right-12",
  },
  {
    id: "automation",
    title: "Automation\nSolutions",
    shortTitle: "Automation Solutions",
    icon: Cog,
    gradient: "from-[#2563EB] to-[#3B82F6]",
    desktopPosition: "top-[48%] -right-6 md:-right-12 lg:-right-16",
  },
  {
    id: "marketing",
    title: "Digital Marketing\n& Creative",
    shortTitle: "Digital Marketing & Creative",
    icon: Megaphone,
    gradient: "from-[#0EA5E9] to-[#3B82F6]",
    desktopPosition: "top-[78%] -right-8 md:-right-14 lg:-right-20",
  },
];

export function CinematicPreloader({ onEnter, isReady = true }: CinematicPreloaderProps) {
  const { progress: dreiProgress, active, loaded, total: _total } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(15);
  const [canEnter, setCanEnter] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const autoEnterTriggeredRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const handleEnterClick = useCallback(() => {
    if (autoEnterTriggeredRef.current) return;
    autoEnterTriggeredRef.current = true;
    setDismissed(true);
    setTimeout(() => {
      onEnter();
    }, 600);
  }, [onEnter]);

  const progressDataRef = useRef({ dreiProgress, active, loaded, isReady });
  progressDataRef.current = { dreiProgress, active, loaded, isReady };

  // Smoothly advance asset-loading progress from 15% to 100% over ~2.0s
  // while respecting real @react-three/drei useProgress when assets are actively loading
  useEffect(() => {
    const startTime = performance.now();
    const minDurationMs = reducedMotion ? 400 : 2000;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeProgress = Math.min(100, 15 + (elapsed / minDurationMs) * 85);
      const { dreiProgress: dp, active: act, loaded: ld, isReady: rdy } = progressDataRef.current;

      const realProgress = dp > 0 ? dp : 0;
      const assetsFinished = dp >= 100 && !act && ld > 0 && rdy;

      // Cap at 92% only if assets are actively loading and not yet finished
      const cap = assetsFinished ? 100 : 92;
      const target = Math.min(cap, Math.max(timeProgress, realProgress));
      const rounded = Math.round(target);

      setDisplayProgress((prev) => (rounded > prev ? rounded : prev));

      if (rounded >= 100 && assetsFinished) {
        setCanEnter(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  // Safety fallback: ensure loader never stalls indefinitely on very slow networks
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setCanEnter(true);
      setDisplayProgress(100);
    }, 20000);

    return () => clearTimeout(safetyTimer);
  }, []);

  // Auto-enter once all 3D elements are loaded and shaders have settled
  useEffect(() => {
    if (!canEnter) return;
    const t = setTimeout(() => {
      handleEnterClick();
    }, 750);
    return () => clearTimeout(t);
  }, [canEnter, handleEnterClick]);

  if (dismissed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#FAF9FF] transition-opacity duration-700 opacity-0"
      />
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SkillForge Virtual Office Loading Experience"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overflow-x-hidden bg-[#FAF9FF] px-4 py-6 sm:px-8 sm:py-8 text-[#172B3A] transition-opacity duration-600 select-none"
    >
      {/* ------------------------------------------------------------- */}
      {/* 0. AMBIENT BACKGROUND GLOW & DECORATIVE WAVES                 */}
      {/* ------------------------------------------------------------- */}
      {/* Top-Right Lavender / Purple Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-bl from-[#C084FC]/25 via-[#818CF8]/20 to-transparent blur-3xl"
      />
      {/* Bottom-Left Electric Blue / Indigo Wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-gradient-to-tr from-[#3B82F6]/25 via-[#6366F1]/20 to-transparent blur-3xl"
      />
      {/* Bottom-Right Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-tl from-[#06B6D4]/25 via-[#3B82F6]/15 to-transparent blur-3xl"
      />

      {/* Decorative Constellation Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-10 hidden lg:block opacity-30"
      >
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="h-1 w-1 rounded-full bg-[#6366F1]" />
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-12 hidden lg:block opacity-30"
      >
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="h-1 w-1 rounded-full bg-[#06B6D4]" />
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 1. TOP: ORIGINAL SKILLFORGE LOGO & EXPERIENCE HEADLINE         */}
      {/* ------------------------------------------------------------- */}
      <header className="relative z-10 flex flex-col items-center text-center">
        {/* Original uploaded logo with exact proportions & colors */}
        <div className="relative inline-flex items-center justify-center">
          <Image
            src="/logo/logo.png"
            alt="SkillForge Technologies"
            width={260}
            height={68}
            className="h-9 sm:h-11 w-auto object-contain"
            priority
          />
        </div>

        {/* Experience Title */}
        <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#172B3A]">
          Entering the{" "}
          <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
            SkillForge
          </span>{" "}
          Experience
        </h1>

        {/* Subtitle */}
        <p className="mt-1 text-xs sm:text-sm text-[#526B7A] font-medium max-w-md sm:max-w-xl mx-auto">
          A virtual journey through our people, technology and solutions
        </p>
      </header>

      {/* ------------------------------------------------------------- */}
      {/* 2. CENTERPIECE: 3D GLASS OFFICE BUILDING & 5 FLOATING PANELS */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 my-auto py-2 sm:py-6 flex items-center justify-center w-full max-w-4xl mx-auto">
        <div className="relative w-full max-w-2xl px-2 sm:px-6 flex items-center justify-center">
          {/* Subtle Animated Elliptical Orbit Ring with Traveling Light Particle */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox="0 0 600 320"
            fill="none"
          >
            <ellipse
              cx="300"
              cy="165"
              rx="275"
              ry="95"
              stroke="url(#orbit-glow)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className={reducedMotion ? "opacity-40" : "opacity-60 animate-pulse"}
            />
            {/* Traveling Light Beacon on Ellipse */}
            <circle cx="160" cy="85" r="4" fill="#38BDF8" className="filter drop-shadow-[0_0_8px_#38BDF8]" />
            <circle cx="440" cy="245" r="3.5" fill="#818CF8" className="filter drop-shadow-[0_0_8px_#818CF8]" />

            <defs>
              <linearGradient id="orbit-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#818CF8" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Premium 3D Glass Office Building Centerpiece */}
          <div className="relative z-10 w-full max-w-[500px] sm:max-w-[540px] aspect-[584/280] filter drop-shadow-[0_20px_35px_rgba(99,102,241,0.16)] transition-transform duration-700 hover:scale-[1.01]">
            <Image
              src="/images/loader-building-clean.png"
              alt="SkillForge Technologies Virtual Headquarters Building"
              fill
              sizes="(max-width: 640px) 92vw, 540px"
              className="object-contain"
              priority
            />
          </div>

          {/* 5 Minimal Floating Interface Panels around the Building (Desktop Positioning) */}
          <div className="hidden md:block">
            {SERVICES.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <div
                  key={srv.id}
                  style={{ animationDelay: `${idx * 150}ms` }}
                  className={`absolute z-20 ${srv.desktopPosition} flex items-center gap-2.5 rounded-2xl border border-white/90 bg-white/85 px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_10px_25px_rgba(23,43,58,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white animate-in fade-in zoom-in-90 ring-1 ring-black/5`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${srv.gradient} text-white shadow-sm`}
                  >
                    <IconComp className="h-4 w-4" />
                  </div>
                  <span className="text-left text-xs font-bold leading-tight text-[#172B3A] whitespace-pre-line">
                    {srv.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Floating Services Carousel / Grid */}
      <div className="md:hidden relative z-10 my-2 flex flex-wrap justify-center gap-2">
        {SERVICES.map((srv) => {
          const IconComp = srv.icon;
          return (
            <div
              key={srv.id}
              className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-2.5 py-1.5 shadow-sm backdrop-blur-sm"
            >
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${srv.gradient} text-white`}
              >
                <IconComp className="h-3 w-3" />
              </div>
              <span className="text-[11px] font-bold text-[#172B3A]">
                {srv.shortTitle}
              </span>
            </div>
          );
        })}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. BOTTOM: PROGRESS BAR, 4 STAGES, & ENTER BUTTON             */}
      {/* ------------------------------------------------------------- */}
      <footer className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* State Label or Ready Action */}
        <div className="mb-4 text-center">
          {canEnter ? (
            <div className="flex flex-col items-center gap-2 animate-in fade-in zoom-in-95 duration-400">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                YOUR EXPERIENCE IS READY
              </span>
              <button
                type="button"
                onClick={handleEnterClick}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#7C3AED] px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl hover:shadow-[#6366F1]/30 transition-all hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-[#6366F1]/15"
              >
                <span>ENTER SKILLFORGE</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#172B3A]">
                Preparing Your Experience...
              </h2>
            </div>
          )}
        </div>

        {/* Gradient Progress Bar & Live Percentage Counter */}
        <div className="w-full flex items-center gap-4">
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#EAE8F5]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] transition-all duration-300 shadow-[0_0_12px_rgba(59,130,246,0.5)]"
              style={{ width: `${displayProgress}%` }}
            />
          </div>
          <span className="font-mono text-xs sm:text-sm font-bold text-[#172B3A] shrink-0 w-12 text-right">
            {displayProgress}%
          </span>
        </div>

        {/* 4 Loading Stages Indicator matching Reference */}
        <div className="mt-6 w-full grid grid-cols-4 gap-2 text-center">
          {STAGES.map((stg) => {
            const isDone = displayProgress >= stg.range[1];
            const isActive = displayProgress >= stg.range[0] && displayProgress < stg.range[1];

            return (
              <div key={stg.id} className="flex flex-col items-center">
                {/* Step Circle Status Indicator */}
                <div className="relative mb-2 flex h-6 w-6 items-center justify-center">
                  {isDone ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-sm">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                  ) : isActive ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                    </div>
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-[#D1D5DB] bg-white" />
                  )}
                </div>

                {/* Stage Label */}
                <span
                  className={`text-[10px] sm:text-xs font-semibold leading-tight transition-colors ${
                    isActive
                      ? "text-[#6366F1] font-bold"
                      : isDone
                      ? "text-[#172B3A]"
                      : "text-[#94A3B8]"
                  }`}
                >
                  {stg.label}
                </span>
              </div>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
