import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Cpu, CircuitBoard, Layers, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SkillForge Technologies engineering services across Software Development, AI & Data Solutions, Embedded Systems, Automation & IoT, and Digital Solutions.",
};

const ICON_MAP = [Code2, Sparkles, CircuitBoard, Cpu, Layers];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0F172A]">
      {/* Modern Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#0F172A] pt-28 pb-20 px-6 lg:px-14 text-white">
        <div className="mx-auto max-w-[1320px] relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0EA5E9]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            Engineering Services
          </span>
          <h1 className="mt-5 text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.1]">
            Technology That Solves{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
              Real Problems.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            End-to-end engineering across scalable software platforms, applied AI, embedded firmware, IoT automation, and custom digital products.
          </p>
        </div>
      </section>

      {/* Modern Service Cards Grid */}
      <section className="py-16 lg:py-24 px-6 lg:px-14">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[idx % ICON_MAP.length];
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white shadow-md">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {service.number}
                    </span>
                  </div>

                  <h2 className="mt-6 text-xl font-extrabold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#2563EB]">
                  <span>Explore Discipline</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
