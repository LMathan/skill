"use client";

import React, { useEffect, useRef } from "react";
import type { ServiceItem } from "@/types";

interface ServiceVisualProps {
  type: ServiceItem["visualType"];
  active: boolean;
}

export function ServiceVisual({ type, active }: ServiceVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let t = 0;

    const render = () => {
      t += 0.022;
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      if (type === "modules") {
        // 1. Software Development: Layered Software Architecture with Interconnected Modules
        const layers = [
          { name: "Client & Mobile Surfaces", y: 55, color: "#218C83", count: 4 },
          { name: "API Gateway & Router Core", y: 110, color: "#2563EB", count: 3 },
          { name: "Domain Services & Logic", y: 165, color: "#218C83", count: 5 },
          { name: "Distributed Data Stores", y: 220, color: "#7C3AED", count: 3 },
        ];

        layers.forEach((layer, idx) => {
          if (idx < layers.length - 1) {
            const next = layers[idx + 1];
            ctx.beginPath();
            ctx.strokeStyle = "rgba(82, 107, 122, 0.2)";
            ctx.lineWidth = 1;
            ctx.moveTo(width / 2, layer.y + 14);
            ctx.lineTo(width / 2, next.y - 14);
            ctx.stroke();

            // Animated signal pulse
            const progress = (t * 0.75 + idx * 0.3) % 1;
            const py = layer.y + 14 + (next.y - 14 - (layer.y + 14)) * progress;
            ctx.beginPath();
            ctx.fillStyle = "#218C83";
            ctx.arc(width / 2, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          const hoverOffset = active ? Math.sin(t * 1.5 + idx * 0.6) * 3 : 0;
          const plateWidth = 260 - idx * 14;
          const px = (width - plateWidth) / 2;
          const py = layer.y + hoverOffset;

          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = active ? layer.color : "#E5E9E7";
          ctx.lineWidth = active ? 1.5 : 1;

          ctx.beginPath();
          ctx.roundRect(px, py - 14, plateWidth, 28, 8);
          ctx.fill();
          ctx.stroke();

          // Submodule indicators
          const blockW = (plateWidth - 36) / layer.count;
          for (let b = 0; b < layer.count; b++) {
            const bx = px + 12 + b * (blockW + 4);
            ctx.fillStyle = active ? "rgba(33, 140, 131, 0.15)" : "#F1F0E9";
            ctx.fillRect(bx, py - 6, blockW - 4, 12);
          }

          ctx.font = "bold 10px monospace";
          ctx.fillStyle = active ? "#172B3A" : "#526B7A";
          ctx.textAlign = "center";
          ctx.fillText(layer.name, width / 2, py + 3);
        });
      } else if (type === "neural") {
        // 2. AI & Data Solutions: Neural Network with Meaningful Data Flow
        const layers = [3, 5, 5, 3];
        const layerX = [60, 140, 220, 300];
        const nodes: Array<Array<{ x: number; y: number }>> = [];

        layers.forEach((count, lIdx) => {
          const lNodes: Array<{ x: number; y: number }> = [];
          const stepY = 200 / (count + 1);
          for (let n = 0; n < count; n++) {
            lNodes.push({
              x: layerX[lIdx],
              y: 40 + (n + 1) * stepY,
            });
          }
          nodes.push(lNodes);
        });

        // Synapses
        for (let l = 0; l < nodes.length - 1; l++) {
          const currL = nodes[l];
          const nextL = nodes[l + 1];

          currL.forEach((na, i) => {
            nextL.forEach((nb, j) => {
              const weight = Math.sin(t * 1.6 + i * 0.7 + j * 0.5) * 0.5 + 0.5;
              ctx.beginPath();
              ctx.strokeStyle = active
                ? `rgba(33, 140, 131, ${0.15 + weight * 0.35})`
                : "rgba(82, 107, 122, 0.12)";
              ctx.lineWidth = active ? 1 + weight : 0.8;
              ctx.moveTo(na.x, na.y);
              ctx.lineTo(nb.x, nb.y);
              ctx.stroke();

              // Inference signal
              if (active && (i + j) % 3 === 0) {
                const signalProg = (t * 0.85 + (i + j) * 0.15) % 1;
                const sx = na.x + (nb.x - na.x) * signalProg;
                const sy = na.y + (nb.y - na.y) * signalProg;
                ctx.beginPath();
                ctx.fillStyle = "#2563EB";
                ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
                ctx.fill();
              }
            });
          });
        }

        // Nodes
        nodes.forEach((layer, lIdx) => {
          layer.forEach((node, nIdx) => {
            const pulse = Math.sin(t * 2.2 + lIdx + nIdx) * 0.5 + 0.5;
            ctx.beginPath();
            ctx.fillStyle = active ? (lIdx === 3 ? "#2563EB" : "#218C83") : "#E5E9E7";
            ctx.arc(node.x, node.y, 4 + pulse * 1.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.strokeStyle = "rgba(33, 140, 131, 0.3)";
            ctx.lineWidth = 1;
            ctx.arc(node.x, node.y, 6.5 + pulse * 1.8, 0, Math.PI * 2);
            ctx.stroke();
          });
        });
      } else if (type === "pcb") {
        // 3. Embedded Systems: Realistic Circuit Board and Processor Visualisation
        const cx = width / 2;
        const cy = height / 2;

        ctx.strokeStyle = active ? "#218C83" : "#E5E9E7";
        ctx.lineWidth = 1.5;

        const traces = [
          [-120, -60, -50, -60, -35, -35],
          [-120, 0, -35, 0],
          [-120, 60, -50, 60, -35, 35],
          [120, -60, 50, -60, 35, -35],
          [120, 0, 35, 0],
          [120, 60, 50, 60, 35, 35],
        ];

        traces.forEach((tr) => {
          ctx.beginPath();
          ctx.moveTo(cx + tr[0], cy + tr[1]);
          for (let i = 2; i < tr.length; i += 2) {
            ctx.lineTo(cx + tr[i], cy + tr[i + 1]);
          }
          ctx.stroke();
        });

        if (active) {
          traces.forEach((tr, idx) => {
            const prog = (t * 0.75 + idx * 0.25) % 1;
            const startX = cx + tr[0];
            const startY = cy + tr[1];
            const endX = cx + tr[tr.length - 2];
            const endY = cy + tr[tr.length - 1];
            const bx = startX + (endX - startX) * prog;
            const by = startY + (endY - startY) * prog;

            ctx.beginPath();
            ctx.fillStyle = "#2563EB";
            ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        // Central IC Core
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = active ? "#218C83" : "#E5E9E7";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 40, cy - 40, 80, 80, 8);
        ctx.fill();
        ctx.stroke();

        // IC pins
        for (let p = -30; p <= 30; p += 12) {
          ctx.fillStyle = active ? "#2563EB" : "#E5E9E7";
          ctx.fillRect(cx + p - 2, cy - 44, 4, 4);
          ctx.fillRect(cx + p - 2, cy + 40, 4, 4);
          ctx.fillRect(cx - 44, cy + p - 2, 4, 4);
          ctx.fillRect(cx + 40, cy + p - 2, 4, 4);
        }

        ctx.font = "bold 11px monospace";
        ctx.fillStyle = "#172B3A";
        ctx.textAlign = "center";
        ctx.fillText("MCU CORE", cx, cy + 4);
      } else if (type === "iot") {
        // 4. Automation & IoT: Real Connected-Device Architecture
        const cx = width / 2;
        const cy = height / 2;

        const waveR = ((t * 35) % 85) + 15;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(33, 140, 131, ${1 - waveR / 100})`;
        ctx.lineWidth = 1.5;
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();

        const nodes = 6;
        for (let i = 0; i < nodes; i++) {
          const angle = (i * Math.PI * 2) / nodes + t * 0.12;
          const dist = 75;
          const nx = cx + Math.cos(angle) * dist;
          const ny = cy + Math.sin(angle) * dist;

          ctx.beginPath();
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = active ? "rgba(33, 140, 131, 0.45)" : "#E5E9E7";
          ctx.moveTo(cx, cy);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.fillStyle = active ? "#218C83" : "#E5E9E7";
          ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.strokeStyle = "rgba(33, 140, 131, 0.3)";
          ctx.arc(nx, ny, 8.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = active ? "#218C83" : "#E5E9E7";
        ctx.lineWidth = 2;
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = "bold 9px monospace";
        ctx.fillStyle = "#172B3A";
        ctx.textAlign = "center";
        ctx.fillText("GATEWAY", cx, cy + 3);
      } else {
        // 5. Digital Solutions: Layered Digital Interface Presentation
        const px = 45;
        const py = 35;
        const pw = width - 90;
        const ph = height - 70;

        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = active ? "#218C83" : "#E5E9E7";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#F1F0E9";
        ctx.fillRect(px, py, pw, 24);

        ctx.fillStyle = "#EF4444";
        ctx.beginPath();
        ctx.arc(px + 14, py + 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F59E0B";
        ctx.beginPath();
        ctx.arc(px + 26, py + 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#10B981";
        ctx.beginPath();
        ctx.arc(px + 38, py + 12, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.strokeStyle = active ? "#218C83" : "#526B7A";
        ctx.lineWidth = 2;
        const chartY = py + 85;
        for (let x = 0; x < pw - 30; x += 5) {
          const val = Math.sin(t * 2.0 + x * 0.05) * 20;
          const cxPt = px + 15 + x;
          const cyPt = chartY + val;
          if (x === 0) ctx.moveTo(cxPt, cyPt);
          else ctx.lineTo(cxPt, cyPt);
        }
        ctx.stroke();

        const cardW = (pw - 40) / 3;
        for (let c = 0; c < 3; c++) {
          const cardX = px + 15 + c * (cardW + 5);
          ctx.fillStyle = active ? "rgba(33, 140, 131, 0.1)" : "#F7F8F5";
          ctx.beginPath();
          ctx.roundRect(cardX, py + 130, cardW, 40, 6);
          ctx.fill();

          ctx.fillStyle = active ? "#172B3A" : "#526B7A";
          ctx.fillRect(cardX + 8, py + 140, cardW - 16, 4);
          ctx.fillRect(cardX + 8, py + 152, (cardW - 16) * 0.6, 4);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, [type, active]);

  return (
    <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E5E9E7] bg-white p-4 shadow-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background: active
            ? "radial-gradient(circle at 50% 50%, rgba(33,140,131,0.2) 0%, transparent 70%)"
            : "none",
        }}
      />
      <canvas
        ref={canvasRef}
        width={360}
        height={260}
        className="h-full w-full max-w-[360px]"
      />
    </div>
  );
}
