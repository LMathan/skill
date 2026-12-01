"use client";

import React from "react";
import { APPROACH_STEPS } from "@/data/company";

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 bg-[#F7F8F5] border-t border-[#E5E9E7]"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
            Engineering in Motion
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl lg:text-5xl">
            From Ideas to Engineered Solutions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#526B7A]">
            A disciplined four-stage engineering sequence that transforms operational
            requirements into assembled production systems.
          </p>
        </div>

        {/* 4 Stages Assembly Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-3xl border border-[#E5E9E7] bg-white p-8 transition-all duration-300 hover:border-[#218C83] hover:shadow-xl shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-widest text-[#218C83]">
                  STAGE // {step.number}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#218C83] transition-transform duration-300 group-hover:scale-150" />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#172B3A]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm font-bold text-[#172B3A]">
                {step.description}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#526B7A]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
