"use client";

import React from "react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminPayoutsPage() {
  const { referrals, updateReferral } = useAdmin();
  const payable = referrals.filter(
    (r) => r.status === "Payment Verified" || r.status === "Paid"
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Payout Management</h1>
        <p className="text-sm text-[#64748B]">
          Process verified referral commissions and record completed payouts.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        {payable.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No verified payouts pending.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FB] text-xs font-bold uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Referred Student</th>
                <th className="px-4 py-3">Payable (5%)</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {payable.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-semibold">{r.referredStudentName}</td>
                  <td className="px-4 py-3 font-bold text-[#155EEF]">₹{r.commissionAmount}</td>
                  <td className="px-4 py-3">{r.status}</td>
                  <td className="px-4 py-3">
                    {r.status !== "Paid" ? (
                      <button
                        type="button"
                        onClick={() =>
                          updateReferral(r.id, r.projectValuation, r.collectedAmount, "Paid")
                        }
                        className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 cursor-pointer"
                      >
                        Mark Paid
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-emerald-700">Paid</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
