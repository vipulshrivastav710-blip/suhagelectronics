"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, TreePine, Ruler } from "lucide-react";
import { Product, FurnitureRoomType } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

interface FeaturedFurnitureSectionProps {
  products: Product[];
}

export function FeaturedFurnitureSection({ products }: FeaturedFurnitureSectionProps) {
  const [activeRoom, setActiveRoom] = useState<FurnitureRoomType | "all">("all");

  const rooms: { label: string; value: FurnitureRoomType | "all" }[] = [
    { label: "All Furniture", value: "all" },
    { label: "Living Room", value: "living-room" },
    { label: "Bedroom", value: "bedroom" },
    { label: "Dining Room", value: "dining-room" },
    { label: "Home Office", value: "office" },
  ];

  const filteredFurniture =
    activeRoom === "all"
      ? products.slice(0, 4)
      : products.filter(
          (p) => p.furnitureSpecs && p.furnitureSpecs.roomType === activeRoom
        ).slice(0, 4);

  return (
    <section className="py-14 sm:py-18 bg-[#FBFBFD] border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Bespoke &amp; Modular Living
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Furniture Collection.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Solid seasoned Sheesham, Nilambur Teak &amp; premium Sleepwell comfort suites.
            </p>
          </div>

          {/* Room Filter Pills (Apple Minimal Style) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {rooms.map((room) => (
              <button
                key={room.value}
                onClick={() => setActiveRoom(room.value)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                  activeRoom === room.value
                    ? "bg-neutral-900 text-white shadow-2xs"
                    : "bg-white text-neutral-600 hover:text-black hover:bg-neutral-100 border border-neutral-200/60"
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid (Mobile 2-column smartphone grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredFurniture.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Custom Furniture Bespoke Callout Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-neutral-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-neutral-800">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-800 text-amber-400 flex items-center justify-center shrink-0 border border-neutral-700/50">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-amber-400 block">
                SUHAG Woodcraft Studio
              </span>
              <h4 className="text-base sm:text-lg font-semibold text-white mt-0.5">
                Have specific room measurements or custom architectural plans?
              </h4>
              <p className="text-xs text-neutral-400 mt-1 max-w-xl leading-relaxed">
                We custom-build sofas, dining suites, hydraulic beds &amp; wardrobes in seasoned Teak or Sheesham to fit your exact home.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <Link
              href="/custom-furniture"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold px-5 py-2.5 rounded-full shadow-2xs transition-all apple-pill"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>Custom Studio</span>
            </Link>
            <Link
              href="/furniture"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium px-4 py-2.5 rounded-full border border-neutral-700 transition-colors"
            >
              <span>All Furniture</span>
              <ArrowRight className="w-3 h-3 text-neutral-400" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
