"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

interface FeaturedElectronicsSectionProps {
  products: Product[];
}

export function FeaturedElectronicsSection({ products }: FeaturedElectronicsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { label: "All Electronics", slug: "all" },
    { label: "Smart TVs", slug: "televisions" },
    { label: "Refrigerators", slug: "refrigerators" },
    { label: "Washing Machines", slug: "washing-machines" },
    { label: "Air Conditioners", slug: "air-conditioners" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products.slice(0, 4)
      : products.filter((p) => p.categorySlug === activeCategory).slice(0, 4);

  return (
    <section className="py-14 sm:py-18 bg-white border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Authorized Distribution
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Electronics Collection.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Official partner for Samsung, Sony, LG, Daikin, Apple, Bosch &amp; Voltas.
            </p>
          </div>

          {/* Category Filter Pills (Apple Minimal Style) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                  activeCategory === cat.slug
                    ? "bg-neutral-900 text-white shadow-2xs"
                    : "bg-neutral-100 text-neutral-600 hover:text-black hover:bg-neutral-200/70"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid (Mobile 2-column smartphone grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner & Explore Action */}
        <div className="mt-12 p-6 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">100% Genuine Manufacturer Brand Warranty</p>
              <p className="text-xs text-neutral-400">
                Authorized showroom invoice, GST billing &amp; official company technician installation.
              </p>
            </div>
          </div>

          <Link
            href="/electronics"
            className="shrink-0 inline-flex items-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 text-xs font-semibold px-5 py-2.5 rounded-full shadow-2xs transition-all apple-pill"
          >
            <span>Browse All Electronics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
