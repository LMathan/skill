"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import { GlbProp } from "@/three/components/GlbProp";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { MonitorScreen, WorkstationScreenType } from "./workspace/MonitorScreen";

interface DepartmentWorkspacesProps {
  deviceTier?: DeviceTier;
  onSelectHotspot?: (hotspotId: string) => void;
  scrollProgressRef?: React.MutableRefObject<number>;
}

// 5 Software Engineering Workstation Configs
const WORKSTATIONS: Array<{
  id: string;
  role: string;
  tech: string;
  color: string;
  shirtColor: string;
  modelPath: string;
  pos: [number, number, number];
  facingAngle: number;
  screenType: WorkstationScreenType;
}> = [
    {
      id: "software-dev",
      role: "Software Development",
      tech: "Modern, responsive and scalable websites built around business needs.",
      color: "#0EA5E9",
      shirtColor: "#1E3A8A",
      modelPath: "/models/developers1&5.glb",
      pos: [-2.6, 0, -12.5],
      facingAngle: Math.PI / 2,
      screenType: "web",
    },
    {
      id: "ai-ml",
      role: "AI & Machine Learning",
      tech: "Powerful Android and iOS experiences with intuitive interfaces.",
      color: "#6366F1",
      shirtColor: "#334155",
      modelPath: "/models/developers2.glb",
      pos: [2.6, 0, -15.5],
      facingAngle: -Math.PI / 2,
      screenType: "mobile",
    },
    {
      id: "embedded-iot",
      role: "Digital Marketing & Branding",
      tech: "Scalable software products and cloud-based business platforms.",
      color: "#2563EB",
      shirtColor: "#0F766E",
      modelPath: "/models/developers3.glb",
      pos: [-2.6, 0, -18.5],
      facingAngle: Math.PI / 2,
      screenType: "saas",
    },
    {
      id: "automation-solutions",
      role: "Embedded Systems & IoT",
      tech: "Thoughtful user experiences and visually consistent digital products.",
      color: "#7C3AED",
      shirtColor: "#4338CA",
      modelPath: "/models/developers4.glb",
      pos: [2.6, 0, -21.5],
      facingAngle: -Math.PI / 2,
      screenType: "uiux",
    },
    {
      id: "digital-marketing",
      role: "Cloud & IT Infrastructure",
      tech: "Reliable APIs, secure backend systems and scalable integrations.",
      color: "#0284C7",
      shirtColor: "#1E293B",
      modelPath: "/models/developers1&5.glb",
      pos: [-2.6, 0, -24.5],
      facingAngle: Math.PI / 2,
      screenType: "backend",
    },
  ];

/**
 * Procedural Executive Conference Chair with 5-Star Chrome Base
 */
function ExecutiveConferenceChair({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <GlbProp
        path="/models/meeting-room&workspace-chair.glb"
        targetHeight={1.05}
        position={[0, -0.44, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
}

/**
 * Seated Colleague Engaged in Boardroom Discussion
 */
function ConferenceColleague({
  modelPath,
  rotationY = 0,
  position,
  timeOffset = 0,
}: {
  modelPath: string;
  rotationY?: number;
  position: [number, number, number];
  timeOffset?: number;
}) {
  const { scene: rawScene } = useGLTF(modelPath);
  const { animations: talkAnimations } = useGLTF("/models/m_gestic_talk_neutral_01.glb");
  const clonedScene = useMemo(() => SkeletonUtils.clone(rawScene), [rawScene]);

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  React.useEffect(() => {
    if (!talkAnimations?.length) return;
    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;
    const action = mixer.clipAction(talkAnimations[0]);
    action.time = timeOffset;
    action.play();
    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
    };
  }, [clonedScene, talkAnimations, timeOffset]);

  useFrame((_, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
    const tq = new THREE.Quaternion();
    const te = new THREE.Euler();
    const rotateBone = (b: THREE.Object3D, rx: number, ry: number, rz: number) => {
      te.set(rx, ry, rz);
      tq.setFromEuler(te);
      b.quaternion.multiply(tq);
    };
    clonedScene.traverse((c) => {
      const n = c.name;
      if (n === "Bip01 L Thigh" || n === "Bip01 R Thigh") {
        rotateBone(c, 0, 0, 1.35);
      } else if (n === "Bip01 L Calf" || n === "Bip01 R Calf") {
        rotateBone(c, 0, 0, -1.35);
      } else if (
        n === "LeftUpLeg" ||
        n === "RightUpLeg" ||
        n === "mixamorigLeftUpLeg" ||
        n === "mixamorigRightUpLeg"
      ) {
        rotateBone(c, -1.35, 0, 0);
      } else if (
        n === "LeftLeg" ||
        n === "RightLeg" ||
        n === "mixamorigLeftLeg" ||
        n === "mixamorigRightLeg"
      ) {
        rotateBone(c, 1.35, 0, 0);
      }
    });
  });

  return (
    <primitive
      object={clonedScene}
      scale={[0.95, 0.95, 0.95]}
      position={position}
      rotation={[0, rotationY, 0]}
    />
  );
}

/**
 * Procedural Seated Human Developer Figure
 * Renders an employee sitting in an office chair at their desk typing on a laptop.
 */
function SeatedDeveloper({
  modelPath,
  rotationY = 0,
}: {
  modelPath: string;
  rotationY?: number;
}) {
  const { scene: rawScene } = useGLTF(modelPath);
  const { animations: idleAnimations } = useGLTF("/models/f_idle_neutral_01.glb");
  const clonedScene = useMemo(() => SkeletonUtils.clone(rawScene), [rawScene]);

  // Exact human scale (0.95)
  const devScale = 0.95;

  // Play f_idle_neutral_01.glb idle gesture so arms & hands rest naturally
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  React.useEffect(() => {
    if (!idleAnimations?.length) return;
    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;
    const action = mixer.clipAction(idleAnimations[0]);
    action.play();
    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
    };
  }, [clonedScene, idleAnimations]);

  // Pose Bip01 legs into natural seated posture
  useFrame((_, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
    const tq = new THREE.Quaternion();
    const te = new THREE.Euler();
    const rotateBone = (b: THREE.Object3D, rx: number, ry: number, rz: number) => {
      te.set(rx, ry, rz);
      tq.setFromEuler(te);
      b.quaternion.multiply(tq);
    };
    clonedScene.traverse((c) => {
      const n = c.name;
      if (n === "Bip01 L Thigh" || n === "Bip01 R Thigh") {
        rotateBone(c, 0, 0, 1.35);
      } else if (n === "Bip01 L Calf" || n === "Bip01 R Calf") {
        rotateBone(c, 0, 0, -1.35);
      } else if (
        n === "LeftUpLeg" ||
        n === "RightUpLeg" ||
        n === "mixamorigLeftUpLeg" ||
        n === "mixamorigRightUpLeg"
      ) {
        rotateBone(c, -1.35, 0, 0);
      } else if (
        n === "LeftLeg" ||
        n === "RightLeg" ||
        n === "mixamorigLeftLeg" ||
        n === "mixamorigRightLeg"
      ) {
        rotateBone(c, 1.35, 0, 0);
      }
    });
  });

  return (
    <group rotation={[0, rotationY, 0]}>
      {/* Ergonomic Office Swivel Chair GLB */}
      <GlbProp
        path="/models/meeting-room&workspace-chair.glb"
        targetHeight={1.05}
        position={[0.35, 0, 0.75]}
        rotation={[0, Math.PI, 0]}
      />

      {/* Seated GLB Developer Character */}
      <primitive
        object={clonedScene}
        scale={[devScale, devScale, devScale]}
        position={[0.30, -0.40, 0.69]}
        rotation={[0, Math.PI, 0]}
      />
    </group>
  );
}

export function DepartmentWorkspaces({
  deviceTier: _deviceTier,
  onSelectHotspot,
  scrollProgressRef: _scrollProgressRef,
}: DepartmentWorkspacesProps) {
  const meetingScreenGlowRef = useRef<THREE.MeshBasicMaterial>(null);

  // Procedural polished stone-tile floor texture for Software Studio
  const studioFloorTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 8);
    tex.anisotropy = 4;
    return tex;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meetingScreenGlowRef.current) {
      meetingScreenGlowRef.current.opacity = 0.88 + Math.sin(t * 2.0) * 0.06;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* =========================================================== */}
      {/* 1. ROOM ENCLOSURE: SOFTWARE ENGINEERING STUDIO (z: -8.5 to -26) */}
      {/* =========================================================== */}
      {/* Floor: Polished Architectural Stone Tiles */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -17.25]}>
        <planeGeometry args={[15, 17.5]} />
        <meshStandardMaterial
          map={studioFloorTexture || undefined}
          color="#FFFFFF"
          roughness={0.25}
          metalness={0.12}
        />
      </mesh>

      {/* Subtle Architectural Aisle Guides */}
      {[-11.0, -13.5, -16.0, -18.5, -21.0, -23.5].map((zPos, i) => (
        <mesh key={i} position={[0, 0.012, zPos]} rotation={[-Math.PI / 2, 0, Math.PI]}>
          <ringGeometry args={[0.16, 0.22, 3]} />
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#0EA5E9"
            emissiveIntensity={0.45}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Indoor Potted GLB Plants Along Studio Aisle */}
      {[
        [-5.6, 0, -11.0],
        [5.6, 0, -13.5],
        [-5.6, 0, -17.0],
        [5.6, 0, -20.0],
        [-5.6, 0, -23.0],
      ].map(([x, y, z], i) => (
        <GlbProp
          key={i}
          path={i % 2 === 0 ? "/models/transit-Plant_01_Art.glb" : "/models/decration-flower-pot.glb"}
          targetHeight={i % 2 === 0 ? 1.25 : 0.9}
          position={[x, y, z]}
        />
      ))}

      {/* Right Wall Daylight Windows (x = 7.38) */}
      {[-12.5, -17.5, -22.5].map((zPos, i) => (
        <mesh key={i} position={[7.38, 2.2, zPos]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[3.6, 2.8]} />
          <meshBasicMaterial color="#DBEAFE" transparent opacity={0.75} />
        </mesh>
      ))}

      {/* Ceiling with flush architectural linear LED downlight troughs */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.2, -17.25]}>
        <planeGeometry args={[15, 17.5]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.05} />
      </mesh>
      {[-11.5, -15.0, -18.5, -22.0, -25.0].map((zPos, i) => (
        <mesh key={i} position={[0, 4.18, zPos]}>
          <boxGeometry args={[9.5, 0.03, 0.14]} />
          <meshStandardMaterial
            color="#F8FAFC"
            emissive="#E0F2FE"
            emissiveIntensity={0.55}
          />
        </mesh>
      ))}

      {/* Left Studio Wall (x = -7.5) with Light Ash Feature Slats */}
      <group position={[-7.5, 2.1, -17.25]}>
        <mesh>
          <boxGeometry args={[0.2, 4.2, 17.5]} />
          <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
        </mesh>
        {[-7, -4.5, -2, 0.5, 3, 5.5].map((z) => (
          <mesh key={z} position={[0.12, 0, z]}>
            <boxGeometry args={[0.06, 4.2, 0.2]} />
            <meshStandardMaterial color="#D4A373" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* Right Studio Wall (x = 7.5) with Architectural Window Reveals */}
      <group position={[7.5, 2.1, -17.25]}>
        <mesh>
          <boxGeometry args={[0.2, 4.2, 17.5]} />
          <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
        </mesh>
        {[-5, 0, 5].map((z) => (
          <mesh key={z} position={[-0.05, 0.3, z]}>
            <boxGeometry args={[0.08, 2.2, 3.2]} />
            <meshStandardMaterial color="#E8F4F8" transparent opacity={0.65} roughness={0.1} />
          </mesh>
        ))}
      </group>

      {/* Studio Header Signage Banner */}
      <group position={[0, 3.4, -9.0]}>
        <mesh>
          <boxGeometry args={[5.4, 0.65, 0.08]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.22, 0.05]}>
          <boxGeometry args={[4.8, 0.03, 0.02]} />
          <meshBasicMaterial color="#218C83" />
        </mesh>
      </group>

      {/* Central Corridor Floor Lighting Inset (Guiding character path) */}
      <mesh position={[-1.6, 0.015, -17.25]}>
        <boxGeometry args={[0.04, 0.02, 17.5]} />
        <meshBasicMaterial color="#218C83" />
      </mesh>
      <mesh position={[1.6, 0.015, -17.25]}>
        <boxGeometry args={[0.04, 0.02, 17.5]} />
        <meshBasicMaterial color="#218C83" />
      </mesh>

      {/* =========================================================== */}
      {/* 2. 5 SEPARATE WORKSTATIONS WITH 5 SEATED EMPLOYEES          */}
      {/* =========================================================== */}
      {WORKSTATIONS.map((ws) => (
        <group
          key={ws.id}
          position={ws.pos}
          onClick={() => onSelectHotspot && onSelectHotspot(ws.id)}
        >
          {/* Workstation Desk (Warm White Surface, Steel Frame & Cable Tray) */}
          <group position={[0, 0, 0]}>
            {/* Desktop */}
            <mesh position={[0, 0.42, 0]}>
              <boxGeometry args={[2.24, 0.055, 1.18]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.28} metalness={0.05} />
            </mesh>
            {/* Dark Slate Steel Frame Legs */}
            <mesh position={[-0.98, 0.21, 0]}>
              <boxGeometry args={[0.05, 0.42, 0.96]} />
              <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.65} />
            </mesh>
            <mesh position={[0.98, 0.21, 0]}>
              <boxGeometry args={[0.05, 0.42, 0.96]} />
              <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.65} />
            </mesh>
            {/* Under-desk Cable Management Tray */}
            <mesh position={[0, 0.34, -0.28]}>
              <boxGeometry args={[1.6, 0.04, 0.14]} />
              <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.5} />
            </mesh>
          </group>

          {/* Realistic Open Laptop on Desk */}
          <group position={[0, 0.45, 0.15]}>
            {/* Laptop Base & Keyboard */}
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[0.36, 0.015, 0.26]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.02, 0.02]}>
              <boxGeometry args={[0.32, 0.005, 0.14]} />
              <meshBasicMaterial color="#1E293B" />
            </mesh>
            {/* Laptop Screen Open at 105 degree angle */}
            <group position={[0, 0.02, -0.12]} rotation={[-0.26, 0, 0]}>
              <mesh position={[0, 0.11, 0]}>
                <boxGeometry args={[0.36, 0.23, 0.01]} />
                <meshStandardMaterial color="#CBD5E1" metalness={0.8} roughness={0.25} />
              </mesh>
              {/* Illuminated Active Code Display */}
              <mesh position={[0, 0.11, 0.006]}>
                <planeGeometry args={[0.33, 0.2]} />
                <meshBasicMaterial color={ws.color} />
              </mesh>
            </group>
          </group>

          {/* External Professional 27" Dual Monitors with Realistic UI Screens */}
          <group position={[0, 0.72, -0.22]}>
            <MonitorScreen
              type={ws.screenType}
              width={0.74}
              height={0.44}
              position={[-0.42, 0, 0]}
              rotation={[0, 0.12, 0]}
            />
            <MonitorScreen
              type={ws.screenType}
              width={0.74}
              height={0.44}
              position={[0.42, 0, 0]}
              rotation={[0, -0.12, 0]}
            />
            {/* Monitor Stand */}
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.24, 12]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.7} />
            </mesh>
          </group>

          {/* Department-Specific Equipment */}
          {ws.screenType === "mobile" && (
            <group position={[-0.55, 0.46, 0.2]}>
              {/* Smartphone Test Rig */}
              <mesh position={[0, 0.02, 0]} rotation={[-0.4, 0.2, 0]}>
                <boxGeometry args={[0.08, 0.15, 0.012]} />
                <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.6} />
              </mesh>
              {/* Compact AI/Mobile Compute Unit */}
              <mesh position={[-0.28, 0.09, -0.18]}>
                <boxGeometry args={[0.16, 0.18, 0.26]} />
                <meshStandardMaterial color="#1E293B" roughness={0.3} metalness={0.6} />
              </mesh>
            </group>
          )}

          {ws.screenType === "saas" && (
            /* Embedded Systems Lab: Oscilloscope & PCB Prototype */
            <group position={[-0.72, 0.45, -0.05]}>
              {/* Benchtop Oscilloscope */}
              <mesh position={[0, 0.1, -0.1]}>
                <boxGeometry args={[0.28, 0.2, 0.18]} />
                <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.3} />
              </mesh>
              <mesh position={[0, 0.11, -0.008]}>
                <planeGeometry args={[0.18, 0.12]} />
                <meshBasicMaterial color="#0F172A" />
              </mesh>
              {/* PCB Prototype Board */}
              <mesh position={[0.02, 0.008, 0.14]}>
                <boxGeometry args={[0.18, 0.012, 0.12]} />
                <meshStandardMaterial color="#065F46" roughness={0.5} />
              </mesh>
            </group>
          )}

          {ws.screenType === "uiux" && (
            /* Automation & IoT: Control Hub & Sensor Module */
            <group position={[-0.74, 0.45, -0.04]}>
              <mesh position={[0, 0.09, -0.08]}>
                <boxGeometry args={[0.24, 0.18, 0.14]} />
                <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.5} />
              </mesh>
              <mesh position={[0, 0.12, -0.008]}>
                <planeGeometry args={[0.16, 0.08]} />
                <meshBasicMaterial color="#0EA5E9" />
              </mesh>
            </group>
          )}

          {ws.screenType === "backend" && (
            /* Marketing Studio: Pen/Graphics Tablet */
            <mesh position={[-0.48, 0.455, 0.16]} rotation={[0, 0.1, 0]}>
              <boxGeometry args={[0.26, 0.01, 0.18]} />
              <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.4} />
            </mesh>
          )}

          {/* Subtle Under-Desk Architectural Accent */}
          <mesh position={[0, 0.41, 0.38]}>
            <boxGeometry args={[1.95, 0.016, 0.016]} />
            <meshStandardMaterial
              color={ws.color}
              emissive={ws.color}
              emissiveIntensity={0.45}
            />
          </mesh>

          {/* Desk Accessories: Mousepad, Mouse, Coffee Cup, Smartphone */}
          <mesh position={[0.45, 0.455, 0.18]}>
            <boxGeometry args={[0.22, 0.005, 0.24]} />
            <meshBasicMaterial color="#334155" />
          </mesh>
          <mesh position={[0.45, 0.465, 0.18]}>
            <boxGeometry args={[0.06, 0.02, 0.1]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          {/* Coffee Mug */}
          <mesh position={[-0.7, 0.49, 0.2]}>
            <cylinderGeometry args={[0.045, 0.04, 0.09, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>

          {/* Seated Employee Model Working at This Workstation */}
          <SeatedDeveloper modelPath={ws.modelPath} />

          {/* Interactive Role Pillar Tag with 3D Typography */}
          <group position={[0, 1.25, 0]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[2.0, 0.32, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.12, 0.022]}>
              <boxGeometry args={[1.85, 0.02, 0.01]} />
              <meshBasicMaterial color={ws.color} />
            </mesh>
            <Text
              position={[0, 0.02, 0.025]}
              fontSize={0.11}
              color="#172B3A"
              anchorX="center"
              anchorY="middle"
              maxWidth={1.8}
            >
              {ws.role}
            </Text>
          </group>
        </group>
      ))}

      {/* =========================================================== */}
      {/* 3. SEPARATE ENCLOSED MEETING & CONFERENCE ROOM (z: -26 to -42) */}
      {/* =========================================================== */}
      <group position={[0, 0, -34.0]}>
        {/* Conference Room Floor: Polished Stone Tiles */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[15, 16]} />
          <meshStandardMaterial
            map={studioFloorTexture || undefined}
            color="#F8FAFC"
            roughness={0.28}
            metalness={0.1}
          />
        </mesh>

        {/* Ceiling with Warm Linear LED Lights */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.2, 0]}>
          <planeGeometry args={[15, 16]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
        </mesh>
        {[-4.5, -1.5, 1.5, 4.5].map((zPos, i) => (
          <mesh key={i} position={[0, 4.18, zPos]}>
            <boxGeometry args={[9.0, 0.03, 0.12]} />
            <meshBasicMaterial color="#FEF3C7" />
          </mesh>
        ))}

        {/* Right Wall Wooden Slat Feature Panels & Indoor Plants */}
        {[-5.5, -4.8, -4.1, -3.4, -2.7, -2.0, -1.3, -0.6, 0.1, 0.8, 1.5, 2.2, 2.9, 3.6, 4.3, 5.0].map(
          (zPos, i) => (
            <mesh key={i} position={[7.32, 2.1, zPos]}>
              <boxGeometry args={[0.06, 4.1, 0.14]} />
              <meshStandardMaterial color="#B45309" roughness={0.65} />
            </mesh>
          )
        )}
        {[
          [-6.2, 0, -6.2],
          [6.2, 0, -6.2],
          [6.2, 0, 6.2],
        ].map(([x, y, z], i) => (
          <GlbProp
            key={i}
            path={i % 2 === 0 ? "/models/transit-Plant_01_Art.glb" : "/models/decration-flower-pot.glb"}
            targetHeight={i % 2 === 0 ? 1.3 : 0.95}
            position={[x, y, z]}
          />
        ))}

        {/* Front Partition Wall at z = 8.0 (dividing Studio from Meeting Room) */}
        <group position={[0, 0, 8.0]}>
          {/* Glass Partition Wall Panels */}
          <mesh position={[-4.7, 2.1, 0]}>
            <boxGeometry args={[5.6, 4.2, 0.12]} />
            <meshStandardMaterial color="#E8F4F8" transparent opacity={0.6} roughness={0.1} />
          </mesh>
          <mesh position={[4.7, 2.1, 0]}>
            <boxGeometry args={[5.6, 4.2, 0.12]} />
            <meshStandardMaterial color="#E8F4F8" transparent opacity={0.6} roughness={0.1} />
          </mesh>
          {/* Transom header above glass double doors */}
          <mesh position={[0, 3.7, 0]}>
            <boxGeometry args={[3.8, 1.0, 0.15]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          {/* Anodized Door Frame */}
          <mesh position={[0, 3.22, 0.02]}>
            <boxGeometry args={[3.9, 0.15, 0.18]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.7} />
          </mesh>
        </group>

        {/* Back Wall at z = -8.0 */}
        <group position={[0, 0, -8.0]}>
          <mesh position={[-4.7, 2.1, 0]}>
            <boxGeometry args={[5.6, 4.2, 0.2]} />
            <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
          </mesh>
          <mesh position={[4.7, 2.1, 0]}>
            <boxGeometry args={[5.6, 4.2, 0.2]} />
            <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
          </mesh>
          <mesh position={[0, 3.7, 0]}>
            <boxGeometry args={[3.8, 1.0, 0.2]} />
            <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
          </mesh>
        </group>

        {/* Left Wall with Acoustic Wood Paneling (x = -7.5) */}
        <group position={[-7.5, 2.1, 0]}>
          <mesh>
            <boxGeometry args={[0.2, 4.2, 16]} />
            <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
          </mesh>
          {[-5, -2.5, 0, 2.5, 5].map((z) => (
            <mesh key={z} position={[0.12, 0, z]}>
              <boxGeometry args={[0.06, 4.2, 0.25]} />
              <meshStandardMaterial color="#D4A373" roughness={0.6} />
            </mesh>
          ))}
        </group>

        {/* Right Wall with Scenic Architectural Glazing (x = 7.5) */}
        <group position={[7.5, 2.1, 0]}>
          <mesh>
            <boxGeometry args={[0.2, 4.2, 16]} />
            <meshStandardMaterial color="#F7F8F5" roughness={0.5} />
          </mesh>
          <mesh position={[-0.05, 0.2, 0]}>
            <boxGeometry args={[0.08, 2.4, 9.5]} />
            <meshStandardMaterial color="#E8F4F8" transparent opacity={0.6} roughness={0.1} />
          </mesh>
        </group>

        {/* Long Boardroom Conference Table (6.0m Natural Oak) */}
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.2, 0.08, 5.8]} />
            <meshStandardMaterial color="#D4A373" roughness={0.4} metalness={0.08} />
          </mesh>
          <mesh position={[0, -0.22, -2.0]}>
            <cylinderGeometry args={[0.22, 0.28, 0.44, 16]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.7} />
          </mesh>
          <mesh position={[0, -0.22, 2.0]}>
            <cylinderGeometry args={[0.22, 0.28, 0.44, 16]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.7} />
          </mesh>

          {/* Table Center Inset Power/Data Channel */}
          <mesh position={[0, 0.041, 0]}>
            <boxGeometry args={[0.24, 0.005, 4.8]} />
            <meshStandardMaterial color="#1E293B" roughness={0.5} />
          </mesh>

          {/* Laptops & Tablets on the Meeting Table */}
          {/* Laptop 1 (Presenter's at head) */}
          <group position={[0, 0.05, -2.2]} rotation={[0, 0, 0]}>
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[0.36, 0.015, 0.26]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, -0.1]} rotation={[-0.25, 0, 0]}>
              <boxGeometry args={[0.36, 0.22, 0.01]} />
              <meshStandardMaterial color="#E2E8F0" />
            </mesh>
            <mesh position={[0, 0.1, -0.094]} rotation={[-0.25, 0, 0]}>
              <planeGeometry args={[0.34, 0.2]} />
              <meshBasicMaterial color="#218C83" />
            </mesh>
          </group>

          {/* Laptop 2 (Left architect) */}
          <group position={[-0.55, 0.05, -0.7]} rotation={[0, 1.3, 0]}>
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[0.34, 0.015, 0.24]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, -0.1]} rotation={[-0.25, 0, 0]}>
              <boxGeometry args={[0.34, 0.2, 0.01]} />
              <meshStandardMaterial color="#E2E8F0" />
            </mesh>
          </group>

          {/* Notepad & Pen (Right product manager) */}
          <group position={[0.55, 0.045, 0.2]} rotation={[0, -0.3, 0]}>
            <mesh position={[0, 0.005, 0]}>
              <boxGeometry args={[0.22, 0.01, 0.3]} />
              <meshStandardMaterial color="#F7F8F5" roughness={0.8} />
            </mesh>
            <mesh position={[0.08, 0.012, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 0.18, 8]} />
              <meshStandardMaterial color="#218C83" metalness={0.5} />
            </mesh>
          </group>

          {/* Coffee Cups & Water Glasses */}
          <mesh position={[-0.75, 0.08, -1.8]}>
            <cylinderGeometry args={[0.04, 0.035, 0.09, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          <mesh position={[0.75, 0.08, -0.4]}>
            <cylinderGeometry args={[0.04, 0.035, 0.09, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>

          {/* 6 Executive Conference Chairs around Table (facing inward) */}
          {[-1.2, 1.0].map((z) => (
            <React.Fragment key={z}>
              {/* Left side chair */}
              <ExecutiveConferenceChair
                position={[-1.48, 0, z]}
                rotationY={Math.PI / 2}
              />
              {/* Right side chair */}
              <ExecutiveConferenceChair
                position={[1.48, 0, z]}
                rotationY={-Math.PI / 2}
              />
            </React.Fragment>
          ))}

          {/* Head & Foot of Table Chairs */}
          <ExecutiveConferenceChair
            position={[0, 0, -3.28]}
            rotationY={0}
          />
          <ExecutiveConferenceChair
            position={[0, 0, 3.28]}
            rotationY={Math.PI}
          />

          {/* ======================================================= */}
          {/* 3 ACTIVE COLLEAGUES SEATED ON CHAIRS DISCUSSING         */}
          {/* ======================================================= */}
          {/* Person 1: Tech Lead (Seated on head chair, facing +Z toward table) */}
          <ConferenceColleague
            modelPath="/models/meeting1.glb"
            position={[0, -0.35, -2.95]}
            rotationY={0}
            timeOffset={0}
          />

          {/* Person 2: Senior Architect (Seated on left chair, facing +X toward table) */}
          <ConferenceColleague
            modelPath="/models/meeting2.glb"
            position={[-1.18, -0.35, -1.2]}
            rotationY={Math.PI / 2}
            timeOffset={1.2}
          />

          {/* Person 3: Product Manager (Seated on right chair, facing -X toward table) */}
          <ConferenceColleague
            modelPath="/models/meeting3.glb"
            position={[1.18, -0.35, 1.0]}
            rotationY={-Math.PI / 2}
            timeOffset={2.4}
          />
        </group>

        {/* 85" Wall-Mounted Smart Presentation Screen */}
        <group
          position={[-7.35, 2.2, 0]}
          rotation={[0, Math.PI / 2, 0]}
          onClick={() => onSelectHotspot && onSelectHotspot("lifecycle-screen")}
        >
          {/* Screen Outer Frame */}
          <mesh>
            <boxGeometry args={[5.2, 2.4, 0.08]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
          </mesh>
          {/* Display Surface */}
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[5.0, 2.2]} />
            <meshBasicMaterial ref={meetingScreenGlowRef} color="#0F172A" />
          </mesh>

          {/* Rich Architecture & Sprint Delivery UI on Display */}
          <group position={[0, 0, 0.052]}>
            {/* Header */}
            <Text
              position={[-2.3, 0.88, 0]}
              fontSize={0.13}
              color="#218C83"
              anchorX="left"
            >
              SKILLFORGE TECHNOLOGIES // SPRINT 42 SYSTEM ARCHITECTURE
            </Text>
            <Text
              position={[-2.3, 0.70, 0]}
              fontSize={0.08}
              color="#94A3B8"
              anchorX="left"
            >
              ACTIVE DEPLOYMENT: MULTI-REGION KUBERNETES // 99.99% UPTIME // 12MS P99
            </Text>

            {/* Architecture Node Cards */}
            {[-1.65, -0.55, 0.55, 1.65].map((x, i) => (
              <group key={i} position={[x, 0.1, 0]}>
                <mesh>
                  <boxGeometry args={[0.95, 0.52, 0.01]} />
                  <meshStandardMaterial color="#1E293B" roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.24, 0.006]}>
                  <boxGeometry args={[0.9, 0.025, 0.005]} />
                  <meshBasicMaterial color={["#218C83", "#2563EB", "#7C3AED", "#E99A57"][i]} />
                </mesh>
                <Text
                  position={[0, 0.02, 0.01]}
                  fontSize={0.07}
                  color="#F7F8F5"
                  anchorX="center"
                  anchorY="middle"
                >
                  {[
                    "NEXT.JS / REACT\nAPI GATEWAY",
                    "DISTRIBUTED\nAI INFERENCE",
                    "IOT EDGE NODE\nREALTIME HUB",
                    "POSTGRES / REDIS\nDATA MATRIX",
                  ][i]}
                </Text>
              </group>
            ))}

            {/* Bottom Progress Metrics */}
            <Text
              position={[-2.3, -0.42, 0]}
              fontSize={0.08}
              color="#CBD5E1"
              anchorX="left"
            >
              SPRINT TARGET: 100% UNIT TEST COVERAGE // ZERO DEFECT STAGING
            </Text>
            <mesh position={[0, -0.62, 0]}>
              <boxGeometry args={[4.6, 0.04, 0.01]} />
              <meshBasicMaterial color="#218C83" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
