"use client";

import React from "react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminPaymentsPage() {
  const { enquiries, updateEnquiry } = useAdmin();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Payment Verification</h1>
        <p className="text-sm text-[#64748B]">
          Verify actual collected student payments before releasing commissions.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        {enquiries.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No payment records yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FB] text-xs font-bold uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Quoted Amount</th>
                <th className="px-4 py-3">Payment Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {enquiries.map((e) => (
                <tr key={e.id}>
                  <td className="px-4 py-3 font-semibold">{e.student_name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{e.project_title}</td>
                  <td className="px-4 py-3 font-bold">₹{e.quoted_amount}</td>
                  <td className="px-4 py-3">{e.payment_status}</td>
                  <td className="px-4 py-3">
                    {e.payment_status !== "Verified" && e.payment_status !== "Paid" ? (
                      <button
                        type="button"
                        onClick={() =>
                          updateEnquiry(e.id, "Payment Verified", e.quoted_amount, "Verified")
                        }
                        className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 cursor-pointer"
                      >
                        Verify Payment
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-emerald-700">Verified</span>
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
