"use client";

import React from "react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminAuditPage() {
  const { referrals } = useAdmin();
  const logs = referrals.flatMap((r) =>
    (r.auditLog || []).map((entry, idx) => ({
      id: `${r.id}-${idx}`,
      student: r.referredStudentName,
      timestamp: entry.timestamp,
      action: entry.action,
    }))
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Audit Logs</h1>
        <p className="text-sm text-[#64748B]">
          Immutable record of referral attributions, valuations, and payout updates.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
        {logs.length === 0 ? (
          <p className="text-sm text-[#64748B]">No audit entries recorded yet.</p>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {logs.map((log) => (
              <div key={log.id} className="py-3 text-sm">
                <p className="font-semibold text-[#101828]">{log.action}</p>
                <p className="text-xs text-[#64748B]">
                  {log.student} · {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
