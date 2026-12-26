"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronDown } from "lucide-react";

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
          Track your submitted project ideas, quotes, and payment status.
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
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
