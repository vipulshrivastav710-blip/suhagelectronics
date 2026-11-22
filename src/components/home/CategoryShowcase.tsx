import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { CategoryIcon } from "@/components/common/CategoryIcon";

export function CategoryShowcase() {
  // 8 Primary Focus Categories requested in specification
  const targetSlugs = [
    "televisions",
    "refrigerators",
    "washing-machines",
    "air-conditioners",
    "sofas",
    "beds",
    "wardrobes",
    "dining-tables",
  ];

  const featuredCategories = targetSlugs
    .map((slug) => CATEGORIES.find((c) => c.slug === slug))
    .filter(Boolean);

  return (
    <section className="py-14 sm:py-18 bg-[#FBFBFD] border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Curated Departments
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Shop by Category.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              Explore authorized home electronics and handcrafted luxury solid wood collections in Nagda.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/electronics"
              className="text-xs font-medium text-neutral-700 hover:text-black bg-white hover:bg-neutral-50 px-3.5 py-1.5 rounded-full border border-neutral-200/80 shadow-2xs transition-all flex items-center gap-1"
            >
              <span>Electronics</span> <ArrowRight className="w-3 h-3 text-neutral-400" />
            </Link>
            <Link
              href="/furniture"
              className="text-xs font-medium text-neutral-700 hover:text-black bg-white hover:bg-neutral-50 px-3.5 py-1.5 rounded-full border border-neutral-200/80 shadow-2xs transition-all flex items-center gap-1"
            >
              <span>Furniture</span> <ArrowRight className="w-3 h-3 text-neutral-400" />
            </Link>
          </div>
        </div>

        {/* 8 Category Cards Grid (Apple Minimalist Mobile-First 2-Col Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
          {featuredCategories.map((cat) => {
            if (!cat) return null;
            const targetUrl =
              cat.department === "electronics"
                ? `/electronics?category=${cat.slug}`
                : `/furniture?category=${cat.slug}`;

            return (
              <Link
                key={cat.id}
                href={targetUrl}
                className="group relative bg-white rounded-2xl border border-neutral-200/60 overflow-hidden shadow-2xs hover:shadow-card-hover hover:border-neutral-300 transition-all duration-300 flex flex-col active:scale-[0.98]"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 w-full bg-neutral-100/70 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Icon badge */}
                  <div className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/95 backdrop-blur-md text-neutral-800 flex items-center justify-center shadow-xs group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                    <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>

                  {/* Department pill */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3">
                    <span className="text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-neutral-700 border border-neutral-200/60 shadow-2xs">
                      {cat.department}
                    </span>
                  </div>
                </div>

                {/* Text details */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-xs sm:text-base text-neutral-900 group-hover:text-blue-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400 font-medium">
                    <span className="text-[10px] sm:text-[11px]">
                      {cat.itemCount}+ Models
                    </span>
                    <span className="text-[11px] sm:text-xs text-neutral-700 font-medium group-hover:text-blue-600 inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-all">
                      Browse <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
