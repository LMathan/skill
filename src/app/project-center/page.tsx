import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  PenTool,
  Rocket,
  ShieldCheck,
  Terminal,
  Users,
  MessageCircle,
} from "lucide-react";
import { PROJECT_CENTER_SERVICES } from "@/data/projectCenter";
import { ProjectExplorer } from "@/components/project-center/ProjectExplorer";
import { InteractiveTechExplorer } from "@/components/project-center/InteractiveTechExplorer";
import { ProjectCenterEnquiryForm } from "@/components/project-center/ProjectCenterEnquiryForm";

export const metadata: Metadata = {
  title: "Engineering Project Center | SkillForge Technologies",
  description:
    "Explore final year engineering projects, mini projects, AI & ML, IoT & embedded systems, biomedical prototypes, workshops, and internships at SkillForge Technologies, Perundurai.",
  alternates: {
    canonical: "https://skillforgetechnology.app/project-center",
  },
  openGraph: {
    title: "Engineering Project Center | SkillForge Technologies",
    description:
      "Turn engineering ideas into working hardware and software prototypes with SkillForge Technologies – Engineering Project Center.",
    url: "https://skillforgetechnology.app/project-center",
    type: "website",
  },
};

export default function ProjectCenterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "SkillForge Technologies – Engineering Project Center",
        url: "https://skillforgetechnology.app/project-center",
        parentOrganization: {
          "@type": "Organization",
          name: "SkillForge Technologies",
          url: "https://skillforgetechnology.app/",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Perundurai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        telephone: "+91 93455 18760",
        email: "info@skillforgetechnology.app",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://skillforgetechnology.app/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Engineering Project Center",
            item: "https://skillforgetechnology.app/project-center",
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* 1. EDITORIAL IMAGE-LED HERO SECTION */}
        <section className="grid grid-cols-1 items-center gap-8 pt-2 pb-6 lg:grid-cols-12 lg:gap-12 lg:py-8">
          <div className="lg:col-span-6">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[2.5px] text-[#155EEF]">
              SKILLFORGE / ENGINEERING INNOVATION
            </p>

            <h1 className="mt-3 text-[34px] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.05] text-[#111827]">
              Ideas aren&apos;t meant to stay ideas.{" "}
              <span className="block text-[#155EEF]">Build something real.</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#475569]">
              Explore emerging technologies, develop practical engineering skills, and turn your
              ideas into working prototypes.
            </p>

            {/* Refined Technology Identifiers */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#334155]">
              <span>AI &amp; ML</span>
              <span className="text-[#CBD5E1]">•</span>
              <span>IoT &amp; Embedded</span>
              <span className="text-[#CBD5E1]">•</span>
              <span>Biomedical</span>
              <span className="text-[#CBD5E1]">•</span>
              <span>Robotics</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#project-explorer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(21,94,239,0.22)] hover:bg-[#1249C7] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#DCE5F2] bg-white px-6 text-sm font-semibold text-[#111827] hover:border-[#155EEF] transition-colors"
              >
                <span>Build Your Project</span>
              </a>
              <Link
                href="/campus-connect"
                className="inline-flex h-12 items-center justify-center gap-2 px-3 text-sm font-semibold text-[#155EEF] hover:underline"
              >
                <span>Campus Connect (Earn 5%)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Editorial Hardware Photography Composition */}
          <div className="relative lg:col-span-6">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#DCE5F2] bg-white shadow-lg">
              <Image
                src="/project-center-projects/hero-uav-flight.jpg"
                alt="F450 Quadcopter UAV hardware prototype assembly"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute bottom-3 left-3 rounded-lg bg-[#111827]/80 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
                UAV &amp; Autonomous Systems
              </div>
            </div>

            {/* Overlapping Secondary Hardware Close-up */}
            <div className="hidden sm:block absolute -bottom-5 -right-3 w-44 md:w-52 aspect-[4/3] overflow-hidden rounded-xl border-4 border-[#F8FAFF] bg-white shadow-xl">
              <Image
                src="/project-center-projects/alcohol-detection-engine-locking-system-esp32.jpeg"
                alt="ESP32 embedded hardware and sensor prototype"
                fill
                sizes="220px"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. THREE AUDIENCE PATHWAYS */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
              Tailored Pathways
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Who Are You Building For?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                  For Students
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#111827]">
                  Your Next Big Engineering Idea Starts Here.
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Explore final-year projects, mini projects, technology domains, hardware kits,
                  and hands-on learning opportunities.
                </p>
              </div>
              <a
                href="#project-explorer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline"
              >
                <span>Explore Student Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
                  <Users className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                  For Faculty & HODs
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#111827]">
                  Bring Practical Engineering Into Your Institution.
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Discover technical workshops, department-specific training, prototype development,
                  and faculty collaboration programs.
                </p>
              </div>
              <Link
                href="/project-center/workshops"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline"
              >
                <span>Explore Academic Collaboration</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
                  <Building2 className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                  For College Management
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#111827]">
                  Build a Stronger Innovation Culture.
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Discover institutional technical partnerships, engineering innovation programs, and
                  collaborative prototype development.
                </p>
              </div>
              <Link
                href="/project-center/college-partnerships"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline"
              >
                <span>Explore Institutional Partnerships</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE PROJECT EXPLORER */}
        <section id="project-explorer" className="mt-14 scroll-mt-24">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
              Interactive Discovery
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Discover What You Can Build.
            </h2>
            <p className="mt-1.5 text-sm text-[#475569]">
              Filter working prototypes and sample project ideas by department, technology, and level.
            </p>
          </div>
          <ProjectExplorer />
        </section>

        {/* 4. INTERACTIVE TECHNOLOGY EXPLORER */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
              Technology Ecosystem
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Explore the Technologies Behind Innovation.
            </h2>
          </div>
          <InteractiveTechExplorer />
        </section>

        {/* 5. CORE SERVICES */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
              Programs & Services
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Engineering Project Center Verticals
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_CENTER_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/project-center/${srv.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-5 hover:border-[#155EEF] transition-colors"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#155EEF]">
                    {srv.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#111827]">{srv.title}</h3>
                  <p className="mt-2 text-sm text-[#475569] line-clamp-3">{srv.intro}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF]">
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. 5-STEP DEVELOPMENT TIMELINE */}
        <section className="mt-14 rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold text-[#111827]">How Project Development Works</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: Compass, step: "01. Discover", text: "Understand problem, department, goals, and feasibility." },
              { icon: PenTool, step: "02. Design", text: "Create architecture, block diagrams, and plans." },
              { icon: Terminal, step: "03. Build", text: "Develop firmware, hardware, AI models, and software." },
              { icon: ShieldCheck, step: "04. Validate", text: "Test functionality, troubleshoot, and document." },
              { icon: Rocket, step: "05. Demonstrate", text: "Understand and confidently explain your work." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFF] p-4">
                  <Icon className="h-5 w-5 text-[#155EEF]" />
                  <h3 className="mt-3 text-sm font-bold text-[#111827]">{item.step}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">{item.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#DCE5F2] bg-[#EFF6FF] px-4 py-3 text-sm font-medium text-[#1E3A8A]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#155EEF]" />
            <span>
              Students are encouraged to understand, participate in, test, and confidently demonstrate their engineering work.
            </span>
          </div>
        </section>

        {/* 7. ENQUIRY */}
        <section id="enquiry" className="mt-14 scroll-mt-24">
          <ProjectCenterEnquiryForm />
        </section>
      </div>

      {/* Mobile Sticky Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE5F2] bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href="#project-explorer"
            className="flex-1 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] py-2.5 text-center text-xs font-semibold text-[#111827]"
          >
            Projects
          </a>
          <a
            href="https://wa.me/919345518760?text=Hello%20SkillForge%20Engineering%20Project%20Center"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-800"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#enquiry"
            className="flex-1 rounded-xl bg-[#155EEF] py-2.5 text-center text-xs font-semibold text-white"
          >
            Enquire
          </a>
        </div>
      </div>
    </main>
  );
}
