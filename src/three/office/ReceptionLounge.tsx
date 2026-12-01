"use client";

import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import { GlbProp } from "@/three/components/GlbProp";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface ReceptionLoungeProps {
  deviceTier?: DeviceTier;
  onSelectHotspot?: (hotspotId: string) => void;
  scrollProgressRef?: React.MutableRefObject<number>;
}

function FemaleReceptionist({
  inReception,
  onInteract,
  onSelectHotspot,
}: {
  inReception: boolean;
  onInteract?: () => void;
  onSelectHotspot?: (hotspotId: string) => void;
}) {
  const { scene: rawScene } = useGLTF("/models/Receptionist.glb");
  const { animations: idleAnimations } = useGLTF("/models/f_idle_neutral_01.glb");
  const { animations: talkAnimations } = useGLTF("/models/m_gestic_talk_neutral_01.glb");
  const clonedScene = useMemo(() => SkeletonUtils.clone(rawScene), [rawScene]);

  // Play idle when away, and m_gestic_talk_neutral_01.glb when visitor is interacting in reception
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  React.useEffect(() => {
    const clip = inReception
      ? talkAnimations?.[0] || idleAnimations?.[0]
      : idleAnimations?.[0];
    if (!clip) return;
    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;
    const action = mixer.clipAction(clip);
    action.reset().fadeIn(0.25).play();
    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
    };
  }, [clonedScene, idleAnimations, talkAnimations, inReception]);

  useFrame((_, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
  });

  return (
    <group
      position={[0, 0, -0.75]}
      rotation={[0, -0.22, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onInteract?.();
      }}
    >
      {/* Standing Receptionist.glb with f_idle_neutral_01.glb */}
      <primitive
        object={clonedScene}
        scale={[0.95, 0.95, 0.95]}
        position={[0, 0, 0]}
      />

      {/* Refined Dark Translucent Holographic Welcome Interface (Clear Above/Beside Visitor) */}
      {inReception && (
        <group position={[-1., 1.7, 0.45]} rotation={[0, -0.1, 0]}>
          <mesh>
            <boxGeometry args={[1.65, 1.05, 0.025]} />
            <meshPhysicalMaterial
              color="#0F172A"
              roughness={0.15}
              metalness={0.2}
              transparent
              opacity={0.78}
            />
          </mesh>
          {/* Subtle Cyan Top & Bottom Edge Accent */}
          <mesh position={[0, 0.52, 0.015]}>
            <boxGeometry args={[1.62, 0.015, 0.01]} />
            <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[0, -0.52, 0.015]}>
            <boxGeometry args={[1.62, 0.015, 0.01]} />
            <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.6} />
          </mesh>
          <Text
            position={[0, 0.36, 0.02]}
            fontSize={0.052}
            color="#38BDF8"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.14}
          >
            WELCOME TO SKILLFORGE TECHNOLOGIES
          </Text>
          {[
            { label: "→  Explore Our Services", y: 0.14, hotspot: "receptionist-welcome" },
            { label: "→  Meet Our Team", y: -0.08, hotspot: "receptionist-welcome" },
            { label: "→  Explore Our Departments", y: -0.3, hotspot: "software-dev" },
          ].map((item) => (
            <group key={item.label} position={[0, item.y, 0.02]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot?.(item.hotspot);
                }}
                onPointerOver={() => {
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "auto";
                }}
              >
                <planeGeometry args={[1.38, 0.16]} />
                <meshBasicMaterial color="#1E293B" transparent opacity={0.65} />
              </mesh>
              <Text
                position={[-0.6, 0, 0.01]}
                fontSize={0.062}
                color="#F8FAFC"
                anchorX="left"
                anchorY="middle"
              >
                {item.label}
              </Text>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

useGLTF.preload("/models/Receptionist.glb");

export function ReceptionLounge({
  deviceTier: _deviceTier,
  onSelectHotspot,
  scrollProgressRef,
}: ReceptionLoungeProps) {
  const [inReception, setInReception] = useState(false);
  const inReceptionRef = useRef(false);
  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const logoIconTexture = useTexture("/logo/logo-icon.png");

  // Subtle polished architectural marble-tile floor texture with veining
  const floorTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#F3F1ED";
    ctx.fillRect(0, 0, 512, 512);
    // Subtle marble veining
    ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.bezierCurveTo(150, 90, 320, 180, 512, 140);
    ctx.moveTo(80, 380);
    ctx.bezierCurveTo(220, 340, 360, 430, 512, 390);
    ctx.stroke();
    // Crisp tile grout lines
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 256, 256);
    ctx.strokeRect(256, 0, 256, 256);
    ctx.strokeRect(0, 256, 256, 256);
    ctx.strokeRect(256, 256, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 4);
    tex.anisotropy = 4;
    return tex;
  }, []);

  useFrame((_, delta) => {
    if (!scrollProgressRef) return;
    const s = scrollProgressRef.current;
    const active = s >= 0.19 && s <= 0.245;
    if (active !== inReceptionRef.current) {
      inReceptionRef.current = active;
      setInReception(active);
    }
    // Smooth automatic sliding glass doors as visitor approaches portal
    const doorOpen = s >= 0.22 && s <= 0.38;
    const targetOffset = doorOpen ? 1.45 : 0;
    const lerpFactor = Math.min(1, delta * 5);
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(
        leftDoorRef.current.position.x,
        -1.0 - targetOffset,
        lerpFactor
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(
        rightDoorRef.current.position.x,
        1.0 + targetOffset,
        lerpFactor
      );
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* ----------------------------------------------------------- */}
      {/* 1. ARCHITECTURE: MARBLE FLOOR, WOOD SLATS & CEILING         */}
      {/* ----------------------------------------------------------- */}
      {/* Polished Marble / Light Stone Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4.0]} receiveShadow>
        <planeGeometry args={[16.5, 9.0]} />
        <meshStandardMaterial
          map={floorTexture || undefined}
          color="#FAF8F5"
          roughness={0.22}
          metalness={0.1}
        />
      </mesh>

      {/* Premium Crimson Velvet Reception Walkway Runner Mat with Champagne Gold Trim */}
      <group position={[0, 0.006, -4.0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.1, 7.8]} />
          <meshStandardMaterial color="#7F1D1D" roughness={0.88} metalness={0.04} />
        </mesh>
        {/* Subtle Champagne Gold Side Trim */}
        <mesh position={[-1.06, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.04, 7.8]} />
          <meshStandardMaterial color="#D8BD88" roughness={0.35} metalness={0.65} />
        </mesh>
        <mesh position={[1.06, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.04, 7.8]} />
          <meshStandardMaterial color="#D8BD88" roughness={0.35} metalness={0.65} />
        </mesh>
      </group>

      <pointLight position={[3.2, 3.8, -4.4]} intensity={1.8} distance={9} color="#FEF3C7" />
      <pointLight position={[-4.5, 3.6, -4.2]} intensity={1.4} distance={8} color="#F8FAFC" />

      {/* Ceiling Slab with Recessed Architectural Coffer */}
      <mesh position={[0, 4.65, -4.0]}>
        <boxGeometry args={[16.5, 0.25, 9.0]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      {/* Recessed Coffer Perimeter Trim */}
      <mesh position={[0, 4.5, -4.0]}>
        <boxGeometry args={[12.8, 0.06, 5.8]} />
        <meshStandardMaterial color="#F1F5F9" roughness={0.35} />
      </mesh>
      {/* Indirect Neon-White Ceiling Cove Strip */}
      <mesh position={[0, 4.46, -4.0]}>
        <boxGeometry args={[12.2, 0.025, 5.2]} />
        <meshStandardMaterial
          color="#E0F2FE"
          emissive="#38BDF8"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>
      {/* Recessed Ceiling Downlights with Anodized Bezels */}
      {[
        [-4.0, 4.5, -2.5],
        [0, 4.5, -2.5],
        [4.0, 4.5, -2.5],
        [-4.0, 4.5, -5.5],
        [0, 4.5, -5.5],
        [4.0, 4.5, -5.5],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.18, 0.025, 20]} />
            <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0, -0.014, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.01, 20]} />
            <meshBasicMaterial color="#FEF3C7" />
          </mesh>
        </group>
      ))}

      {/* Left & Right Warm White Walls */}
      <mesh position={[-7.8, 2.3, -4.0]}>
        <boxGeometry args={[0.25, 4.6, 9.0]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.65} />
      </mesh>
      <mesh position={[7.8, 2.3, -4.0]}>
        <boxGeometry args={[0.25, 4.6, 9.0]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.65} />
      </mesh>

      {/* Natural Wooden Slat Accent Panels on Left & Right Walls */}
      {[-6.8, -6.2, -5.6, -5.0, -4.4, -3.8, -3.2, -2.6, -2.0, -1.4].map((zPos, i) => (
        <React.Fragment key={i}>
          <mesh position={[-7.62, 2.3, zPos]}>
            <boxGeometry args={[0.06, 4.4, 0.12]} />
            <meshStandardMaterial color="#B45309" roughness={0.65} />
          </mesh>
          <mesh position={[7.62, 2.3, zPos]}>
            <boxGeometry args={[0.06, 4.4, 0.12]} />
            <meshStandardMaterial color="#B45309" roughness={0.65} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Slim Architectural Glass Partition & Automatic Sliding Doors (z = -8.0) */}
      <mesh position={[-4.9, 2.3, -8.0]}>
        <boxGeometry args={[5.8, 4.6, 0.05]} />
        <meshPhysicalMaterial
          color="#E0F2FE"
          roughness={0.08}
          metalness={0.1}
          transparent
          opacity={0.4}
        />
      </mesh>
      <mesh position={[4.9, 2.3, -8.0]}>
        <boxGeometry args={[5.8, 4.6, 0.05]} />
        <meshPhysicalMaterial
          color="#E0F2FE"
          roughness={0.08}
          metalness={0.1}
          transparent
          opacity={0.4}
        />
      </mesh>
      {/* Automatic Sliding Glass Doors */}
      <mesh ref={leftDoorRef} position={[-1.0, 1.6, -8.02]}>
        <boxGeometry args={[1.96, 3.16, 0.04]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.06} metalness={0.12} transparent opacity={0.48} />
      </mesh>
      <mesh ref={rightDoorRef} position={[1.0, 1.6, -8.02]}>
        <boxGeometry args={[1.96, 3.16, 0.04]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.06} metalness={0.12} transparent opacity={0.48} />
      </mesh>
      {/* Slim Anodized Metal Doorway Frame + Motion Sensor Header */}
      <mesh position={[-2.02, 1.6, -8.0]}>
        <boxGeometry args={[0.07, 3.2, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.28} metalness={0.75} />
      </mesh>
      <mesh position={[2.02, 1.6, -8.0]}>
        <boxGeometry args={[0.07, 3.2, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.28} metalness={0.75} />
      </mesh>
      <mesh position={[0, 3.22, -8.0]}>
        <boxGeometry args={[4.12, 0.09, 0.12]} />
        <meshStandardMaterial color="#334155" roughness={0.28} metalness={0.75} />
      </mesh>
      {/* Motion Sensor & Subtle Cyan Accent */}
      <mesh position={[0, 3.22, -7.93]}>
        <boxGeometry args={[0.28, 0.035, 0.02]} />
        <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.7} />
      </mesh>

      {/* ----------------------------------------------------------- */}
      {/* 2. RECEPTION DESK & BRANDING WALL (RIGHT SIDE)              */}
      {/* ----------------------------------------------------------- */}
      {/* Architectural Feature Wall Behind Desk (Matte Charcoal #292D35, Walnut Slats #49372C, Champagne Gold #D8BD88) */}
      <group position={[5.0, 2.3, -5.6]} rotation={[0, -0.38, 0]}>
        {/* Outer Warm-White Architectural Surround */}
        <mesh receiveShadow>
          <boxGeometry args={[4.9, 4.2, 0.16]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
        </mesh>

        {/* Recessed Matte Charcoal Feature Wall Panel (#292D35) */}
        <mesh position={[0, 0.08, 0.06]} receiveShadow>
          <boxGeometry args={[4.45, 3.6, 0.08]} />
          <meshPhysicalMaterial color="#292D35" roughness={0.72} metalness={0.08} clearcoat={0.05} />
        </mesh>

        {/* Vertical Dark Warm Walnut Slats on Both Sides (#49372C) */}
        {[-2.08, -1.94, -1.8, 1.8, 1.94, 2.08].map((xPos, i) => (
          <mesh key={i} position={[xPos, 0.08, 0.115]} castShadow receiveShadow>
            <boxGeometry args={[0.075, 3.48, 0.04]} />
            <meshStandardMaterial color="#49372C" roughness={0.58} metalness={0.05} />
          </mesh>
        ))}

        {/* Brushed-Brass Architectural Separator Detailing (#D8BD88) */}
        <mesh position={[-1.68, 0.08, 0.11]}>
          <boxGeometry args={[0.022, 3.48, 0.025]} />
          <meshPhysicalMaterial color="#D8BD88" metalness={0.85} roughness={0.28} clearcoat={0.3} />
        </mesh>
        <mesh position={[1.68, 0.08, 0.11]}>
          <boxGeometry args={[0.022, 3.48, 0.025]} />
          <meshPhysicalMaterial color="#D8BD88" metalness={0.85} roughness={0.28} clearcoat={0.3} />
        </mesh>

        {/* Slightly Raised Central Logo Mounting Surface */}
        <mesh position={[0, 0.12, 0.105]} receiveShadow>
          <boxGeometry args={[3.2, 2.3, 0.025]} />
          <meshPhysicalMaterial color="#2E333C" roughness={0.68} metalness={0.1} />
        </mesh>

        {/* Soft Warm Amber LED Backlighting & Wall Spill (#FFB86B) */}
        <pointLight position={[-0.25, 0.45, 0.72]} intensity={1.8} distance={4.5} color="#FFB86B" />
        <pointLight position={[0.45, 0.25, 0.65]} intensity={1.1} distance={3.8} color="#FFB86B" />

        {/* Original Blue-Purple SkillForge Logo Symbol with Subtle Integrated Illumination */}
        <mesh position={[-0.92, 0.46, 0.132]}>
          <planeGeometry args={[0.52, 0.52]} />
          <meshBasicMaterial map={logoIconTexture} color="#1E1B18" transparent opacity={0.4} />
        </mesh>
        <mesh position={[-0.94, 0.48, 0.155]}>
          <planeGeometry args={[0.52, 0.52]} />
          <meshStandardMaterial
            map={logoIconTexture}
            transparent
            roughness={0.25}
            metalness={0.1}
            emissive="#FFFFFF"
            emissiveMap={logoIconTexture}
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Dimensional 3D Lettering: "SkillForge" (Extrusion Depth + Champagne Brushed Gold #D8BD88) */}
        {[0.125, 0.133, 0.141, 0.149].map((zLayer, idx) => (
          <Text
            key={zLayer}
            position={[0.26 + (3 - idx) * 0.003, 0.55 - (3 - idx) * 0.003, zLayer]}
            fontSize={0.32}
            color="#332C27"
            letterSpacing={0.04}
            anchorX="center"
            anchorY="middle"
          >
            SkillForge
          </Text>
        ))}
        <Text
          position={[0.26, 0.55, 0.158]}
          fontSize={0.32}
          color="#D8BD88"
          letterSpacing={0.04}
          anchorX="center"
          anchorY="middle"
        >
          SkillForge
          <meshPhysicalMaterial
            color="#D8BD88"
            metalness={0.82}
            roughness={0.28}
            clearcoat={0.35}
            emissive="#FFB86B"
            emissiveIntensity={0.32}
          />
        </Text>

        {/* Smaller "TECHNOLOGIES" Underneath with Elegant Letter Spacing */}
        {[0.125, 0.133, 0.141].map((zLayer, idx) => (
          <Text
            key={zLayer}
            position={[0.26 + (2 - idx) * 0.002, 0.26 - (2 - idx) * 0.002, zLayer]}
            fontSize={0.088}
            color="#332C27"
            letterSpacing={0.32}
            anchorX="center"
            anchorY="middle"
          >
            TECHNOLOGIES
          </Text>
        ))}
        <Text
          position={[0.26, 0.26, 0.148]}
          fontSize={0.088}
          color="#D8BD88"
          letterSpacing={0.32}
          anchorX="center"
          anchorY="middle"
        >
          TECHNOLOGIES
          <meshPhysicalMaterial
            color="#D8BD88"
            metalness={0.8}
            roughness={0.3}
            emissive="#FFB86B"
            emissiveIntensity={0.28}
          />
        </Text>

        {/* Warm Silver Tagline (#D6D1C8) */}
        <Text
          position={[0, -0.26, 0.135]}
          fontSize={0.088}
          color="#D6D1C8"
          letterSpacing={0.18}
          anchorX="center"
          anchorY="middle"
        >
          PEOPLE   |   TECHNOLOGY   |   INNOVATION
        </Text>
      </group>

      {/* Reception Counter (Waterfall Stone Countertop, Rich Walnut Slats & Glass Riser) */}
      <group position={[3.2, 0, -4.6]} rotation={[0, -0.22, 0]}>
        {/* Brushed Dark Slate Kickplate */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[3.42, 0.1, 0.72]} />
          <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.65} />
        </mesh>
        {/* Main Counter Body (Rich Dark Walnut) */}
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[3.44, 0.84, 0.72]} />
          <meshStandardMaterial color="#4A2E1B" roughness={0.55} />
        </mesh>
        {/* Fine Vertical Walnut Fluted Slats on Front */}
        {[-1.5, -1.25, -1.0, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5].map((xPos, i) => (
          <mesh key={i} position={[xPos, 0.52, 0.365]}>
            <boxGeometry args={[0.045, 0.82, 0.02]} />
            <meshStandardMaterial color="#6B4423" roughness={0.5} />
          </mesh>
        ))}
        {/* White Stone Waterfall Countertop + Side Caps */}
        <mesh position={[0, 0.99, 0.04]}>
          <boxGeometry args={[3.66, 0.1, 0.88]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.16} metalness={0.08} />
        </mesh>
        <mesh position={[-1.78, 0.5, 0.04]}>
          <boxGeometry args={[0.1, 0.98, 0.88]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.16} metalness={0.08} />
        </mesh>
        <mesh position={[1.78, 0.5, 0.04]}>
          <boxGeometry args={[0.1, 0.98, 0.88]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.16} metalness={0.08} />
        </mesh>
        {/* Sleek Frosted Glass Transaction Riser */}
        <mesh position={[0, 1.12, 0.32]}>
          <boxGeometry args={[2.2, 0.16, 0.03]} />
          <meshPhysicalMaterial color="#E0F2FE" roughness={0.1} metalness={0.1} transparent opacity={0.55} />
        </mesh>
        {/* Neon Under-Counter & Floor-Wash LED Accents */}
        <mesh position={[0, 0.935, 0.4]}>
          <boxGeometry args={[3.45, 0.028, 0.025]} />
          <meshStandardMaterial color="#60A5FA" emissive="#2563EB" emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.105, 0.37]}>
          <boxGeometry args={[3.36, 0.02, 0.02]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
        {/* SkillForge Logo Plaque on Front of Desk */}
        <mesh position={[0, 0.52, 0.382]}>
          <boxGeometry args={[1.64, 0.46, 0.02]} />
          <meshStandardMaterial color="#0F172A" roughness={0.25} metalness={0.3} />
        </mesh>
        <mesh position={[-0.48, 0.52, 0.396]}>
          <planeGeometry args={[0.28, 0.28]} />
          <meshBasicMaterial map={logoIconTexture} transparent />
        </mesh>
        <Text
          position={[0.16, 0.55, 0.396]}
          fontSize={0.15}
          color="#FFFFFF"
          letterSpacing={0.04}
          anchorX="center"
          anchorY="middle"
        >
          SkillForge
        </Text>
        <Text
          position={[0.16, 0.41, 0.396]}
          fontSize={0.048}
          color="#38BDF8"
          letterSpacing={0.28}
          anchorX="center"
          anchorY="middle"
        >
          TECHNOLOGIES
        </Text>

        {/* Receptionist Monitor, Stand & Keyboard */}
        <mesh position={[0.2, 1.28, -0.18]}>
          <boxGeometry args={[0.7, 0.42, 0.03]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.5} />
        </mesh>
        <mesh position={[0.2, 1.28, -0.16]}>
          <planeGeometry args={[0.64, 0.36]} />
          <meshBasicMaterial color="#1E293B" />
        </mesh>
        <mesh position={[0.2, 1.07, -0.18]}>
          <cylinderGeometry args={[0.03, 0.05, 0.12, 12]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.7} />
        </mesh>
        <mesh position={[0.2, 1.045, 0.05]}>
          <boxGeometry args={[0.38, 0.015, 0.14]} />
          <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.3} />
        </mesh>

        {/* Human Receptionist */}
        <FemaleReceptionist
          inReception={inReception}
          onInteract={() => onSelectHotspot?.("receptionist-welcome")}
          onSelectHotspot={onSelectHotspot}
        />
      </group>

      {/* ----------------------------------------------------------- */}
      {/* 3. LEFT SIDE: VISITOR LOUNGE & DIGITAL WELCOME DISPLAY      */}
      {/* ----------------------------------------------------------- */}
      <group position={[-4.8, 0, -4.4]}>
        {/* Woven Round Rug */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <circleGeometry args={[2.1, 32]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.95} />
        </mesh>

        {/* Reception Sofa GLB */}
        <GlbProp
          path="/models/receptio-shofa.glb"
          targetHeight={0.85}
          position={[-1.1, 0, 0.2]}
          rotation={[0, Math.PI / 2.4, 0]}
        />

        {/* Two Reception Lounge Sofas/Chairs GLB */}
        {[
          { x: 0.7, z: -1.1, rot: -0.5 },
          { x: 0.9, z: 1.0, rot: -2.3 },
        ].map((c, i) => (
          <GlbProp
            key={i}
            path="/models/receptio-shofa.glb"
            targetHeight={0.82}
            position={[c.x, 0, c.z]}
            rotation={[0, c.rot, 0]}
          />
        ))}

        {/* Round Marble Coffee Table */}
        <group position={[0.1, 0, 0]}>
          <mesh position={[0, 0.38, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 0.05, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <cylinderGeometry args={[0.14, 0.18, 0.36, 16]} />
            <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Wall-Mounted Digital Welcome Display (Left Wall) */}
      <group position={[-7.55, 2.25, -3.8]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[2.9, 1.95, 0.08]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.72, 1.78]} />
          <meshBasicMaterial color="#0F172A" />
        </mesh>
        <mesh position={[0, 0.86, 0.048]}>
          <boxGeometry args={[2.6, 0.03, 0.01]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.86, 0.048]}>
          <boxGeometry args={[2.6, 0.03, 0.01]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
        <mesh position={[-0.42, 0.54, 0.05]}>
          <planeGeometry args={[0.26, 0.26]} />
          <meshBasicMaterial map={logoIconTexture} transparent />
        </mesh>
        <Text
          position={[0.18, 0.54, 0.05]}
          fontSize={0.15}
          color="#FFFFFF"
          letterSpacing={0.04}
          anchorX="center"
          anchorY="middle"
        >
          SkillForge
        </Text>
        <Text
          position={[0, 0.12, 0.05]}
          fontSize={0.14}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.3}
          textAlign="center"
        >
          WELCOME TO SKILLFORGE TECHNOLOGIES
        </Text>
        <Text
          position={[0, -0.34, 0.05]}
          fontSize={0.08}
          color="#94A3B8"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.2}
          textAlign="center"
        >
          Engineering intelligent digital solutions for a better tomorrow.
        </Text>
      </group>

      {/* Indoor Decorative GLB Plants */}
      <GlbProp path="/models/transit-Plant_01_Art.glb" targetHeight={1.35} position={[-6.9, 0, -1.6]} />
      <GlbProp path="/models/decration-flower-pot.glb" targetHeight={0.95} position={[6.9, 0, -1.6]} />
      <GlbProp path="/models/transit-Plant_01_Art.glb" targetHeight={1.25} position={[6.6, 0, -6.0]} />
    </group>
  );
}
