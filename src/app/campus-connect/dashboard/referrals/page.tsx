"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Copy, Download, GraduationCap, MessageCircle, QrCode, Share2, X } from "lucide-react";

interface ReferralDashboardData {
  student: {
    fullName: string;
    referralCode: string;
  };
  stats: {
    totalReferrals: number;
    successfulConversions: number;
    expectedCommission: number;
    pendingCommission: number;
    paidCommission: number;
  };
  referrals: {
    id: string;
    referredStudentName: string;
    projectCategory: string;
    projectValuation: number;
    commissionAmount: number;
    status: string;
    updatedAt: string;
  }[];
}

export default function ReferAndEarnPage() {
  const router = useRouter();
  const [data, setData] = useState<ReferralDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    fetch("/api/campus-connect/me")
      .then((res) => {
        if (res.status === 401) {
          router.push("/campus-connect/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json && json.student) setData(json);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading || !data) {
    return (
      <main className="min-h-screen bg-[#F5F8FC] pt-28 px-5 text-center text-sm text-[#64748B]">
        Loading Refer &amp; Earn Centre...
      </main>
    );
  }

  const referralUrl = `https://skillforgetechnology.app/campus-connect/register?ref=${data.student.referralCode}`;
  const personalShareText = `Hey! I'm using SkillForge Technologies for engineering projects (IoT & Embedded, AI/ML, Biomedical, Robotics, and Software). If you need guidance or want to build a working prototype, you can submit your project requirements using my personal invitation link: ${referralUrl} — ${data.student.fullName}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nativeShare = () => {
    if (navigator.share) {
      void navigator.share({
        title: `SkillForge Engineering Projects | Shared by ${data.student.fullName}`,
        text: personalShareText,
        url: referralUrl,
      });
    } else {
      copyLink();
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

        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold">Refer &amp; Earn (5%)</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Share your link with friends and earn 5% commission on verified collected project revenue.
        </p>

        {/* Sharing Centre */}
        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
            Your Referral Code: {data.student.referralCode}
          </p>
          <code className="mt-2 block w-full break-all rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 py-2.5 text-xs text-[#334155]">
            {referralUrl}
          </code>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? "Copied" : "Copy Link"}</span>
            </button>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(personalShareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-xs sm:text-sm font-semibold text-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={nativeShare}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-4 text-xs sm:text-sm font-semibold text-[#101828] cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-4 text-xs sm:text-sm font-semibold text-[#101828] hover:border-[#155EEF] cursor-pointer"
            >
              <QrCode className="h-4 w-4 text-[#155EEF]" />
              <span>QR Code</span>
            </button>
          </div>
        </div>

        {/* Referral Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { label: "Total Referred", val: String(data.stats.totalReferrals) },
            { label: "Conversions", val: String(data.stats.successfulConversions) },
            { label: "Expected", val: `₹${data.stats.expectedCommission}` },
            { label: "Pending Payout", val: `₹${data.stats.pendingCommission}` },
            { label: "Paid", val: `₹${data.stats.paidCommission}` },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-xs font-semibold text-[#64748B]">{s.label}</p>
              <p className="mt-1 text-xl font-extrabold">{s.val}</p>
            </div>
          ))}
        </div>

        {/* Referred Students List */}
        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold">Referred Students</h2>
          {data.referrals.length === 0 ? (
            <p className="mt-2 text-sm text-[#64748B]">
              No referrals yet. Share your link above to start earning 5% commission.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#E2E8F0]">
              {data.referrals.map((ref) => (
                <div key={ref.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div>
                    <p className="text-sm font-bold">{ref.referredStudentName}</p>
                    <p className="text-xs text-[#64748B]">{ref.projectCategory}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#155EEF]">
                      ₹{ref.commissionAmount}
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                      {ref.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Branded QR Pass Popup Modal */}
      {qrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Campus Connect Referral QR Code"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-[#0B1740] px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06C8D8]">
                  <GraduationCap className="h-4 w-4" />
                  SkillForge Campus Connect
                </span>
                <button
                  type="button"
                  onClick={() => setQrOpen(false)}
                  aria-label="Close QR modal"
                  className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-2 text-lg font-extrabold">{data.student.fullName}</h3>
              <p className="text-xs text-slate-300">
                Scan to join &amp; build engineering projects · Code:{" "}
                <strong className="text-white">{data.student.referralCode}</strong>
              </p>
            </div>

            <div className="p-6 text-center">
              <div className="mx-auto inline-block rounded-2xl border-2 border-[#E2E8F0] bg-white p-3 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=260x260&color=0B1740&bgcolor=FFFFFF&margin=8&data=${encodeURIComponent(
                    referralUrl
                  )}`}
                  alt={`QR Code for ${data.student.referralCode}`}
                  width={220}
                  height={220}
                  className="h-[220px] w-[220px] rounded-xl"
                />
              </div>

              <div className="mt-5 flex gap-2.5">
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#155EEF] text-xs font-semibold text-white cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? "Copied" : "Copy Link"}</span>
                </button>
                <a
                  href={`https://api.qrserver.com/v1/create-qr-code/?size=600x600&color=0B1740&bgcolor=FFFFFF&margin=12&data=${encodeURIComponent(
                    referralUrl
                  )}`}
                  download={`skillforge-qr-${data.student.referralCode}.png`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] text-xs font-semibold text-[#101828]"
                >
                  <Download className="h-4 w-4 text-[#155EEF]" />
                  <span>Save QR</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
