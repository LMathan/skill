import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ProjectCenterEnquiryForm } from "@/components/project-center/ProjectCenterEnquiryForm";

export const metadata: Metadata = {
  title: "College Partnerships & Institutional Workshops | SkillForge",
  description:
    "Collaborate with SkillForge Technologies – Engineering Project Center for department workshops, hands-on technical sessions, and R&D prototype mentoring.",
  alternates: {
    canonical: "https://skillforgetechnology.app/project-center/college-partnerships",
  },
};

export default function CollegePartnershipsPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#64748B]">
          <Link href="/" className="hover:text-[#155EEF]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/project-center" className="hover:text-[#155EEF]">Engineering Project Center</Link>
          <span className="mx-2">/</span>
          <span className="text-[#111827]">College Partnerships</span>
        </nav>

        <header className="mt-6 rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-10 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-[2.5px] text-[#155EEF]">
            / INSTITUTIONAL COLLABORATION
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#111827]">
            College Partnerships & Technical Workshops
          </h1>
          <p className="mt-3 text-base text-[#475569]">
            We partner with engineering colleges, polytechnics, HODs, and faculty coordinators to
            deliver hands-on workshops, hardware-software demonstrations, and R&D prototype support.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-[#334155]">
            {[
              "Department-level hands-on workshops (IoT, ESP32, AI & Computer Vision, Full-Stack Web)",
              "Live hardware and prototype demonstrations for technical symposiums",
              "Faculty-guided R&D proof-of-concept development",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-8">
          <ProjectCenterEnquiryForm
            defaultCategory="Workshop / College Training"
            heading="Institutional & Faculty Enquiry"
          />
        </div>
      </div>
    </main>
  );
}
