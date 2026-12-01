"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ClipboardList,
  Code2,
  CheckCircle2,
  Rocket,
  Users,
  X,
  ArrowRight,
  Presentation,
} from "lucide-react";

const COLLABORATION_OPTIONS = [
  {
    id: "requirements",
    label: "Requirements Discussion",
    summary: "Aligning business goals, user workflows, and technical scope before writing code.",
  },
  {
    id: "consultation",
    label: "Technical Consultation",
    summary: "Evaluating system architecture, cloud infrastructure, AI integration, and hardware feasibility.",
  },
  {
    id: "planning",
    label: "Solution Planning",
    summary: "Breaking down deliverables into clear milestones, APIs, and UI/UX prototypes.",
  },
  {
    id: "strategy",
    label: "Project Strategy",
    summary: "Long-term scalability, security, and maintainability planning for production systems.",
  },
];

const LIFECYCLE_STAGES = [
  { num: "01", label: "Discover", icon: Search, desc: "Understand business goals and user needs." },
  { num: "02", label: "Plan", icon: ClipboardList, desc: "Define architecture, scope, and milestones." },
  { num: "03", label: "Build", icon: Code2, desc: "Develop software, AI, and embedded systems." },
  { num: "04", label: "Validate", icon: CheckCircle2, desc: "Test reliability, security, and performance." },
  { num: "05", label: "Deliver", icon: Rocket, desc: "Deploy, document, and support production." },
];

const PRESENTATION_TABS = [
  {
    id: "overview",
    label: "01. Project Overview",
    title: "Project Collaboration & Delivery",
    body: "Every SkillForge engagement begins with structured discovery to align engineering decisions with real business outcomes.",
  },
  {
    id: "requirements",
    label: "02. Requirements",
    title: "Structured Requirements",
    body: "We gather functional specifications, user journeys, and integration constraints into a clear, actionable engineering brief.",
  },
  {
    id: "architecture",
    label: "03. Architecture",
    title: "System Architecture",
    body: "Modular client applications (Web & Mobile) connected through secure API gateways to Auth, Business Logic, and Data layers.",
  },
  {
    id: "stack",
    label: "04. Technology Stack",
    title: "Modern Technology Stack",
    body: "Next.js, React, TypeScript, Python/FastAPI, PostgreSQL, Docker, and embedded C/C++ firmware tailored to each workload.",
  },
  {
    id: "timeline",
    label: "05. Timeline",
    title: "Phased Delivery Lifecycle",
    body: "DISCOVER → PLAN → DESIGN → BUILD → TEST → DELIVER — transparent sprint checkpoints at every stage.",
  },
  {
    id: "delivery",
    label: "06. Delivery",
    title: "Testing, Handover & Support",
    body: "Automated verification, clean documentation, production deployment, and ongoing engineering support.",
  },
];

interface MeetingPanelsProps {
  visible: boolean;
}

export function MeetingPanels({ visible }: MeetingPanelsProps) {
  const [selectedCollab, setSelectedCollab] = useState<(typeof COLLABORATION_OPTIONS)[0] | null>(null);
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeStage, setActiveStage] = useState("01");

  useEffect(() => {
    if (!visible) {
      setPresentationOpen(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "e") {
        setPresentationOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  return (
    <>
      {/* Left Side: PROJECT COLLABORATION */}
      {visible && (
        <aside
          aria-label="Project Collaboration"
          className="fixed left-5 sm:left-8 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col w-[290px] rounded-3xl border border-white/85 bg-white/85 p-5 shadow-[0_18px_40px_rgba(23,43,58,0.1)] backdrop-blur-xl text-[#172B3A]"
        >
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#2563EB]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              PROJECT COLLABORATION
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569] leading-relaxed font-medium">
            &ldquo;Ideas become clear plans through the right conversations.&rdquo;
          </p>

          <div className="mt-4 space-y-1.5">
            {COLLABORATION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedCollab(opt)}
                className="w-full flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left text-[11px] font-bold text-[#172B3A] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                <span>{opt.label}</span>
                <ArrowRight className="h-3 w-3 text-[#64748B]" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPresentationOpen(true)}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2 text-xs font-bold text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Presentation className="h-3.5 w-3.5" />
            <span>Open Presentation (Press E)</span>
          </button>
        </aside>
      )}

      {/* Right Side: Vertical PROJECT LIFECYCLE */}
      {visible && (
        <aside
          aria-label="Project Lifecycle"
          className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-2 w-[235px]"
        >
          {LIFECYCLE_STAGES.map((stg) => {
            const Icon = stg.icon;
            const isActive = activeStage === stg.num;
            return (
              <button
                key={stg.num}
                type="button"
                onClick={() => {
                  setActiveStage(stg.num);
                  setPresentationOpen(true);
                }}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left backdrop-blur-xl transition-all cursor-pointer ${
                  isActive
                    ? "border-[#2563EB] bg-white shadow-[0_12px_28px_rgba(37,99,235,0.16)]"
                    : "border-white/80 bg-white/82 shadow-sm hover:bg-white"
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold text-[#172B3A]">
                    {stg.num} {stg.label}
                  </div>
                  <div className="text-[9px] text-[#64748B] line-clamp-1">{stg.desc}</div>
                </div>
              </button>
            );
          })}
        </aside>
      )}

      {/* Collaboration Option Detail Modal */}
      {selectedCollab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl text-[#172B3A]">
            <button
              type="button"
              onClick={() => setSelectedCollab(null)}
              className="absolute right-5 top-5 rounded-full border border-[#E2E8F0] p-1.5 text-[#475569] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              PROJECT COLLABORATION
            </span>
            <h3 className="mt-2 text-xl font-black">{selectedCollab.label}</h3>
            <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
              {selectedCollab.summary}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCollab(null)}
                className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#475569] cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2 text-xs font-bold text-white"
              >
                <span>Schedule Discussion</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Presentation Mode Modal */}
      {presentationOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 sm:p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl rounded-3xl border border-white/80 bg-white p-6 sm:p-8 shadow-2xl text-[#172B3A]">
            <button
              type="button"
              onClick={() => setPresentationOpen(false)}
              className="absolute right-5 top-5 rounded-full border border-[#E2E8F0] p-2 text-[#475569] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563EB]">
              SKILLFORGE TECHNOLOGIES // PRESENTATION MODE
            </span>

            <div className="mt-4 flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-3">
              {PRESENTATION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#2563EB] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:text-[#172B3A]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {(() => {
              const current =
                PRESENTATION_TABS.find((t) => t.id === activeTab) || PRESENTATION_TABS[0];
              return (
                <div className="mt-6">
                  <h3 className="text-2xl font-black text-[#172B3A]">{current.title}</h3>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">{current.body}</p>
                </div>
              );
            })()}

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setPresentationOpen(false)}
                className="rounded-full bg-[#172B3A] px-5 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Return to Boardroom
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
