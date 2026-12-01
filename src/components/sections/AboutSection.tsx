import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, MapPin, Terminal } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 bg-[#F1F0E9] border-t border-[#E5E9E7]"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Manifesto & Studio Identity */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#218C83]" />
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
                Engineering Philosophy
              </p>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-[#172B3A] sm:text-5xl">
              Engineering with Purpose.
            </h2>

            <p className="text-lg leading-relaxed text-[#172B3A] font-medium">
              {COMPANY_INFO.positioning}
            </p>

            <p className="text-base leading-relaxed text-[#526B7A]">
              We approach every engagement as a technical partnership—combining
              clean software architecture, applied AI pipelines, bare-metal firmware,
              and connected IoT hardware into dependable systems built for real-world constraints.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-[#E5E9E7] bg-white p-5 space-y-2 shadow-sm">
                <Terminal className="h-5 w-5 text-[#218C83]" />
                <p className="text-sm font-bold text-[#172B3A]">Architectural Discipline</p>
                <p className="text-xs text-[#526B7A] leading-relaxed">
                  Clean service boundaries, strict typing contracts, and automated verification.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E9E7] bg-white p-5 space-y-2 shadow-sm">
                <Cpu className="h-5 w-5 text-[#2563EB]" />
                <p className="text-sm font-bold text-[#172B3A]">Hardware-Software Co-Design</p>
                <p className="text-xs text-[#526B7A] leading-relaxed">
                  Direct integration across web applications, ML inferencing, and physical microcontrollers.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C]"
              >
                <span>About Our Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-2 text-xs text-[#526B7A] font-mono">
                <MapPin className="h-4 w-4 text-[#218C83]" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Hub Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E9E7] bg-white p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5E9E7] pb-4">
                <span className="font-mono text-xs font-bold text-[#218C83]">
                  STUDIO ARCHITECTURE
                </span>
                <span className="rounded-full bg-[#218C83]/15 px-2.5 py-0.5 text-[9px] font-bold text-[#218C83]">
                  VERIFIED
                </span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-[#172B3A]">Perundurai R&amp;D Hub</p>
                  <p className="text-[#526B7A] leading-relaxed">
                    Dedicated embedded hardware testing rigs, IoT telemetry brokers, and full-stack engineering suites.
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-bold text-[#172B3A]">Native Technical Craftsmanship</p>
                  <p className="text-[#526B7A] leading-relaxed">
                    All core 3D simulations, embedded protocols, and application engines are designed and developed natively.
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-bold text-[#172B3A]">Production Engineering Rigor</p>
                  <p className="text-[#526B7A] leading-relaxed">
                    Schema-validated boundaries, type-safety, and observable deployment pipelines.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-[#E5E9E7] bg-[#F7F8F5] p-4 text-center">
                <p className="font-mono text-[10px] font-bold text-[#218C83]">
                  OPERATIONAL HUB // TAMIL NADU, INDIA
                </p>
                <p className="mt-1 text-[11px] text-[#526B7A]">
                  Dedicated Physical Studio &amp; Hardware Lab
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
