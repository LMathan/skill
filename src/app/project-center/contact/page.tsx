import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCenterEnquiryForm } from "@/components/project-center/ProjectCenterEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Engineering Project Center | SkillForge Technologies",
  description:
    "Contact SkillForge Technologies – Engineering Project Center in Perundurai, Tamil Nadu for final year projects, mini projects, workshops, and internships.",
  alternates: {
    canonical: "https://skillforgetechnology.app/project-center/contact",
  },
};

export default function ProjectCenterContactPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#64748B]">
          <Link href="/" className="hover:text-[#155EEF]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/project-center" className="hover:text-[#155EEF]">Engineering Project Center</Link>
          <span className="mx-2">/</span>
          <span className="text-[#111827]">Contact</span>
        </nav>

        <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-[#111827]">
          Contact Engineering Project Center
        </h1>
        <p className="mt-2 text-base text-[#475569]">
          Perundurai, Tamil Nadu, India · Phone: +91 93455 18760 · Email: info@skillforgetechnology.app
        </p>

        <div className="mt-8">
          <ProjectCenterEnquiryForm heading="Start Your Project or Workshop Enquiry" />
        </div>
      </div>
    </main>
  );
}
