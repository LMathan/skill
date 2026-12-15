"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Search, X } from "lucide-react";
import { PROJECT_EXPLORER_ITEMS, type ProjectIdea } from "@/data/projectCenter";

const DEPARTMENTS = ["All", "CSE", "IT", "ECE", "EEE", "Biomedical", "Mechatronics", "Mechanical"];
const CATEGORIES = ["All", "AI & ML", "IoT & Embedded", "Biomedical", "Robotics & Automation", "Computer Vision"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

export function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectIdea | null>(null);

  const filtered = useMemo(() => {
    return PROJECT_EXPLORER_ITEMS.filter((item) => {
      const matchesDept = department === "All" || item.departments.includes(department);
      const matchesCat = category === "All" || item.category === category;
      const matchesDiff = difficulty === "All" || item.difficulty === difficulty;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesDept && matchesCat && matchesDiff && matchesQuery;
    });
  }, [query, department, category, difficulty]);

  return (
    <div className="w-full">
      {/* Mobile-First Search & Filter Chips */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-4 sm:p-6 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ESP32, YOLO, RFID, Drone..."
            aria-label="Search projects"
            className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] pl-10 pr-3 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
          />
        </div>

        {/* 1-Tap Category Chips */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#155EEF] text-white"
                    : "border border-[#DCE5F2] bg-[#F8FAFF] text-[#334155] hover:border-[#155EEF]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Department & Difficulty */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Filter by department"
            className="h-11 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-xs sm:text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                Dept: {d}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            aria-label="Filter by difficulty"
            className="h-11 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-xs sm:text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
          >
            {DIFFICULTIES.map((lvl) => (
              <option key={lvl} value={lvl}>
                Level: {lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#DCE5F2] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#111827]">No matching project ideas found.</p>
          <p className="mt-1 text-sm text-[#475569]">
            Try clearing your filters or discuss a custom topic with our engineering team.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5F2] bg-white transition-shadow hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFF]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                      {project.category}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">{project.status}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#111827]">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E5EAF2] bg-[#F8FAFF] px-2 py-0.5 text-xs font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mx-5 mb-5 flex items-center justify-between border-t border-[#E5EAF2] pt-4">
                <span className="text-xs font-medium text-[#64748B]">
                  {project.departments.join(" · ")}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline cursor-pointer"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#155EEF]">
                  {selectedProject.category} · {selectedProject.status}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#111827]">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg border border-[#DCE5F2] p-2 text-[#475569] hover:bg-[#F8FAFF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-[#334155]">
              <div>
                <h4 className="font-bold text-[#111827]">Problem Solved</h4>
                <p className="mt-1">{selectedProject.problemSolved}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5EAF2] bg-[#F8FAFF] p-4">
                  <h4 className="flex items-center gap-1.5 font-bold text-[#111827]">
                    <Cpu className="h-4 w-4 text-[#155EEF]" /> Hardware Requirements
                  </h4>
                  <ul className="mt-2 list-disc pl-4 space-y-1">
                    {selectedProject.hardware.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#E5EAF2] bg-[#F8FAFF] p-4">
                  <h4 className="flex items-center gap-1.5 font-bold text-[#111827]">
                    <Layers className="h-4 w-4 text-[#155EEF]" /> Software Stack
                  </h4>
                  <ul className="mt-2 list-disc pl-4 space-y-1">
                    {selectedProject.software.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-[#111827]">Learning Outcomes</h4>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedProject.learningOutcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#E5EAF2] pt-4 sm:flex-row sm:justify-end">
              <Link
                href="/project-center/contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-5 text-sm font-semibold text-white hover:bg-[#1249C7]"
              >
                <span>Enquire About This Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
