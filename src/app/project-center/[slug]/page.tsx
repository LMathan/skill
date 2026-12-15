import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_CENTER_SERVICES } from "@/data/projectCenter";
import { ProjectCenterServiceTemplate } from "@/components/project-center/ProjectCenterServiceTemplate";

export function generateStaticParams() {
  return PROJECT_CENTER_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = PROJECT_CENTER_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `https://skillforgetechnology.app/project-center/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `https://skillforgetechnology.app/project-center/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ProjectCenterServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = PROJECT_CENTER_SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return <ProjectCenterServiceTemplate service={service} />;
}
