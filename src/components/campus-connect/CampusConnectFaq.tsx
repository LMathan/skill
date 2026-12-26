"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Who can join Campus Connect?",
    a: "Any engineering, polytechnic, or diploma student can register for free and become a SkillForge Campus Partner.",
  },
  {
    q: "Is registration free?",
    a: "Yes. Creating a Campus Connect account and receiving your personal referral link is completely free.",
  },
  {
    q: "How is the referral code generated?",
    a: "When you register, the system automatically generates a unique referral code (e.g., SF-XXXXXX) tied to your account.",
  },
  {
    q: "How is a referral tracked?",
    a: "When a student signs up using your referral link (?ref=CODE) or enters your code during registration, the attribution is stored server-side and linked to your dashboard.",
  },
  {
    q: "How much commission can I earn?",
    a: "You earn a fixed 5% commission on eligible collected project revenue from your referred students.",
  },
  {
    q: "When does commission become payable?",
    a: "Commission becomes payable only after the referred student's project is validated and their actual payment is verified by SkillForge.",
  },
  {
    q: "How are payouts processed?",
    a: "Once payment is verified and approved, SkillForge processes the payout and updates your dashboard status from Pending to Paid.",
  },
  {
    q: "Can I track my referrals?",
    a: "Yes. Your personal dashboard displays total referrals, conversions, expected/pending/paid commission, and live status updates.",
  },
] as const;

export function CampusConnectFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E5EAF2]">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-4 first:pt-0 last:pb-0">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-base font-bold text-[#111827]">{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform ${
                  isOpen ? "rotate-180 text-[#2563EB]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
