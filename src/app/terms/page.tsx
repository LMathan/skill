import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for SkillForge Technologies.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description={`Terms governing use of the ${COMPANY_INFO.name} website and inquiries.`}
      />
      <section className="py-16 lg:py-24 px-6 lg:px-12 bg-[#07090F]">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A7ADBD]">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing this website operated by {COMPANY_INFO.name}, you
              agree to comply with these Terms of Service and all applicable
              laws.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              2. Intellectual Property
            </h2>
            <p>
              All branding, visual assets, product names (Active Pulse,
              ExpenseMate, Mavio), and original code presented on this site are
              the property of {COMPANY_INFO.name} unless otherwise noted.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              3. Project Engagements
            </h2>
            <p>
              Website inquiries do not constitute a binding service agreement.
              All engineering engagements are governed by separate written
              statements of work.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
