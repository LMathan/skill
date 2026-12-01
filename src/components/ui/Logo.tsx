import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function SkillForgeLogo({ className = "", compact = false }: LogoProps) {
  if (compact) {
    return (
      <div className={`relative inline-flex items-center shrink-0 ${className}`}>
        <Image
          src="/logo/logo-mark.png"
          alt="SkillForge Technologies"
          width={36}
          height={36}
          className="h-8 w-8 object-contain"
          priority
        />
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center shrink-0 select-none ${className}`}>
      <Image
        src="/logo/logo.png"
        alt="SkillForge Technologies"
        width={220}
        height={60}
        className="h-11 sm:h-12 w-auto object-contain"
        priority
      />
    </div>
  );
}
