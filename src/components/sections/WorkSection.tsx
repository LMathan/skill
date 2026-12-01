import React from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, MapPin, Terminal } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function WorkSection() {
  return (
    <section
      id="work"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 bg-[#F7F8F5] border-t border-[#E5E9E7]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
              Engineering Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl lg:text-5xl">
              Selected Work &amp; Engineering Projects.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526B7A]">
              Real-world software architectures, embedded firmware co-design, and
              operational telemetry platforms delivered by our engineering studio.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
          >
            <span>Explore All Engineering Work</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Case Study Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isHardware = project.slug.includes("active-pulse");
            const isTransit = project.slug.includes("mavio");

            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#E5E9E7] bg-white p-8 transition-all duration-300 hover:border-[#218C83] hover:shadow-xl"
              >
                <div>
                  {/* Visual Header Strip */}
                  <div className="mb-6 flex h-36 items-center justify-between rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] px-6">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#218C83] font-bold">
                        CASE_STUDY // 0{idx + 1}
                      </span>
                      <p className="text-xs font-bold text-[#172B3A]">
                        {project.statusLabel}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E9E7] bg-white shadow-sm">
                      {isHardware ? (
                        <Cpu className="h-6 w-6 text-[#218C83]" />
                      ) : isTransit ? (
                        <MapPin className="h-6 w-6 text-[#2563EB]" />
                      ) : (
                        <Terminal className="h-6 w-6 text-[#7C3AED]" />
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#218C83]">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#526B7A] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#172B3A]" />
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-[#172B3A] group-hover:text-[#218C83] transition-colors">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
                    {project.description}
                  </p>

                  <div className="mt-5 space-y-2 rounded-xl border border-[#E5E9E7] bg-[#F7F8F5] p-4 text-xs text-[#526B7A]">
                    <div>
                      <span className="font-bold text-[#172B3A]">Core Challenge: </span>
                      <span>{project.challenge}</span>
                    </div>
                    <div>
                      <span className="font-bold text-[#218C83]">Solution: </span>
                      <span>{project.solution}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[#E5E9E7]">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E5E9E7] bg-[#F1F0E9] px-3 py-1 font-mono text-[11px] font-medium text-[#172B3A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
