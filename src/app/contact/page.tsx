import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with SkillForge Technologies to discuss your software, AI, embedded systems, IoT, or digital product engineering project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Discuss Your Project."
        description="Share your technical requirements with our engineering team."
      />
      <ContactSection />
    </>
  );
}
