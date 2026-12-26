import React from "react";

const JOURNEY_STEPS = [
  "Registration",
  "Referral Link Sharing",
  "Student Registration",
  "Project Enquiry",
  "Project Validation",
  "Project Valuation",
  "Student Payment",
  "Commission Payout",
] as const;

export function ReferralJourney() {
  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
        Referral Journey
      </p>
      <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#101828]">
        From Referral to Reward.
      </h2>
      <p className="mt-1.5 text-sm text-[#64748B]">
        A complete flow from student registration to verified commission payout.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {JOURNEY_STEPS.map((step, idx) => (
          <div
            key={step}
            className="rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-3.5"
          >
            <span className="text-xs font-extrabold text-[#155EEF]">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#101828]">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
