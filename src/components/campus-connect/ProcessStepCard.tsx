import React from "react";
import type { LucideIcon } from "lucide-react";

interface ProcessStepCardProps {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ProcessStepCard({
  step,
  title,
  description,
  icon: Icon,
}: ProcessStepCardProps) {
  return (
    <div className="relative z-10 grid grid-cols-[60px_1fr] items-center gap-3.5 rounded-[22px] border-[1.5px] border-[#cbdcf2] bg-white/95 p-5 shadow-[0_8px_20px_rgba(34,80,140,0.05)]">
      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-[#e2f2ff] text-[#1264e8]">
        <Icon className="h-8 w-8" />
      </div>
      <div>
        <span className="inline-flex rounded-full bg-[#1765ed] px-3 py-0.5 text-xs font-extrabold text-white">
          {step}
        </span>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#101828]">{title}</h3>
        <p className="mt-1 text-xs sm:text-sm leading-snug text-[#33435f]">{description}</p>
      </div>
    </div>
  );
}
