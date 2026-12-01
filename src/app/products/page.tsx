import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore digital and hardware products built by SkillForge Technologies: Active Pulse, ExpenseMate, and Mavio.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Digital Products Built for Everyday Use."
        description="Purpose-built hardware and software products engineered by SkillForge Technologies."
      />
      <ProductsSection />
      <ContactSection />
    </>
  );
}
