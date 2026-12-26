import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { RegisterFormClient } from "@/components/campus-connect/RegisterFormClient";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}): Promise<Metadata> {
  const { ref } = await searchParams;
  let title = "Join SkillForge Campus Connect | Student Portal & Referral Platform";
  let description =
    "Register for SkillForge Campus Connect to submit engineering project enquiries or earn 5% commission on verified referrals.";

  if (ref) {
    try {
      const admin = createSupabaseAdminClient();
      const { data } = await admin
        .from("campus_students")
        .select("full_name")
        .ilike("referral_code", ref.trim())
        .maybeSingle();

      if (data?.full_name) {
        title = `SkillForge Engineering Projects | Shared by ${data.full_name}`;
        description =
          "Explore engineering project opportunities with SkillForge Technologies. Submit your project enquiry through this personal invitation.";
      }
    } catch {
      // Non-fatal fallback to default metadata
    }
  }

  return {
    title,
    description,
    alternates: {
      canonical: "https://skillforgetechnology.app/campus-connect/register",
    },
    openGraph: {
      title,
      description,
      url: ref
        ? `https://skillforgetechnology.app/campus-connect/register?ref=${encodeURIComponent(ref)}`
        : "https://skillforgetechnology.app/campus-connect/register",
      type: "website",
      images: ["https://skillforgetechnology.app/campus-connect/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://skillforgetechnology.app/campus-connect/opengraph-image"],
    },
  };
}

export default function CampusConnectRegisterPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <div className="mx-auto max-w-xl px-5">
        <div className="rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
            SKILLFORGE CAMPUS CONNECT
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold">Become a Campus Partner</h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            Register to submit project enquiries or get your unique referral link.
          </p>

          <Suspense fallback={<div className="mt-6 text-sm text-[#64748B]">Loading form...</div>}>
            <RegisterFormClient />
          </Suspense>

          <p className="mt-5 text-center text-sm text-[#475569]">
            Already registered?{" "}
            <Link
              href="/campus-connect/login"
              className="font-semibold text-[#155EEF] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
