import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Megaphone,
  CircuitBoard,
  Cloud,
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SERVICE_GALLERY } from "@/data/serviceGallery";
import { APPROACH_STEPS } from "@/data/company";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

interface DisciplineConfig {
  heroHeading: string;
  heroSub: string;
  showcaseTitle: string;
  processTitle: string;
  techStack: string[];
  highlights: { title: string; desc: string }[];
  icon: React.ComponentType<{ className?: string }>;
}

const DISCIPLINE_CONFIG: Record<string, DisciplineConfig> = {
  "software-development": {
    heroHeading: "Software Built Around the Way Your Business Works.",
    heroSub:
      "We design and develop powerful digital platforms, custom applications and scalable software systems that solve real operational challenges.",
    showcaseTitle: "Featured Software Projects",
    processTitle: "Our Development Process",
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "WordPress"],
    highlights: [
      { title: "SaaS Platforms", desc: "Multi-tenant web products with role-based access, billing, and analytics." },
      { title: "CRM & ERP Systems", desc: "Custom operational backbones tailored to inventory, sales, and team workflows." },
      { title: "E-Commerce & Web Apps", desc: "Fast, conversion-focused storefronts and responsive customer portals." },
    ],
    icon: Code2,
  },
  "ai-data-solutions": {
    heroHeading: "Turning Intelligence Into Real-World Solutions.",
    heroSub:
      "Applied machine learning, computer vision, generative AI agents, and predictive analytics engineered for production reliability.",
    showcaseTitle: "Featured AI Projects",
    processTitle: "AI Engineering Lifecycle",
    techStack: ["Python", "PyTorch", "OpenAI / LLMs", "Computer Vision", "RAG Pipelines", "FastAPI"],
    highlights: [
      { title: "Computer Vision Solutions", desc: "Real-time object detection, quality inspection, and safety monitoring." },
      { title: "Generative AI & Agents", desc: "Context-aware assistants, document intelligence, and workflow automation." },
      { title: "Predictive Analytics", desc: "Forecasting models and decision dashboards built on clean data pipelines." },
    ],
    icon: Cpu,
  },
  "digital-marketing": {
    heroHeading: "Build Your Brand. Reach More People. Grow Smarter.",
    heroSub:
      "Search engine optimization, social media marketing, performance ads, brand identity, and creative production that drive measurable growth.",
    showcaseTitle: "Featured Campaigns & Creative Work",
    processTitle: "Our Growth Process",
    techStack: ["Technical SEO", "Google Ads", "Meta Ads", "Analytics", "Brand Strategy", "Creative Retouching"],
    highlights: [
      { title: "SEO & Organic Growth", desc: "Technical SEO, Core Web Vitals optimization, and high-intent content." },
      { title: "Social & Performance Ads", desc: "Targeted Google and Meta campaigns engineered for qualified leads." },
      { title: "Brand & Creative Production", desc: "Visual identity, architectural retouching, and high-converting landing pages." },
    ],
    icon: Megaphone,
  },
  "embedded-systems": {
    heroHeading: "Connecting the Physical World With Intelligent Technology.",
    heroSub:
      "Embedded firmware, IoT product development, industrial automation, smart monitoring, and RFID/NFC hardware prototyping.",
    showcaseTitle: "Featured Engineering Projects",
    processTitle: "Hardware & Software Integration Process",
    techStack: ["C / C++", "ESP32 / STM32", "RTOS", "MQTT / BLE", "RFID & NFC", "PCB Prototyping"],
    highlights: [
      { title: "Embedded Firmware", desc: "Deterministic real-time control loops and low-power peripheral drivers." },
      { title: "IoT & Smart Monitoring", desc: "Sensor networks, solenoid actuation, and live cloud telemetry dashboards." },
      { title: "Hardware Prototyping", desc: "End-to-end enclosure, board bring-up, and field validation." },
    ],
    icon: CircuitBoard,
  },
  "cloud-infrastructure": {
    heroHeading: "Building the Infrastructure Behind Reliable Digital Products.",
    heroSub:
      "Cloud architecture, automated CI/CD deployment, server and database management, and proactive cybersecurity consulting.",
    showcaseTitle: "Featured Infrastructure Projects",
    processTitle: "Deployment & Management Process",
    techStack: ["AWS / GCP", "Docker", "GitHub Actions", "Nginx", "PostgreSQL", "Linux"],
    highlights: [
      { title: "Cloud Architecture & Deployment", desc: "High-availability environments engineered for zero-downtime releases." },
      { title: "DevOps & CI/CD", desc: "Automated testing, build pipelines, and reproducible infrastructure." },
      { title: "Security & Database Ops", desc: "Hardened servers, automated backups, and continuous monitoring." },
    ],
    icon: Cloud,
  },
};

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | SkillForge Technologies`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const config = DISCIPLINE_CONFIG[service.slug] ?? DISCIPLINE_CONFIG["software-development"];
  const Icon = config.icon;
  const galleryItems = SERVICE_GALLERY[service.slug] ?? SERVICE_GALLERY["software-development"];
  const leadImage = galleryItems[0];
  const remainingGallery = galleryItems.slice(1);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#151923]">
      {/* 1. LIGHT DISCIPLINE HERO */}
      <section className="border-b border-[#E5E7EB] bg-[#FAFAF8] pt-28 pb-16 px-6 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#626B78] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-3 py-1">
                <Icon className="h-3.5 w-3.5 text-[#2563EB]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  {service.number} {"//"} {service.title}
                </span>
              </div>
              <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[#151923] leading-[1.12]">
                {config.heroHeading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#626B78]">
                {config.heroSub}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
                >
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#151923] hover:border-[#2563EB]/40 transition-colors"
                >
                  <span>View Showcase</span>
                </a>
              </div>
            </div>

            {/* Lead Visual Preview */}
            <div className="lg:col-span-5">
              {leadImage && (
                <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
                  <div className="relative aspect-[16/10] w-full bg-[#F2F4F7]">
                    <Image
                      src={leadImage.src}
                      alt={leadImage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="px-5 py-3.5 border-t border-[#E5E7EB] flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {leadImage.category}
                      </p>
                      <p className="text-sm font-bold text-[#151923]">{leadImage.title}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & DISCIPLINE HIGHLIGHTS */}
      <section className="py-16 lg:py-20 px-6 lg:px-14 bg-[#F2F4F7] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              CORE CAPABILITIES
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#151923]">
              What We Deliver
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#626B78]">
              {service.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#151923]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 gap-4">
              {config.highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-xs"
                >
                  <h3 className="text-base font-bold text-[#151923]">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#626B78]">{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#626B78]">
                TECHNOLOGIES &amp; FRAMEWORKS
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-1 font-mono text-xs font-medium text-[#151923]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SAMPLE WORK & PROTOTYPES SHOWCASE */}
      {remainingGallery.length > 0 && (
        <section id="showcase" className="py-16 lg:py-20 px-6 lg:px-14 bg-[#FAFAF8] border-b border-[#E5E7EB]">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                SAMPLE WORK &amp; PROTOTYPES
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#151923]">
                {config.showcaseTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {remainingGallery.map((item) => (
                <div
                  key={item.src}
                  className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-xs transition-all hover:border-[#2563EB]/40"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F2F4F7]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-4 py-3.5 border-t border-[#E5E7EB]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#151923]">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. PROCESS */}
      <section className="py-16 lg:py-20 px-6 lg:px-14 bg-[#F2F4F7] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              EXECUTION
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#151923]">
              {config.processTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.slice(0, 4).map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#E5E7EB] bg-white p-5"
              >
                <span className="font-mono text-xs font-bold text-[#2563EB]">{step.number}</span>
                <h3 className="mt-2 text-base font-bold text-[#151923]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#626B78]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECT CTA */}
      <section className="py-16 px-6 lg:px-14 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[960px] rounded-2xl border border-[#E5E7EB] bg-white p-8 sm:p-12 text-center shadow-xs">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#151923]">
            Ready to Build Your {service.shortTitle} Solution?
          </h2>
          <p className="mt-2.5 mx-auto max-w-xl text-sm text-[#626B78]">
            Talk directly with our engineering team to scope architecture, timelines, and deliverables.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
