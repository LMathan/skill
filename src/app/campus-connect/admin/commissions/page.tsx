"use client";

import React from "react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminCommissionsPage() {
  const { referrals } = useAdmin();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Commission Ledger</h1>
        <p className="text-sm text-[#64748B]">
          5% × eligible verified collected project revenue.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        {referrals.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No commission entries yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FB] text-xs font-bold uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Referred Student</th>
                <th className="px-4 py-3">Collected Revenue</th>
                <th className="px-4 py-3">Rate</th>
                <th className="px-4 py-3">Commission</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {referrals.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-semibold">{r.referredStudentName}</td>
                  <td className="px-4 py-3">₹{r.collectedAmount}</td>
                  <td className="px-4 py-3">5%</td>
                  <td className="px-4 py-3 font-bold text-[#155EEF]">₹{r.commissionAmount}</td>
                  <td className="px-4 py-3">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
