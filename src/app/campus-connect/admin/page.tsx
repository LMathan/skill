"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAdmin } from "@/components/campus-connect/admin/AdminContext";

export default function AdminOverviewPage() {
  const { enquiries, students } = useAdmin();

  const totalEnquired = enquiries.length;
  const converted = enquiries.filter(
    (e) =>
      e.quoted_amount > 0 ||
      ["Payment Verified", "In Progress", "Completed"].includes(e.status)
  ).length;
  const paymentPending = enquiries.filter(
    (e) => e.payment_status === "Pending" && e.status !== "Cancelled"
  ).length;
  const inProgress = enquiries.filter((e) => e.status === "In Progress").length;
  const completed = enquiries.filter((e) => e.status === "Completed").length;
  const quotedPipeline = enquiries.reduce((sum, e) => sum + (e.quoted_amount || 0), 0);
  const collectedRevenue = enquiries
    .filter((e) => e.payment_status === "Verified" || e.payment_status === "Paid")
    .reduce((sum, e) => sum + (e.quoted_amount || 0), 0);

  const kpis = [
    { label: "Registered Students", value: String(students.length) },
    { label: "Total Enquired", value: String(totalEnquired) },
    { label: "Converted", value: String(converted) },
    { label: "Payment Pending", value: String(paymentPending) },
    { label: "In Progress", value: String(inProgress) },
    { label: "Completed", value: String(completed) },
    { label: "Quoted Pipeline", value: `₹${quotedPipeline}` },
    { label: "Collected Revenue", value: `₹${collectedRevenue}` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Overview</h1>
        <p className="text-sm text-[#64748B]">
          Live summary of registered students, project enquiries, conversions, and collections.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <p className="text-xs font-semibold text-[#64748B]">{k.label}</p>
            <p className="mt-1.5 text-2xl font-extrabold text-[#101828]">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Enquiries */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#101828]">Recent Project Enquiries</h2>
          <Link
            href="/campus-connect/admin/enquiries"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#155EEF] hover:underline"
          >
            <span>Manage All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {enquiries.length === 0 ? (
          <p className="mt-3 text-sm text-[#64748B]">No project enquiries submitted yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-[#E2E8F0]">
            {enquiries.slice(0, 5).map((e) => (
              <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-bold text-[#101828]">{e.project_title}</p>
                  <p className="text-xs text-[#64748B]">
                    {e.student_name} ({e.student_college}) · {e.project_category}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#101828]">
                    {e.quoted_amount > 0 ? `₹${e.quoted_amount}` : "Unquoted"}
                  </span>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#155EEF]">
                    {e.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
