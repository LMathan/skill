import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E5E9E7] bg-white pt-32 pb-16 lg:pt-40 lg:pb-20 px-6 lg:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-20%] h-[400px] w-[400px] rounded-full opacity-15 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(33,140,131,0.35) 0%, rgba(82,107,122,0.15) 55%, transparent 75%)",
        }}
      />
      <div className="relative mx-auto max-w-[1400px]">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#526B7A] hover:text-[#172B3A] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#218C83]" />
            <span>{backLabel}</span>
          </Link>
        )}
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#218C83]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526B7A] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
