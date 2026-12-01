import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { APPROACH_STEPS } from "@/data/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServiceVisual } from "@/components/sections/ServiceVisual";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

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
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`Engineering Discipline // ${service.number}`}
        title={service.title}
        description={service.description}
        backHref="/services"
        backLabel="Back to All Services"
      />

      <section className="py-20 lg:py-28 px-6 lg:px-14 bg-[#F7F8F5]">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <ServiceVisual type={service.visualType} active />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-[#172B3A] sm:text-3xl">
              Core Capabilities
            </h2>
            <p className="text-sm leading-relaxed text-[#526B7A] sm:text-base">
              {service.architectureSummary}
            </p>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 rounded-xl border border-[#E5E9E7] bg-white p-4 text-sm text-[#172B3A] shadow-sm"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#218C83]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C]"
              >
                <span>Discuss {service.shortTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E9E7] bg-white py-20 px-6 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="text-2xl font-bold text-[#172B3A]">
            How We Deliver {service.title}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#E5E9E7] bg-[#F7F8F5] p-6 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-[#218C83]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#172B3A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526B7A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
