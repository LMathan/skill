"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { visitorCurve } from "./visitorPath";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface WalkingVisitorProps {
  scrollProgressRef: React.MutableRefObject<number>;
  deviceTier: DeviceTier;
}

export function WalkingVisitor({ scrollProgressRef, deviceTier }: WalkingVisitorProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const idleActionRef = useRef<THREE.AnimationAction | null>(null);
  const walkActionRef = useRef<THREE.AnimationAction | null>(null);
  const lastProgressRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const walkWeightRef = useRef<number>(0);
  const facingReverseRef = useRef<boolean>(false);

  // Load the rigged female business founder model + idle & walk animations
  const { scene: rawScene } = useGLTF("/models/Business_Female_02.glb");
  const { animations: idleAnimations } = useGLTF("/models/f_idle_neutral_01.glb");
  const { animations: walkAnimations } = useGLTF("/models/f_walk_neutral_01.glb");

  // Auto-normalize scale to ~1.72m human height and ground feet at y = 0
  const { normalizedScale, yOffset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(rawScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const height = size.y > 0.001 ? size.y : 1.72;
    const scale = 1.72 / height;
    const minY = box.min.y * scale;
    return { normalizedScale: scale, yOffset: -minY };
  }, [rawScene]);

  // Configure shadows & AnimationMixer with f_walk_neutral_01.glb clip
  useEffect(() => {
    rawScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = deviceTier === "desktop";
        mesh.receiveShadow = false;
      }
    });

    if (!walkAnimations?.length && !idleAnimations?.length) return;

    const mixer = new THREE.AnimationMixer(rawScene);
    mixerRef.current = mixer;

    if (idleAnimations?.length) {
      const idleAction = mixer.clipAction(idleAnimations[0]);
      idleAction.play();
      idleAction.setEffectiveWeight(1);
      idleActionRef.current = idleAction;
    }

    if (walkAnimations?.length) {
      const walkAction = mixer.clipAction(walkAnimations[0]);
      walkAction.play();
      walkAction.setEffectiveWeight(0);
      walkActionRef.current = walkAction;
    }

    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
      idleActionRef.current = null;
      walkActionRef.current = null;
    };
  }, [rawScene, idleAnimations, walkAnimations, deviceTier]);

  useFrame((_, delta) => {
    const s = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 0.88);
    const scrollDelta = s - lastProgressRef.current;
    const absDelta = Math.abs(scrollDelta);
    lastProgressRef.current = s;

    // Smoothly track scroll velocity
    const targetVel = absDelta / Math.max(delta, 0.001);
    const velFactor = 1 - Math.exp(-12 * Math.min(delta, 0.1));
    velocityRef.current = THREE.MathUtils.lerp(velocityRef.current, targetVel, velFactor);

    const isMoving = velocityRef.current > 0.003;
    const targetWeight = isMoving ? 1.0 : 0.0;
    const weightFactor = 1 - Math.exp(-10 * Math.min(delta, 0.1));
    walkWeightRef.current = THREE.MathUtils.lerp(walkWeightRef.current, targetWeight, weightFactor);

    if (idleActionRef.current) {
      idleActionRef.current.setEffectiveWeight(1.0 - walkWeightRef.current);
    }

    if (scrollDelta < -0.00008) facingReverseRef.current = true;
    else if (scrollDelta > 0.00008) facingReverseRef.current = false;

    if (walkActionRef.current) {
      walkActionRef.current.setEffectiveWeight(walkWeightRef.current);
      const walkSpeed = THREE.MathUtils.clamp(velocityRef.current * 35, 0.8, 1.6);
      walkActionRef.current.timeScale = walkSpeed;
    }

    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }

    // Compute exact position on the visitor architectural path (clamped at Showroom z=-55)
    if (groupRef.current) {
      const pathS = Math.min(s, 0.88);
      const point = visitorCurve.getPointAt(pathS);
      groupRef.current.position.copy(point);

      const forwardT = Math.min(1, pathS + 0.012);
      const nextPoint = visitorCurve.getPointAt(forwardT);
      const dir = new THREE.Vector3().subVectors(nextPoint, point).normalize();

      if (dir.lengthSq() > 0.001) {
        const targetAngle =
          Math.atan2(dir.x, dir.z) + (facingReverseRef.current ? Math.PI : 0);
        const currentAngle = groupRef.current.rotation.y;
        let diff = (targetAngle - currentAngle) % (Math.PI * 2);
        if (diff < -Math.PI) diff += Math.PI * 2;
        if (diff > Math.PI) diff -= Math.PI * 2;
        const rotFactor = 1 - Math.exp(-12 * Math.min(delta, 0.1));
        groupRef.current.rotation.y += diff * rotFactor;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 16.0]} rotation={[0, Math.PI, 0]}>
      <primitive
        object={rawScene}
        scale={[normalizedScale, normalizedScale, normalizedScale]}
        position={[0, yOffset, 0]}
      />
      {/* Soft contact shadow beneath feet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.32, 24]} />
        <meshBasicMaterial color="#172B3A" transparent opacity={0.32} depthWrite={false} />
      </mesh>
    </group>
  );
}

useGLTF.preload("/models/Business_Female_02.glb");
useGLTF.preload("/models/f_idle_neutral_01.glb");
useGLTF.preload("/models/f_walk_neutral_01.glb");
