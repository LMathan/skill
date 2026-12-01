"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";

interface MediaProductionStudioProps {
  onSelectHotspot?: (hotspotId: string) => void;
}

function StudioCharacter({
  modelPath,
  animPath,
  position,
  rotationY = 0,
}: {
  modelPath: string;
  animPath: string;
  position: [number, number, number];
  rotationY?: number;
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

export function MediaProductionStudio({ onSelectHotspot }: MediaProductionStudioProps) {
  return (
    <group
      position={[-4.8, 0, -46.5]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectHotspot?.("media-studio");
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Studio Acoustic Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} receiveShadow>
        <planeGeometry args={[5.6, 7.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.75} metalness={0.05} />
      </mesh>

      {/* Studio Ceiling & Warm Key Lighting */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.0, 0]}>
        <planeGeometry args={[5.6, 7.2]} />
        <meshStandardMaterial color="#0F172A" roughness={0.6} />
      </mesh>
      <pointLight position={[0, 3.3, 0]} intensity={1.8} distance={8} color="#FEF3C7" />

      {/* Back Acoustic Wall (x = -2.75) */}
      <mesh position={[-2.75, 2.0, 0]}>
        <boxGeometry args={[0.12, 4.0, 7.2]} />
        <meshStandardMaterial color="#0F172A" roughness={0.85} />
      </mesh>
      {/* Acoustic Wall Ribs */}
      {[-2.8, -1.8, -0.8, 0.2, 1.2, 2.2].map((zPos, i) => (
        <mesh key={i} position={[-2.66, 2.0, zPos]}>
          <boxGeometry args={[0.04, 3.4, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>
      ))}

      {/* Glass Partition Facing Corridor (x = 2.75) with Slim Black Aluminium Framing */}
      <mesh position={[2.75, 2.0, -2.1]}>
        <boxGeometry args={[0.04, 4.0, 3.0]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.08} metalness={0.1} transparent opacity={0.32} />
      </mesh>
      <mesh position={[2.75, 2.0, 2.1]}>
        <boxGeometry args={[0.04, 4.0, 3.0]} />
        <meshPhysicalMaterial color="#E0F2FE" roughness={0.08} metalness={0.1} transparent opacity={0.32} />
      </mesh>
      {/* Slim Aluminium Mullions & Header */}
      <mesh position={[2.75, 3.95, 0]}>
        <boxGeometry args={[0.08, 0.1, 7.2]} />
        <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[2.75, 2.0, -0.6]}>
        <boxGeometry args={[0.07, 4.0, 0.07]} />
        <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[2.75, 2.0, 0.6]}>
        <boxGeometry args={[0.07, 4.0, 0.07]} />
        <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Studio Signage Header */}
      <group position={[2.72, 3.45, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[2.8, 0.42, 0.05]} />
          <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.4} />
        </mesh>
        <Text position={[0, 0.02, 0.035]} fontSize={0.11} color="#FFFFFF" anchorX="center" anchorY="middle">
          MEDIA PRODUCTION STUDIO
        </Text>
      </group>

      {/* Chroma-Key Green Screen Backdrop (z = -2.8) */}
      <group position={[-0.6, 0, -2.8]}>
        <mesh position={[0, 1.45, 0]}>
          <boxGeometry args={[3.0, 2.7, 0.06]} />
          <meshStandardMaterial color="#16A34A" roughness={0.85} />
        </mesh>
        {/* Floor Sweep */}
        <mesh position={[0, 0.015, 0.65]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.0, 1.3]} />
          <meshStandardMaterial color="#16A34A" roughness={0.85} />
        </mesh>
      </group>

      {/* Cinema Camera on Tripod Facing Green Screen */}
      <group position={[-0.6, 0, -0.2]}>
        {/* Tripod Legs */}
        <mesh position={[-0.22, 0.62, 0.18]} rotation={[0.18, 0, -0.18]}>
          <cylinderGeometry args={[0.018, 0.015, 1.3, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.22, 0.62, 0.18]} rotation={[0.18, 0, 0.18]}>
          <cylinderGeometry args={[0.018, 0.015, 1.3, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.62, -0.22]} rotation={[-0.18, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.015, 1.3, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Cinema Camera Body & Lens */}
        <mesh position={[0, 1.32, 0]}>
          <boxGeometry args={[0.24, 0.22, 0.36]} />
          <meshStandardMaterial color="#0F172A" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 1.32, -0.24]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.085, 0.18, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Three-Point Studio Lighting Stands (Key & Fill) */}
      {[-1.9, 0.8].map((xPos, i) => (
        <group key={i} position={[xPos, 0, -0.8]}>
          <mesh position={[0, 1.1, 0]}>
            <cylinderGeometry args={[0.02, 0.025, 2.2, 8]} />
            <meshStandardMaterial color="#1E293B" metalness={0.7} />
          </mesh>
          <mesh position={[0, 2.2, 0]} rotation={[0.3, i === 0 ? 0.5 : -0.5, 0]}>
            <boxGeometry args={[0.48, 0.34, 0.08]} />
            <meshStandardMaterial color="#0F172A" roughness={0.4} />
          </mesh>
          <mesh position={[0, 2.2, 0.045]} rotation={[0.3, i === 0 ? 0.5 : -0.5, 0]}>
            <planeGeometry args={[0.42, 0.28]} />
            <meshBasicMaterial color="#FEF9C3" />
          </mesh>
        </group>
      ))}

      {/* Video Editing Desk with Dual Monitors (z = 2.1) */}
      <group position={[-0.9, 0, 2.1]}>
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[2.0, 0.05, 0.9]} />
          <meshStandardMaterial color="#334155" roughness={0.4} />
        </mesh>
        <mesh position={[-0.88, 0.37, 0]}>
          <boxGeometry args={[0.05, 0.74, 0.8]} />
          <meshStandardMaterial color="#0F172A" metalness={0.6} />
        </mesh>
        <mesh position={[0.88, 0.37, 0]}>
          <boxGeometry args={[0.05, 0.74, 0.8]} />
          <meshStandardMaterial color="#0F172A" metalness={0.6} />
        </mesh>
        {/* Dual Editing Monitors */}
        {[-0.42, 0.42].map((xPos, i) => (
          <group key={i} position={[xPos, 1.04, -0.2]}>
            <mesh>
              <boxGeometry args={[0.72, 0.44, 0.03]} />
              <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.018]}>
              <planeGeometry args={[0.66, 0.38]} />
              <meshBasicMaterial color={i === 0 ? "#1E1B4B" : "#0F172A"} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Employee 1 — Video Production Operator */}
      <StudioCharacter
        modelPath="/models/developers2.glb"
        animPath="/models/f_idle_neutral_01.glb"
        position={[-0.2, 0, 0.35]}
        rotationY={Math.PI}
      />

      {/* Employee 2 — Content Creator Presenting in Front of Green Screen */}
      <StudioCharacter
        modelPath="/models/meeting2.glb"
        animPath="/models/m_gestic_talk_neutral_01.glb"
        position={[-0.6, 0, -2.0]}
        rotationY={0}
      />
    </group>
  );
}
