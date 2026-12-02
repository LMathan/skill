"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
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
}

export function VirtualOfficeScene({
  deviceTier,
  scrollProgressRef,
  onSelectHotspot,
  onSelectProduct,
  onSceneReady,
}: VirtualOfficeSceneProps) {
  const readyFiredRef = useRef(false);
  const frameCountRef = useRef(0);
  useFrame(() => {
    if (readyFiredRef.current) return;
    frameCountRef.current += 1;
    // Wait 8 rendered frames so WebGL shader compilation & GPU texture uploads
    // complete on low-end laptops before dismissing the preloader.
    if (frameCountRef.current >= 8) {
      readyFiredRef.current = true;
      onSceneReady?.();
    }
  });
  return (
    <group>
      {/* ------------------------------------------------------------- */}
      {/* GLOBAL ARCHITECTURAL DAYLIGHTING & SUN ILLUMINATION          */}
      {/* ------------------------------------------------------------- */}
      {/* Bright Natural Ambient Daylight */}
      <ambientLight color="#FFFFFF" intensity={1.2} />

      {/* Main Directional Sun Light (Warm White Daylight) */}
      <directionalLight
        position={[10, 22, 14]}
        intensity={1.65}
        color="#FFFDF7"
      />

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
      <BuildingExterior deviceTier={deviceTier} />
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
