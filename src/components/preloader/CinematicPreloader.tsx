"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  Cpu,
  Megaphone,
  Layers,
  Cloud,
  ArrowRight,
  ArrowUpRight,
  Box,
  Lock,
  Check,
  Menu,
  X,
} from "lucide-react";
import { useLoadingState } from "@/three/loading/loadingState";

interface CinematicPreloaderProps {
  onEnter: () => void;
  isReady?: boolean;
  onRequest3D?: () => void;
}

const BOTTOM_SERVICES = [
  {
    href: "/services/software-development",
    title: "Software & Platforms",
    subtitle: "Custom software, web & mobile apps",
    icon: Code2,
  },
  {
    href: "/services/ai-data-solutions",
    title: "AI & Intelligence",
    subtitle: "AI, ML, computer vision & automation",
    icon: Cpu,
  },
  {
    href: "/services/digital-marketing",
    title: "Digital Marketing",
    subtitle: "SEO, ads, content & brand growth",
    icon: Megaphone,
  },
  {
    href: "/services/embedded-systems",
    title: "Embedded & IoT",
    subtitle: "Firmware, IoT, automation & RFID",
    icon: Layers,
  },
  {
    href: "/services/cloud-infrastructure",
    title: "Cloud & Infrastructure",
    subtitle: "Cloud, DevOps, servers & security",
    icon: Cloud,
  },
];

export function CinematicPreloader({ onEnter, isReady = false, onRequest3D }: CinematicPreloaderProps) {
  const loadingState = useLoadingState();
  const [dismissed, setDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const autoEnterTriggeredRef = useRef(false);

  const canEnter = isReady && loadingState.phase === "READY";
  const isIdle = loadingState.phase === "IDLE";
  const isError = loadingState.phase === "ERROR";
  const displayPercent = canEnter ? 100 : Math.min(99, loadingState.progress);
  const autoEnterOnReadyRef = useRef(false);

  const handleEnterClick = useCallback(() => {
    if (autoEnterTriggeredRef.current) return;
    if (isIdle || isError) {
      autoEnterOnReadyRef.current = true;
      onRequest3D?.();
      return;
    }
    if (!canEnter) return;
    autoEnterTriggeredRef.current = true;
    setDismissed(true);
    setTimeout(() => {
      onEnter();
    }, 500);
  }, [canEnter, isIdle, isError, onEnter, onRequest3D]);

  React.useEffect(() => {
    if (canEnter && autoEnterOnReadyRef.current && !autoEnterTriggeredRef.current) {
      autoEnterOnReadyRef.current = false;
      handleEnterClick();
    }
  }, [canEnter, handleEnterClick]);

  if (dismissed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#F8FAFF] transition-opacity duration-500 opacity-0"
      />
    );
  }

  return (
    <div
      role="region"
      aria-label="SkillForge Technologies Landing"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto lg:overflow-hidden bg-[#F8FAFF] text-[#111827] select-none"
    >
      {/* 1. HEADER (80px desktop, 72px laptop, 68px tablet, 64px mobile) */}
      <header className="relative z-30 h-[64px] md:h-[68px] lg:h-[72px] xl:h-[80px] w-full shrink-0 border-b border-[#E5EAF2] bg-white/[0.97] backdrop-blur-md">
        <div className="flex h-full w-full items-center justify-between px-5 md:px-8 lg:px-10 xl:px-16">
          <Link href="/" className="inline-flex items-center shrink-0">
            <Image
              src="/logo/logo.png"
              alt="SkillForge Technologies"
              width={195}
              height={52}
              className="w-[135px] md:w-[155px] lg:w-[195px] h-auto object-contain"
              priority
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-[32px] xl:gap-[42px] text-[16px] font-medium text-[#111827]"
          >
            <Link href="/services" className="hover:text-[#155EEF] transition-colors">
              Services
            </Link>
            <Link href="/products" className="hover:text-[#155EEF] transition-colors">
              Products
            </Link>
            <Link href="/case-studies" className="hover:text-[#155EEF] transition-colors">
              Case Studies
            </Link>
            <Link href="/about" className="hover:text-[#155EEF] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#155EEF] transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 w-[150px] xl:w-[176px] h-[44px] xl:h-[48px] rounded-[10px] bg-[#155EEF] text-[15px] xl:text-[16px] font-semibold text-white hover:bg-[#1249C7] transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#DCE5F2] bg-white text-[#111827]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute inset-x-0 top-full border-b border-[#E5EAF2] bg-white px-5 py-4 shadow-lg">
            <nav className="flex flex-col gap-3 text-[16px] font-medium text-[#111827]">
              <Link href="/services" className="py-1.5 hover:text-[#155EEF]">Services</Link>
              <Link href="/products" className="py-1.5 hover:text-[#155EEF]">Products</Link>
              <Link href="/case-studies" className="py-1.5 hover:text-[#155EEF]">Case Studies</Link>
              <Link href="/about" className="py-1.5 hover:text-[#155EEF]">About</Link>
              <Link href="/contact" className="py-1.5 hover:text-[#155EEF]">Contact</Link>
              <Link
                href="/contact"
                className="mt-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[#155EEF] text-white font-semibold"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (Remaining viewport height on desktop) */}
      <section className="relative flex-1 min-h-[calc(100svh-64px)] lg:h-[calc(100svh-80px)] w-full flex flex-col justify-between">
        {/* Background Campus Image */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/images/skillforge-campus-exterior.webp"
            alt="SkillForge Innovation Campus"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Exact Left-to-Right Gradient Overlay */}
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.94) 22%, rgba(255,255,255,0.78) 34%, rgba(255,255,255,0.34) 46%, rgba(255,255,255,0.05) 62%, rgba(255,255,255,0) 75%)",
            }}
          />
          {/* Mobile/Tablet stronger readability gradient */}
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 48%, rgba(255,255,255,0.65) 100%)",
            }}
          />
        </div>

        {/* Hero Content Area */}
        <div className="relative z-10 flex-1 flex flex-col lg:block px-5 pt-8 pb-6 md:px-8 lg:px-0 lg:py-0">
          {/* Left Column */}
          <div className="lg:absolute lg:left-[40px] xl:left-[64px] lg:top-[44%] lg:-translate-y-1/2 max-w-[550px]">
            <p className="text-[13px] lg:text-[14px] font-bold uppercase tracking-[3px] text-[#155EEF]">
              <span className="mr-2">/</span>
              YOUR ENGINEERING PARTNER
            </p>
            <h1 className="mt-4 text-[clamp(36px,10vw,48px)] lg:text-[clamp(48px,4.3vw,72px)] font-extrabold leading-[1.02] tracking-[-1.5px] lg:tracking-[-2.5px] text-[#111827]">
              We build what
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #155EEF, #2563EB, #3978F6)",
                }}
              >
                moves the world
              </span>
              forward.
            </h1>
            <p className="mt-6 max-w-[490px] text-[16px] lg:text-[19px] leading-[1.5] text-[#475569]">
              Software, AI, connected hardware and digital products — engineered to solve real-world challenges.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={handleEnterClick}
                disabled={!canEnter && !isIdle && !isError}
                className={`inline-flex items-center justify-center gap-2.5 w-full sm:w-[324px] h-[56px] rounded-[10px] text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(21,94,239,0.28)] transition-all ${
                  canEnter || isIdle || isError
                    ? "bg-[#155EEF] hover:bg-[#1249C7] cursor-pointer"
                    : "bg-[#155EEF]/85 cursor-wait"
                }`}
              >
                <Box className="h-5 w-5" />
                <span>Explore the 3D Campus</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/services"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[17px] font-semibold text-[#111827] hover:text-[#155EEF] hover:underline underline-offset-4 transition-colors"
              >
                <span>Browse services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Floating 3D Experience Loading Panel */}
          <div className="mt-8 lg:mt-0 lg:absolute lg:right-[40px] xl:right-[48px] lg:top-[48%] lg:-translate-y-1/2 w-full max-w-[420px] lg:w-[370px] xl:w-[410px] rounded-[18px] border border-white/90 bg-white/[0.96] p-[18px] lg:p-[28px] shadow-[0_18px_55px_rgba(15,23,42,0.14)] backdrop-blur-[18px]">
            <div className="flex items-center gap-2.5">
              {canEnter ? (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#155EEF] text-white">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
              ) : isIdle ? (
                <Box className="h-5 w-5 text-[#155EEF]" />
              ) : (
                <div className="h-5 w-5 rounded-full border-2 border-[#155EEF] border-t-transparent animate-spin" />
              )}
              <h2 className="text-[19px] font-bold text-[#111827]">
                {canEnter
                  ? "Your experience is ready"
                  : isIdle
                  ? "Interactive 3D Campus"
                  : "Preparing your experience"}
              </h2>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#DCE5F2]">
                <div
                  className="h-full rounded-full bg-[#155EEF] transition-all duration-300"
                  style={{ width: `${displayPercent}%` }}
                />
              </div>
              <span className="text-[14px] font-bold text-[#111827] w-10 text-right">
                {displayPercent}%
              </span>
            </div>

            <p className="mt-2.5 text-[13px] text-[#64748B]">
              {canEnter
                ? "3D campus environment ready"
                : isIdle
                ? "Click below to load & enter 3D"
                : loadingState.message}
            </p>

            <button
              type="button"
              onClick={handleEnterClick}
              disabled={!canEnter && !isIdle && !isError}
              className={`mt-4 flex w-full h-[48px] items-center justify-between rounded-[10px] px-4 text-[15px] font-semibold transition-all ${
                canEnter || isIdle || isError
                  ? "bg-[#155EEF] text-white hover:bg-[#1249C7] cursor-pointer shadow-sm"
                  : "bg-[#CBD5E1] text-white/90 cursor-not-allowed"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Box className="h-4 w-4" />
                <span>
                  {isError
                    ? "Retry 3D Experience"
                    : isIdle
                    ? "Load & Enter 3D Experience"
                    : "Enter 3D Experience"}
                </span>
              </span>
              {canEnter || isIdle || isError ? (
                <ArrowRight className="h-4 w-4" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
            </button>

            <div className="mt-4 border-t border-[#E5EAF2] pt-3.5">
              <p className="text-[12px] text-[#64748B]">
                You can explore the website while it loads.
              </p>
              <Link
                href="/services"
                className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#155EEF] hover:underline underline-offset-4"
              >
                <span>Skip 3D · Browse website</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM SERVICES NAVIGATION STRIP */}
        <div className="relative z-20 px-5 pb-5 md:px-7 lg:px-0 lg:pb-0 lg:absolute lg:left-[28px] lg:right-[28px] lg:bottom-[22px]">
          <div className="flex overflow-x-auto lg:grid lg:grid-cols-5 lg:h-[110px] divide-x divide-[#E5EAF2] rounded-[20px] border border-[#D7E2F1] bg-white/[0.95] backdrop-blur-[16px] shadow-[0_12px_36px_rgba(15,23,42,0.08)]">
            {BOTTOM_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="group flex min-w-[240px] lg:min-w-0 items-center gap-3.5 px-[16px] xl:px-[22px] py-3.5 lg:py-0 min-h-[44px] transition-colors hover:bg-[#F8FAFF] cursor-pointer"
                >
                  <div className="flex h-[46px] w-[46px] xl:h-[54px] xl:w-[54px] shrink-0 items-center justify-center rounded-[12px] border border-[#DCE5F2] bg-[#F8FAFF] text-[#155EEF] transition-colors group-hover:bg-[#155EEF] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] xl:text-[18px] font-bold text-[#111827] group-hover:text-[#155EEF] transition-colors">
                      {srv.title}
                    </p>
                    <p className="truncate text-[12px] xl:text-[13px] text-[#64748B]">
                      {srv.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
