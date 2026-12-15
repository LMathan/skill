"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinematicPreloader } from "@/components/preloader/CinematicPreloader";
import { VirtualOfficeHUD } from "@/components/navigation/VirtualOfficeHUD";
import type { TimeOfDay } from "@/three/utils/timeOfDay";
import { WebGLFallback } from "@/three/canvas/WebGLFallback";
import { VIRTUAL_OFFICE_SCENES, OfficeSceneConfig, OfficeHotspot } from "@/data/virtualOffice";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const PersistentStage = dynamic(
  () => import("@/three/canvas/PersistentStage"),
  {
    ssr: false,
    loading: () => <WebGLFallback />,
  }
);

export function HomeExperience() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [stageMounted, setStageMounted] = useState(false);
  const [exploreMode, setExploreMode] = useState(false);
  const [timeMode, setTimeMode] = useState<TimeOfDay | "auto">("auto");
  const [currentScene, setCurrentScene] = useState<OfficeSceneConfig>(VIRTUAL_OFFICE_SCENES[0]);
  const [activeHotspot, setActiveHotspot] = useState<OfficeHotspot | null>(null);
  const reducedMotion = useReducedMotion();

  // Register Service Worker for persistent 3D & static asset caching
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Non-fatal if SW registration fails in restricted environments
      });
    }
  }, []);

  // Mount the heavy 3D stage only on explicit user interaction (hover/click on 3D controls)
  // so initial page load, LCP, and Lighthouse/PageSpeed never hang on WebGL/SwiftShader compilation.

  // Protect against fast scroll / trackpad runaway flicks so all stations & narrative remain paced & visible
  useEffect(() => {
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let isWheeling = false;
    let animId: number;

    const onWheel = (e: WheelEvent) => {
      // Allow default scroll if an interactive modal or popup menu is active
      if (document.body.classList.contains("modal-open")) return;

      e.preventDefault();
      e.stopPropagation();
      isWheeling = true;

      // Cap aggressive trackpad/wheel flicks (even tighter in Development/Services zone)
      const inWorkspace = scrollProgressRef.current >= 0.25 && scrollProgressRef.current <= 0.78;
      const maxDelta = inWorkspace ? 10 : 20;
      const rawDelta = e.deltaY;
      const cappedDelta = Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), maxDelta);

      const maxScroll =
        (containerRef.current?.scrollHeight ||
          document.documentElement.scrollHeight) - window.innerHeight;
      targetScrollY = Math.max(
        0,
        Math.min(maxScroll, targetScrollY + cappedDelta)
      );
    };

    const smoothStep = () => {
      if (isWheeling) {
        const diff = targetScrollY - currentScrollY;
        if (Math.abs(diff) > 0.4) {
          // Hard-cap maximum scroll speed per frame so fast flicks never skip rooms or workstations
          const inWorkspace = scrollProgressRef.current >= 0.25 && scrollProgressRef.current <= 0.78;
          const maxStep = inWorkspace ? 8 : 18;
          const step = Math.sign(diff) * Math.min(Math.abs(diff) * 0.06, maxStep);
          currentScrollY += step;
          window.scrollTo(0, currentScrollY);
        } else {
          isWheeling = false;
        }
      } else {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
      }
      animId = requestAnimationFrame(smoothStep);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.body.classList.contains("modal-open")) return;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        isWheeling = true;
        const maxScroll =
          (containerRef.current?.scrollHeight ||
            document.documentElement.scrollHeight) - window.innerHeight;
        targetScrollY = Math.min(maxScroll, targetScrollY + 140);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        isWheeling = true;
        targetScrollY = Math.max(0, targetScrollY - 140);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        targetScrollY = currentScrollY;
        isWheeling = false;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    animId = requestAnimationFrame(smoothStep);

    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      cancelAnimationFrame(animId);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth physical scroll scrub driving the third-person character walkthrough
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;

          // Compute active scene from progress
          const p = self.progress;
          for (let i = VIRTUAL_OFFICE_SCENES.length - 1; i >= 0; i--) {
            const sc = VIRTUAL_OFFICE_SCENES[i];
            if (p >= sc.scrollStart - 0.02) {
              setCurrentScene(sc);
              break;
            }
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleJumpToScene = (sceneIndex: number) => {
    if (typeof window !== "undefined" && containerRef.current) {
      const totalHeight = containerRef.current.scrollHeight - window.innerHeight;
      const targetProgress = VIRTUAL_OFFICE_SCENES[sceneIndex].scrollStart;
      window.scrollTo({ top: totalHeight * targetProgress, behavior: "smooth" });
    }
  };

  const handleSelectHotspot = (hotspotId: string) => {
    for (const sc of VIRTUAL_OFFICE_SCENES) {
      const found = sc.hotspots?.find((h) => h.id === hotspotId);
      if (found) {
        setActiveHotspot(found);
        break;
      }
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-[1800vh]">
      {/* 1. Cinematic Preloader with Real Readiness Check */}
      {preloaderActive && (
        <CinematicPreloader
          isReady={sceneReady}
          onRequest3D={() => setStageMounted(true)}
          onEnter={() => setPreloaderActive(false)}
        />
      )}

      {/* Time-of-Day Tester Dropdown & Exit 3D Button (Desktop & Mobile) */}
      {!preloaderActive && (
        <>
          <div className="fixed top-20 right-4 sm:top-20 sm:right-6 z-50">
            <button
              type="button"
              onClick={() => {
                setExploreMode(false);
                setPreloaderActive(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 shadow-md backdrop-blur-md hover:bg-slate-50 cursor-pointer"
            >
              <span>Exit 3D</span>
            </button>
          </div>
          <div className="fixed top-24 left-6 z-40">
          <select
            aria-label="Test Time of Day"
            value={timeMode}
            onChange={(e) => {
              const nextMode = e.target.value as TimeOfDay | "auto";
              setSceneReady(false);
              setPreloaderActive(true);
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  setTimeMode(nextMode);
                });
              });
            }}
            className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md backdrop-blur-md cursor-pointer focus:outline-none"
          >
            <option value="auto">Time: Auto (System)</option>
            <option value="morning">Morning (Warm + Lights)</option>
            <option value="afternoon">Afternoon (Sunny)</option>
            <option value="evening">Evening (Sunset + Lights)</option>
            <option value="night">Night (Moon + Lights)</option>
          </select>
          </div>
        </>
      )}

      {/* 2. Persistent 3D Virtual Headquarters Scene & Camera (deferred until idle) */}
      {stageMounted && (
        <PersistentStage
          scrollProgressRef={scrollProgressRef}
          exploreMode={exploreMode}
          timeMode={timeMode}
          onExitExplore={() => setExploreMode(false)}
          onSceneReady={() => setSceneReady(true)}
          onSelectHotspot={handleSelectHotspot}
          onSelectProduct={(productId) => {
            if (productId === "contact-kiosk") {
              setActiveHotspot({
                id: "contact-kiosk",
                title: "Contact SkillForge",
                category: "contact",
                description: "Start a conversation or schedule a discovery call.",
                tags: [],
                position: [16.5, 1.0, -53.2],
              });
            } else if (productId === "expensemate") {
              router.push("/products/expense-mate");
            } else {
              router.push(`/products/${productId}`);
            }
          }}
        />
      )}

      {/* 3. Game-Style Interactive HUD (Discreet Logo, Progress Tracker, Narrative Subtitles, Controls) */}
      <VirtualOfficeHUD
        currentScene={currentScene}
        exploreMode={exploreMode}
        onToggleExplore={() => setExploreMode((prev) => !prev)}
        onJumpToScene={handleJumpToScene}
        activeHotspot={activeHotspot}
        onCloseHotspot={() => setActiveHotspot(null)}
        scrollProgressRef={scrollProgressRef}
      />
    </div>
  );
}
