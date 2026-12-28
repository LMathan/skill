"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, GraduationCap, Menu, User, X } from "lucide-react";

const GLOBAL_NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Project Center", href: "/project-center" },
  { label: "Campus Connect", href: "/campus-connect" },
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

  const isCampusConnect = pathname.startsWith("/campus-connect");
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`${position === "fixed" ? "fixed top-0 left-0 right-0" : "relative"
          } z-50 h-[64px] md:h-[68px] lg:h-[72px] xl:h-[80px] w-full border-b border-[#E5EAF2] bg-white/[0.97] backdrop-blur-md`}
      >
        <div className="mx-auto flex h-full w-full items-center justify-between gap-4 px-5 md:px-8 lg:px-[40px] xl:px-8 2xl:px-[64px]">
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/logo/logo.png"
                alt="SkillForge Technologies"
                width={195}
                height={52}
                className="w-[100px] min-[390px]:w-[135px] md:w-[155px] lg:w-[155px] 2xl:w-[175px] h-auto object-contain"
                priority
              />
            </Link>
            {isCampusConnect && (
              <>
                <span className="hidden 2xl:block mx-2 min-[390px]:mx-3 h-7 w-px bg-[#CBD5E1]" />
                <Link
                  href="/campus-connect"
                  className="hidden 2xl:inline-flex items-center gap-1 min-[390px]:gap-1.5 text-xs min-[390px]:text-sm sm:text-base whitespace-nowrap font-extrabold text-[#101828]"
                >
                  <GraduationCap className="h-4 w-4 min-[390px]:h-5 min-[390px]:w-5 text-[#155EEF]" />
                  <span>Campus Connect</span>
                </Link>
              </>
            )}
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-3 2xl:gap-8 text-[14px] 2xl:text-[16px] whitespace-nowrap shrink-0 font-medium text-[#111827]"
          >
            {GLOBAL_NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${active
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
            {isCampusConnect ? (
              <div className="hidden xl:flex items-center gap-2.5 whitespace-nowrap shrink-0">
                <Link
                  href="/campus-connect/login"
                  className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#8fb1ed] bg-white px-4 text-sm font-bold text-[#164bb5] hover:bg-[#F5F8FC] transition-colors"
                >
                  <User className="h-4 w-4" />
                  <span>Partner Login</span>
                </Link>
                <Link
                  href="/campus-connect/register"
                  className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#155EEF] px-5 text-sm font-bold text-white hover:bg-[#1249C7] transition-colors"
                >
                  <span>Join Campus Connect</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <Link
                href="/contact"
                className="hidden xl:inline-flex items-center justify-center gap-1.5 w-[176px] h-[48px] rounded-[10px] bg-[#155EEF] text-[16px] font-semibold text-white transition-colors hover:bg-[#1249C7]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}

            {isCampusConnect && (
              <div className="flex xl:hidden items-center gap-1.5">
                <Link
                  href="/campus-connect/login"
                  className="inline-flex h-9 items-center justify-center rounded-full border border-[#8fb1ed] bg-white px-3 text-xs font-bold text-[#164bb5]"
                >
                  Login
                </Link>
                <Link
                  href="/campus-connect/register"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#155EEF] px-3 text-xs font-bold text-white"
                >
                  Join
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5F2] text-[#111827]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className={`${position === "fixed" ? "fixed inset-x-0 top-[64px] md:top-[68px]" : "relative"
            } z-50 border-b border-[#E5EAF2] bg-white px-5 py-4 xl:hidden shadow-lg`}
        >
          <nav className="flex flex-col gap-3 text-[16px] font-medium text-[#111827]">
            {GLOBAL_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 transition-colors ${isActive(item.href) ? "text-[#155EEF] font-semibold" : "hover:text-[#155EEF]"
                  }`}
              >
                {item.label}
              </Link>
            ))}
            {isCampusConnect && <Link href="/campus-connect/login" onClick={() => setMobileMenuOpen(false)} className="inline-flex h-[48px] items-center justify-center rounded-[10px] border border-[#C9DCF8] text-[#155EEF]">Partner Login</Link>}
            <Link
              href={isCampusConnect ? "/campus-connect/register" : "/contact"}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex h-[48px] items-center justify-center gap-1.5 rounded-[10px] bg-[#155EEF] text-[16px] font-semibold text-white"
            >
              <span>{isCampusConnect ? "Join Campus Connect" : "Let's Talk"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
