"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Sparkles } from "lucide-react";
import { ContactSection } from "@/components/sections/ContactSection";

interface VirtualOfficeStoryOverlayProps {
  onSelectHotspot?: (hotspotId: string) => void;
}

export function VirtualOfficeStoryOverlay({ onSelectHotspot: _onSelectHotspot }: VirtualOfficeStoryOverlayProps) {
  return (
    <div className="relative z-10 pointer-events-none">
      {/* ------------------------------------------------------------- */}
      {/* SCENE 02: RECEPTION & CAPABILITIES                           */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center px-6 lg:px-14">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#218C83]">02 // WELCOME TO RECEPTION</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              EVERY GREAT IDEA <br />
              <span className="text-[#218C83]">STARTS WITH A CONVERSATION.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              We listen, understand your challenges, and turn your vision into a clear technology roadmap. Explore our engineering disciplines and live lab terminals.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Software Development", "AI & Machine Learning", "Embedded Systems", "Automation & IoT", "Digital Solutions", "Mobile Applications"].map((svc) => (
                <span key={svc} className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-3 py-1 text-xs font-medium text-[#172B3A]">
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 03: SOFTWARE DEVELOPMENT WORKSPACE                     */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center justify-end px-6 lg:px-14">
        <div className="mx-auto flex w-full max-w-[1400px] justify-end">
          <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <span className="font-mono text-xs font-bold text-[#218C83]">03 // SOFTWARE STUDIO</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              IDEAS BECOME REALITY <br />
              <span className="text-[#218C83]">THROUGH ENGINEERING.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              We design and develop reliable digital products, scalable applications, and software experiences built around real business needs.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">Web &amp; Cloud</p>
                <p className="text-[#526B7A] mt-0.5">Next.js, TypeScript, Microservices</p>
              </div>
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">Mobile Apps</p>
                <p className="text-[#526B7A] mt-0.5">iOS, Android, React Native</p>
              </div>
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">SaaS Platforms</p>
                <p className="text-[#526B7A] mt-0.5">Multi-tenant, Distributed APIs</p>
              </div>
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">UI/UX Systems</p>
                <p className="text-[#526B7A] mt-0.5">Fluid 60fps design systems</p>
              </div>
            </div>
            <div className="mt-6">
              <Link
                href="/services/software-development"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
              >
                <span>Explore Software Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 04: AI & MACHINE LEARNING LAB                          */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center px-6 lg:px-14">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <span className="font-mono text-xs font-bold text-[#218C83]">04 // AI &amp; MACHINE LEARNING</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              INTELLIGENCE THAT <br />
              <span className="text-[#218C83]">SOLVES REAL PROBLEMS.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              We develop intelligent solutions that help businesses automate decisions, understand data, and create better customer experiences without black-box fragility.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Computer Vision", "Machine Learning", "Data Analytics", "AI Integration", "Intelligent Automation"].map((cap) => (
                <span key={cap} className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-3 py-1 font-medium text-[#172B3A]">
                  {cap}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/services/ai-data-solutions"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 05: EMBEDDED SYSTEMS & HARDWARE LAB                    */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center justify-end px-6 lg:px-14">
        <div className="mx-auto flex w-full max-w-[1400px] justify-end">
          <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <span className="font-mono text-xs font-bold text-[#218C83]">05 // HARDWARE &amp; EMBEDDED</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              WHERE SOFTWARE MEETS <br />
              <span className="text-[#218C83]">THE PHYSICAL WORLD.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              We bring intelligent ideas into the real world through embedded engineering, connected devices, and hardware innovation tested on live lab benches.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">Firmware Development</p>
                <p className="text-[#526B7A] mt-0.5">Deterministic C/C++, FreeRTOS, Rust</p>
              </div>
              <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                <p className="font-bold text-[#172B3A]">PCB Prototyping</p>
                <p className="text-[#526B7A] mt-0.5">ESP32, STM32, Sensor arrays</p>
              </div>
            </div>
            <div className="mt-6">
              <Link
                href="/services/embedded-systems"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
              >
                <span>Explore Embedded Lab</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 06 & 07: DIGITAL SOLUTIONS & AUTOMATION               */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center px-6 lg:px-14">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <span className="font-mono text-xs font-bold text-[#E99A57]">06 // CREATIVE &amp; AUTOMATION</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              CREATING VISIBILITY. <br />
              <span className="text-[#218C83]">BUILDING CONNECTIONS.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              Great technology deserves to be discovered. From brand strategy to industrial WhatsApp and IoT automation, we connect devices, systems, and workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Brand Identity", "SEO Strategy", "WhatsApp Automation", "IoT Gateways", "System Integration"].map((item) => (
                <span key={item} className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-3 py-1 font-medium text-[#172B3A]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 08: PRODUCT SHOWROOM                                   */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center justify-center px-6 lg:px-14">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="pointer-events-auto mx-auto max-w-3xl rounded-3xl border border-[#E5E9E7] bg-white/95 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B] text-center">
            <span className="font-mono text-xs font-bold text-[#218C83]">08 // FLAGSHIP PRODUCTS</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#172B3A]">
              PRODUCT SHOWROOM
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm text-[#526B7A]">
              Authentic digital platforms and connected devices designed, developed, and maintained by SkillForge Technologies.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              {/* Active Pulse */}
              <Link
                href="/products/active-pulse"
                className="group rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] p-5 transition-all hover:border-[#218C83] hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#218C83]/15 text-[#218C83]">
                  <Cpu className="h-4 w-4" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#172B3A] group-hover:text-[#218C83] transition-colors">
                  Active Pulse
                </h3>
                <p className="mt-1 text-xs text-[#526B7A] leading-relaxed">
                  Smart workspace anti-idle device with companion tracking desktop application.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#218C83]">
                  Learn More →
                </span>
              </Link>

              {/* ExpenseMate */}
              <Link
                href="/products/expensemate"
                className="group rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] p-5 transition-all hover:border-[#218C83] hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#218C83]/15 text-[#218C83]">
                  <Layers className="h-4 w-4" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#172B3A] group-hover:text-[#218C83] transition-colors">
                  ExpenseMate
                </h3>
                <p className="mt-1 text-xs text-[#526B7A] leading-relaxed">
                  Personal finance and group expense reconciliation with multi-currency tracking.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#218C83]">
                  Learn More →
                </span>
              </Link>

              {/* MAVIO */}
              <Link
                href="/products/mavio"
                className="group rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] p-5 transition-all hover:border-[#218C83] hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#218C83]/15 text-[#218C83]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#172B3A] group-hover:text-[#218C83] transition-colors">
                  MAVIO
                </h3>
                <p className="mt-1 text-xs text-[#526B7A] leading-relaxed">
                  Campus transit and fleet operations system with real-time routing.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#218C83]">
                  Learn More →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 09 & 10: COLLABORATION & DELIVERY                      */}
      {/* ------------------------------------------------------------- */}
      <section className="flex min-h-[90vh] items-center px-6 lg:px-14">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="pointer-events-auto max-w-2xl rounded-3xl border border-[#E5E9E7] bg-white/92 p-8 sm:p-10 shadow-xl backdrop-blur-md text-[#26343B]">
            <span className="font-mono text-xs font-bold text-[#218C83]">09 // DELIVERY PROCESS</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
              FROM FIRST CONVERSATION <br />
              <span className="text-[#218C83]">TO FINAL DELIVERY.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
              We believe successful technology is measured by the real value it creates through our proven 6-stage lifecycle:
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              {[
                { num: "01", title: "Discover", desc: "Understand requirements" },
                { num: "02", title: "Plan", desc: "Define architecture" },
                { num: "03", title: "Design", desc: "UI/UX & schemas" },
                { num: "04", title: "Develop", desc: "Build & test cleanly" },
                { num: "05", title: "Deliver", desc: "Deploy & verify" },
                { num: "06", title: "Support", desc: "Refine & iterate" },
              ].map((step) => (
                <div key={step.num} className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3">
                  <span className="font-mono text-[10px] font-bold text-[#218C83]">{step.num}</span>
                  <p className="font-bold text-[#172B3A] mt-1">{step.title}</p>
                  <p className="text-[11px] text-[#526B7A] mt-0.5">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SCENE 11: OUTDOOR TERRACE & CONTACT PORTAL                   */}
      {/* ------------------------------------------------------------- */}
      <div className="pointer-events-auto">
        <ContactSection />
      </div>
    </div>
  );
}
