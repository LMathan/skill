"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Layers,
  Users,
  Box,
  Sparkles,
  PlayCircle,
  X,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

interface ReceptionDiscoveryItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaAction: "services" | "about" | "work" | "tour";
}

const RECEPTION_DISCOVERY_ITEMS: ReceptionDiscoveryItem[] = [
  {
    id: "our-services",
    label: "OUR SERVICES",
    icon: Layers,
    title: "Engineering & Digital Capabilities",
    description:
      "SkillForge Technologies delivers end-to-end software, AI, embedded hardware, automation, and digital growth solutions.",
    highlights: [
      "Web, Mobile & SaaS Software Development",
      "Generative AI, Computer Vision & ML Pipelines",
      "Embedded Firmware, PCB & Connected IoT",
      "Business Workflow, WhatsApp & CRM Automation",
      "Digital Marketing, Branding & Technical SEO",
    ],
    ctaLabel: "Explore All Services",
    ctaAction: "services",
  },
  {
    id: "work-culture",
    label: "OUR WORK CULTURE",
    icon: Users,
    title: "Collaborative Engineering Culture",
    description:
      "We combine disciplined engineering practices with open cross-functional collaboration across software, AI, and hardware teams.",
    highlights: [
      "Direct communication between engineers and clients",
      "Clean architecture and maintainable codebases",
      "Continuous learning and hands-on prototyping",
    ],
    ctaLabel: "Meet Our Team",
    ctaAction: "about",
  },
  {
    id: "ongoing-projects",
    label: "ONGOING PROJECTS",
    icon: Box,
    title: "Active Platforms & Hardware",
    description:
      "Explore our proprietary product platforms and real-world engineering deployments across web, finance, and IoT.",
    highlights: [
      "Active Pulse — Connected hardware companion",
      "ExpenseMate — Modern financial operations platform",
      "MAVIO — Campus & transit IoT telemetry",
    ],
    ctaLabel: "View Real Projects",
    ctaAction: "work",
  },
  {
    id: "life-at-skillforge",
    label: "LIFE AT SKILLFORGE",
    icon: Sparkles,
    title: "Life at SkillForge",
    description:
      "A bright, focused campus environment designed for builders, researchers, and creative problem-solvers.",
    highlights: [
      "Dedicated software, AI, and hardware laboratories",
      "Open sprint reviews and architecture discussions",
      "Hands-on R&D from prototype to production",
    ],
    ctaLabel: "About SkillForge",
    ctaAction: "about",
  },
  {
    id: "quick-tour",
    label: "TAKE A QUICK TOUR",
    icon: PlayCircle,
    title: "Guided Campus Walkthrough",
    description:
      "Step through the glass corridor into our Software Studio, Executive Boardroom, and Hardware & Product Lab.",
    highlights: [
      "5 Specialized Engineering Workstations",
      "Executive Sprint & Architecture Boardroom",
      "Hardware & Product Showroom",
    ],
    ctaLabel: "Enter Software Studio",
    ctaAction: "tour",
  },
];

interface ReceptionPanelsProps {
  visible: boolean;
  onJumpToScene: (sceneIndex: number) => void;
  onOpenServices: () => void;
}

export function ReceptionPanels({
  visible,
  onJumpToScene,
  onOpenServices,
}: ReceptionPanelsProps) {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<ReceptionDiscoveryItem | null>(null);
  const [dialogueOpen, setDialogueOpen] = useState(false);

  // Press E to toggle receptionist welcome dialogue when in reception
  useEffect(() => {
    if (!visible) {
      setDialogueOpen(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "e") {
        setDialogueOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const handleCta = (action: ReceptionDiscoveryItem["ctaAction"]) => {
    setSelectedItem(null);
    if (action === "services") onOpenServices();
    else if (action === "about") router.push("/about");
    else if (action === "work") router.push("/work");
    else if (action === "tour") onJumpToScene(3);
  };

  return (
    <>
      {/* Left-Centre Reception Story Panel */}
      {visible && (
        <aside
          aria-label="Reception Story"
          className="fixed bottom-16 left-3 right-3 md:bottom-auto md:right-auto md:left-8 md:top-1/2 md:-translate-y-1/2 z-30 md:w-[300px] rounded-2xl md:rounded-3xl border border-white/80 bg-white/88 p-3.5 md:p-5 shadow-[0_18px_40px_rgba(23,43,58,0.1)] backdrop-blur-xl text-[#172B3A] ring-1 ring-black/5 animate-in fade-in slide-in-from-left-4 duration-500"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563EB]">
            RECEPTION
          </span>
          <p className="mt-2 text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
            &ldquo;Your journey starts here. Let us guide you through our people, workspaces and innovations.&rdquo;
          </p>

          <button
            type="button"
            onClick={() => setDialogueOpen(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold text-[#2563EB] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Talk to Receptionist (Press E)</span>
          </button>
        </aside>
      )}

      {/* Right-Side 5 Interactive Reception Discovery Panels */}
      {visible && (
        <aside
          aria-label="Reception Discovery"
          className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-2.5 w-[240px]"
        >
          {RECEPTION_DISCOVERY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/82 px-3.5 py-2.5 text-left shadow-[0_10px_24px_rgba(23,43,58,0.08)] backdrop-blur-xl transition-all duration-200 hover:-translate-x-1 hover:bg-white hover:border-[#38BDF8]/60 cursor-pointer"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-sm">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-extrabold tracking-tight text-[#172B3A]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </aside>
      )}

      {/* Reception Discovery Detail Side Panel */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-end bg-[#0F172A]/35 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white p-6 sm:p-8 shadow-2xl text-[#172B3A]">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close panel"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] text-[#475569] hover:text-[#172B3A] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              {selectedItem.label}
            </span>
            <h3 className="mt-2 text-xl font-black text-[#172B3A]">
              {selectedItem.title}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {selectedItem.description}
            </p>

            <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4">
              {selectedItem.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-[#334155]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#475569] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleCta(selectedItem.ctaAction)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-2 text-xs font-bold text-white shadow-md cursor-pointer"
              >
                <span>{selectedItem.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receptionist Welcome Dialogue (Press E or Click) */}
      {dialogueOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F172A]/35 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 bg-white p-6 shadow-2xl text-[#172B3A]">
            <button
              type="button"
              onClick={() => setDialogueOpen(false)}
              aria-label="Close dialogue"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] text-[#475569] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              RECEPTION CONCIERGE
            </span>
            <p className="mt-2 text-base font-bold text-[#172B3A]">
              &ldquo;Welcome to SkillForge Technologies. What would you like to explore?&rdquo;
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDialogueOpen(false);
                  onOpenServices();
                }}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-xs font-bold text-[#172B3A] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                Explore Our Services
              </button>
              <button
                type="button"
                onClick={() => {
                  setDialogueOpen(false);
                  router.push("/about");
                }}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-xs font-bold text-[#172B3A] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                Meet Our Team
              </button>
              <button
                type="button"
                onClick={() => {
                  setDialogueOpen(false);
                  onJumpToScene(3);
                }}
                className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3 py-3 text-xs font-bold text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Visit Our Workspaces
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
