"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

interface HeroSectionProps {
  onWatchStory?: () => void;
}

export function HeroSection({ onWatchStory }: HeroSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = () => {
    if (onWatchStory) {
      onWatchStory();
    } else {
      setModalOpen(true);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center px-6 lg:px-14 pointer-events-none">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="hero-content pointer-events-auto max-w-xl lg:max-w-2xl bg-white/95 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-[#E5E9E7] shadow-xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
            {COMPANY_INFO.category}
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#172B3A] leading-tight">
            Connecting Ideas. <br />
            <span className="text-[#218C83]">Engineering Solutions.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#526B7A]">
            {COMPANY_INFO.positioning}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#1A736C] transition-all"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E9E7] bg-white px-5 py-3.5 text-sm font-semibold text-[#172B3A] hover:border-[#218C83] transition-all cursor-pointer shadow-sm"
            >
              <Play className="h-4 w-4 fill-current text-[#218C83]" />
              <span>Watch Our Story</span>
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-6 pointer-events-auto"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-[#E5E9E7] bg-white p-8 text-[#172B3A] shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-5 top-5 rounded-full border border-[#E5E9E7] p-2 text-[#526B7A] hover:text-[#172B3A]"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-xl font-bold">SkillForge Technologies</h3>
            <p className="mt-2 text-sm text-[#526B7A]">
              Connecting Ideas. Engineering Solutions.
            </p>
            <p className="mt-4 text-xs text-[#526B7A] leading-relaxed">
              Explore our connected virtual headquarters and software engineering disciplines.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
