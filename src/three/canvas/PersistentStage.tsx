"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { VirtualOfficeScene } from "@/three/office/VirtualOfficeScene";
import { OfficeCameraRig } from "@/three/camera/OfficeCameraRig";
import { getAtmosphereConfigForMode, type TimeOfDay } from "@/three/utils/timeOfDay";
import { WebGLFallback } from "@/three/canvas/WebGLFallback";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { loadingStateManager } from "@/three/loading/loadingState";

interface PersistentStageProps {
  scrollProgressRef: React.MutableRefObject<number>;
  exploreMode?: boolean;
  onExitExplore?: () => void;
  onSelectHotspot?: (hotspotId: string) => void;
  onSelectProduct?: (productId: string) => void;
  onSceneReady?: () => void;
  timeMode?: TimeOfDay | "auto";
}

export default function PersistentStage({
  scrollProgressRef,
  exploreMode = false,
  onExitExplore,
  onSelectHotspot,
  onSelectProduct,
  onSceneReady,
  timeMode = "auto",
}: PersistentStageProps) {
  const webglSupported = useWebGLSupport();
  const deviceTier = useDeviceTier();
  const reducedMotion = useReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    loadingStateManager.setPhase("PREPARING", 5, "Checking WebGL & cached assets...");

    const manager = THREE.DefaultLoadingManager;
    const prevOnStart = manager.onStart;
    const prevOnProgress = manager.onProgress;
    const prevOnLoad = manager.onLoad;
    const prevOnError = manager.onError;

    manager.onStart = (url, itemsLoaded, itemsTotal) => {
      prevOnStart?.(url, itemsLoaded, itemsTotal);
      loadingStateManager.setPhase("DOWNLOADING", 10, "Downloading 3D campus assets...", {
        assetsLoaded: itemsLoaded,
        assetsTotal: itemsTotal,
      });
    };

    manager.onProgress = (url, itemsLoaded, itemsTotal) => {
      prevOnProgress?.(url, itemsLoaded, itemsTotal);
      const ratio = itemsTotal > 0 ? itemsLoaded / itemsTotal : 0;
      const pct = 10 + Math.round(ratio * 45); // 10% -> 55%
      loadingStateManager.setPhase(
        ratio < 0.7 ? "DOWNLOADING" : "DECODING",
        pct,
        ratio < 0.7
          ? `Loading campus assets (${itemsLoaded}/${itemsTotal})...`
          : "Decoding models & textures...",
        {
          assetsLoaded: itemsLoaded,
          assetsTotal: itemsTotal,
        }
      );
    };

    manager.onLoad = () => {
      prevOnLoad?.();
      loadingStateManager.setPhase("PARSING", 60, "Constructing 3D scene graph...");
    };

    manager.onError = (url) => {
      prevOnError?.(url);
      // Only log; individual non-critical assets shouldn't brick the whole experience
      if (process.env.NODE_ENV === "development") {
        console.warn("[SkillForge 3D] Asset failed to load:", url);
      }
    };

    return () => {
      manager.onStart = prevOnStart;
      manager.onProgress = prevOnProgress;
      manager.onLoad = prevOnLoad;
      manager.onError = prevOnError;
    };
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <div
      aria-hidden={!exploreMode}
      className={`fixed inset-0 z-0 bg-[#F7F8F5] ${
        exploreMode ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <Canvas
        frameloop={tabHidden ? "never" : "always"}
        dpr={deviceTier === "mobile" ? [1, 1.2] : [1, 1.35]}
        camera={{ position: [0, 2.2, 16], fov: 46, near: 0.1, far: 140 }}
        shadows={false}
        gl={{
          antialias: deviceTier !== "mobile",
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={[getAtmosphereConfigForMode(timeMode).skyColor]} />
        <fog attach="fog" args={[getAtmosphereConfigForMode(timeMode).fogColor, 18, 70]} />

        {/* Cinematic Camera Rig with Scroll & Explore Controls */}
        <OfficeCameraRig
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          deviceTier={deviceTier}
          reducedMotion={reducedMotion}
          exploreMode={exploreMode}
          onExitExplore={onExitExplore}
        />

        {/* Connected Virtual Headquarters Architecture in Light Theme */}
        <Suspense fallback={null}>
          <VirtualOfficeScene
            deviceTier={deviceTier}
            scrollProgressRef={scrollProgressRef}
            onSelectHotspot={onSelectHotspot}
            onSelectProduct={onSelectProduct}
            onSceneReady={onSceneReady}
            timeMode={timeMode}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
