"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const GLOBAL_NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Project Center", href: "/project-center" },
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

interface GlobalNavbarProps {
  position?: "fixed" | "relative";
}

export function GlobalNavbar({ position = "fixed" }: GlobalNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`${
          position === "fixed" ? "fixed top-0 left-0 right-0" : "relative"
        } z-50 h-[64px] md:h-[68px] lg:h-[72px] xl:h-[80px] w-full border-b border-[#E5EAF2] bg-white/[0.97] backdrop-blur-md`}
      >
        <div className="mx-auto flex h-full w-full items-center justify-between px-5 md:px-8 lg:px-[40px] xl:px-[64px]">
          <Link href="/" className="flex items-center shrink-0">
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
            {GLOBAL_NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${
                    active
                      ? "text-[#155EEF] font-semibold"
                      : "text-[#111827] hover:text-[#155EEF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 w-[176px] h-[48px] rounded-[10px] bg-[#155EEF] text-[16px] font-semibold text-white transition-colors hover:bg-[#1249C7]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5F2] text-[#111827]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className={`${
            position === "fixed" ? "fixed inset-x-0 top-[64px] md:top-[68px]" : "relative"
          } z-50 border-b border-[#E5EAF2] bg-white px-5 py-4 lg:hidden shadow-lg`}
        >
          <nav className="flex flex-col gap-3 text-[16px] font-medium text-[#111827]">
            {GLOBAL_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 transition-colors ${
                  isActive(item.href) ? "text-[#155EEF] font-semibold" : "hover:text-[#155EEF]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex h-[48px] items-center justify-center gap-1.5 rounded-[10px] bg-[#155EEF] text-[16px] font-semibold text-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
