"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

export type WorkstationScreenType =
  | "web"
  | "mobile"
  | "saas"
  | "uiux"
  | "backend";

interface MonitorScreenProps {
  type: WorkstationScreenType;
  width?: number;
  height?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export function MonitorScreen({
  type,
  width = 0.72,
  height = 0.42,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: MonitorScreenProps) {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    if (type === "web") {
      // Dark Code Editor + Light Browser Preview split
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, 256, 300);
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(0, 0, 256, 26);
      const codeColors = ["#38BDF8", "#A78BFA", "#34D399", "#F472B6", "#94A3B8"];
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = codeColors[i % codeColors.length];
        ctx.fillRect(18 + (i % 3) * 14, 42 + i * 18, 70 + (i % 4) * 28, 8);
      }

      // Browser Preview
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(256, 0, 256, 300);
      ctx.fillStyle = "#2563EB";
      ctx.fillRect(272, 36, 224, 68);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText("Build Better Web Apps", 286, 74);
      ctx.fillStyle = "#E2E8F0";
      ctx.fillRect(272, 120, 105, 80);
      ctx.fillRect(390, 120, 106, 80);
    } else if (type === "mobile") {
      // Mobile App Interface Builder
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, 512, 300);
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(0, 0, 512, 30);
      // 3 Phone Artboards
      [60, 200, 340].forEach((x, idx) => {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(x, 48, 110, 220);
        ctx.strokeStyle = "#CBD5E1";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, 48, 110, 220);
        ctx.fillStyle = idx === 1 ? "#6366F1" : "#0EA5E9";
        ctx.fillRect(x + 10, 62, 90, 52);
        ctx.fillStyle = "#E2E8F0";
        ctx.fillRect(x + 10, 126, 90, 24);
        ctx.fillRect(x + 10, 160, 90, 24);
      });
    } else if (type === "saas") {
      // SaaS Analytics Dashboard
      ctx.fillStyle = "#F1F5F9";
      ctx.fillRect(0, 0, 512, 300);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, 96, 300);
      // KPI Cards
      ["#2563EB", "#7C3AED", "#0EA5E9"].forEach((c, i) => {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(114 + i * 130, 22, 116, 62);
        ctx.fillStyle = c;
        ctx.fillRect(124 + i * 130, 34, 42, 10);
      });
      // Chart Area
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(114, 102, 376, 174);
      [0, 1, 2, 3, 4, 5, 6].forEach((b) => {
        ctx.fillStyle = b % 2 === 0 ? "#3B82F6" : "#8B5CF6";
        const h = 40 + ((b * 27) % 100);
        ctx.fillRect(140 + b * 48, 252 - h, 26, h);
      });
    } else if (type === "uiux") {
      // UI/UX Design Canvas
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(0, 0, 512, 300);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, 80, 300);
      ctx.fillRect(432, 0, 80, 300);
      // Artboard
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(108, 34, 296, 232);
      ctx.fillStyle = "#ECFEFF";
      ctx.fillRect(124, 50, 264, 70);
      ctx.fillStyle = "#6366F1";
      ctx.fillRect(140, 72, 110, 26);
      ctx.fillStyle = "#E2E8F0";
      ctx.fillRect(124, 136, 125, 110);
      ctx.fillRect(263, 136, 125, 110);
    } else {
      // Backend & API Architecture
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, 512, 300);
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(18, 20, 220, 260);
      ctx.fillRect(256, 20, 238, 260);
      // API Endpoints
      ["GET /api/v1/users", "POST /api/v1/auth", "GET /api/v1/metrics", "PUT /api/v1/sync"].forEach(
        (ep, i) => {
          ctx.fillStyle = i % 2 === 0 ? "#10B981" : "#38BDF8";
          ctx.font = "bold 12px monospace";
          ctx.fillText(ep, 32, 56 + i * 44);
        }
      );
      // DB Nodes
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 2;
      ctx.strokeRect(286, 54, 80, 46);
      ctx.strokeRect(390, 54, 80, 46);
      ctx.strokeRect(338, 160, 80, 46);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }, [type]);

  return (
    <group position={position} rotation={rotation}>
      {/* Monitor Bezel */}
      <mesh>
        <boxGeometry args={[width + 0.04, height + 0.04, 0.03]} />
        <meshStandardMaterial color="#0F172A" roughness={0.25} metalness={0.5} />
      </mesh>
      {/* Active UI Screen */}
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture || undefined} color="#FFFFFF" />
      </mesh>
    </group>
  );
}
