import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SkillForge Technologies — our engineering mindset, capabilities, and R&D hub.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About SkillForge"
        title="Engineering with Purpose."
        description="SkillForge Technologies designs, develops and delivers software, intelligent systems, embedded solutions and digital products."
      />
      <AboutSection />
      <ApproachSection />
      <ContactSection />
    </>
  );
}
