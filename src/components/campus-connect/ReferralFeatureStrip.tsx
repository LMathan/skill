import React from "react";
import { BarChart3, Link2, Percent, ShieldCheck } from "lucide-react";

const FEATURES = [
  { icon: Link2, title: "Personal Referral Link", sub: "Your unique invite link" },
  { icon: BarChart3, title: "Transparent Tracking", sub: "Real-time referral status" },
  { icon: Percent, title: "5% Fixed Commission", sub: "On verified project payments" },
  { icon: ShieldCheck, title: "Verified Payouts", sub: "Secure and reliable" },
] as const;

export function ReferralFeatureStrip() {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-lg sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:p-5">
      {FEATURES.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#101828]">{item.title}</p>
              <p className="text-xs text-[#64748B]">{item.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
