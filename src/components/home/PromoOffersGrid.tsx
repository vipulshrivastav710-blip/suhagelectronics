import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROMO_OFFERS } from "@/data/banners";

export function PromoOffersGrid() {
  return (
    <section className="py-14 sm:py-18 bg-[#FBFBFD] border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Seasonal Privileges
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Special Showroom Deals.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Curated exchange bonuses, brand upgrades and bespoke woodwork bundles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROMO_OFFERS.map((promo) => (
            <div
              key={promo.id}
              className={`relative rounded-2xl overflow-hidden bg-neutral-900 text-white shadow-subtle flex flex-col justify-between min-h-[340px] p-6 sm:p-7 group`}
            >
              {/* Subtle background image */}
              <div className="absolute inset-0 opacity-25 group-hover:opacity-30 transition-opacity">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wider text-neutral-300 bg-neutral-800/90 border border-neutral-700/60 px-3 py-1 rounded-full backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  {promo.badge}
                </span>

                <h3 className="text-xl font-bold text-white mt-5 leading-snug">
                  {promo.title}
                </h3>

                <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed">
                  {promo.description}
                </p>
              </div>

              <div className="relative z-10 pt-6">
                <Link
                  href={promo.linkUrl}
                  className="inline-flex items-center gap-2 text-xs font-semibold bg-white text-neutral-950 hover:bg-neutral-100 px-5 py-2.5 rounded-full transition-all apple-pill shadow-xs"
                >
                  <span>{promo.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
