"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { loadingStateManager } from "@/three/loading/loadingState";
import { getAtmosphereConfigForMode, type TimeOfDay } from "@/three/utils/timeOfDay";
import { Environment, ContactShadows } from "@react-three/drei";
import { BuildingExterior } from "./BuildingExterior";
import { EntranceAndDoors } from "./EntranceAndDoors";
import { ReceptionLounge } from "./ReceptionLounge";
import { DepartmentWorkspaces } from "./DepartmentWorkspaces";
import { MediaProductionStudio } from "./MediaProductionStudio";
import { EmbeddedSystemsLab } from "./EmbeddedSystemsLab";
import { ProductShowroom } from "./ProductShowroom";
import { CollaborationAndOutro } from "./CollaborationAndOutro";
import { WalkingVisitor } from "@/three/character/WalkingVisitor";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface VirtualOfficeSceneProps {
  deviceTier: DeviceTier;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectHotspot?: (hotspotId: string) => void;
  onSelectProduct?: (productId: string) => void;
  onSceneReady?: () => void;
  timeMode?: TimeOfDay | "auto";
}

export function VirtualOfficeScene({
  deviceTier,
  scrollProgressRef,
  onSelectHotspot,
  onSelectProduct,
  onSceneReady,
  timeMode = "auto",
}: VirtualOfficeSceneProps) {
  const { gl, scene, camera } = useThree();
  const readyFiredRef = useRef(false);
  const frameCountRef = useRef(0);
  const compiledRef = useRef(false);

  useEffect(() => {
    readyFiredRef.current = false;
    frameCountRef.current = 0;
    compiledRef.current = false;

    loadingStateManager.setPhase("INITIALIZING", 65, "Initializing 3D scene...", {
      sceneObjectCount: scene.children.length,
    });

    const compileScene = async () => {
      try {
        loadingStateManager.setPhase("COMPILING", 80, "Compiling WebGL shaders...");
        const rendererWithCompileAsync = gl as THREE.WebGLRenderer & {
          compileAsync?: (s: THREE.Object3D, c: THREE.Camera) => Promise<unknown>;
        };
        if (typeof rendererWithCompileAsync.compileAsync === "function") {
          await rendererWithCompileAsync.compileAsync(scene, camera);
        } else {
          gl.compile(scene, camera);
        }
      } catch {
        // Fallback if compileAsync is unsupported on this GPU/driver
      } finally {
        compiledRef.current = true;
        loadingStateManager.setPhase("RENDERING", 92, "Rendering first frame...");
      }
    };

    void compileScene();
  }, [timeMode, gl, scene, camera]);

  useFrame(() => {
    if (readyFiredRef.current || !compiledRef.current) return;
    frameCountRef.current += 1;

    // Verify canvas has valid non-zero dimensions and scene has objects
    const hasCanvas = gl.domElement.width > 0 && gl.domElement.height > 0;
    const hasObjects = scene.children.length > 0;

    if (frameCountRef.current >= 3 && hasCanvas && hasObjects) {
      readyFiredRef.current = true;
      loadingStateManager.setPhase("READY", 100, "3D campus environment ready", {
        sceneObjectCount: scene.children.length,
        firstFrameRendered: true,
      });
      onSceneReady?.();
    }
  });
  const atmosphere = useMemo(() => getAtmosphereConfigForMode(timeMode), [timeMode]);
  const skyTextures = useTexture({
    morning: "/sky/morning.png",
    afternoon: "/sky/afternoon.png",
    evening: "/sky/evening.png",
    night: "/sky/night.png",
  });

  return (
    <group>
      {/* ------------------------------------------------------------- */}
      {/* GLOBAL REAL-TIME DAYLIGHTING / NIGHT ATMOSPHERE               */}
      {/* ------------------------------------------------------------- */}
      <ambientLight color={atmosphere.ambientColor} intensity={atmosphere.ambientIntensity} />

      {/* Main Directional Sun / Moon Light */}
      <directionalLight
        position={atmosphere.sunPosition}
        intensity={atmosphere.sunIntensity}
        color={atmosphere.sunColor}
      />

      {/* Real Sky Dome for Morning / Afternoon / Evening / Night */}
      <mesh>
        <sphereGeometry args={[95, 32, 32]} />
        <meshBasicMaterial
          map={skyTextures[atmosphere.mode]}
          side={THREE.BackSide}
          fog={false}
        />
      </mesh>

      {/* Visible Sun (Morning/Afternoon/Evening) or Moon (Night) in Sky */}
      <mesh position={atmosphere.celestialPosition}>
        <sphereGeometry args={[atmosphere.isNight ? 2.4 : 2.8, 24, 24]} />
        <meshBasicMaterial color={atmosphere.celestialColor} fog={false} />
      </mesh>
      {atmosphere.isNight && (
        <>
          <Stars radius={55} depth={30} count={1200} factor={3.5} saturation={0} fade speed={0.5} />
          <pointLight
            position={atmosphere.celestialPosition}
            intensity={1.4}
            distance={60}
            color="#CBD5E1"
          />
        </>
      )}

      {/* Interior Warm Illumination Boost during Morning / Evening / Night (2 lightweight lights) */}
      {atmosphere.lightsOn && (
        <>
          <pointLight position={[0, 3.6, -12]} intensity={2.0} distance={24} color="#FEF3C7" />
          <pointLight position={[0, 3.6, -42]} intensity={2.0} distance={24} color="#FEF3C7" />
        </>
      )}

      {/* Cool Sky Fill Light */}
      <directionalLight
        position={[-8, 14, -20]}
        intensity={0.65}
        color="#E0F2FE"
      />

      {/* Natural Daytime HDRI Environment for realistic glass reflections */}
      <Environment preset="city" environmentIntensity={0.65} />

      {/* Soft Ground Contact Shadows */}
      {deviceTier !== "mobile" && (
        <ContactShadows
          position={[0, 0.01, 4]}
          opacity={0.32}
          scale={36}
          blur={2.2}
          far={12}
          resolution={256}
          color="#172B3A"
        />
      )}

      {/* Walking Character traversing the building synchronized with scroll */}
      <WalkingVisitor
        scrollProgressRef={scrollProgressRef}
        deviceTier={deviceTier}
      />

      {/* Connected Virtual Headquarters Architecture */}
      {/* Full-Width Floor, Ceiling & Side Walls between Meeting Room & Product Showroom (z: -40 to -53) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, -46.5]}>
        <planeGeometry args={[18.0, 13.0]} />
        <meshStandardMaterial color="#F1F5F9" roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.3, -46.5]}>
        <planeGeometry args={[18.0, 13.0]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      <mesh position={[-9.0, 2.15, -52.5]}>
        <boxGeometry args={[0.2, 4.3, 25.0]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
      </mesh>
      <mesh position={[9.0, 2.15, -46.5]}>
        <boxGeometry args={[0.2, 4.3, 13.0]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
      </mesh>

      <BuildingExterior deviceTier={deviceTier} lightsOn={atmosphere.lightsOn} />
      <EntranceAndDoors scrollProgressRef={scrollProgressRef} />
      <ReceptionLounge
        deviceTier={deviceTier}
        onSelectHotspot={onSelectHotspot}
        scrollProgressRef={scrollProgressRef}
      />
      <DepartmentWorkspaces deviceTier={deviceTier} onSelectHotspot={onSelectHotspot} />
      <MediaProductionStudio onSelectHotspot={onSelectHotspot} />
      <EmbeddedSystemsLab onSelectHotspot={onSelectHotspot} />
      <ProductShowroom
        deviceTier={deviceTier}
        onSelectProduct={onSelectProduct}
        scrollProgressRef={scrollProgressRef}
      />
      <CollaborationAndOutro deviceTier={deviceTier} onSelectHotspot={onSelectHotspot} />
    </group>
  );
}
