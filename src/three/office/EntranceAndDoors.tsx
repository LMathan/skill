"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EntranceAndDoorsProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export function EntranceAndDoors({ scrollProgressRef }: EntranceAndDoorsProps) {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const sensorGlowRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const s = scrollProgressRef.current;

    // Physical door opening:
    // Exterior approach is s: 0.00 to 0.08 (z: 16 to 6.0)
    // Doors start gliding open at s = 0.06 (z ~ 5.5) and are fully open by s = 0.12 (z ~ 2.0)
    // Doors remain open while inside the building (s > 0.12)
    const openProgress = THREE.MathUtils.clamp((s - 0.06) / 0.07, 0, 1);
    // Smooth hermite ease
    const ease = openProgress * openProgress * (3 - 2 * openProgress);

    // Left door slides left to clear the walkway
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = -0.95 - ease * 1.55; // Moves from -0.95 to -2.50
    }

    // Right door slides right to clear the walkway
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = 0.95 + ease * 1.55; // Moves from +0.95 to +2.50
    }

    // Sensor status light glows bright teal when active
    if (sensorGlowRef.current) {
      sensorGlowRef.current.color.set(openProgress > 0.05 ? "#218C83" : "#526B7A");
    }
  });

  return (
    <group position={[0, 0, 0.22]}>
      {/* ----------------------------------------------------------- */}
      {/* ENTRANCE PORTAL FRAME (Anodized Architectural Silver)        */}
      {/* ----------------------------------------------------------- */}
      {/* Top Header Transom */}
      <mesh position={[0, 3.25, 0]}>
        <boxGeometry args={[4.2, 0.25, 0.16]} />
        <meshStandardMaterial color="#E5E9E7" roughness={0.3} metalness={0.65} />
      </mesh>

      {/* Luminous Motion Sensor Arch Accent Line */}
      <mesh position={[0, 3.12, 0.09]}>
        <boxGeometry args={[4.0, 0.02, 0.01]} />
        <meshBasicMaterial ref={sensorGlowRef} color="#218C83" />
      </mesh>

      {/* Left Frame Post */}
      <mesh position={[-2.05, 1.5, 0]}>
        <boxGeometry args={[0.2, 3.0, 0.16]} />
        <meshStandardMaterial color="#E5E9E7" roughness={0.3} metalness={0.65} />
      </mesh>

      {/* Right Frame Post */}
      <mesh position={[2.05, 1.5, 0]}>
        <boxGeometry args={[0.2, 3.0, 0.16]} />
        <meshStandardMaterial color="#E5E9E7" roughness={0.3} metalness={0.65} />
      </mesh>

      {/* Flush Ground Threshold Guide Rail */}
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[4.2, 0.02, 0.16]} />
        <meshStandardMaterial color="#D1D5DB" roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Overhead Motion Sensor Housing */}
      <group position={[0, 3.15, 0.1]}>
        <mesh>
          <boxGeometry args={[0.6, 0.1, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.025, 0.035]}>
          <boxGeometry args={[0.22, 0.025, 0.02]} />
          <meshBasicMaterial color="#218C83" />
        </mesh>
      </group>

      {/* ----------------------------------------------------------- */}
      {/* AUTOMATED SLIDING GLASS DOUBLE DOORS                        */}
      {/* ----------------------------------------------------------- */}
      {/* Left Sliding Door Panel */}
      <group ref={leftDoorRef} position={[-0.95, 1.45, 0]}>
        {/* Clear Architectural Glass Sheet */}
        <mesh>
          <boxGeometry args={[1.75, 2.85, 0.03]} />
          <meshStandardMaterial
            color="#EBF4F6"
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.55}
          />
        </mesh>
        {/* Silver Edge Bezel */}
        <mesh position={[-0.85, 0, 0]}>
          <boxGeometry args={[0.04, 2.85, 0.06]} />
          <meshStandardMaterial color="#D1D8DB" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0.85, 0, 0]}>
          <boxGeometry args={[0.04, 2.85, 0.06]} />
          <meshStandardMaterial color="#D1D8DB" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Architectural Door Handle Pull */}
        <mesh position={[0.7, 0, 0.04]}>
          <boxGeometry args={[0.03, 0.9, 0.04]} />
          <meshStandardMaterial color="#218C83" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* Right Sliding Door Panel */}
      <group ref={rightDoorRef} position={[0.95, 1.45, 0]}>
        {/* Clear Architectural Glass Sheet */}
        <mesh>
          <boxGeometry args={[1.75, 2.85, 0.04]} />
          <meshStandardMaterial
            color="#EBF4F6"
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.55}
          />
        </mesh>
        {/* Silver Edge Bezel */}
        <mesh position={[-0.85, 0, 0]}>
          <boxGeometry args={[0.04, 2.85, 0.06]} />
          <meshStandardMaterial color="#D1D8DB" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0.85, 0, 0]}>
          <boxGeometry args={[0.04, 2.85, 0.06]} />
          <meshStandardMaterial color="#D1D8DB" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Architectural Door Handle Pull */}
        <mesh position={[-0.7, 0, 0.04]}>
          <boxGeometry args={[0.03, 0.9, 0.04]} />
          <meshStandardMaterial color="#218C83" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
