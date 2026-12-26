"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useAdmin, type AdminEnquiry } from "@/components/campus-connect/admin/AdminContext";

const ENQUIRY_STATUSES = [
  "Enquiry Submitted",
  "Under Review",
  "Discussion Required",
  "Project Valuation Ready",
  "Awaiting Student Approval",
  "Payment Pending",
  "Payment Verified",
  "In Progress",
  "Completed",
  "Cancelled",
];

export default function AdminEnquiriesPage() {
  const { enquiries, updateEnquiry } = useAdmin();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnq, setSelectedEnq] = useState<AdminEnquiry | null>(null);
  const [editPrice, setEditPrice] = useState("0");
  const [editStatus, setEditStatus] = useState("Enquiry Submitted");
  const [editPayment, setEditPayment] = useState("Pending");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchStatus = statusFilter === "All" || e.status === statusFilter;
      const matchQuery =
        !q ||
        e.project_title.toLowerCase().includes(q) ||
        e.student_name.toLowerCase().includes(q) ||
        e.project_category.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [enquiries, query, statusFilter]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101828]">Project Enquiries</h1>
        <p className="text-sm text-[#64748B]">
          Review student requirements, set project quotations, and update status.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by student, project title, or category..."
            className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="h-11 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm"
        >
          <option value="All">All Statuses</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-sm text-[#64748B]">
            No matching project enquiries.
          </div>
        ) : (
          filtered.map((enq) => (
            <div
              key={enq.id}
              className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <span className="text-xs font-bold uppercase text-[#155EEF]">
                  {enq.project_category} · {enq.budget_range} · {enq.timeline}
                </span>
                <h2 className="mt-1 text-base font-bold text-[#101828]">{enq.project_title}</h2>
                <p className="text-xs text-[#64748B]">
                  {enq.student_name} ({enq.student_college}) · {enq.student_mobile}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                  {enq.status}
                </span>
                <span className="text-xs font-bold text-[#101828]">
                  {enq.quoted_amount > 0 ? `₹${enq.quoted_amount}` : "No quote"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEnq(enq);
                    setEditPrice(String(enq.quoted_amount || 0));
                    setEditStatus(enq.status);
                    setEditPayment(enq.payment_status);
                  }}
                  className="h-10 rounded-xl bg-[#155EEF] px-4 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer"
                >
                  View &amp; Set Price →
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detail & Valuation Modal */}
      {selectedEnq && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-[#155EEF]">
                  {selectedEnq.project_category} · {selectedEnq.enquiry_type}
                </p>
                <h2 className="mt-1 text-xl font-bold">{selectedEnq.project_title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnq(null)}
                className="rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#64748B] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] p-4 text-xs text-[#475569]">
              <p>
                <strong className="text-[#101828]">Student:</strong> {selectedEnq.student_name} (
                {selectedEnq.student_college})
              </p>
              <p>
                <strong className="text-[#101828]">Contact:</strong> {selectedEnq.student_mobile} ·{" "}
                {selectedEnq.student_email}
              </p>
              <p>
                <strong className="text-[#101828]">Budget &amp; Timeline:</strong>{" "}
                {selectedEnq.budget_range} · {selectedEnq.timeline}
              </p>
              <p className="pt-1">
                <strong className="text-[#101828]">Description:</strong> {selectedEnq.description}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#101828]">
                  Quoted Project Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] px-3.5 text-sm font-bold"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#101828]">Project Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] px-3 text-xs font-semibold"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#101828]">Payment Status</label>
                  <select
                    value={editPayment}
                    onChange={(e) => setEditPayment(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] px-3 text-xs font-semibold"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Verified">Verified</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  setSaving(true);
                  await updateEnquiry(
                    selectedEnq.id,
                    editStatus,
                    Number(editPrice) || 0,
                    editPayment
                  );
                  setSaving(false);
                  setSelectedEnq(null);
                }}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60 cursor-pointer"
              >
                {saving ? "Saving..." : "Save & Update Student Dashboard"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
