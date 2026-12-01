"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceVisual } from "./ServiceVisual";

export function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES[activeIdx];

  return (
    <section
      id="services"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 bg-[#F7F8F5] border-t border-[#E5E9E7]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
              Engineering Disciplines
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl lg:text-5xl">
              Technology That Solves Real Problems.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526B7A]">
              Five core digital engineering disciplines spanning full-stack software,
              applied AI pipelines, embedded firmware, IoT telemetry, and digital platforms.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
          >
            <span>Explore All 5 Disciplines</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Discipline Selector Tabs */}
        <div className="mt-12 flex overflow-x-auto pb-2 scrollbar-none gap-3 border-b border-[#E5E9E7]">
          {SERVICES.map((service, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative shrink-0 rounded-2xl px-5 py-3 text-sm font-medium transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-white text-[#172B3A] border border-[#218C83] shadow-md font-bold"
                    : "text-[#526B7A] hover:text-[#172B3A] hover:bg-white/60 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#218C83]">
                    {service.number}
                  </span>
                  <span>{service.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Discipline Showcase Canvas & Editorial Matrix */}
        <div className="mt-8 rounded-3xl border border-[#E5E9E7] bg-white p-8 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Visual 3D Canvas Showcase */}
            <div className="lg:col-span-6">
              <div className="space-y-4">
                <ServiceVisual type={activeService.visualType} active={true} />
                <div className="flex items-center justify-between text-xs text-[#526B7A] px-2 font-mono">
                  <span>DISCIPLINE // {activeService.visualType.toUpperCase()}</span>
                  <span className="text-[#218C83] font-bold">OPERATIONAL ARCHITECTURE</span>
                </div>
              </div>
            </div>

            {/* Content & Capabilities */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold tracking-widest text-[#218C83] px-2.5 py-1 rounded-md bg-[#218C83]/10 border border-[#218C83]/25">
                  {activeService.number}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#526B7A]">
                  {activeService.tagline}
                </span>
              </div>

              <h3 className="text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
                {activeService.title}
              </h3>

              <p className="text-base leading-relaxed text-[#526B7A]">
                {activeService.description}
              </p>

              <div className="rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#172B3A]">
                  Architecture Principles
                </p>
                <p className="mt-1.5 text-xs font-mono leading-relaxed text-[#526B7A]">
                  {activeService.architectureSummary}
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#172B3A]">
                  Verified Capabilities
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeService.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-sm text-[#172B3A]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#218C83]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href={`/services/${activeService.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C]"
                >
                  <span>Learn More About {activeService.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5E9E7] bg-white px-5 py-3 text-sm font-semibold text-[#172B3A] hover:border-[#218C83] transition-all shadow-sm"
                >
                  <span>Discuss Project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
