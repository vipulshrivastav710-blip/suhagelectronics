import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

interface FeaturedProductsSectionProps {
  products: Product[];
}

export function FeaturedProductsSection({ products }: FeaturedProductsSectionProps) {
  return (
    <section className="py-14 sm:py-18 bg-white border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Handpicked Essentials
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Featured This Season.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Top trending 4K televisions, inverter appliances and handcrafted teakwood suites in Nagda.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/electronics"
              className="text-xs font-medium text-neutral-700 hover:text-black bg-neutral-100 hover:bg-neutral-200/80 px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1"
            >
              Electronics <ArrowRight className="w-3 h-3 text-neutral-400" />
            </Link>
            <Link
              href="/furniture"
              className="text-xs font-medium text-neutral-700 hover:text-black bg-neutral-100 hover:bg-neutral-200/80 px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1"
            >
              Furniture <ArrowRight className="w-3 h-3 text-neutral-400" />
            </Link>
          </div>
        </div>

        {/* 4 Featured Products Grid (Mobile 2-column smartphone grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
