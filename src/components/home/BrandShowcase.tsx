import React from "react";
import Link from "next/link";
import { BRANDS } from "@/data/brands";
import { Award, ShieldCheck } from "lucide-react";

export function BrandShowcase() {
  return (
    <section className="py-14 sm:py-18 bg-white border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
            Authorized Partnerships
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            Direct Brand Dealership Network.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1.5">
            100% genuine brand warranties and company-certified service directly at SUHAG, Nagda.
          </p>
        </div>

        {/* Brands Grid matching the business card partner lineup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {BRANDS.map((brand) => {
            const targetUrl =
              brand.department === "furniture"
                ? `/furniture?brand=${encodeURIComponent(brand.name)}`
                : `/electronics?brand=${encodeURIComponent(brand.name)}`;

            return (
              <Link
                key={brand.id}
                href={targetUrl}
                className="group p-4 bg-neutral-50/70 hover:bg-white rounded-2xl border border-neutral-200/60 hover:border-neutral-300 hover:shadow-subtle transition-all duration-200 text-center flex flex-col items-center justify-center min-h-[90px]"
              >
                <span className="font-sans font-bold text-base sm:text-lg text-neutral-800 group-hover:text-black tracking-tight transition-colors">
                  {brand.logoText}
                </span>
                <span className="text-[10px] text-neutral-400 mt-1 font-medium group-hover:text-neutral-600 truncate max-w-full">
                  {brand.tagline || brand.department}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <span className="text-xs text-neutral-400 font-medium">
            &amp; Many More National &amp; International Brands Available at our Jawahar Marg Showrooms
          </span>
        </div>
      </div>
    </section>
  );
}
