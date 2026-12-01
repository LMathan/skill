"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GlbProp } from "@/three/components/GlbProp";

export function Landscape() {
  const canopyGroupRef = useRef<THREE.Group>(null);

  const trees = useMemo(
    () => [
      { x: -6.4, z: 13.5, scale: 1.15, shade: "#2D6A4F" },
      { x: 6.4, z: 13.5, scale: 1.1, shade: "#2D6A4F" },
      { x: -7.2, z: 7.5, scale: 1.0, shade: "#40916C" },
      { x: 7.2, z: 7.5, scale: 1.2, shade: "#1B4332" },
      { x: -9.5, z: 11.0, scale: 0.9, shade: "#40916C" },
      { x: 9.5, z: 11.0, scale: 0.95, shade: "#2D6A4F" },
    ],
    []
  );

  const bushes = useMemo(
    () => [
      [-3.3, 13.8, 0.55],
      [-3.5, 11.8, 0.45],
      [-3.2, 9.6, 0.5],
      [-3.4, 7.2, 0.48],
      [3.3, 13.8, 0.52],
      [3.5, 11.8, 0.48],
      [3.2, 9.6, 0.54],
      [3.4, 7.2, 0.46],
    ],
    []
  );

  // Subtle wind sway on tree canopies
  useFrame(({ clock }) => {
    if (!canopyGroupRef.current) return;
    const t = clock.getElapsedTime();
    canopyGroupRef.current.children.forEach((tree, i) => {
      tree.rotation.z = Math.sin(t * 0.8 + i * 1.1) * 0.018;
      tree.rotation.x = Math.cos(t * 0.6 + i * 0.7) * 0.012;
    });
  });

  return (
    <group>
      {/* Left & Right Stone Landscape Planter Beds */}
      {[-3.6, 3.6].map((x, sideIdx) => (
        <group key={sideIdx} position={[x, 0, 10]}>
          {/* Stone Curb Frame */}
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[2.1, 0.36, 14.5]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.75} metalness={0.05} />
          </mesh>
          {/* Rich Soil & Grass Patch */}
          <mesh position={[0, 0.37, 0]}>
            <boxGeometry args={[1.85, 0.04, 14.2]} />
            <meshStandardMaterial color="#3F6212" roughness={0.9} />
          </mesh>
          {/* Subtle Flower Bed Accents (Lavender & White) */}
          {[-5.2, -3.4, -1.6, 0.4, 2.2, 4.0, 5.6].map((zOff, fIdx) => (
            <group key={fIdx} position={[sideIdx === 0 ? 0.35 : -0.35, 0.44, zOff]}>
              <mesh position={[0, 0, 0]}>
                <dodecahedronGeometry args={[0.14, 0]} />
                <meshStandardMaterial
                  color={fIdx % 2 === 0 ? "#A855F7" : "#F8FAFC"}
                  roughness={0.7}
                />
              </mesh>
              <mesh position={[0.18, -0.02, 0.14]}>
                <dodecahedronGeometry args={[0.11, 0]} />
                <meshStandardMaterial
                  color={fIdx % 2 === 0 ? "#C084FC" : "#38BDF8"}
                  roughness={0.7}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Decorative Bushes */}
      {bushes.map(([x, z, s], i) => (
        <group key={i} position={[x, 0.45, z]} scale={s}>
          <mesh position={[0, 0.15, 0]}>
            <icosahedronGeometry args={[0.55, 1]} />
            <meshStandardMaterial color="#2D6A4F" roughness={0.8} />
          </mesh>
          <mesh position={[0.3, 0.08, 0.2]}>
            <icosahedronGeometry args={[0.4, 1]} />
            <meshStandardMaterial color="#40916C" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Varied Organic GLB Trees with Subtle Wind Sway */}
      <group ref={canopyGroupRef}>
        {trees.map((t, idx) => (
          <group key={idx} position={[t.x, 0, t.z]}>
            <GlbProp
              path={idx % 3 === 0 ? "/models/plaza-decration-tree.glb" : "/models/plaza-tree.glb"}
              targetHeight={idx % 3 === 0 ? 3.2 * t.scale : 4.4 * t.scale}
            />
          </group>
        ))}
      </group>

      {/* Modern Wooden & Steel Campus Benches */}
      {[
        { x: -2.85, z: 12.2, rotY: Math.PI / 2 },
        { x: 2.85, z: 12.2, rotY: -Math.PI / 2 },
      ].map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]} rotation={[0, b.rotY, 0]}>
          {/* Wooden Seat */}
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[1.5, 0.08, 0.48]} />
            <meshStandardMaterial color="#B45309" roughness={0.65} />
          </mesh>
          {/* Steel Legs */}
          <mesh position={[-0.6, 0.22, 0]}>
            <boxGeometry args={[0.08, 0.44, 0.44]} />
            <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.75} />
          </mesh>
          <mesh position={[0.6, 0.22, 0]}>
            <boxGeometry args={[0.08, 0.44, 0.44]} />
            <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.75} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
