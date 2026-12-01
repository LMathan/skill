import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductMockup } from "@/components/ui/ProductMockup";

interface ProductDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`Proprietary Product // ${product.category}`}
        title={product.name}
        description={product.description}
        backHref="/products"
        backLabel="Back to All Products"
      />

      <section className="py-20 lg:py-28 px-6 lg:px-14 bg-[#F7F8F5]">
        <div className="mx-auto max-w-[1400px] space-y-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl font-bold text-[#172B3A] sm:text-3xl">
                Product Architecture &amp; Overview
              </h2>
              <p className="text-base leading-relaxed text-[#526B7A]">
                {product.overview}
              </p>

              <ul className="space-y-3 pt-2">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-xl border border-[#E5E9E7] bg-white p-4 text-sm text-[#172B3A] shadow-sm"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#218C83] mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#218C83] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1A736C]"
                >
                  <span>Inquire About {product.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProductMockup slug={product.slug} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
