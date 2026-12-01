"use client";

import React from "react";
import Link from "next/link";
import {
  Code2,
  Cpu,
  CircuitBoard,
  Cog,
  Megaphone,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import type { ServiceItem } from "@/types";

export interface PlazaServiceConfig {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  visualType: ServiceItem["visualType"];
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  capabilities: string[];
  applications: string[];
}

export const PLAZA_SERVICES: PlazaServiceConfig[] = [
  {
    id: "software-development",
    num: "01",
    title: "SOFTWARE DEVELOPMENT",
    shortDesc: "Web applications, mobile applications, SaaS and custom software.",
    visualType: "modules",
    icon: Code2,
    gradient: "from-[#2563EB] to-[#06B6D4]",
    capabilities: [
      "Full-stack web applications (Next.js, React, TypeScript)",
      "Cross-platform & native mobile apps (iOS & Android)",
      "Multi-tenant SaaS platforms & cloud APIs",
      "Scalable database & microservice architecture",
    ],
    applications: [
      "Enterprise Operations Portals",
      "Customer-Facing SaaS Products",
      "Real-Time Analytics Dashboards",
    ],
  },
  {
    id: "ai-machine-learning",
    num: "02",
    title: "AI & MACHINE LEARNING",
    shortDesc: "Generative AI, computer vision, machine learning and intelligent solutions.",
    visualType: "neural",
    icon: Cpu,
    gradient: "from-[#6366F1] to-[#8B5CF6]",
    capabilities: [
      "Custom LLM & Generative AI assistants",
      "Computer vision & automated quality inspection",
      "RAG knowledge bases & enterprise search",
      "Predictive analytics & anomaly detection",
    ],
    applications: [
      "Intelligent Support Chatbots",
      "Document & Invoice Extraction",
      "Visual Defect Detection",
    ],
  },
  {
    id: "embedded-iot",
    num: "03",
    title: "EMBEDDED SYSTEMS & IoT",
    shortDesc: "Firmware, microcontrollers, connected devices and hardware prototyping.",
    visualType: "pcb",
    icon: CircuitBoard,
    gradient: "from-[#0EA5E9] to-[#2563EB]",
    capabilities: [
      "Bare-metal & RTOS firmware (C/C++, FreeRTOS)",
      "Custom PCB schematic & multi-layer layout",
      "BLE, Wi-Fi, LoRa & cellular IoT telemetry",
      "Rapid hardware prototyping & enclosure integration",
    ],
    applications: [
      "Smart Campus & Transit Sensors",
      "Industrial Telemetry Gateways",
      "Connected Consumer Devices",
    ],
  },
  {
    id: "automation-solutions",
    num: "04",
    title: "AUTOMATION SOLUTIONS",
    shortDesc: "Workflow automation, WhatsApp automation, CRM integration and system integration.",
    visualType: "iot",
    icon: Cog,
    gradient: "from-[#0284C7] to-[#06B6D4]",
    capabilities: [
      "End-to-end business workflow orchestration",
      "WhatsApp Business API & automated routing",
      "CRM, ERP & billing system synchronization",
      "Event-driven webhooks & scheduled pipelines",
    ],
    applications: [
      "Automated Lead & Support Routing",
      "Order-to-Cash Sync Pipelines",
      "Internal Operations Bots",
    ],
  },
  {
    id: "digital-marketing",
    num: "05",
    title: "DIGITAL MARKETING & CREATIVE",
    shortDesc: "Branding, SEO, social media and creative digital campaigns.",
    visualType: "platform",
    icon: Megaphone,
    gradient: "from-[#7C3AED] to-[#3B82F6]",
    capabilities: [
      "Brand identity systems & UI/UX direction",
      "Technical SEO & search architecture",
      "Social media strategy & content production",
      "Performance & conversion-focused campaigns",
    ],
    applications: [
      "Product Launch Campaigns",
      "B2B Brand Positioning",
      "Organic Search Growth",
    ],
  },
];

interface ServicePanelsProps {
  visible: boolean;
  selectedService: PlazaServiceConfig | null;
  onSelectService: (service: PlazaServiceConfig) => void;
  onCloseService: () => void;
}

export function ServicePanels({
  visible,
  selectedService,
  onSelectService,
  onCloseService,
}: ServicePanelsProps) {
  return (
    <>
      {/* 5 Floating Service Panels on Right Side of Exterior Plaza */}
      {visible && (
        <aside
          aria-label="SkillForge Core Services"
          className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-2.5 w-[275px]"
        >
          {PLAZA_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => onSelectService(srv)}
                className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/82 px-3.5 py-2.5 text-left shadow-[0_10px_28px_rgba(23,43,58,0.09)] backdrop-blur-xl transition-all duration-200 hover:-translate-x-1 hover:bg-white hover:border-[#38BDF8]/60 hover:shadow-[0_14px_32px_rgba(37,99,235,0.16)] cursor-pointer"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${srv.gradient} text-white shadow-sm transition-transform group-hover:scale-105`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[9px] font-bold text-[#2563EB]">
                      {srv.num}.
                    </span>
                    <span className="truncate text-[11px] font-extrabold tracking-tight text-[#172B3A]">
                      {srv.title}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[10px] text-[#64748B] group-hover:text-[#334155]">
                    {srv.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>
      )}

      {/* Detailed Service Modal with Rotating 3D Visual on Left */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl text-[#172B3A]">
            <button
              type="button"
              onClick={onCloseService}
              aria-label="Close service details"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 text-[#475569] hover:text-[#172B3A] hover:border-[#94A3B8] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left: Rotating 3D Visual */}
              <div className="md:col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#ECFEFF] p-6 border-b md:border-b-0 md:border-r border-[#E2E8F0]">
                <ServiceVisual type={selectedService.visualType} active={true} />
                <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                  {`SERVICE ${selectedService.num} // INTERACTIVE VIEW`}
                </span>
              </div>

              {/* Right: Service Information, Capabilities & CTA */}
              <div className="md:col-span-7 p-6 sm:p-8">
                <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                  SKILLFORGE CAPABILITY
                </span>
                <h2 className="mt-3 text-xl sm:text-2xl font-black tracking-tight text-[#172B3A]">
                  {selectedService.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {selectedService.shortDesc}
                </p>

                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                    Core Capabilities
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {selectedService.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs text-[#334155]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9] mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                    Practical Applications
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedService.applications.map((app) => (
                      <span
                        key={app}
                        className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#172B3A]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onCloseService}
                    className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#172B3A] cursor-pointer"
                  >
                    Back to Plaza
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Discuss a Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
