"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import { GlbProp } from "@/three/components/GlbProp";

interface EmbeddedSystemsLabProps {
  onSelectHotspot?: (hotspotId: string) => void;
}

function LabEngineer({
  modelPath,
  animPath,
  position,
  rotationY = 0,
  seated = false,
}: {
  modelPath: string;
  animPath: string;
  position: [number, number, number];
  rotationY?: number;
  seated?: boolean;
}) {
  const { scene: rawScene } = useGLTF(modelPath);
  const { animations } = useGLTF(animPath);
  const clonedScene = useMemo(() => SkeletonUtils.clone(rawScene), [rawScene]);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);

  React.useEffect(() => {
    if (!animations?.length) return;
    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;
    const action = mixer.clipAction(animations[0]);
    action.play();
    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
    };
  }, [clonedScene, animations]);

  useFrame((_, delta) => {
    mixerRef.current?.update(delta);
    if (seated) {
      const tq = new THREE.Quaternion();
      const te = new THREE.Euler();
      const rotateBone = (b: THREE.Object3D, rx: number, ry: number, rz: number) => {
        te.set(rx, ry, rz);
        tq.setFromEuler(te);
        b.quaternion.multiply(tq);
      };
      clonedScene.traverse((c) => {
        if (c.name === "Bip01 L Thigh" || c.name === "Bip01 R Thigh") {
          rotateBone(c, 0, 0, 1.35);
        }
        if (c.name === "Bip01 L Calf" || c.name === "Bip01 R Calf") {
          rotateBone(c, 0, 0, -1.35);
        }
      });
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {seated && (
        <GlbProp
          path="/models/meeting-room&workspace-chair.glb"
          targetHeight={1.05}
          position={[0, 0, 0.05]}
          rotation={[0, 0, 0]}
        />
      )}
      <primitive
        object={clonedScene}
        scale={[0.95, 0.95, 0.95]}
        position={[0, seated ? -0.38 : 0, 0]}
      />
    </group>
  );
}

export function EmbeddedSystemsLab({ onSelectHotspot }: EmbeddedSystemsLabProps) {
  return (
    <group
      position={[4.8, 0, -46.5]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectHotspot?.("embedded-lab");
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* ESD Anti-Static Lab Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} receiveShadow>
        <planeGeometry args={[5.6, 7.2]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.35} metalness={0.1} />
      </mesh>

      {/* Lab Ceiling & Bright Technical Lighting */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.0, 0]}>
        <planeGeometry args={[5.6, 7.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      <pointLight position={[0, 3.4, 0]} intensity={1.8} distance={8} color="#F8FAFC" />

      {/* Right Lab Wall (x = 2.75) */}
      <mesh position={[2.75, 2.0, 0]}>
        <boxGeometry args={[0.12, 4.0, 7.2]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
      </mesh>

      {/* Glass Partition Facing Corridor (x = -2.75) */}
      <mesh position={[-2.75, 2.0, -2.1]}>
        <boxGeometry args={[0.04, 4.0, 3.0]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.08} metalness={0.1} transparent opacity={0.32} />
      </mesh>
      <mesh position={[-2.75, 2.0, 2.1]}>
        <boxGeometry args={[0.04, 4.0, 3.0]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.08} metalness={0.1} transparent opacity={0.32} />
      </mesh>
      <mesh position={[-2.75, 3.95, 0]}>
        <boxGeometry args={[0.08, 0.1, 7.2]} />
        <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Lab Signage Header */}
      <group position={[-2.72, 3.45, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[2.8, 0.42, 0.05]} />
          <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.4} />
        </mesh>
        <Text position={[0, 0.02, 0.035]} fontSize={0.105} color="#38BDF8" anchorX="center" anchorY="middle">
          EMBEDDED SYSTEMS LAB
        </Text>
      </group>

      {/* Hardware Workstation 1 (z = -1.6): Soldering & PCB Assembly */}
      <group position={[0.4, 0, -1.6]}>
        {/* ESD Workbench */}
        <mesh position={[0, 0.76, 0]}>
          <boxGeometry args={[2.4, 0.06, 1.05]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[-1.05, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.76, 0.9]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
        <mesh position={[1.05, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.76, 0.9]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
        {/* Bench Power Supply & Soldering Station */}
        <mesh position={[-0.75, 0.9, -0.25]}>
          <boxGeometry args={[0.32, 0.22, 0.24]} />
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[-0.3, 0.85, -0.25]}>
          <boxGeometry args={[0.2, 0.14, 0.18]} />
          <meshStandardMaterial color="#0F172A" roughness={0.4} />
        </mesh>
        {/* PCB Prototype & Component Tray */}
        <mesh position={[0.1, 0.8, 0.15]}>
          <boxGeometry args={[0.24, 0.015, 0.16]} />
          <meshStandardMaterial color="#065F46" roughness={0.4} />
        </mesh>
        {/* Monitor */}
        <mesh position={[0.65, 1.05, -0.28]}>
          <boxGeometry args={[0.68, 0.42, 0.03]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.5} />
        </mesh>
        <mesh position={[0.65, 1.05, -0.26]}>
          <planeGeometry args={[0.62, 0.36]} />
          <meshBasicMaterial color="#0F172A" />
        </mesh>
      </group>

      {/* Hardware Workstation 2 (z = 1.6): Oscilloscope, Microscope & IoT Testing */}
      <group position={[0.4, 0, 1.6]}>
        <mesh position={[0, 0.76, 0]}>
          <boxGeometry args={[2.4, 0.06, 1.05]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[-1.05, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.76, 0.9]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
        <mesh position={[1.05, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.76, 0.9]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
        {/* Digital Oscilloscope */}
        <mesh position={[-0.65, 0.92, -0.22]}>
          <boxGeometry args={[0.38, 0.26, 0.22]} />
          <meshStandardMaterial color="#334155" roughness={0.35} />
        </mesh>
        <mesh position={[-0.65, 0.93, -0.105]}>
          <planeGeometry args={[0.26, 0.16]} />
          <meshBasicMaterial color="#0EA5E9" />
        </mesh>
        {/* PCB Inspection Microscope */}
        <mesh position={[0, 0.98, -0.1]}>
          <cylinderGeometry args={[0.035, 0.06, 0.38, 12]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.7} />
        </mesh>
        {/* IoT Breadboard & Sensor Module */}
        <mesh position={[0.35, 0.8, 0.15]}>
          <boxGeometry args={[0.22, 0.02, 0.14]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.6} />
        </mesh>
      </group>

      {/* Employee 1 — Embedded Hardware Engineer (Seated at Workstation 1) */}
      <LabEngineer
        modelPath="/models/developers3.glb"
        animPath="/models/f_idle_neutral_01.glb"
        position={[0.4, 0, -0.85]}
        rotationY={Math.PI}
        seated
      />

      {/* Employee 2 — Hardware Testing Engineer (Seated at Workstation 2) */}
      <LabEngineer
        modelPath="/models/developers4.glb"
        animPath="/models/m_gestic_talk_neutral_01.glb"
        position={[0.4, 0, 2.35]}
        rotationY={Math.PI}
        seated
      />
    </group>
  );
}
