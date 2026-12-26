"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BadgeIndianRupee,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { AdminProvider, useAdmin } from "@/components/campus-connect/admin/AdminContext";

const NAV_GROUPS = [
  {
    label: "WORKSPACE",
    items: [
      { label: "Overview", href: "/campus-connect/admin", icon: LayoutDashboard },
      { label: "Project Enquiries", href: "/campus-connect/admin/enquiries", icon: FolderKanban },
      { label: "Students", href: "/campus-connect/admin/students", icon: Users },
    ],
  },
  {
    label: "REFERRAL OPERATIONS",
    items: [
      { label: "Referral Tracking", href: "/campus-connect/admin/referrals", icon: Activity },
    ],
  },
  {
    label: "FINANCIAL MANAGEMENT",
    items: [
      { label: "Payment Verification", href: "/campus-connect/admin/payments", icon: CreditCard },
      { label: "Commission Ledger", href: "/campus-connect/admin/commissions", icon: BadgeIndianRupee },
      { label: "Payout Management", href: "/campus-connect/admin/payouts", icon: Wallet },
    ],
  },
  {
    label: "INSIGHTS & CONTROL",
    items: [
      { label: "Audit Logs", href: "/campus-connect/admin/audit", icon: ShieldCheck },
    ],
  },
] as const;

function AdminShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { unlocked, loading, error, unlock, lock, refresh } = useAdmin();
  const [keyInput, setKeyInput] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] pt-28 px-4">
        <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-[#101828]">
            SkillForge Admin Portal
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Enter your admin key to manage enquiries, valuations, payments, and payouts.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void unlock(keyInput);
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="password"
              required
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Admin Key"
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] px-3.5 text-sm"
            />
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="h-11 w-full rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Verifying..." : "Unlock Admin Portal"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0B1740] p-4 text-white">
      <div>
        <div className="px-2 py-3 border-b border-white/10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#06C8D8]">
            SkillForge Admin
          </p>
          <p className="text-sm font-extrabold text-white">Campus Connect</p>
        </div>

        <nav className="mt-5 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {group.label}
              </p>
              <div className="mt-1.5 space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[#155EEF] text-white"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={lock}
        className="mt-6 flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
      >
        <LogOut className="h-4 w-4" />
        <span>Lock Admin</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FB] pt-16 lg:pt-20 text-[#101828]">
      <div className="flex min-h-[calc(100vh-5rem)]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">{sidebarContent}</aside>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="w-64 h-full">{sidebarContent}</div>
            <div
              className="flex-1 bg-slate-900/50"
              onClick={() => setDrawerOpen(false)}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen((p) => !p)}
                aria-label="Toggle admin menu"
                className="lg:hidden rounded-lg border border-[#E2E8F0] p-2 text-[#101828]"
              >
                {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              <span className="text-xs font-semibold text-[#64748B]">
                Campus Connect / Admin
              </span>
            </div>

            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] px-3 py-1.5 text-xs font-semibold text-[#101828] hover:bg-white cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function CampusConnectAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProvider>
      <AdminShellInner>{children}</AdminShellInner>
    </AdminProvider>
  );
}
