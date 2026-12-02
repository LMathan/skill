"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Walkway({ lightsOn = false }: { lightsOn?: boolean }) {
  const chevronGroupRef = useRef<THREE.Group>(null);

  // Procedural stone-tile PBR texture
  const tileTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#E9ECEF";
    ctx.fillRect(0, 0, 256, 256);

    // Subtle stone grain
    for (let i = 0; i < 600; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const shade = 225 + Math.floor(Math.random() * 20);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 4})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp tile grout lines
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 14);
    tex.anisotropy = 4;
    return tex;
  }, []);

  // Pathway bollard lights
  const bollards = useMemo(() => {
    return [14.5, 11.5, 8.5, 5.5, 2.5].map((zPos, i) => ({
      id: i,
      left: [-2.35, 0, zPos] as [number, number, number],
      right: [2.35, 0, zPos] as [number, number, number],
    }));
  }, []);

  // Subtle animated directional chevron markers on the walkway
  useFrame(({ clock }) => {
    if (!chevronGroupRef.current) return;
    const t = clock.getElapsedTime();
    chevronGroupRef.current.children.forEach((child, idx) => {
      const phase = (t * 1.4 - idx * 0.45) % (Math.PI * 2);
      const pulse = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(phase));
      const mesh = child as THREE.Mesh;
      if (mesh.material && "opacity" in mesh.material) {
        (mesh.material as THREE.MeshBasicMaterial).opacity = pulse;
      }
    });
  });

  return (
    <group>
      {/* Surrounding Plaza Sandstone Pavers */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 10]}>
        <planeGeometry args={[36, 24]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.78} metalness={0.05} />
      </mesh>

      {/* Central Stone-Tiled Pedestrian Walkway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 10]}>
        <planeGeometry args={[4.4, 21]} />
        <meshStandardMaterial
          map={tileTexture || undefined}
          color="#F8FAFC"
          roughness={0.55}
          metalness={0.08}
        />
      </mesh>

      {/* Subtle Cyan/Blue Edge Light Strips */}
      <mesh position={[-2.2, 0.02, 10]}>
        <boxGeometry args={[0.05, 0.015, 20.5]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>
      <mesh position={[2.2, 0.02, 10]}>
        <boxGeometry args={[0.05, 0.015, 20.5]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>

      {/* Subtle Animated Directional Floor Markers */}
      <group ref={chevronGroupRef} position={[0, 0.02, 0]}>
        {[12.5, 10.5, 8.5, 6.5, 4.5].map((zPos, i) => (
          <mesh key={i} position={[0, 0, zPos]} rotation={[-Math.PI / 2, 0, Math.PI]}>
            <ringGeometry args={[0.22, 0.3, 3]} />
            <meshBasicMaterial color="#0EA5E9" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>

      {/* Low-Profile Pathway Bollard Lights */}
      {bollards.map((b) => (
        <React.Fragment key={b.id}>
          {[b.left, b.right].map((pos, sideIdx) => (
            <group key={sideIdx} position={pos}>
              <mesh position={[0, 0.32, 0]}>
                <boxGeometry args={[0.14, 0.64, 0.14]} />
                <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.7} />
              </mesh>
              <mesh position={[0, 0.56, 0]}>
                <boxGeometry args={[0.15, 0.12, 0.15]} />
                <meshStandardMaterial
                  color={lightsOn ? "#FEF3C7" : "#CBD5E1"}
                  emissive={lightsOn ? "#FDE68A" : "#000000"}
                  emissiveIntensity={lightsOn ? 3.2 : 0}
                  toneMapped={false}
                />
              </mesh>
            </group>
          ))}
        </React.Fragment>
      ))}
    </group>
  );
}
