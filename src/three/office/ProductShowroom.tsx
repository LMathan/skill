"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { GlbProp } from "@/three/components/GlbProp";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface ProductShowroomProps {
  deviceTier?: DeviceTier;
  onSelectProduct?: (productId: string) => void;
  scrollProgressRef?: React.MutableRefObject<number>;
}

const PRODUCTS = [
  {
    id: "active-pulse",
    title: "Active Pulse",
    tagline: "Smart Workspace Device",
    color: "#0EA5E9",
    pos: [-3.1, 0, -58.5] as [number, number, number],
  },
  {
    id: "expensemate",
    title: "ExpenseMate",
    tagline: "Group Expense & Budget App",
    color: "#2563EB",
    pos: [0, 0, -58.5] as [number, number, number],
  },
  {
    id: "mavio",
    title: "MAVIO",
    tagline: "Campus Transit Management",
    color: "#F59E0B",
    pos: [3.1, 0, -58.5] as [number, number, number],
  },
];

export function ProductShowroom({
  deviceTier: _deviceTier,
  onSelectProduct,
  scrollProgressRef,
}: ProductShowroomProps) {
  const pedestalsRef = useRef<Array<THREE.Group | null>>([]);
  const exitLeftDoorRef = useRef<THREE.Mesh>(null);
  const exitRightDoorRef = useRef<THREE.Mesh>(null);
  const logoTexture = useTexture("/logo/logo.png");
  const activePulseTex = useTexture("/products/app_dashboard.jpeg");
  const expenseMateLogoTex = useTexture("/products/ExpenseMate/logo.jpg");
  const mavioTex = useTexture("/products/mavio/home.png");
  const mavioLogoTex = useTexture("/products/mavio/logo.png");

  // Left Wall: OUR DELIVERY PROCESS CanvasTexture
  const lifecycleTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = "#38BDF8";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("OUR DELIVERY PROCESS", 32, 46);

    const stages = [
      "01. Discover",
      "02. Design",
      "03. Develop",
      "04. Test",
      "05. Deploy & Support",
    ];
    stages.forEach((s, i) => {
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(32, 68 + i * 44, 448, 34);
      ctx.fillStyle = "#0EA5E9";
      ctx.fillRect(32, 68 + i * 44, 6, 34);
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(s, 52, 90 + i * 44);
    });

    return new THREE.CanvasTexture(canvas);
  }, []);

  // Right Wall: FROM DEVELOPMENT TO REAL-WORLD IMPACT CanvasTexture
  const deploymentTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = "#38BDF8";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText("FROM DEVELOPMENT TO REAL-WORLD IMPACT", 28, 44);

    const steps = [
      "Application (Next.js / Mobile)",
      "Backend Services (REST / GraphQL)",
      "Database & Integrations",
      "Automated Testing",
      "Production Deployment",
    ];
    steps.forEach((s, i) => {
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(64, 66 + i * 46, 384, 34);
      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 2;
      ctx.strokeRect(64, 66 + i * 46, 384, 34);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(s, 84, 88 + i * 46);
    });

    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    pedestalsRef.current.forEach((ped, idx) => {
      if (ped) {
        ped.rotation.y = Math.sin(t * 0.6 + idx * 1.1) * 0.08;
      }
    });
      // Auto-open right-side Exit Glass Doors when visitor approaches (s >= 0.80)
    if (scrollProgressRef) {
      const s = scrollProgressRef.current;
      const openP = THREE.MathUtils.clamp((s - 0.80) / 0.08, 0, 1);
      const ease = openP * openP * (3 - 2 * openP);
      if (exitLeftDoorRef.current) exitLeftDoorRef.current.position.z = -0.78 - ease * 1.35;
      if (exitRightDoorRef.current) exitRightDoorRef.current.position.z = 0.78 + ease * 1.35;
    }
  });

  // Polished stone-tile PBR texture for Contact Lounge floor
  const loungeFloorTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 6);
    tex.anisotropy = 4;
    return tex;
  }, []);

  // Right Wall: CONNECT WITH US CanvasTexture (real SkillForge contact info)
  const connectTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(0, 0, 512, 420);
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 412);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("Connect With Us", 36, 54);

    const items = [
      { label: "Email Us", val: "info@skillforgetechnology.app" },
      { label: "Call Us", val: "+91 93455 18760" },
      { label: "Book a Meeting", val: "Schedule a discussion" },
      { label: "Visit Our Office", val: "Perundurai R&D Hub, Tamil Nadu" },
    ];
    items.forEach((it, i) => {
      ctx.fillStyle = "#172554";
      ctx.fillRect(32, 82 + i * 78, 448, 62);
      ctx.fillStyle = "#38BDF8";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(it.label, 52, 108 + i * 78);
      ctx.fillStyle = "#E0F2FE";
      ctx.font = "14px sans-serif";
      ctx.fillText(it.val, 52, 130 + i * 78);
    });

    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* ----------------------------------------------------------- */}
      {/* 1. SHOWROOM ARCHITECTURE: FLOOR, CEILING & BACK WALL        */}
      {/* ----------------------------------------------------------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -58.5]}>
        <planeGeometry args={[18, 13]} />
        <meshStandardMaterial
          map={loungeFloorTexture || undefined}
          color="#FFFFFF"
          roughness={0.22}
          metalness={0.12}
        />
      </mesh>

      {/* Ceiling & Recessed Linear Architectural Lighting */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.35, -58.5]}>
        <planeGeometry args={[18, 13]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.32, -58.5]}>
        <ringGeometry args={[3.4, 3.55, 64]} />
        <meshBasicMaterial color="#FEF3C7" />
      </mesh>

      {/* Back Branded Feature Wall with Wood Slat Accents */}
      <group position={[0, 2.2, -64.2]}>
        <mesh>
          <boxGeometry args={[18, 4.4, 0.2]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
        </mesh>
        {[-7.2, -6.6, -6.0, 6.0, 6.6, 7.2].map((xOff, i) => (
          <mesh key={i} position={[xOff, 0, 0.12]}>
            <boxGeometry args={[0.14, 4.2, 0.06]} />
            <meshStandardMaterial color="#B45309" roughness={0.65} />
          </mesh>
        ))}
        {/* Three Layered Recessed Product Exhibition Niches */}
        {[-3.1, 0, 3.1].map((xBay, i) => (
          <group key={i} position={[xBay, -0.7, 0.12]}>
            {/* Recessed Niche Backing */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[2.3, 1.9, 0.04]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.4} metalness={0.08} />
            </mesh>
            {/* Left & Right Architectural Pilasters */}
            <mesh position={[-1.18, 0, 0.08]}>
              <boxGeometry args={[0.14, 1.94, 0.14]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
            </mesh>
            <mesh position={[1.18, 0, 0.08]}>
              <boxGeometry args={[0.14, 1.94, 0.14]} />
              <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
            </mesh>
            {/* Indirect Top-Lintel Warm LED */}
            <mesh position={[0, 0.94, 0.08]}>
              <boxGeometry args={[2.22, 0.04, 0.06]} />
              <meshBasicMaterial color="#FEF3C7" />
            </mesh>
          </group>
        ))}
        <mesh position={[-2.4, 1.28, 0.16]}>
          <planeGeometry args={[2.2, 0.62]} />
          <meshBasicMaterial map={logoTexture} transparent />
        </mesh>
        <Text
          position={[1.6, 1.38, 0.16]}
          fontSize={0.22}
          color="#172B3A"
          anchorX="center"
          anchorY="middle"
        >
          PRODUCT SHOWCASE & DELIVERY
        </Text>
        <Text
          position={[1.6, 1.06, 0.16]}
          fontSize={0.11}
          color="#475569"
          anchorX="center"
          anchorY="middle"
        >
          From engineering to real-world impact.
        </Text>
      </group>

      {/* ----------------------------------------------------------- */}
      {/* 2. THREE ARCHITECTURAL EXHIBITION COUNTERS                  */}
      {/* ----------------------------------------------------------- */}
      {PRODUCTS.map((prod, idx) => (
        <group
          key={prod.id}
          position={prod.pos}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct?.(prod.id);
          }}
        >
          {/* Stepped Architectural Exhibition Counter */}
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[1.65, 0.12, 1.05]} />
            <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <boxGeometry args={[1.48, 0.72, 0.88]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.28} metalness={0.08} />
          </mesh>
          {/* Natural Wood Accent Band */}
          <mesh position={[0, 0.86, 0]}>
            <boxGeometry args={[1.54, 0.06, 0.94]} />
            <meshStandardMaterial color="#B45309" roughness={0.6} />
          </mesh>
          {/* Subtle Accent Under-Glow */}
          <mesh position={[0, 0.13, 0]}>
            <boxGeometry args={[1.56, 0.02, 0.96]} />
            <meshBasicMaterial color={prod.color} />
          </mesh>

          {/* Overhead Recessed Warm Spotlight Canister */}
          <mesh position={[0, 4.3, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.06, 16]} />
            <meshBasicMaterial color="#FEF3C7" />
          </mesh>

          {/* Physical Product Presentation on Counter */}
          <group
            ref={(el) => {
              pedestalsRef.current[idx] = el;
            }}
            position={[0, 1.32, 0]}
          >
            {prod.id === "active-pulse" ? (
              <group>
                {/* Large 3D Active Pulse Keychain Hardware Fob */}
                <group position={[0, -0.05, 0]}>
                  <mesh>
                    <boxGeometry args={[0.42, 0.68, 0.1]} />
                    <meshStandardMaterial color="#1E3A5F" roughness={0.32} metalness={0.38} />
                  </mesh>
                  {/* Top Keyring Loop */}
                  <mesh position={[0.07, 0.38, 0]} rotation={[0, 0, -0.2]}>
                    <torusGeometry args={[0.095, 0.016, 12, 24]} />
                    <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.2} />
                  </mesh>
                  {/* Glowing Cyan Pulse Line & Status LED */}
                  <mesh position={[0, 0.14, 0.055]}>
                    <boxGeometry args={[0.24, 0.025, 0.006]} />
                    <meshBasicMaterial color="#38BDF8" />
                  </mesh>
                  <mesh position={[-0.12, -0.2, 0.055]}>
                    <circleGeometry args={[0.024, 16]} />
                    <meshBasicMaterial color="#38BDF8" />
                  </mesh>
                </group>
              </group>
            ) : prod.id === "expensemate" ? (
              <group>
                {/* Large Upright Smartphone Exhibition Frame */}
                <mesh position={[0, 0.08, 0]}>
                  <boxGeometry args={[0.52, 0.96, 0.045]} />
                  <meshStandardMaterial color="#1E293B" roughness={0.2} metalness={0.7} />
                </mesh>
                <mesh position={[0, 0.08, 0.025]}>
                  <planeGeometry args={[0.47, 0.89]} />
                  <meshBasicMaterial map={expenseMateLogoTex} />
                </mesh>
              </group>
            ) : (
              <group>
                {/* Large MAVIO Logo & 3D School Bus GLB */}
                <mesh position={[-0.36, 0.05, 0]}>
                  <planeGeometry args={[0.46, 0.46]} />
                  <meshBasicMaterial map={mavioLogoTex} transparent />
                </mesh>
                <GlbProp
                  path="/models/school-bus.glb"
                  targetHeight={0.56}
                  position={[0.24, -0.38, 0.05]}
                  rotation={[0, -Math.PI / 5, 0]}
                />
              </group>
            )}
          </group>

          {/* Clean Counter-Mounted Plaque */}
          <Text
            position={[0, 2.02, 0]}
            fontSize={0.14}
            color="#172B3A"
            anchorX="center"
            anchorY="middle"
          >
            {prod.title}
          </Text>
          <Text
            position={[0, 1.84, 0]}
            fontSize={0.072}
            color="#475569"
            anchorX="center"
            anchorY="middle"
          >
            {`${prod.tagline} • Click to Explore`}
          </Text>
        </group>
      ))}

      {/* ----------------------------------------------------------- */}
      {/* 3. LEFT & RIGHT INTERACTIVE WALL DISPLAYS                   */}
      {/* ----------------------------------------------------------- */}
      {/* Left Wall: OUR DELIVERY PROCESS */}
      <mesh position={[-8.6, 2.1, -58.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.6, 2.8]} />
        <meshBasicMaterial map={lifecycleTexture || undefined} />
      </mesh>

      {/* Right Wall: FROM DEVELOPMENT TO REAL-WORLD IMPACT (Mounted cleanly on wall) */}
      <mesh position={[8.85, 2.1, -59.8]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[4.2, 2.6]} />
        <meshBasicMaterial map={deploymentTexture || undefined} />
      </mesh>

      {/* ----------------------------------------------------------- */}
      {/* 4. LEFT LOUNGE AREA (GLB Sofa, Coffee Table & Plants)       */}
      {/* ----------------------------------------------------------- */}
      <group position={[-5.8, 0, -55.8]}>
        <GlbProp
          path="/models/big-sofa.glb"
          targetHeight={0.85}
          position={[0, 0, 0]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/tableCoffee.glb"
          targetHeight={0.42}
          position={[1.1, 0, 0.4]}
        />
        <GlbProp
          path="/models/transit-Plant_01_Art.glb"
          targetHeight={1.3}
          position={[-1.4, 0, -1.2]}
        />
      </group>

      {/* ----------------------------------------------------------- */}
      {/* 5. RIGHT CLIENT CONSULTATION AREA (Clear of Exit Path)      */}
      {/* ----------------------------------------------------------- */}
      <group position={[6.2, 0, -52.2]}>
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/tableRound.glb"
          targetHeight={0.76}
          position={[0, 0, 0]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/laptop.glb"
          targetHeight={0.22}
          position={[0, 0.76, 0]}
          rotation={[0, -0.5, 0]}
        />
        {[
          { x: -0.85, z: 0, rot: Math.PI / 2 },
          { x: 0.85, z: 0, rot: -Math.PI / 2 },
          { x: 0, z: -0.85, rot: 0 },
          { x: 0, z: 0.85, rot: Math.PI },
        ].map((c, i) => (
          <GlbProp
            key={i}
            path="/models/kenney_furniture-kit/Models/GLTF format/chairModernCushion.glb"
            targetHeight={0.92}
            position={[c.x, 0, c.z]}
            rotation={[0, c.rot, 0]}
          />
        ))}
        <GlbProp
          path="/models/decration-flower-pot.glb"
          targetHeight={0.95}
          position={[1.5, 0, -1.4]}
        />
      </group>

      {/* ----------------------------------------------------------- */}
      {/* 6. RIGHT EXIT GLASS DOOR & OUTDOOR STREET WITH VEHICLES     */}
      {/* ----------------------------------------------------------- */}
      {/* Solid Architectural Wall Panels Flanking Glass Exit Door */}
      <mesh position={[9.0, 2.1, -50.2]}>
        <boxGeometry args={[0.18, 4.2, 6.4]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.55} />
      </mesh>
      <mesh position={[9.0, 2.1, -60.2]}>
        <boxGeometry args={[0.18, 4.2, 7.2]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.55} />
      </mesh>

      {/* Glass Exit Door Frame & Auto-Sliding Doors at x = 9.0, z = -55.0 */}
      <group position={[9.0, 0, -55.0]}>
        {/* Left & Right Auto-Sliding Glass Doors */}
        <mesh ref={exitLeftDoorRef} position={[0, 1.55, -0.78]}>
          <boxGeometry args={[0.04, 3.05, 1.52]} />
          <meshPhysicalMaterial color="#BAE6FD" roughness={0.08} transparent opacity={0.58} />
        </mesh>
        <mesh ref={exitRightDoorRef} position={[0, 1.55, 0.78]}>
          <boxGeometry args={[0.04, 3.05, 1.52]} />
          <meshPhysicalMaterial color="#BAE6FD" roughness={0.08} transparent opacity={0.58} />
        </mesh>
        <mesh position={[0, 1.6, -1.6]}>
          <boxGeometry args={[0.16, 3.2, 0.16]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.6, 1.6]}>
          <boxGeometry args={[0.16, 3.2, 0.16]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0, 3.25, 0]}>
          <boxGeometry args={[0.22, 0.18, 3.2]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.7} />
        </mesh>
        <Text
          position={[-0.13, 3.0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.14}
          color="#0EA5E9"
          anchorX="center"
          anchorY="middle"
        >
          CONTACT LOUNGE
        </Text>
      </group>

      {/* ----------------------------------------------------------- */}
      {/* 6. FINAL CONTACT EXPERIENCE LOUNGE (x: 9.0 to 23.0)         */}
      {/* ----------------------------------------------------------- */}
      {/* Polished Stone Floor & Circular Visitor Interaction Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[16.0, -0.01, -55.0]}>
        <planeGeometry args={[14.0, 14.0]} />
        <meshStandardMaterial
          map={loungeFloorTexture || undefined}
          color="#FFFFFF"
          roughness={0.22}
          metalness={0.12}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[12.8, 0.01, -55.0]}>
        <ringGeometry args={[0.75, 0.88, 48]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0EA5E9"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>

      {/* Ceiling, Wood Slat Feature & Linear LED Lights */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[16.0, 4.3, -55.0]}>
        <planeGeometry args={[14.0, 14.0]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
      </mesh>
      <mesh position={[16.0, 4.24, -55.0]}>
        <boxGeometry args={[8.0, 0.08, 6.0]} />
        <meshStandardMaterial color="#B45309" roughness={0.65} />
      </mesh>
      {/* Ceiling Perimeter Linear LED Strips */}
      <mesh position={[16.0, 4.23, -58.05]}>
        <boxGeometry args={[8.1, 0.04, 0.08]} />
        <meshStandardMaterial color="#FEF3C7" emissive="#FDE68A" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
      <mesh position={[16.0, 4.23, -51.95]}>
        <boxGeometry args={[8.1, 0.04, 0.08]} />
        <meshStandardMaterial color="#FEF3C7" emissive="#FDE68A" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
      {/* Side Wall Accent Light Strips */}
      <mesh position={[15.5, 2.2, -60.5]}>
        <boxGeometry args={[0.04, 3.6, 0.06]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <mesh position={[15.5, 2.2, -49.5]}>
        <boxGeometry args={[0.04, 3.6, 0.06]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>

      {/* Centre: SkillForge Feature Wall (x = 22.8, facing -X) */}
      <group position={[22.8, 2.15, -55.0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[13.6, 4.3, 0.2]} />
          <meshStandardMaterial color="#FAF8F5" roughness={0.45} />
        </mesh>
        {/* Wood Slat Borders */}
        {[-5.2, -4.7, -4.2, 4.2, 4.7, 5.2].map((xOff, i) => (
          <mesh key={i} position={[xOff, 0, 0.12]}>
            <boxGeometry args={[0.14, 4.2, 0.06]} />
            <meshStandardMaterial color="#B45309" roughness={0.65} />
          </mesh>
        ))}
        {/* Official SkillForge Logo */}
        <mesh position={[0, 1.05, 0.13]}>
          <planeGeometry args={[2.4, 0.68]} />
          <meshBasicMaterial map={logoTexture} transparent />
        </mesh>
        <Text
          position={[0, 0.35, 0.13]}
          fontSize={0.34}
          color="#172B3A"
          anchorX="center"
          anchorY="middle"
        >
          Let&apos;s Build Together
        </Text>
        <Text
          position={[0, -0.15, 0.13]}
          fontSize={0.13}
          color="#475569"
          anchorX="center"
          anchorY="middle"
          maxWidth={6.0}
          textAlign="center"
        >
          Have an idea, project or digital challenge? Talk to our team and turn it into a real solution.
        </Text>
      </group>

      {/* Right: CONNECT WITH US Holographic Display (Clear of Kiosk, with Neon Border) */}
      <group position={[19.2, 2.0, -50.2]} rotation={[0, -Math.PI / 2 - 0.35, 0]}>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct?.("contact-kiosk");
          }}
        >
          <planeGeometry args={[3.4, 2.8]} />
          <meshBasicMaterial map={connectTexture || undefined} />
        </mesh>
        {/* Glowing Cyan Neon Perimeter Frame */}
        <mesh position={[0, 1.42, 0.01]}>
          <boxGeometry args={[3.46, 0.04, 0.03]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        <mesh position={[0, -1.42, 0.01]}>
          <boxGeometry args={[3.46, 0.04, 0.03]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
      </group>

      {/* Centre-Right: Freestanding CONTACT SKILLFORGE Touchscreen Kiosk (Clear of Connect Display) */}
      <group
        position={[16.5, 0, -53.2]}
        rotation={[0, -Math.PI / 1.9, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProduct?.("contact-kiosk");
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[1.3, 1.9, 0.18]} />
          <meshStandardMaterial color="#0F172A" roughness={0.25} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <boxGeometry args={[1.38, 0.06, 0.35]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.02, 0.1]}>
          <planeGeometry args={[1.12, 1.45]} />
          <meshBasicMaterial color="#1E3A8A" />
        </mesh>
        <Text
          position={[0, 1.35, 0.11]}
          fontSize={0.088}
          color="#FFFFFF"
          letterSpacing={0.04}
          maxWidth={1.0}
          anchorX="center"
          anchorY="middle"
        >
          CONTACT SKILLFORGE
        </Text>
        <Text
          position={[0, 1.02, 0.11]}
          fontSize={0.072}
          color="#E0F2FE"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.95}
          textAlign="center"
        >
          Start a conversation. Request a demo or share your requirements.
        </Text>
        <mesh position={[0, 0.62, 0.11]}>
          <planeGeometry args={[0.75, 0.22]} />
          <meshBasicMaterial color="#0EA5E9" />
        </mesh>
        <Text
          position={[0, 0.62, 0.12]}
          fontSize={0.075}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          GET IN TOUCH →
        </Text>
      </group>

      {/* Left Corner: Client Lounge (Visible in Camera Frame) */}
      <group position={[15.2, 0, -57.8]}>
        <GlbProp
          path="/models/receptio-shofa.glb"
          targetHeight={0.85}
          position={[0, 0, 0]}
          rotation={[0, Math.PI / 5, 0]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/tableCoffee.glb"
          targetHeight={0.42}
          position={[0.8, 0, 1.1]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/loungeChair.glb"
          targetHeight={0.82}
          position={[1.9, 0, 1.4]}
          rotation={[0, -Math.PI / 1.4, 0]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/lampRoundFloor.glb"
          targetHeight={1.65}
          position={[-1.4, 0, -0.2]}
        />
        <GlbProp
          path="/models/kenney_furniture-kit/Models/GLTF format/rugRectangle.glb"
          targetHeight={0.02}
          position={[0.6, 0, 0.9]}
        />
        <GlbProp
          path="/models/transit-Plant_01_Art.glb"
          targetHeight={1.3}
          position={[-1.6, 0, -0.8]}
        />
        <GlbProp
          path="/models/decration-flower-pot.glb"
          targetHeight={0.95}
          position={[7.2, 0, 0.4]}
        />
      </group>
    </group>
  );
}
