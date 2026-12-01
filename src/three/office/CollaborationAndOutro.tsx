"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface CollaborationAndOutroProps {
  deviceTier?: DeviceTier;
  onSelectHotspot?: (hotspotId: string) => void;
}

export function CollaborationAndOutro({ deviceTier: _deviceTier, onSelectHotspot }: CollaborationAndOutroProps) {
  const contactBeaconRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (contactBeaconRef.current) {
      contactBeaconRef.current.rotation.y = t * 0.4;
      const pulse = 1.0 + Math.sin(t * 2.5) * 0.1;
      contactBeaconRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* =========================================================== */}
      {/* SCENE 11 — OUTDOOR TERRACE, OPEN SKY & CONTACT BEACON       */}
      {/* =========================================================== */}
      <group position={[0, 0, -82.0]}>
        {/* Open Air Stone Terrace Ground (Natural Light Travertine) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[26, 18]} />
          <meshStandardMaterial color="#F1F0E9" roughness={0.6} metalness={0.1} />
        </mesh>

        {/* Modern Terrace Architectural Pavilion Columns (Pure White) */}
        {[-7, -3.5, 3.5, 7].map((x) => (
          <group key={x} position={[x, 3.0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.28, 6.0, 24]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.1} />
            </mesh>
          </group>
        ))}

        {/* Central Luminous Contact Portal Beacon */}
        <group position={[0, 1.4, -4.0]} onClick={() => onSelectHotspot && onSelectHotspot("contact-terminal")}>
          {/* Base Plinth */}
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[1.4, 1.6, 0.4, 32]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
          </mesh>

          {/* Holographic Glowing Beacon Core (Teal) */}
          <mesh ref={contactBeaconRef} position={[0, 0.2, 0]}>
            <octahedronGeometry args={[0.65, 0]} />
            <meshStandardMaterial
              color="#218C83"
              wireframe
              emissive="#218C83"
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* Concentric Ground Light Rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.48, 0]}>
            <ringGeometry args={[1.8, 1.86, 48]} />
            <meshBasicMaterial color="#218C83" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.48, 0]}>
            <ringGeometry args={[2.4, 2.45, 48]} />
            <meshBasicMaterial color="#E99A57" transparent opacity={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
