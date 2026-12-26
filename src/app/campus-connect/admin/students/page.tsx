"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminStudentsPage() {
  const { students } = useAdmin();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter(
      (s) =>
        !q ||
        s.full_name.toLowerCase().includes(q) ||
        s.college.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.referral_code.toLowerCase().includes(q)
    );
  }, [students, query]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Registered Students</h1>
        <p className="text-sm text-[#64748B]">
          Directory of Campus Connect students, colleges, and referral codes.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, college, department, or code..."
          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white pl-9 pr-3 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5F7FB] text-xs font-bold uppercase text-[#64748B]">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">College &amp; Dept</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Referral Code</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-semibold">{s.full_name}</td>
                <td className="px-4 py-3 text-[#64748B]">
                  {s.college} · {s.department}
                </td>
                <td className="px-4 py-3 text-xs text-[#64748B]">
                  {s.mobile} · {s.email}
                </td>
                <td className="px-4 py-3 font-mono text-xs font-bold text-[#155EEF]">
                  {s.referral_code}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
