"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Monitor, Users, Layers, Box, GitBranch } from "lucide-react";

interface DiscoveryBarProps {
  onJumpToScene: (sceneIndex: number) => void;
  onOpenServices: () => void;
}

const DISCOVERY_ITEMS = [
  { id: "workspaces", label: "Interactive Workspaces", icon: Monitor, action: "scene", sceneIndex: 3 },
  { id: "team", label: "Meet Our Team", icon: Users, action: "route", href: "/about" },
  { id: "services", label: "Explore Services", icon: Layers, action: "services" },
  { id: "projects", label: "Real Projects", icon: Box, action: "route", href: "/work" },
  { id: "process", label: "Our Process", icon: GitBranch, action: "scene", sceneIndex: 4 },
] as const;

export function DiscoveryBar({ onJumpToScene, onOpenServices }: DiscoveryBarProps) {
  const router = useRouter();

  return (
    <nav
      aria-label="Campus Discovery Bar"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center divide-x divide-[#E2E8F0] rounded-2xl border border-white/85 bg-white/88 px-2 py-1.5 shadow-[0_10px_30px_rgba(23,43,58,0.1)] backdrop-blur-xl"
    >
      {DISCOVERY_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (item.action === "scene") {
                onJumpToScene(item.sceneIndex);
              } else if (item.action === "services") {
                onOpenServices();
              } else if (item.action === "route") {
                router.push(item.href);
              }
            }}
            className="group flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-[#334155] transition-colors hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
          >
            <Icon className="h-3.5 w-3.5 text-[#64748B] transition-colors group-hover:text-[#0EA5E9]" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
