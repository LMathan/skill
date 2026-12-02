"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Menu,
  Volume2,
  VolumeX,
  X,
  Mouse,
  ChevronDown,
  Building,
} from "lucide-react";
import { SkillForgeLogo } from "@/components/ui/Logo";
import { JourneyTracker } from "@/components/navigation/JourneyTracker";
import { StoryPanel } from "@/components/navigation/StoryPanel";
import {
  ServicePanels,
  PLAZA_SERVICES,
  PlazaServiceConfig,
} from "@/components/navigation/ServicePanels";
import { MiniMap } from "@/components/navigation/MiniMap";
import { ExploreMode } from "@/components/navigation/ExploreMode";
import { DiscoveryBar } from "@/components/navigation/DiscoveryBar";
import { ReceptionPanels } from "@/components/navigation/ReceptionPanels";
import { MeetingPanels } from "@/components/navigation/MeetingPanels";
import { ContactLoungeModal } from "@/components/navigation/ContactLoungeModal";
import {
  NARRATIVE_STORY_STEPS,
  NarrativeStoryStep,
  WORKSTATION_SERVICES,
  WorkstationService,
} from "@/three/character/visitorPath";
import { OfficeHotspot, OfficeSceneConfig } from "@/data/virtualOffice";

interface VirtualOfficeHUDProps {
  currentScene: OfficeSceneConfig;
  exploreMode: boolean;
  onToggleExplore: () => void;
  onJumpToScene: (sceneIndex: number) => void;
  activeHotspot: OfficeHotspot | null;
  onCloseHotspot: () => void;
  scrollProgressRef?: React.MutableRefObject<number>;
}

export function VirtualOfficeHUD({
  exploreMode,
  onToggleExplore,
  onJumpToScene,
  activeHotspot,
  onCloseHotspot,
  scrollProgressRef,
}: VirtualOfficeHUDProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [storyDismissed, setStoryDismissed] = useState(false);
  const [selectedService, setSelectedService] = useState<PlazaServiceConfig | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [pointerLocked, setPointerLocked] = useState(false);
  const lastReportedRef = useRef(0);

  useEffect(() => {
    const onLockChange = () => {
      setPointerLocked(Boolean(document.pointerLockElement));
    };
    document.addEventListener("pointerlockchange", onLockChange);
    return () => document.removeEventListener("pointerlockchange", onLockChange);
  }, []);
  const lastStateKeyRef = useRef("");

  useEffect(() => {
    let animId: number;
    const pollProgress = () => {
      if (scrollProgressRef) {
        const p = scrollProgressRef.current;
        // Determine whether stage, service, or narrative step changed
        const activeServiceId =
          WORKSTATION_SERVICES.find(
            (ws) => p >= ws.scrollRange[0] && p < ws.scrollRange[1]
          )?.id || "none";

        const activeStoryId =
          NARRATIVE_STORY_STEPS.find(
            (st) => p >= st.scrollRange[0] && p < st.scrollRange[1]
          )?.location || "none";

        const stateKey = `${activeServiceId}|${activeStoryId}`;

        // Only trigger React state update if key changed or progress moved meaningfully
        if (
          stateKey !== lastStateKeyRef.current ||
          Math.abs(p - lastReportedRef.current) >= 0.005
        ) {
          lastReportedRef.current = p;
          lastStateKeyRef.current = stateKey;
          setCurrentProgress(p);
        }
      }
      animId = requestAnimationFrame(pollProgress);
    };
    animId = requestAnimationFrame(pollProgress);
    return () => cancelAnimationFrame(animId);
  }, [scrollProgressRef]);

  // Find active narrative story subtitle
  const activeStory: NarrativeStoryStep =
    NARRATIVE_STORY_STEPS.find(
      (step) =>
        currentProgress >= step.scrollRange[0] &&
        currentProgress < step.scrollRange[1]
    ) || NARRATIVE_STORY_STEPS[0];

  // Find active workstation service during software studio inspection
  const activeService: WorkstationService | null =
    WORKSTATION_SERVICES.find(
      (ws) =>
        currentProgress >= ws.scrollRange[0] &&
        currentProgress < ws.scrollRange[1]
    ) || null;

  const isOnExteriorPlaza = currentProgress < 0.11;
  const isInReception = currentProgress >= 0.18 && currentProgress < 0.27;
  const isAtFooter = currentProgress >= 0.90;

  const handleStartJourney = () => {
    setStoryDismissed(true);
    onJumpToScene(1); // Smoothly walk toward the entrance
  };

  return (
    <>
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP-LEFT: DISCREET SKILLFORGE LOGO & 3D EXPERIENCE BADGE   */}
      {/* ------------------------------------------------------------- */}
      <div className="fixed top-4 left-5 z-40 flex items-center gap-2.5">
        <Link
          href="/"
          aria-label="SkillForge Technologies Home"
          className="flex items-center gap-2 rounded-2xl bg-white/90 border border-white/80 px-3.5 py-2 shadow-sm backdrop-blur-md transition-all hover:bg-white"
        >
          <SkillForgeLogo />
        </Link>
        <div className="hidden md:flex items-center gap-1.5 rounded-full bg-white/85 border border-white/80 px-3 py-1.5 text-[10px] font-mono font-bold text-[#475569] backdrop-blur-md shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#0EA5E9] animate-pulse" />
          <span>3D EXPERIENCE</span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. TOP-CENTER: 9-STAGE JOURNEY TRACKER                        */}
      {/* ------------------------------------------------------------- */}
      {!isAtFooter && (
        <JourneyTracker
          currentProgress={currentProgress}
          onJumpToScene={onJumpToScene}
        />
      )}

      {/* ------------------------------------------------------------- */}
      {/* 3. TOP-RIGHT: GAME CONTROLS & MENU CLUSTER                    */}
      {/* ------------------------------------------------------------- */}
      <div className="fixed top-5 right-6 z-40 flex items-center gap-2.5">
        {/* Sound Toggle */}
        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border bg-white/90 shadow-sm backdrop-blur-md transition-all cursor-pointer ${
            soundEnabled
              ? "border-[#218C83] text-[#218C83]"
              : "border-[#E5E9E7] text-[#526B7A] hover:text-[#172B3A]"
          }`}
          title={soundEnabled ? "Mute Ambient Sound" : "Enable Ambient Sound"}
          aria-label="Toggle sound"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {/* Global Contact Us Button */}
        <button
          type="button"
          onClick={() => setContactModalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition-all cursor-pointer"
          title="Contact SkillForge"
        >
          <span>Contact</span>
        </button>

        {/* Free Explore Mode Toggle */}
        <button
          type="button"
          onClick={onToggleExplore}
          className={`hidden sm:flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur-md transition-all cursor-pointer ${
            exploreMode
              ? "border-[#218C83] bg-[#218C83]/15 text-[#218C83]"
              : "border-[#E5E9E7] bg-white/90 text-[#526B7A] hover:border-[#218C83] hover:text-[#172B3A]"
          }`}
          title="Free exploration with keyboard WASD"
        >
          <Compass className="h-3.5 w-3.5 text-[#218C83]" />
          <span>{exploreMode ? "Exit Free Walk" : "Free Walk"}</span>
        </button>

        {/* Unobtrusive Game Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E9E7] bg-white/90 text-[#172B3A] shadow-sm backdrop-blur-md hover:border-[#218C83] hover:text-[#218C83] transition-all cursor-pointer"
          aria-label="Open game menu"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. UNOBTRUSIVE GAME MENU DRAWER OVERLAY                       */}
      {/* ------------------------------------------------------------- */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/30 backdrop-blur-sm p-4 sm:p-6">
          <div className="relative w-full max-w-sm rounded-3xl border border-[#E5E9E7] bg-white p-6 shadow-2xl text-[#172B3A]">
            <div className="flex items-center justify-between border-b border-[#E5E9E7] pb-4">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-[#218C83]" />
                <span className="font-bold text-sm">Headquarters Navigation</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-[#E5E9E7] p-1.5 text-[#526B7A] hover:text-[#172B3A] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct Project Inquiry CTA */}
            <div className="mt-4">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-between rounded-2xl bg-[#218C83] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#1A736C] transition-all"
              >
                <span>Discuss a Project / Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* All Pages Navigation */}
            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#526B7A] px-1 mb-2.5">
                Explore Pages
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "All Services", href: "/services" },
                  { label: "All Products", href: "/products" },
                  { label: "Active Pulse", href: "/products/active-pulse" },
                  { label: "ExpenseMate", href: "/products/expense-mate" },
                  { label: "MAVIO", href: "/products/mavio" },
                  { label: "Industries", href: "/industries" },
                  { label: "Technologies", href: "/technologies" },
                  { label: "Portfolio", href: "/portfolio" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Careers", href: "/careers" },
                  { label: "Blog", href: "/blog" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl bg-[#F7F8F5] px-3 py-2.5 text-center font-semibold text-[#172B3A] hover:bg-[#E5E9E7] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Static Subpages Quick Access */}
            <div className="mt-5 border-t border-[#E5E9E7] pt-4 grid grid-cols-2 gap-2 text-xs">
              <Link
                href="/services"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#F7F8F5] p-2.5 text-center font-medium text-[#172B3A] hover:bg-[#E5E9E7]"
              >
                All Services
              </Link>
              <Link
                href="/products"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#F7F8F5] p-2.5 text-center font-medium text-[#172B3A] hover:bg-[#E5E9E7]"
              >
                Products
              </Link>
              <Link
                href="/work"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#F7F8F5] p-2.5 text-center font-medium text-[#172B3A] hover:bg-[#E5E9E7]"
              >
                Work
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#F7F8F5] p-2.5 text-center font-medium text-[#172B3A] hover:bg-[#E5E9E7]"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Free Walk Mode Pointer Lock Hint */}
      {exploreMode && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 pointer-events-none rounded-full border border-[#38BDF8]/30 bg-[#0F172A]/85 px-4 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md whitespace-nowrap">
          {pointerLocked ? "Press ESC to exit Free Walk" : "Click the screen to lock"}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 5. WORKSTATION SIDE COMMAND BOX (Zooms to each workstation)   */}
      {/* ------------------------------------------------------------- */}
      {activeService && !exploreMode && (
        <aside
          aria-label="Service command card"
          className={`fixed bottom-3 left-3 right-3 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-40 md:w-[400px] md:max-w-md pointer-events-auto transition-all duration-500 ease-out ${
            activeService.deskSide === "left"
              ? "md:left-auto md:right-8"
              : "md:right-auto md:left-8"
          }`}
        >
          <div className="rounded-2xl md:rounded-3xl border border-[#2563EB]/30 bg-white/95 p-3.5 md:p-7 shadow-[0_20px_45px_rgba(37,99,235,0.12)] backdrop-blur-xl text-[#172B3A] ring-1 ring-black/5">
            {/* Header / Active Node Status */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 md:pb-3.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full animate-ping"
                  style={{ backgroundColor: activeService.color }}
                />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                  {"SERVICE " + activeService.number + " // R&D NODE"}
                </span>
              </div>
              <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#2563EB]">
                ACTIVE WORKSTATION
              </span>
            </div>

            {/* Service Title */}
            <h3 className="mt-2.5 md:mt-4 text-base md:text-2xl font-black text-[#172B3A] tracking-tight">
              {activeService.title}
            </h3>

            {/* Exact Tagline requested by user */}
            <p className="mt-1 md:mt-2 text-xs md:text-sm font-semibold text-[#2563EB] leading-snug line-clamp-2 md:line-clamp-none">
              {activeService.tagline}
            </p>

            {/* Detailed Description (Desktop only) */}
            <p className="hidden md:block mt-2.5 text-xs text-[#526B7A] leading-relaxed">
              {activeService.details}
            </p>

            {/* Tech Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeService.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E5E9E7] bg-[#F7F8F5] px-2.5 py-1 text-[10px] font-medium text-[#172B3A]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-5 pt-3.5 border-t border-[#E5E9E7] flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#526B7A]">
                INSPECTING WORKSTATION {activeService.number} OF 05
              </span>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2 text-xs font-bold text-white shadow-sm hover:shadow-md transition-all"
              >
                <span>Explore Stack</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 6. EXTERIOR PLAZA: LEFT STORY PANEL & RIGHT SERVICE PANELS    */}
      {/* ------------------------------------------------------------- */}
      <StoryPanel
        visible={isOnExteriorPlaza && !storyDismissed && !exploreMode}
        onStartJourney={handleStartJourney}
      />

      <ServicePanels
        visible={isOnExteriorPlaza && !exploreMode}
        selectedService={selectedService}
        onSelectService={(srv) => setSelectedService(srv)}
        onCloseService={() => setSelectedService(null)}
      />

      <ReceptionPanels
        visible={isInReception && !exploreMode}
        onJumpToScene={onJumpToScene}
        onOpenServices={() => setSelectedService(PLAZA_SERVICES[0])}
      />

      <MeetingPanels
        visible={currentProgress >= 0.53 && currentProgress < 0.61 && !exploreMode}
      />

      {/* Final Contact Lounge: Left Glassmorphic Contact Details Card + Quick Action */}
      {currentProgress >= 0.875 && !exploreMode && (
        <>
          <aside
            aria-label="Contact SkillForge"
            className="hidden md:block fixed left-6 top-1/2 -translate-y-1/2 z-30 w-[300px] rounded-2xl border border-white/85 bg-white/90 p-5 shadow-[0_18px_42px_rgba(15,23,42,0.12)] backdrop-blur-xl"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Connect With Us
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-[#172B3A]">
              Let&apos;s Build Together
            </h3>
            <div className="mt-4 space-y-2.5 text-xs">
              <a
                href="mailto:info@skillforgetechnology.app"
                className="block rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 transition-colors hover:border-[#2563EB]/40 hover:bg-blue-50/50"
              >
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Email Us
                </span>
                <span className="mt-0.5 block font-semibold text-[#172B3A]">
                  info@skillforgetechnology.app
                </span>
              </a>
              <a
                href="tel:+919345518760"
                className="block rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 transition-colors hover:border-[#2563EB]/40 hover:bg-blue-50/50"
              >
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Call Us
                </span>
                <span className="mt-0.5 block font-semibold text-[#172B3A]">
                  +91 93455 18760
                </span>
              </a>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Visit Our Office
                </span>
                <span className="mt-0.5 block font-semibold text-[#172B3A]">
                  Perundurai R&amp;D Hub, Tamil Nadu
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.3)] hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Book a Meeting</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </aside>

          <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-30 md:hidden">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-6 py-2.5 text-xs font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.35)] hover:scale-105 transition-all cursor-pointer"
            >
              <span>Open Contact &amp; Discovery Call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}

      {/* Digital Marketing & Media Studio Side Card (when standing outside Left Studio) */}
      {currentProgress >= 0.625 && currentProgress < 0.665 && !exploreMode && (
        <aside
          aria-label="Digital Marketing & Media Studio"
          className="fixed bottom-16 left-3 right-3 md:bottom-auto md:left-auto md:right-6 md:top-1/2 md:-translate-y-1/2 z-30 md:w-[320px] rounded-2xl border border-white/85 bg-white/90 p-4 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-xl"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB]">
            Digital Marketing & Media Studio
          </span>
          <h3 className="text-sm font-extrabold text-[#172B3A] mt-1">
            Creative & Video Production
          </h3>
          <p className="text-xs text-[#475569] mt-1 leading-relaxed">
            Chroma-key green screen, cinema camera rig, 3-point studio lighting, and dual-monitor video editing for brand campaigns and product storytelling.
          </p>
        </aside>
      )}

      {/* Embedded Systems Lab Side Card (when standing outside Right Lab) */}
      {currentProgress >= 0.675 && currentProgress < 0.715 && !exploreMode && (
        <aside
          aria-label="Embedded Systems Lab"
          className="fixed bottom-16 left-3 right-3 md:bottom-auto md:left-6 md:right-auto md:top-1/2 md:-translate-y-1/2 z-30 md:w-[320px] rounded-2xl border border-white/85 bg-white/90 p-4 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-xl"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#0EA5E9]">
            Embedded Systems Lab
          </span>
          <h3 className="text-sm font-extrabold text-[#172B3A] mt-1">
            Hardware & IoT Engineering
          </h3>
          <p className="text-xs text-[#475569] mt-1 leading-relaxed">
            ESD-safe electronics workbenches, PCB prototyping, soldering stations, digital oscilloscopes, and IoT sensor testing.
          </p>
        </aside>
      )}

      <ContactLoungeModal
        open={contactModalOpen || activeHotspot?.id === "contact-kiosk"}
        onClose={() => {
          setContactModalOpen(false);
          if (activeHotspot?.id === "contact-kiosk") {
            onCloseHotspot();
          }
        }}
      />

      {/* Software Studio Top-Left "Engineering in Action" Card */}
      {currentProgress >= 0.27 && currentProgress < 0.53 && !exploreMode && (
        <aside
          aria-label="Engineering in Action"
          className="fixed left-5 sm:left-8 top-24 z-30 hidden lg:flex items-start gap-3.5 w-[310px] rounded-2xl border border-white/85 bg-white/85 p-4 shadow-[0_12px_30px_rgba(23,43,58,0.1)] backdrop-blur-xl"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white font-mono text-xs font-bold shadow-sm">
            {"</>"}
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#172B3A]">
              Engineering <span className="text-[#2563EB]">in Action</span>
            </h3>
            <p className="mt-1 text-[11px] text-[#475569] leading-relaxed">
              Our engineering teams build scalable, reliable and user-centric digital solutions.
            </p>
          </div>
        </aside>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 7. BOTTOM-CENTER: SLEEK NARRATIVE SUBTITLE POPUP (Inside HQ)  */}
      {/* ------------------------------------------------------------- */}
      {!exploreMode && !activeService && !isOnExteriorPlaza && !isAtFooter && (currentProgress < 0.18 || currentProgress > 0.27) && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-30 w-[92vw] max-w-md px-2 pointer-events-none transition-all duration-300">
          <div className="rounded-2xl border border-[#E5E9E7] bg-white/95 px-4 py-2 sm:px-5 sm:py-2.5 shadow-[0_8px_20px_rgba(23,43,58,0.06)] backdrop-blur-md text-center ring-1 ring-black/5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#172B3A] px-2.5 py-0.5 mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9] animate-pulse" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                {activeStory.location}
              </span>
            </div>
            <h2 className="text-xs sm:text-sm font-bold text-[#172B3A] tracking-tight">
              {activeStory.headline}
            </h2>
            <p className="mt-0.5 text-[10px] sm:text-[11px] text-[#526B7A] font-medium leading-normal max-w-sm mx-auto line-clamp-2">
              {activeStory.subtext}
            </p>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 8. SCROLL TO WALK FORWARD INSTRUCTION                         */}
      {/* ------------------------------------------------------------- */}
      {currentProgress < 0.05 && !exploreMode && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 pointer-events-none">
          <div className="flex items-center gap-3 rounded-2xl border border-white/85 bg-white/88 px-4 py-2 shadow-[0_10px_28px_rgba(23,43,58,0.1)] backdrop-blur-md">
            <Mouse className="h-5 w-5 text-[#2563EB]" />
            <div className="text-left">
              <div className="text-xs font-extrabold tracking-tight text-[#172B3A]">
                <span className="text-[#0EA5E9]">SCROLL</span> TO WALK FORWARD
              </div>
              <div className="text-[10px] font-medium text-[#64748B]">
                Begin your journey and explore our world.
              </div>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 text-[#0EA5E9] animate-bounce" />
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 9. MINI-MAP, EXPLORE MODE & BOTTOM DISCOVERY BAR              */}
      {/* ------------------------------------------------------------- */}
      {!isAtFooter && (
        <>
          <MiniMap currentProgress={currentProgress} />
          <ExploreMode exploreMode={exploreMode} onToggleExplore={onToggleExplore} />
          <DiscoveryBar
            onJumpToScene={onJumpToScene}
            onOpenServices={() => setSelectedService(PLAZA_SERVICES[0])}
          />
        </>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 7. INTERACTIVE HOTSPOT MODAL                                  */}
      {/* ------------------------------------------------------------- */}
      {activeHotspot && activeHotspot.id !== "contact-kiosk" && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-[#E5E9E7] bg-white p-8 shadow-2xl text-[#26343B]">
            <button
              type="button"
              onClick={onCloseHotspot}
              className="absolute right-6 top-6 rounded-full border border-[#E5E9E7] p-2 text-[#526B7A] hover:text-[#172B3A] cursor-pointer"
              aria-label="Close hotspot modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#218C83]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#218C83]">
                {activeHotspot.category}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-bold text-[#172B3A]">
              {activeHotspot.title}
            </h3>

            <p className="mt-3 text-sm text-[#526B7A] leading-relaxed">
              {activeHotspot.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeHotspot.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-3 py-1 text-[11px] text-[#172B3A] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCloseHotspot}
                className="rounded-full border border-[#E5E9E7] px-5 py-2.5 text-xs font-semibold text-[#526B7A] hover:text-[#172B3A] cursor-pointer"
              >
                Close
              </button>
              {activeHotspot.link && (
                <Link
                  href={activeHotspot.link}
                  className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#1A736C] shadow-md"
                >
                  <span>Explore Detail Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
