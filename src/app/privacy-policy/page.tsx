import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for SkillForge Technologies.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${COMPANY_INFO.name} handles inquiry information and website data.`}
      />
      <section className="py-16 lg:py-24 px-6 lg:px-12 bg-[#07090F]">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A7ADBD]">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              1. Information You Provide
            </h2>
            <p>
              When you submit a project inquiry through our contact form, we
              collect your name, email address, optional company name, selected
              service category, and project description solely to respond to
              your request.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              2. How We Use Information
            </h2>
            <p>
              Information submitted is used exclusively for technical scoping,
              communication regarding your inquiry, and delivering requested
              engineering services. We do not sell or rent contact details to
              third parties.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-[#F5F6FA]">
              3. Contact for Privacy Inquiries
            </h2>
            <p>
              For questions regarding your data, contact us at{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-[#4169FF] hover:underline"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
