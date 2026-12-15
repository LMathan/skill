import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROJECT_CENTER_SERVICES, type ProjectCenterService } from "@/data/projectCenter";
import { ProjectCenterEnquiryForm } from "./ProjectCenterEnquiryForm";

export function ProjectCenterServiceTemplate({ service }: { service: ProjectCenterService }) {
  const related = PROJECT_CENTER_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.h1,
        description: service.seoDescription,
        provider: {
          "@type": "Organization",
          name: "SkillForge Technologies – Engineering Project Center",
          url: "https://skillforgetechnology.app/project-center",
        },
        areaServed: "Global",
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `https://skillforgetechnology.app/project-center/${service.slug}`,
          },
        ],
      },
      ...(service.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: service.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#64748B]">
          <Link href="/" className="hover:text-[#155EEF]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/project-center" className="hover:text-[#155EEF]">Engineering Project Center</Link>
          <span className="mx-2">/</span>
          <span className="text-[#111827]">{service.title}</span>
        </nav>

        {/* Hero */}
        <header className="mt-6 rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-10 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-[2.5px] text-[#155EEF]">
            / {service.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827]">
            {service.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#475569]">
            {service.intro}
          </p>
          {service.notice && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              {service.notice}
            </div>
          )}
        </header>

        {/* Challenges & How We Help */}
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111827]">Common Student Challenges</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
              {service.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#155EEF]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111827]">How SkillForge Helps</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
              {service.howWeHelp.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technologies & Outcomes */}
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111827]">Technologies & Platforms</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-[#DCE5F2] bg-[#F8FAFF] px-3 py-1.5 text-sm font-medium text-[#111827]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111827]">Example Applications</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#475569]">
              {service.applications.map((a) => (
                <li key={a} className="flex items-start gap-2.5">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="mt-8 rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#111827]">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-[#E5EAF2] pb-4 last:border-none last:pb-0">
                  <h3 className="text-base font-bold text-[#111827]">{faq.q}</h3>
                  <p className="mt-1.5 text-sm text-[#475569]">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Enquiry Form */}
        <section className="mt-10">
          <ProjectCenterEnquiryForm defaultCategory={service.title} />
        </section>

        {/* Related Services */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-[#111827]">Explore Related Programs</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/project-center/${r.slug}`}
                className="rounded-2xl border border-[#DCE5F2] bg-white p-5 hover:border-[#155EEF] transition-colors"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">{r.eyebrow}</p>
                <h3 className="mt-1.5 text-base font-bold text-[#111827]">{r.title}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#155EEF]">
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
