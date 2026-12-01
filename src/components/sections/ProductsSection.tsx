"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductMockup } from "@/components/ui/ProductMockup";

export function ProductsSection() {
  return (
    <section
      id="products"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 bg-[#F1F0E9] border-t border-[#E5E9E7]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#218C83]">
              Proprietary Products
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl lg:text-5xl">
              Digital Products Built for Everyday Use.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526B7A]">
              Purpose-built hardware devices, personal finance platforms, and campus
              transit architectures engineered directly by SkillForge Technologies.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#218C83] hover:text-[#172B3A] transition-colors"
          >
            <span>View All Product Specs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Dedicated Product Showcases */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[#E5E9E7] bg-white p-7 transition-all duration-300 hover:border-[#218C83] hover:shadow-xl"
            >
              <div>
                {/* Mockup Stage */}
                <div className="mb-7">
                  <ProductMockup slug={product.slug} />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#218C83]">
                    {product.category}
                  </span>
                </div>

                <h3 className="mt-2 text-2xl font-bold text-[#172B3A] group-hover:text-[#218C83] transition-colors">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#526B7A]">
                  {product.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E5E9E7] pt-5">
                  {product.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-[#172B3A]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#218C83] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5E9E7] bg-[#F7F8F5] px-5 py-3.5 text-sm font-bold text-[#172B3A] transition-all hover:bg-[#218C83] hover:text-white hover:border-[#218C83]"
                >
                  <span>Explore {product.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
