import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorkSection } from "@/components/sections/WorkSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work and engineering case studies by SkillForge Technologies.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected Work"
        title="Selected Work & Engineering Projects."
        description="Real-world software, hardware, and connected platform engineering."
      />
      <WorkSection />
      <ContactSection />
    </>
  );
}
