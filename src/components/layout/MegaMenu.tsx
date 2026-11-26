"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Sparkles, Shield, Compass } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { BRANDS } from "@/data/brands";
import { CategoryIcon } from "@/components/common/CategoryIcon";

export function MegaMenu() {
  const [activeDepartment, setActiveDepartment] = useState<"electronics" | "furniture" | null>(null);

  const electronicsCategories = CATEGORIES.filter((c) => c.department === "electronics");
  const furnitureCategories = CATEGORIES.filter((c) => c.department === "furniture");

  const electronicsBrands = BRANDS.filter(
    (b) => b.department === "electronics" || b.department === "both"
  ).slice(0, 6);

  const furnitureBrands = BRANDS.filter(
    (b) => b.department === "furniture" || b.department === "both"
  ).slice(0, 6);

  return (
    <nav className="relative z-30 bg-white/70 dark:bg-[#0c0f17]/80 backdrop-blur-md border-t border-neutral-200/60 dark:border-neutral-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-11">
          {/* Main Department Dropdowns */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Electronics Button with Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDepartment("electronics")}
              onMouseLeave={() => setActiveDepartment(null)}
            >
              <Link
                href="/electronics"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  activeDepartment === "electronics"
                    ? "text-black dark:text-white bg-neutral-100 dark:bg-neutral-800"
                    : "text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800"
                }`}
              >
                <span>ELECTRONICS</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 transition-transform group-hover:rotate-180" />
              </Link>

              {/* Electronics Mega Dropdown */}
              {activeDepartment === "electronics" && (
                <div className="absolute top-full left-0 w-[840px] bg-white dark:bg-[#121622] rounded-2xl mega-shadow border border-neutral-200/80 dark:border-neutral-800 p-6 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="grid grid-cols-12 gap-6">
                    {/* Categories Grid (8 cols) */}
                    <div className="col-span-8">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                          Electronics Department
                        </span>
                        <Link
                          href="/electronics"
                          onClick={() => setActiveDepartment(null)}
                          className="text-xs font-medium text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          View All Electronics <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {electronicsCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/electronics?category=${cat.slug}`}
                            onClick={() => setActiveDepartment(null)}
                            className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200/60 transition-all"
                          >
                            <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                              <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors truncate">
                                {cat.name}
                              </p>
                              <p className="text-[11px] text-neutral-400 truncate">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* Popular Brands in Electronics */}
                      <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                          Authorized Brands:
                        </span>
                        {electronicsBrands.map((b) => (
                          <Link
                            key={b.id}
                            href={`/electronics?brand=${encodeURIComponent(b.name)}`}
                            onClick={() => setActiveDepartment(null)}
                            className="text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-100 px-2.5 py-0.5 rounded-full transition-colors"
                          >
                            {b.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Featured Promo Panel (4 cols) */}
                    <div className="col-span-4 bg-neutral-900 text-white rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-wider uppercase text-neutral-300 bg-neutral-800 px-2 py-0.5 rounded-full">
                          <Sparkles className="w-3 h-3 text-amber-400" /> Showroom Spotlight
                        </span>
                        <h4 className="font-semibold text-base mt-3 leading-snug">
                          4K OLED &amp; QLED Cinematic Displays
                        </h4>
                        <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                          Live demo at Jawahar Marg showroom. Exchange bonus, 3-year official panel warranties &amp; wall mounting included.
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-neutral-800">
                        <Link
                          href="/electronics?category=televisions"
                          onClick={() => setActiveDepartment(null)}
                          className="w-full text-center text-xs font-medium bg-white text-neutral-950 hover:bg-neutral-100 py-2 px-3 rounded-full block transition-colors"
                        >
                          Explore Televisions →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Furniture Button with Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDepartment("furniture")}
              onMouseLeave={() => setActiveDepartment(null)}
            >
              <Link
                href="/furniture"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  activeDepartment === "furniture"
                    ? "text-black dark:text-white bg-neutral-100 dark:bg-neutral-800"
                    : "text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800"
                }`}
              >
                <span>FURNITURE</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 transition-transform group-hover:rotate-180" />
              </Link>

              {/* Furniture Mega Dropdown */}
              {activeDepartment === "furniture" && (
                <div className="absolute top-full left-0 w-[840px] bg-white dark:bg-[#121622] rounded-2xl mega-shadow border border-neutral-200/80 dark:border-neutral-800 p-6 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="grid grid-cols-12 gap-6">
                    {/* Categories Grid (8 cols) */}
                    <div className="col-span-8">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                          Furniture Collections
                        </span>
                        <Link
                          href="/furniture"
                          onClick={() => setActiveDepartment(null)}
                          className="text-xs font-medium text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          View All Furniture <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {furnitureCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/furniture?category=${cat.slug}`}
                            onClick={() => setActiveDepartment(null)}
                            className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200/60 transition-all"
                          >
                            <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                              <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-neutral-900 group-hover:text-amber-700 transition-colors truncate">
                                {cat.name}
                              </p>
                              <p className="text-[11px] text-neutral-400 truncate">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* Room types Quick Access */}
                      <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                          Shop by Room:
                        </span>
                        {[
                          { label: "Living Room", room: "living-room" },
                          { label: "Bedroom", room: "bedroom" },
                          { label: "Dining Room", room: "dining-room" },
                          { label: "Home Office", room: "office" },
                        ].map((r) => (
                          <Link
                            key={r.room}
                            href={`/furniture?room=${r.room}`}
                            onClick={() => setActiveDepartment(null)}
                            className="text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-100 px-2.5 py-0.5 rounded-full transition-colors"
                          >
                            {r.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Custom Furniture Promo Panel (4 cols) */}
                    <div className="col-span-4 bg-neutral-900 text-white rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-wider uppercase text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full">
                          <Sparkles className="w-3 h-3 text-amber-400" /> Bespoke Studio
                        </span>
                        <h4 className="font-semibold text-base mt-3 leading-snug">
                          Custom Made To Your Exact Floor Plan
                        </h4>
                        <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                          Pure seasoned Sheesham &amp; Teak woodwork. Custom dimensions, 200+ fabric choices &amp; 10-year wood warranty.
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-neutral-800">
                        <Link
                          href="/custom-furniture"
                          onClick={() => setActiveDepartment(null)}
                          className="w-full text-center text-xs font-medium bg-amber-500 hover:bg-amber-400 text-neutral-950 py-2 px-3 rounded-full block transition-colors"
                        >
                          Request Custom Design →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="hidden lg:flex items-center space-x-1 pl-3 border-l border-neutral-200/60 dark:border-neutral-800">
              <Link
                href="/furniture?room=living-room"
                className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                Living Room
              </Link>
              <Link
                href="/furniture?room=bedroom"
                className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                Bedroom
              </Link>
              <Link
                href="/electronics?category=televisions"
                className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                Smart TVs
              </Link>
              <Link
                href="/electronics?category=air-conditioners"
                className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                Air Conditioners
              </Link>
            </div>
          </div>

          {/* Right Links: About, Showroom */}
          <div className="hidden md:flex items-center space-x-4 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">
              About SUHAG
            </Link>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">
              Nagda Showrooms
            </Link>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Authorized Dealer
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
