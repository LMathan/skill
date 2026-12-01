"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { SkillForgeLogo } from "@/components/ui/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // On the 3D game walkthrough homepage, the conventional top corporate bar is removed
  // in favor of the minimalist Game HUD interface
  if (pathname === "/") {
    return null;
  }

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E5E9E7] py-3.5 shadow-sm"
          : "bg-white/80 backdrop-blur-sm py-4 border-b border-[#E5E9E7]/60"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-14">
        {/* Official SkillForge Logo */}
        <Link href="/" aria-label="SkillForge Technologies Home" className="shrink-0">
          <SkillForgeLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);

            if (item.children) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className={`group inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-1.5 ${
                      active
                        ? "text-[#172B3A] font-semibold"
                        : "text-[#526B7A] hover:text-[#2563EB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-[#2563EB]" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB]" />
                    )}
                  </button>

                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[340px]">
                      <div className="rounded-2xl bg-white border border-[#E5E9E7] p-2 shadow-2xl">
                        <Link
                          href="/services"
                          className="block rounded-xl px-3.5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#2563EB] hover:bg-[#F7F8F5] transition-colors"
                        >
                          All Engineering Services →
                        </Link>
                        <div className="my-1 h-px bg-[#E5E9E7]" />
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-[#F7F8F5] transition-colors"
                          >
                            <div className="text-sm font-semibold text-[#172B3A]">
                              {child.label}
                            </div>
                            <div className="mt-0.5 text-xs text-[#526B7A] line-clamp-1">
                              {child.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-sm font-medium transition-colors py-1.5 ${
                  active
                    ? "text-[#172B3A] font-semibold"
                    : "text-[#526B7A] hover:text-[#2563EB]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Button (Teal Primary Accent) */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8]"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E5E9E7] bg-white text-[#172B3A]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E9E7] bg-white px-6 py-6 shadow-xl">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col">
                <Link
                  href={item.href}
                  className={`py-2 text-base font-semibold ${
                    isActive(item.href) ? "text-[#2563EB]" : "text-[#172B3A]"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-3 flex flex-col gap-1.5 border-l border-[#E5E9E7] pl-4 pb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="py-1 text-sm text-[#526B7A] hover:text-[#2563EB]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
