"use client";

import React from "react";
import {
  Activity,
  BatteryCharging,
  Bluetooth,
  DollarSign,
  MapPin,
  Navigation,
  Users,
  Wifi,
} from "lucide-react";

interface ProductMockupProps {
  slug: "active-pulse" | "expensemate" | "mavio" | string;
}

export function ProductMockup({ slug }: ProductMockupProps) {
  if (slug === "active-pulse") {
    return (
      <div className="relative flex h-80 w-full items-center justify-center gap-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7F8F5] via-[#F1F0E9] to-[#E5E9E7] p-6 border border-[#E5E9E7]">
        {/* Physical Hardware Unit Mockup */}
        <div className="relative flex h-48 w-44 flex-col items-center justify-between rounded-3xl border border-[#E5E9E7] bg-white p-5 shadow-xl">
          <div className="flex w-full items-center justify-between">
            <span className="font-mono text-[9px] text-[#526B7A] font-bold">HW v2.4</span>
            <Bluetooth className="h-3.5 w-3.5 text-[#218C83]" />
          </div>

          {/* Luminous Center Breathing Ring */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#218C83]/30 bg-[#F7F8F5] shadow-sm">
            <div className="h-10 w-10 animate-pulse rounded-full bg-gradient-to-tr from-[#218C83] to-[#2563EB]" />
            <Activity className="absolute h-5 w-5 text-white" />
          </div>

          <div className="flex w-full items-center justify-between border-t border-[#E5E9E7] pt-2 text-[9px] text-[#526B7A] font-mono">
            <span>ACTIVE PULSE</span>
            <span className="text-[#218C83] font-bold">ACTIVE</span>
          </div>
        </div>

        {/* Companion Mobile App Screen */}
        <div className="relative hidden sm:flex h-64 w-36 flex-col justify-between rounded-3xl border border-[#E5E9E7] bg-white p-3 shadow-xl">
          {/* Mobile Status Bar */}
          <div className="flex items-center justify-between text-[8px] text-[#526B7A]">
            <span>10:00</span>
            <div className="flex items-center gap-1">
              <Wifi className="h-2.5 w-2.5" />
              <BatteryCharging className="h-2.5 w-2.5 text-[#218C83]" />
            </div>
          </div>

          {/* Mobile Screen Content */}
          <div className="space-y-2 mt-2">
            <div className="rounded-lg bg-[#F7F8F5] p-2 border border-[#E5E9E7]">
              <p className="text-[8px] font-bold text-[#218C83]">DEVICE CONNECTION</p>
              <p className="text-[10px] font-bold text-[#172B3A]">Connected (BLE)</p>
            </div>
            <div className="rounded-lg bg-[#F7F8F5] p-2 space-y-1 border border-[#E5E9E7]">
              <div className="flex justify-between text-[8px] text-[#526B7A]">
                <span>Interval</span>
                <span className="text-[#172B3A] font-mono font-bold">Preset</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E5E9E7]">
                <div className="h-full w-3/4 rounded-full bg-[#218C83]" />
              </div>
            </div>
            <div className="rounded-lg border border-[#218C83]/30 bg-[#218C83]/10 p-2 text-center">
              <span className="text-[8px] font-bold text-[#218C83]">Mode: Anti-Idle</span>
            </div>
          </div>

          <div className="border-t border-[#E5E9E7] pt-1 text-center font-mono text-[7px] text-[#526B7A]">
            DEMONSTRATION INTERFACE
          </div>
        </div>
      </div>
    );
  }

  if (slug === "expensemate") {
    return (
      <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7F8F5] via-[#F1F0E9] to-[#E5E9E7] p-6 border border-[#E5E9E7]">
        <div className="w-full max-w-sm rounded-2xl border border-[#E5E9E7] bg-white p-5 shadow-xl space-y-4">
          {/* App Header */}
          <div className="flex items-center justify-between border-b border-[#E5E9E7] pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#218C83]/15 border border-[#218C83]/30">
                <DollarSign className="h-4 w-4 text-[#218C83]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#172B3A]">ExpenseMate</p>
                <p className="text-[9px] text-[#526B7A]">Personal &amp; Group Ledger</p>
              </div>
            </div>
            <span className="rounded-full bg-[#218C83]/10 px-2.5 py-0.5 text-[9px] font-bold text-[#218C83]">
              DEMO DATA
            </span>
          </div>

          {/* Group Split Feature Card */}
          <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-[#526B7A]">Shared Group Balance</p>
              <p className="text-sm font-bold text-[#172B3A]">Calculated Settlement</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#218C83] bg-[#218C83]/10 px-2.5 py-1 rounded-lg">
              <Users className="h-3.5 w-3.5" />
              <span>Group Settlement</span>
            </div>
          </div>

          {/* Feature Breakdown Rows */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-[#F7F8F5] border border-[#E5E9E7]">
              <span className="text-[#172B3A] font-medium">Personal Expense Logging</span>
              <span className="font-mono text-[#526B7A]">Categorized</span>
            </div>
            <div className="flex items-center justify-between text-[11px] p-2 rounded-lg bg-[#F7F8F5] border border-[#E5E9E7]">
              <span className="text-[#172B3A] font-medium">Multi-Party Bill Split</span>
              <span className="font-mono text-[#218C83] font-bold">Synchronized</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mavio (Campus Transit & Fleet Management)
  return (
    <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7F8F5] via-[#F1F0E9] to-[#E5E9E7] p-6 border border-[#E5E9E7]">
      <div className="w-full max-w-sm rounded-2xl border border-[#E5E9E7] bg-white p-5 shadow-xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E9E7] pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30">
              <Navigation className="h-4 w-4 text-[#2563EB]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#172B3A]">Mavio Transit</p>
              <p className="text-[9px] text-[#526B7A]">Fleet Telemetry &amp; Route Tracking</p>
            </div>
          </div>
          <span className="rounded-full bg-[#2563EB]/10 px-2.5 py-0.5 text-[9px] font-bold text-[#2563EB]">
            DEMO DATA
          </span>
        </div>

        {/* Live Vehicle Route Card */}
        <div className="rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              <span className="text-xs font-bold text-[#172B3A]">Campus Transit Route</span>
            </div>
            <span className="font-mono text-xs font-bold text-[#2563EB]">LIVE MAP</span>
          </div>

          {/* Visual Route Progress Track */}
          <div className="relative flex items-center justify-between pt-2">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#E5E9E7] -translate-y-1/2" />
            <div className="relative z-10 h-3 w-3 rounded-full bg-[#2563EB] border-2 border-white" />
            <div className="relative z-10 h-3.5 w-3.5 rounded-full bg-[#218C83] border-2 border-white" />
            <div className="relative z-10 h-3 w-3 rounded-full bg-[#7C3AED] border-2 border-white" />
          </div>

          <div className="flex justify-between text-[8px] font-mono text-[#526B7A] pt-1">
            <span>Terminal 01</span>
            <span className="text-[#2563EB] font-bold">Academic Quad</span>
            <span>Hostel Campus</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-[#526B7A] font-mono px-1">
          <span>COORDINATED DISPATCH</span>
          <span>SCHEDULE RECONCILIATION</span>
        </div>
      </div>
    </div>
  );
}
