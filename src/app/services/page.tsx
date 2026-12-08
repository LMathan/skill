import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Megaphone,
  CircuitBoard,
  Cloud,
  Layers,
  ShieldCheck,
  Zap,
  Compass,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { SERVICE_GALLERY } from "@/data/serviceGallery";
import { APPROACH_STEPS } from "@/data/company";

export const metadata: Metadata = {
  title: "Services | SkillForge Technologies",
  description:
    "Explore SkillForge Technologies engineering services across Software Development, Artificial Intelligence & Machine Learning, Digital Marketing & Branding, Embedded Systems & IoT, and Cloud Computing & IT Infrastructure.",
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "software-development": Code2,
  "ai-data-solutions": Cpu,
  "digital-marketing": Megaphone,
  "embedded-systems": CircuitBoard,
  "cloud-infrastructure": Cloud,
};

const WHY_CHOOSE = [
  {
    title: "Engineering-First Approach",
    desc: "Every solution is designed around clean architecture, maintainability, and measurable system reliability.",
    icon: Layers,
  },
  {
    title: "Cross-Domain Technical Expertise",
    desc: "Software, AI, embedded firmware, cloud infrastructure, and digital growth working as one cohesive team.",
    icon: Zap,
  },
  {
    title: "Custom-Built Solutions",
    desc: "No cookie-cutter templates—systems tailored to your exact operational workflows and business goals.",
    icon: Compass,
  },
  {
    title: "End-to-End Development",
    desc: "From initial discovery and hardware/software prototyping through production deployment and ongoing support.",
    icon: ShieldCheck,
  },
  {
    title: "Scalable Architecture",
    desc: "Built to handle growth cleanly—whether scaling SaaS tenants, IoT telemetry, or high-traffic web platforms.",
    icon: Cloud,
  },
];

export default function ServicesPage() {
  const s1 = SERVICES[0];
  const s2 = SERVICES[1];
  const s3 = SERVICES[2];
  const s4 = SERVICES[3];
  const s5 = SERVICES[4];

  const featuredWork = [
    SERVICE_GALLERY["software-development"][3],
    SERVICE_GALLERY["ai-data-solutions"][0],
    SERVICE_GALLERY["embedded-systems"][1],
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#151923]">
      {/* 1. LIGHT EDITORIAL HERO */}
      <section className="border-b border-[#E5E7EB] bg-[#FAFAF8] pt-28 pb-20 px-6 lg:px-14">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              ENGINEERING &amp; DIGITAL SOLUTIONS
            </p>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[#151923] leading-[1.1]">
              We Engineer Technology That Moves Businesses Forward.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#626B78]">
              From intelligent software platforms to AI-powered systems and connected hardware, we transform complex challenges into practical, scalable technology.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#151923] hover:border-[#2563EB]/40 hover:text-[#2563EB] transition-colors"
              >
                <span>Discuss a Project</span>
              </Link>
            </div>
          </div>

          {/* Right: Interconnected Engineering Capabilities Composition */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F2F4F7] p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 mb-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#626B78]">
                  SKILLFORGE // SYSTEM ARCHITECTURE
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2563EB]">
                  <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                  5 DIVISIONS
                </span>
              </div>
              <div className="space-y-2.5">
                {SERVICES.map((srv) => {
                  const Icon = SERVICE_ICONS[srv.slug] ?? Code2;
                  return (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 transition-all hover:border-[#2563EB]/50 hover:shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#EFF6FF] text-[#2563EB]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#151923]">{srv.title}</p>
                          <p className="font-mono text-[10px] text-[#626B78]">
                            {srv.capabilities.slice(0, 2).join(" • ")}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#626B78]">
                        {srv.number}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC EDITORIAL SERVICES SHOWCASE */}
      <section id="capabilities" className="py-20 lg:py-24 px-6 lg:px-14 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                CORE DISCIPLINES
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#151923]">
                Five Specialized Engineering Divisions
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#626B78]">
              Each discipline operates with dedicated specialists while sharing unified architecture and quality standards.
            </p>
          </div>

          {/* Row 1: Asymmetric 7 + 5 Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {[
              { service: s1, span: "lg:col-span-7", img: SERVICE_GALLERY["software-development"][3]?.src },
              { service: s2, span: "lg:col-span-5", img: SERVICE_GALLERY["ai-data-solutions"][0]?.src },
            ].map(({ service, span, img }) => {
              if (!service) return null;
              const Icon = SERVICE_ICONS[service.slug] ?? Code2;
              return (
                <div
                  key={service.slug}
                  className={`${span} flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-7 shadow-xs transition-all hover:border-[#2563EB]/40`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#626B78]">
                          {service.number} {"//"} DIVISION
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold text-[#151923]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#626B78]">
                      {service.description}
                    </p>

                    {img && (
                      <div className="mt-5 relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F2F4F7]">
                        <Image
                          src={img}
                          alt={service.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li key={cap} className="flex items-center gap-2 text-xs font-medium text-[#151923]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Row 2: 3-Column Editorial Row for Divisions 03, 04, 05 */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { service: s3, img: SERVICE_GALLERY["digital-marketing"][0]?.src },
              { service: s4, img: SERVICE_GALLERY["embedded-systems"][1]?.src },
              { service: s5, img: SERVICE_GALLERY["cloud-infrastructure"][0]?.src },
            ].map(({ service, img }) => {
              if (!service) return null;
              const Icon = SERVICE_ICONS[service.slug] ?? Code2;
              return (
                <div
                  key={service.slug}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all hover:border-[#2563EB]/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#626B78]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[#151923]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#626B78]">
                      {service.description}
                    </p>

                    {img && (
                      <div className="mt-4 relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F2F4F7]">
                        <Image
                          src={img}
                          alt={service.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <ul className="mt-4 space-y-1.5">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li key={cap} className="flex items-center gap-2 text-xs font-medium text-[#151923]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE SKILLFORGE */}
      <section className="border-y border-[#E5E7EB] bg-[#F2F4F7] py-20 px-6 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              WHY SKILLFORGE
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#151923]">
              Built for Technical Credibility &amp; Long-Term Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-xs"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#151923]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#626B78]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR ENGINEERING APPROACH */}
      <section className="py-20 px-6 lg:px-14 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              METHODOLOGY
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#151923]">
              Our Engineering Approach
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#E5E7EB] bg-white p-5"
              >
                <span className="font-mono text-xs font-bold text-[#2563EB]">{step.number}</span>
                <h3 className="mt-2 text-base font-bold text-[#151923]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#626B78]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK */}
      <section className="border-t border-[#E5E7EB] bg-[#F2F4F7] py-20 px-6 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                SELECTED WORK
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#151923]">
                Real Systems Across Software, AI &amp; Hardware
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredWork.map((item) => (
              <div
                key={item.src}
                className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/10] w-full bg-[#F2F4F7]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 border-t border-[#E5E7EB]">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#151923]">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="border-t border-[#E5E7EB] bg-[#FAFAF8] py-20 px-6 lg:px-14">
        <div className="mx-auto max-w-[960px] rounded-2xl border border-[#E5E7EB] bg-white p-8 sm:p-12 text-center shadow-xs">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            START A CONVERSATION
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-[#151923]">
            Have a Challenge Worth Solving?
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-[#626B78]">
            Share your requirements and our engineering leads will help architect the right software, AI, hardware, or cloud solution.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
            >
              <span>Let&apos;s Build Something Together</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
