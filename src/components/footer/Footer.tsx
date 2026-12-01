"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { SkillForgeLogo } from "@/components/ui/Logo";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="relative z-20 border-t border-[#E5E9E7] bg-[#F1F0E9]">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="SkillForge Technologies Home">
              <SkillForgeLogo />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#526B7A]">
              {COMPANY_INFO.positioning}
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-[#526B7A]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#2563EB] mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#172B3A] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#172B3A] transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
              Products
            </h3>
            <ul className="space-y-2.5">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
                Company
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/about"
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
                Legal
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-[#526B7A] hover:text-[#172B3A] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E5E9E7] pt-8 text-xs text-[#526B7A] sm:flex-row sm:items-center">
          <p>© {currentYear} {COMPANY_INFO.name}. All rights reserved.</p>
          <p className="font-medium text-[#172B3A]">{COMPANY_INFO.category}</p>
        </div>
      </div>
    </footer>
  );
}
