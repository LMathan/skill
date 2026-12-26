"use client";

import React from "react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminReferralsPage() {
  const { referrals, updateReferral } = useAdmin();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Referral Tracking</h1>
        <p className="text-sm text-[#64748B]">
          Verify collected project revenue and manage 5% referral commissions.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        {referrals.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No referrals recorded yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FB] text-xs font-bold uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Referred Student</th>
                <th className="px-4 py-3">Valuation</th>
                <th className="px-4 py-3">Collected</th>
                <th className="px-4 py-3">5% Comm.</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {referrals.map((ref) => (
                <tr key={ref.id}>
                  <td className="px-4 py-3 font-semibold">{ref.referredStudentName}</td>
                  <td className="px-4 py-3">₹{ref.projectValuation}</td>
                  <td className="px-4 py-3">₹{ref.collectedAmount}</td>
                  <td className="px-4 py-3 font-bold text-[#155EEF]">₹{ref.commissionAmount}</td>
                  <td className="px-4 py-3">{ref.status}</td>
                  <td className="px-4 py-3 space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => updateReferral(ref.id, 10000, 10000, "Payment Verified")}
                      className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#155EEF] cursor-pointer"
                    >
                      Verify ₹10k
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateReferral(ref.id, ref.projectValuation, ref.collectedAmount, "Paid")
                      }
                      className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 cursor-pointer"
                    >
                      Mark Paid
                    </button>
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
