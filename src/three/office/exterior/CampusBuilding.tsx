"use client";

import React from "react";
import { Text, useTexture } from "@react-three/drei";
import { getAtmosphereConfig } from "@/three/utils/timeOfDay";

export function CampusBuilding({ lightsOn: lightsOnProp }: { lightsOn?: boolean }) {
  const logoMarkTexture = useTexture("/logo/logo-mark.png");
  const lightsOn = lightsOnProp ?? getAtmosphereConfig().lightsOn;

  return (
    <group position={[0, 0, 0]}>
      {/* ----------------------------------------------------------- */}
      {/* 1. MULTI-STOREY ARCHITECTURAL STRUCTURE                     */}
      {/* ----------------------------------------------------------- */}
      {/* Second Storey Core Volume (White & Light Warm Grey Composite) */}
      <mesh position={[0, 6.8, -0.4]}>
        <boxGeometry args={[26, 4.4, 12]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.32} metalness={0.08} />
      </mesh>

      {/* Second Storey Recessed Glass Curtain Wall */}
      <mesh position={[-6.8, 6.6, 0.42]}>
        <boxGeometry args={[9.4, 3.0, 0.06]} />
        <meshPhysicalMaterial
          color="#DBEAFE"
          roughness={0.08}
          metalness={0.15}
          transmission={0.35}
          transparent
          opacity={0.78}
          reflectivity={0.9}
        />
      </mesh>
      <mesh position={[6.8, 6.6, 0.42]}>
        <boxGeometry args={[9.4, 3.0, 0.06]} />
        <meshPhysicalMaterial
          color="#DBEAFE"
          roughness={0.08}
          metalness={0.15}
          transmission={0.35}
          transparent
          opacity={0.78}
          reflectivity={0.9}
        />
      </mesh>

      {/* Roof Overhang & Architectural Fascia */}
      <mesh position={[0, 9.15, 0.3]}>
        <boxGeometry args={[27.2, 0.45, 13.2]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.25} />
      </mesh>
      <mesh position={[0, 9.42, 0.3]}>
        <boxGeometry args={[27.5, 0.12, 13.5]} />
        <meshStandardMaterial color="#94A3B8" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Ground Floor Left & Right Glass Curtain Walls (z = 0.45) */}
      <mesh position={[-6.8, 2.5, 0.45]}>
        <boxGeometry args={[9.6, 5.0, 0.05]} />
        <meshPhysicalMaterial
          color="#E0F2FE"
          roughness={0.08}
          metalness={0.15}
          transparent
          opacity={0.62}
          reflectivity={0.9}
        />
      </mesh>
      <mesh position={[6.8, 2.5, 0.45]}>
        <boxGeometry args={[9.6, 5.0, 0.05]} />
        <meshPhysicalMaterial
          color="#E0F2FE"
          roughness={0.08}
          metalness={0.15}
          transparent
          opacity={0.62}
          reflectivity={0.9}
        />
      </mesh>

      {/* Header Transom Glass Above Doorway (y = 3.2 to 5.0, x = -2.0 to 2.0) */}
      <mesh position={[0, 4.1, 0.45]}>
        <boxGeometry args={[4.0, 1.8, 0.05]} />
        <meshPhysicalMaterial
          color="#E0F2FE"
          roughness={0.08}
          metalness={0.15}
          transparent
          opacity={0.62}
          reflectivity={0.9}
        />
      </mesh>

      {/* Structural Architectural Columns (Left, Right, Flanking Entrance) */}
      {[-11.8, -7.2, -2.35, 2.35, 7.2, 11.8].map((x) => (
        <mesh key={x} position={[x, 4.5, 0.55]}>
          <boxGeometry args={[0.38, 9.0, 0.42]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} metalness={0.2} />
        </mesh>
      ))}

      {/* Vertical Anodized Aluminum Curtain Wall Mullions */}
      {[-10.2, -8.7, -5.7, -4.1, 4.1, 5.7, 8.7, 10.2].map((x) => (
        <mesh key={x} position={[x, 4.5, 0.49]}>
          <boxGeometry args={[0.07, 8.6, 0.08]} />
          <meshStandardMaterial color="#64748B" roughness={0.3} metalness={0.7} />
        </mesh>
      ))}

      {/* Horizontal Spandrel Beam & Mullions */}
      <mesh position={[0, 5.05, 0.52]}>
        <boxGeometry args={[26.2, 0.35, 0.25]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.3} metalness={0.4} />
      </mesh>
      {[1.5, 3.0, 6.6].map((y) => (
        <React.Fragment key={y}>
          <mesh position={[-6.8, y, 0.49]}>
            <boxGeometry args={[9.6, 0.06, 0.08]} />
            <meshStandardMaterial color="#64748B" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[6.8, y, 0.49]}>
            <boxGeometry args={[9.6, 0.06, 0.08]} />
            <meshStandardMaterial color="#64748B" roughness={0.3} metalness={0.7} />
          </mesh>
        </React.Fragment>
      ))}

      {/* ----------------------------------------------------------- */}
      {/* 2. CANTILEVERED ENTRANCE CANOPY & RECESSED DOWNLIGHTS       */}
      {/* ----------------------------------------------------------- */}
      <mesh position={[0, 3.85, 2.8]}>
        <boxGeometry args={[7.6, 0.28, 5.2]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.22} metalness={0.25} />
      </mesh>
      {/* Canopy Fascia Trim */}
      <mesh position={[0, 3.85, 5.41]}>
        <boxGeometry args={[7.64, 0.3, 0.06]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.25} metalness={0.6} />
      </mesh>

      {/* Under-Canopy Recessed Warm Downlights */}
      {[
        [-2.2, 3.69, 2.0],
        [0, 3.69, 2.0],
        [2.2, 3.69, 2.0],
        [-2.2, 3.69, 3.8],
        [0, 3.69, 3.8],
        [2.2, 3.69, 3.8],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 16]} />
          <meshBasicMaterial color="#FEF3C7" />
        </mesh>
      ))}

      {/* ----------------------------------------------------------- */}
      {/* 3. EXTERIOR COMPANY SIGNAGE & FLANKING CAMPUS BANNERS       */}
      {/* ----------------------------------------------------------- */}
      <group position={[0, 4.55, 0.68]}>
        <mesh>
          <boxGeometry args={[7.2, 0.92, 0.12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.38, 0.07]}>
          <boxGeometry args={[6.6, 0.04, 0.02]} />
          <meshBasicMaterial color="#2563EB" />
        </mesh>
        <Text
          position={[0, 0.08, 0.07]}
          fontSize={0.27}
          color="#172B3A"
          anchorX="center"
          anchorY="middle"
        >
          SKILLFORGE TECHNOLOGIES
        </Text>
        <Text
          position={[0, -0.18, 0.07]}
          fontSize={0.11}
          color="#2563EB"
          letterSpacing={0.18}
          anchorX="center"
          anchorY="middle"
        >
          ENGINEERING & INNOVATION CAMPUS
        </Text>
      </group>

      {/* Left & Right Vertical SkillForge Campus Banners */}
      {[-5.2, 5.2].map((x, idx) => (
        <group key={idx} position={[x, 0, 9.2]}>
          {/* Brushed Steel Flagpole */}
          <mesh position={[0, 2.6, 0]}>
            <cylinderGeometry args={[0.045, 0.055, 5.2, 12]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.25} metalness={0.8} />
          </mesh>
          {/* Banner Crossbar */}
          <mesh position={[idx === 0 ? 0.55 : -0.55, 4.9, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 1.1, 8]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.25} metalness={0.8} />
          </mesh>
          {/* Banner Fabric (Crisp White for Logo Legibility) */}
          <mesh position={[idx === 0 ? 0.55 : -0.55, 3.65, 0]}>
            <boxGeometry args={[1.05, 2.4, 0.02]} />
            <meshStandardMaterial
              color="#FFFFFF"
              roughness={0.55}
              metalness={0.05}
            />
          </mesh>
          {/* Electric Blue & Violet Bottom Accent Strip */}
          <mesh position={[idx === 0 ? 0.55 : -0.55, 2.58, 0.014]}>
            <planeGeometry args={[1.05, 0.24]} />
            <meshBasicMaterial color={idx === 0 ? "#2563EB" : "#7C3AED"} />
          </mesh>
          {/* Large SkillForge Ribbon Icon on Top */}
          <mesh position={[idx === 0 ? 0.55 : -0.55, 4.12, 0.015]}>
            <planeGeometry args={[0.68, 0.68]} />
            <meshBasicMaterial map={logoMarkTexture} transparent />
          </mesh>
          {/* Stacked Brand Text Below Icon */}
          <Text
            position={[idx === 0 ? 0.55 : -0.55, 3.52, 0.015]}
            fontSize={0.16}
            color="#172B3A"
            anchorX="center"
            anchorY="middle"
          >
            SkillForge
          </Text>
          <Text
            position={[idx === 0 ? 0.55 : -0.55, 3.32, 0.015]}
            fontSize={0.068}
            color="#2563EB"
            letterSpacing={0.18}
            anchorX="center"
            anchorY="middle"
          >
            TECHNOLOGIES
          </Text>
        </group>
      ))}

      {/* ----------------------------------------------------------- */}
      {/* 5. PLAZA COMPOUND WALLS, ENTRANCE GATE & REAL-TIME LIGHTS   */}
      {/* ----------------------------------------------------------- */}
      <group>
            {/* Left & Right Compound Walls (x = ±12.5, z = 2 to 18.2) */}
            {[-12.5, 12.5].map((wx) => (
              <group key={wx} position={[wx, 0, 10.1]}>
                {/* Main Perimeter Wall */}
                <mesh position={[0, 1.0, 0]}>
                  <boxGeometry args={[0.32, 2.0, 16.2]} />
                  <meshStandardMaterial color="#E2E8F0" roughness={0.65} />
                </mesh>
                {/* Top Dark Slate Coping */}
                <mesh position={[0, 2.04, 0]}>
                  <boxGeometry args={[0.42, 0.08, 16.3]} />
                  <meshStandardMaterial color="#334155" roughness={0.45} />
                </mesh>
                {/* Wall Pillars + Warm Glowing Lanterns */}
                {[-6.5, -1.5, 3.5, 8.0].map((pz) => (
                  <group key={pz} position={[0, 0, pz]}>
                    <mesh position={[0, 1.15, 0]}>
                      <boxGeometry args={[0.52, 2.3, 0.52]} />
                      <meshStandardMaterial color="#CBD5E1" roughness={0.55} />
                    </mesh>
                    <mesh position={[0, 2.42, 0]}>
                      <boxGeometry args={[0.3, 0.22, 0.3]} />
                      <meshStandardMaterial
                        color={lightsOn ? "#FEF3C7" : "#94A3B8"}
                        emissive={lightsOn ? "#FDE68A" : "#000000"}
                        emissiveIntensity={lightsOn ? 2.4 : 0}
                        toneMapped={false}
                      />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}

            {/* Front Compound Wall Wings & Main Entrance Gate (z = 18.2) */}
            {[-7.55, 7.55].map((gx) => (
              <group key={gx} position={[gx, 0, 18.2]}>
                <mesh position={[0, 1.0, 0]}>
                  <boxGeometry args={[9.9, 2.0, 0.32]} />
                  <meshStandardMaterial color="#E2E8F0" roughness={0.65} />
                </mesh>
                <mesh position={[0, 2.04, 0]}>
                  <boxGeometry args={[10.0, 0.08, 0.42]} />
                  <meshStandardMaterial color="#334155" roughness={0.45} />
                </mesh>
              </group>
            ))}

            {/* Main Entrance Gate Pillars (x = ±2.6, z = 18.2) */}
            {[-2.6, 2.6].map((px) => (
              <group key={px} position={[px, 0, 18.2]}>
                <mesh position={[0, 1.4, 0]}>
                  <boxGeometry args={[0.65, 2.8, 0.65]} />
                  <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.2} />
                </mesh>
                <mesh position={[0, 2.95, 0]}>
                  <sphereGeometry args={[0.2, 16, 16]} />
                  <meshStandardMaterial
                    color={lightsOn ? "#FEF3C7" : "#CBD5E1"}
                    emissive={lightsOn ? "#FDE68A" : "#000000"}
                    emissiveIntensity={lightsOn ? 2.6 : 0}
                    toneMapped={false}
                  />
                </mesh>
              </group>
            ))}

            {/* Single Lightweight Plaza Warm Glow Light */}
            {lightsOn && (
              <pointLight position={[0, 3.2, 10.0]} intensity={1.8} distance={22} color="#FDE68A" />
            )}
          </group>
    </group>
  );
}
