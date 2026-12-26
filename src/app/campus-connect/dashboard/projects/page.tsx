"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronDown, Pencil, Trash2 } from "lucide-react";

interface ProjectEnquiry {
  id: string;
  enquiry_type: string;
  project_category: string;
  project_title: string;
  description: string;
  budget_range: string;
  timeline: string;
  status: string;
  quoted_amount: number;
  payment_status: string;
  created_at: string;
}

export default function MyProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Edit modal state
  const [editing, setEditing] = useState<ProjectEnquiry | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editBudget, setEditBudget] = useState("");
  const [editTimeline, setEditTimeline] = useState("");
  const [editError, setEditError] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete confirmation modal state
  const [deleting, setDeleting] = useState<ProjectEnquiry | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  useEffect(() => {
    fetch("/api/campus-connect/projects")
      .then((res) => {
        if (res.status === 401) {
          router.push("/campus-connect/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json && Array.isArray(json.projects)) setProjects(json.projects);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setEditError("");
    try {
      const res = await fetch("/api/campus-connect/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          projectTitle: editTitle,
          description: editDesc,
          budgetRange: editBudget,
          timeline: editTimeline,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update enquiry.");
      setProjects((prev) => prev.map((p) => (p.id === editing.id ? json.project : p)));
      setEditing(null);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      const res = await fetch(`/api/campus-connect/projects?id=${encodeURIComponent(deleting.id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== deleting.id));
        setDeleting(null);
      }
    } finally {
      setDeletingBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F8FC] pt-24 pb-20 text-[#101828]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        <Link
          href="/campus-connect/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Student Portal</span>
        </Link>

        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold">My Project Enquiries</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Track, edit, or remove your submitted project enquiries.
        </p>

        {loading ? (
          <p className="mt-8 text-sm text-[#64748B]">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center">
            <p className="font-semibold">No project enquiries yet.</p>
            <Link
              href="/campus-connect/dashboard#project-enquiry"
              className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#155EEF] px-5 text-sm font-semibold text-white"
            >
              Submit Your First Enquiry
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {projects.map((p) => {
              const isOpen = expandedId === p.id;
              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : p.id)}
                    className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                        {p.project_category}
                      </span>
                      <h2 className="mt-1 text-lg font-bold">{p.project_title}</h2>
                      <p className="mt-1 text-xs text-[#64748B]">
                        Submitted {new Date(p.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                        {p.status}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#64748B] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-sm text-[#475569]">
                      <p>
                        <strong className="text-[#101828]">Enquiry Type:</strong> {p.enquiry_type}
                      </p>
                      <p>
                        <strong className="text-[#101828]">Description:</strong> {p.description}
                      </p>
                      <p>
                        <strong className="text-[#101828]">Budget Range:</strong> {p.budget_range} ·{" "}
                        <strong className="text-[#101828]">Timeline:</strong> {p.timeline}
                      </p>
                      <p>
                        <strong className="text-[#101828]">Quoted Amount:</strong>{" "}
                        {p.quoted_amount > 0 ? `₹${p.quoted_amount}` : "Pending review"} ·{" "}
                        <strong className="text-[#101828]">Payment Status:</strong>{" "}
                        {p.payment_status}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(p);
                            setEditTitle(p.project_title);
                            setEditDesc(p.description);
                            setEditBudget(p.budget_range);
                            setEditTimeline(p.timeline);
                            setEditError("");
                          }}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-xs font-semibold text-[#101828] hover:border-[#155EEF] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5 text-[#155EEF]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(p)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Enquiry Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Project Enquiry"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-[#101828]">Edit Project Enquiry</h2>
            <form onSubmit={handleSaveEdit} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Project Title"
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm"
              />
              <textarea
                rows={3}
                required
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                placeholder="Project Description"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-3.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={editBudget}
                  onChange={(e) => setEditBudget(e.target.value)}
                  className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-xs font-semibold"
                >
                  <option>Below ₹2,000</option>
                  <option>₹2,000–₹5,000</option>
                  <option>₹5,000–₹10,000</option>
                  <option>₹10,000+</option>
                  <option>Not sure yet</option>
                </select>
                <select
                  value={editTimeline}
                  onChange={(e) => setEditTimeline(e.target.value)}
                  className="h-11 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-xs font-semibold"
                >
                  <option>Within 1 month</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>Flexible</option>
                </select>
              </div>
              {editError && <p className="text-xs font-semibold text-red-600">{editError}</p>}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-11 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] text-sm font-semibold text-[#101828] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-11 flex-1 rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60 cursor-pointer"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleting && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Delete Enquiry"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-[#101828]">Delete Project Enquiry?</h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Are you sure you want to delete <strong>{deleting.project_title}</strong>? This
              cannot be undone.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleting(null)}
                className="h-11 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] text-sm font-semibold text-[#101828] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => void handleConfirmDelete()}
                className="h-11 flex-1 rounded-xl bg-red-600 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {deletingBusy ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
