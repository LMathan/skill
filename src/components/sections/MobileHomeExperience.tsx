"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Code2,
  Cpu,
  Megaphone,
  Layers,
  Cloud,
  CheckCircle2,
  Sparkles,
  Compass,
  PenTool,
  Terminal,
  Rocket,
  Loader2,
} from "lucide-react";
import { useLoadingState } from "@/three/loading/loadingState";

interface MobileHomeExperienceProps {
  onRequest3D?: () => void;
}

const MOBILE_SERVICES = [
  {
    title: "Software Development",
    description:
      "Custom web applications, enterprise ERP/CRM platforms, SaaS products, and cross-platform mobile apps engineered for scale.",
    href: "/services/software-development",
    icon: Code2,
    accent: "bg-[#EFF6FF] text-[#155EEF]",
  },
  {
    title: "AI & Intelligent Automation",
    description:
      "Production machine learning, generative AI, custom AI agents, computer vision, and workflow automation.",
    href: "/services/ai-data-solutions",
    icon: Cpu,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
  },
  {
    title: "Digital Marketing",
    description:
      "Technical SEO, international search strategy, performance ads, and brand growth built for measurable ROI.",
    href: "/services/digital-marketing",
    icon: Megaphone,
    accent: "bg-[#FEF3C7] text-[#D97706]",
  },
  {
    title: "Embedded Systems & IoT",
    description:
      "ESP32 & STM32 firmware, industrial IoT telemetry, RFID/NFC integration, and custom hardware engineering.",
    href: "/services/embedded-systems",
    icon: Layers,
    accent: "bg-[#F3E8FF] text-[#7C3AED]",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "AWS & Azure architecture, Docker/Kubernetes, CI/CD automation, and zero-downtime cloud security.",
    href: "/services/cloud-infrastructure",
    icon: Cloud,
    accent: "bg-[#E0F2FE] text-[#0284C7]",
  },
] as const;

const MOBILE_PRODUCTS = [
  {
    name: "Active Pulse",
    tagline: "Connected Hardware & Companion Platform",
    description:
      "Real-time biometric and activity telemetry combining custom embedded hardware with a mobile companion experience.",
    href: "/products/active-pulse",
    image: "/products/ActivePulse/active-pulse-banner.jpg",
  },
  {
    name: "ExpenseMate",
    tagline: "Smart Finance & Group Settlement",
    description:
      "Personal finance management and group expense splitting designed for clarity across budgets and shared settlements.",
    href: "/products/expense-mate",
    image: "/products/ExpenseMate/expense-mate-banner.webp",
  },
  {
    name: "Mavio",
    tagline: "Campus & Transit Mobility Platform",
    description:
      "Live fleet tracking, route optimization, and smart campus transit operations in one unified platform.",
    href: "/products/mavio",
    image: "/products/mavio/mavio-banner.jpg",
  },
] as const;

const FEATURED_WORK = [
  {
    title: "AI-Powered Fleet Route Optimization",
    category: "AI & Logistics",
    description:
      "Intelligent dispatch and route optimization reducing transit delays and fuel overhead.",
    href: "/case-studies/ai-logistics",
  },
  {
    title: "Smart Grid IoT Telemetry",
    category: "Embedded & IoT",
    description:
      "Real-time sensor network monitoring and edge analytics for industrial power distribution.",
    href: "/case-studies/smart-grid-iot",
  },
  {
    title: "Virtual Staging & 3D Visualization",
    category: "Digital Product",
    description:
      "Interactive 3D property visualization and web platform for modern real estate teams.",
    href: "/case-studies/virtual-staging-realestate",
  },
] as const;

const WHY_SKILLFORGE = [
  "Engineering-first approach with clean, maintainable architecture",
  "Cross-domain expertise across software, AI, hardware, and cloud",
  "Custom-built solutions tailored to real business workflows",
  "End-to-end delivery from prototype to production scale",
  "Scalable, security-conscious systems built for global growth",
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Understand your goals, users, and technical constraints.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design",
    desc: "Architect intuitive interfaces, data models, and system flows.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Develop",
    desc: "Build with strict typing, automated testing, and modern stacks.",
    icon: Terminal,
  },
  {
    step: "04",
    title: "Deliver",
    desc: "Deploy, monitor, and scale with ongoing engineering support.",
    icon: Rocket,
  },
] as const;

export function MobileHomeExperience({ onRequest3D }: MobileHomeExperienceProps) {
  const loadingState = useLoadingState();
  const is3DLoading =
    loadingState.phase !== "IDLE" &&
    loadingState.phase !== "READY" &&
    loadingState.phase !== "ERROR";
  const is3DReady = loadingState.phase === "READY";
  return (
    <div className="lg:hidden flex flex-col bg-[#F8FAFF] text-[#111827] overflow-x-hidden">
      {/* 1. MOBILE HERO */}
      <section className="relative px-5 pt-6 pb-8 bg-white border-b border-[#E5EAF2]">
        <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-[#155EEF]">
          <span className="mr-1.5">/</span>
          YOUR ENGINEERING PARTNER
        </p>

        <h2 className="mt-3 text-[34px] sm:text-[42px] font-extrabold leading-[1.05] tracking-[-1.2px] text-[#111827]">
          We build what{" "}
          <span className="bg-gradient-to-r from-[#155EEF] via-[#2563EB] to-[#3978F6] bg-clip-text text-transparent">
            moves the world
          </span>{" "}
          forward.
        </h2>

        <p className="mt-3 text-[16px] leading-[1.55] text-[#475569]">
          Software, AI, connected hardware and digital products — engineered to solve real-world challenges.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <Link
            href="/services"
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#155EEF] text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(21,94,239,0.22)] active:scale-[0.99] transition-transform"
          >
            <span>Explore Our Solutions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/work"
            className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#DCE5F2] bg-white text-[15px] font-semibold text-[#111827]"
          >
            <span>View Our Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Optimized Mobile Hero Visual */}
        <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[#E5EAF2] shadow-sm">
          <Image
            src="/images/skillforge-campus-exterior.webp"
            alt="SkillForge Innovation Campus"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Optional 3D Campus Entry (Never auto-loads on mobile) */}
        {onRequest3D && (
          <div className="mt-4 rounded-[12px] border border-[#DCE5F2] bg-[#F8FAFF] p-3.5">
            <button
              type="button"
              onClick={onRequest3D}
              disabled={is3DLoading}
              className="flex w-full items-center justify-between text-left disabled:cursor-wait"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-semibold text-[#111827]">
                {is3DLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#155EEF]" />
                ) : (
                  <Box className="h-4 w-4 text-[#155EEF]" />
                )}
                <span>
                  {is3DReady
                    ? "Enter 3D Campus"
                    : is3DLoading
                    ? `Loading 3D Campus (${loadingState.progress}%)`
                    : "Optional: Launch 3D Campus"}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-[#155EEF]" />
            </button>
            {is3DLoading && (
              <div className="mt-2.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE5F2]">
                  <div
                    className="h-full rounded-full bg-[#155EEF] transition-all duration-300"
                    style={{ width: `${loadingState.progress}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[12px] text-[#64748B]">{loadingState.message}</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 2. WHAT CAN WE BUILD TOGETHER? (5 Services) */}
      <section className="px-5 py-10">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#155EEF]">
            Capabilities
          </p>
          <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#111827]">
            What Can We Build Together?
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {MOBILE_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.href}
                href={service.href}
                className="flex flex-col rounded-[16px] border border-[#DCE5F2] bg-white p-5 shadow-xs active:bg-[#F8FAFF] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] ${service.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#111827]">{service.title}</h3>
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#475569]">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#155EEF]">
                  <span>Explore Service</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUCTS SHOWCASE */}
      <section className="px-5 py-10 bg-white border-y border-[#E5EAF2]">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#155EEF]">
            Proprietary Products
          </p>
          <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#111827]">
            Built by SkillForge
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {MOBILE_PRODUCTS.map((product) => (
            <Link
              key={product.href}
              href={product.href}
              className="overflow-hidden rounded-[16px] border border-[#DCE5F2] bg-[#F8FAFF]"
            >
              <div className="relative aspect-[16/10] w-full bg-white p-3">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain object-center"
                />
              </div>
              <div className="p-5">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#155EEF]">
                  {product.tagline}
                </p>
                <h3 className="mt-1 text-[20px] font-bold text-[#111827]">{product.name}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#475569]">
                  {product.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#155EEF]">
                  <span>Explore {product.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED WORK */}
      <section className="px-5 py-10">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#155EEF]">
            Case Studies
          </p>
          <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#111827]">
            Featured Work
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {FEATURED_WORK.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              className="rounded-[16px] border border-[#DCE5F2] bg-white p-5"
            >
              <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 text-[12px] font-semibold text-[#155EEF]">
                {project.category}
              </span>
              <h3 className="mt-3 text-[18px] font-bold text-[#111827]">{project.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#475569]">
                {project.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#155EEF]">
                <span>View Project</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. WHY SKILLFORGE */}
      <section className="px-5 py-10 bg-white border-y border-[#E5EAF2]">
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#155EEF]" />
          <h2 className="text-[24px] font-extrabold tracking-tight text-[#111827]">
            Why SkillForge
          </h2>
        </div>

        <ul className="flex flex-col gap-3.5">
          {WHY_SKILLFORGE.map((point) => (
            <li key={point} className="flex items-start gap-3 text-[15px] text-[#334155]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#155EEF]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. HOW WE WORK */}
      <section className="px-5 py-10">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#155EEF]">
            Process
          </p>
          <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#111827]">
            How We Work
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-[14px] border border-[#DCE5F2] bg-white p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#155EEF]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#155EEF]">STEP {item.step}</p>
                  <h3 className="text-[17px] font-bold text-[#111827]">{item.title}</h3>
                  <p className="mt-1 text-[14px] text-[#475569]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="px-5 py-12 bg-[#155EEF] text-white text-center">
        <h2 className="text-[28px] font-extrabold leading-tight">
          Have an Idea? Let&apos;s Build It.
        </h2>
        <p className="mt-3 text-[15px] text-white/90">
          Tell us about your software, AI, IoT, or cloud project and our engineering team will get back to you.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[10px] bg-white text-[16px] font-semibold text-[#155EEF]"
        >
          <span>Discuss Your Project</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
