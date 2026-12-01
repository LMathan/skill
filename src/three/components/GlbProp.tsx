"use client";

import React, { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface GlbPropProps {
  path: string;
  targetHeight: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export function GlbProp({
  path,
  targetHeight,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: GlbPropProps) {
  const { scene } = useGLTF(path);

  const { cloned, scale, xOffset, yOffset, zOffset } = useMemo(() => {
    const copy = scene.clone();
    const box = new THREE.Box3().setFromObject(copy);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const h = size.y > 0.0001 ? size.y : targetHeight;
    const s = targetHeight / h;
    return {
      cloned: copy,
      scale: s,
      xOffset: -center.x * s,
      yOffset: -box.min.y * s,
      zOffset: -center.z * s,
    };
  }, [scene, targetHeight]);

  return (
    <group position={position} rotation={rotation}>
      <primitive
        object={cloned}
        scale={[scale, scale, scale]}
        position={[xOffset, yOffset, zOffset]}
      />
    </group>
  );
}
