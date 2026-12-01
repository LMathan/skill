import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Cpu, MapPin, Terminal } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { PageHeader } from "@/components/ui/PageHeader";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isHardware = project.slug.includes("active-pulse");
  const isTransit = project.slug.includes("mavio");

  return (
    <>
      <PageHeader
        eyebrow={`Verified Initiative // ${project.category}`}
        title={project.name}
        description={project.description}
        backHref="/work"
        backLabel="Back to Selected Work"
      />

      <section className="py-20 lg:py-28 px-6 lg:px-14 bg-[#F7F8F5]">
        <div className="mx-auto max-w-[1400px] space-y-14">
          {/* Architecture Visual Preview Banner */}
          <div className="flex h-56 sm:h-72 items-center justify-between rounded-3xl border border-[#E5E9E7] bg-white p-8 sm:p-12 shadow-xl">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#218C83]">
                SYSTEM ARCHITECTURE // {project.statusLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B3A]">
                {project.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#526B7A] max-w-lg">
                Technical specification and deployment architecture verified by SkillForge Technologies.
              </p>
            </div>

            <div className="hidden sm:flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] shadow-sm">
              {isHardware ? (
                <Cpu className="h-10 w-10 text-[#218C83]" />
              ) : isTransit ? (
                <MapPin className="h-10 w-10 text-[#2563EB]" />
              ) : (
                <Terminal className="h-10 w-10 text-[#7C3AED]" />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5E9E7] bg-white p-8 space-y-3 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#218C83]">
                Challenge &amp; Constraints
              </p>
              <p className="text-base leading-relaxed text-[#526B7A]">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5E9E7] bg-white p-8 space-y-3 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Engineered Solution
              </p>
              <p className="text-base leading-relaxed text-[#526B7A]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E5E9E7] bg-white p-8 sm:flex-row sm:items-center shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
                Engineered Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-4 py-1.5 font-mono text-xs font-medium text-[#172B3A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#218C83] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C]"
            >
              <span>Discuss a Similar Initiative</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
