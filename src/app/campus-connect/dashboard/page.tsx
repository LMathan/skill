"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  Gift,
  LogOut,
  PlusCircle,
} from "lucide-react";

interface DashboardData {
  student: {
    id: string;
    fullName: string;
    email: string;
    college: string;
    department: string;
    yearOfStudy: string;
    referralCode: string;
  };
  stats: {
    totalReferrals: number;
    pendingCommission: number;
    paidCommission: number;
  };
}

interface ProjectEnquiry {
  id: string;
  project_title: string;
  project_category: string;
  status: string;
  created_at: string;
}

export default function CampusConnectDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [projects, setProjects] = useState<ProjectEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [signOutOpen, setSignOutOpen] = useState(false);

  // Project Enquiry Form State
  const [enquiryType, setEnquiryType] = useState<
    "I have a project idea" | "I need project ideas" | "I need help with an existing project"
  >("I have a project idea");
  const [projectCategory, setProjectCategory] = useState("IoT & Embedded");
  const [projectTitle, setProjectTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budgetRange, setBudgetRange] = useState("₹2,000–₹5,000");
  const [timeline, setTimeline] = useState("1–3 months");
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitErr, setSubmitErr] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/campus-connect/me").then((res) => {
        if (res.status === 401) {
          router.push("/campus-connect/login");
          return null;
        }
        return res.json();
      }),
      fetch("/api/campus-connect/projects").then((res) => (res.ok ? res.json() : { projects: [] })),
    ])
      .then(([meJson, projJson]) => {
        if (meJson && meJson.student) setData(meJson);
        if (projJson && Array.isArray(projJson.projects)) setProjects(projJson.projects);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/campus-connect/logout", { method: "POST" });
    router.push("/campus-connect/login");
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg("");
    setSubmitErr("");
    try {
      const res = await fetch("/api/campus-connect/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType,
          projectCategory,
          projectTitle,
          description,
          budgetRange,
          timeline,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to submit enquiry.");
      setProjects((prev) => [json.project, ...prev]);
      setProjectTitle("");
      setDescription("");
      setSubmitMsg("Project enquiry submitted! Track it anytime in My Projects.");
    } catch (err) {
      setSubmitErr(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !data) {
    return (
      <main className="min-h-screen bg-[#F5F8FC] pt-28 px-5 text-center text-sm text-[#64748B]">
        Loading your Student Portal...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F8FC] pt-24 pb-20 text-[#101828]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        {/* Welcome Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#155EEF]">
              Active Student Account
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Welcome, {data.student.fullName}
            </h1>
            <p className="text-sm text-[#64748B]">
              {data.student.college} · {data.student.department} ({data.student.yearOfStudy})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/campus-connect/dashboard/referrals"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-blue-600"
            >
              <Gift className="h-4 w-4" />
              <span>Refer &amp; Earn (5%)</span>
            </Link>
            <button
              type="button"
              onClick={() => setSignOutOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 text-xs sm:text-sm font-semibold text-[#101828] hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Two Primary Action Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="#project-enquiry"
            className="flex flex-col justify-between rounded-2xl border border-[#155EEF]/25 bg-white p-5 shadow-xs hover:border-[#155EEF] transition-colors"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
                <PlusCircle className="h-5 w-5" />
              </div>
              <h2 className="mt-3 text-lg font-bold">Need a Project?</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Submit a new project enquiry, describe your idea, or request project suggestions.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF]">
              <span>Submit Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <Link
            href="/campus-connect/dashboard/referrals"
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#0B1740] p-5 text-white shadow-xs hover:bg-[#102360] transition-colors"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#06C8D8]">
                <Gift className="h-5 w-5" />
              </div>
              <h2 className="mt-3 text-lg font-bold">Refer &amp; Earn 5%</h2>
              <p className="mt-1 text-sm text-slate-300">
                Share your referral link and earn 5% on verified collected project revenue.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#06C8D8]">
              <span>Open Referral Centre ({data.stats.totalReferrals} referrals)</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Short Project Enquiry Form */}
        <section
          id="project-enquiry"
          className="mt-8 scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-xs"
        >
          <h2 className="text-xl font-bold">Submit a Project Enquiry</h2>
          <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
            Your name, email, and phone are already linked from your account.
          </p>

          <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select
                value={enquiryType}
                onChange={(e) =>
                  setEnquiryType(
                    e.target.value as
                      | "I have a project idea"
                      | "I need project ideas"
                      | "I need help with an existing project"
                  )
                }
                aria-label="Enquiry type"
                className="h-12 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm"
              >
                <option>I have a project idea</option>
                <option>I need project ideas</option>
                <option>I need help with an existing project</option>
              </select>

              <select
                value={projectCategory}
                onChange={(e) => setProjectCategory(e.target.value)}
                aria-label="Project category"
                className="h-12 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm"
              >
                <option>IoT &amp; Embedded</option>
                <option>AI &amp; Machine Learning</option>
                <option>Biomedical</option>
                <option>Robotics</option>
                <option>Software Development</option>
                <option>Other</option>
              </select>
            </div>

            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder="Project title or topic (optional if you need ideas)"
              className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm"
            />

            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief project requirements or interests *"
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-3.5 text-sm"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                aria-label="Approximate budget"
                className="h-12 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm"
              >
                <option>Below ₹2,000</option>
                <option>₹2,000–₹5,000</option>
                <option>₹5,000–₹10,000</option>
                <option>₹10,000+</option>
                <option>Not sure yet</option>
              </select>

              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                aria-label="Expected timeline"
                className="h-12 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm"
              >
                <option>Within 1 month</option>
                <option>1–3 months</option>
                <option>3–6 months</option>
                <option>Flexible</option>
              </select>
            </div>

            {submitMsg && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>{submitMsg}</span>
              </div>
            )}
            {submitErr && <p className="text-sm font-medium text-red-600">{submitErr}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-6 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60 cursor-pointer"
            >
              <span>{submitting ? "Submitting..." : "Submit Project Enquiry"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </section>

        {/* Compact My Projects Summary */}
        <section className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-[#155EEF]" />
              <h2 className="text-lg font-bold">My Project Enquiries ({projects.length})</h2>
            </div>
            <Link
              href="/campus-connect/dashboard/projects"
              className="text-sm font-semibold text-[#155EEF] hover:underline"
            >
              View All →
            </Link>
          </div>

          {projects.length === 0 ? (
            <p className="mt-3 text-sm text-[#64748B]">
              You haven&apos;t submitted a project enquiry yet. Use the form above to get started.
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {projects.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#101828]">{p.project_title}</p>
                    <p className="text-xs text-[#64748B]">{p.project_category}</p>
                  </div>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Sign Out Confirmation Modal */}
      {signOutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Sign Out"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-[#101828]">Sign Out?</h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Are you sure you want to sign out of your SkillForge Campus Connect account?
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSignOutOpen(false)}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] text-sm font-semibold text-[#101828] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setSignOutOpen(false);
                  void handleLogout();
                }}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-blue-600 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
