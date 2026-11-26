"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, MessageCircle, Eye, ShieldCheck, Sparkles, Check } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, generateWhatsAppLink } from "@/lib/utils";
import { EnquiryModal } from "./EnquiryModal";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.images[0] || `/images/products/${product.id}.svg`);

  // Generate WhatsApp message specifically for this product
  const whatsappUrl = generateWhatsAppLink(
    `Hello SUHAG! I am interested in ${product.name} (SKU: ${product.sku}, Offer Price: ${formatPrice(product.offerPrice)}). Please let me know showroom stock and festive offer details.`
  );

  return (
    <>
      <div className="group bg-white dark:bg-[#121622] rounded-2xl border border-neutral-200/70 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-card-hover transition-all duration-300 flex flex-col h-full overflow-hidden">
        {/* Top Image Container (Apple Minimalist Mobile-First Stage) */}
        <div className="relative aspect-square sm:aspect-4/3 w-full bg-neutral-50/70 dark:bg-neutral-900/60 p-3 sm:p-4 overflow-hidden flex items-center justify-center">
          <Link href={`/product/${product.slug}`} className="block relative w-full h-full">
            <Image
              src={imgSrc}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority}
              onError={() => setImgSrc(`/images/products/${product.id}.svg`)}
              className="object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out p-1"
            />
          </Link>

          {/* Minimalist Top Badges */}
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-col gap-1">
            {product.badge && (
              <span className="inline-flex items-center gap-1 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-md text-neutral-800 dark:text-neutral-200 text-[9px] sm:text-[10px] font-semibold px-2 sm:px-2.5 py-0.5 rounded-full border border-neutral-200/60 dark:border-neutral-700 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {product.badge}
              </span>
            )}
          </div>

          {/* Discount Tag (Clean Minimalist Pill) */}
          {product.discountPercentage > 0 && (
            <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10">
              <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 text-[9px] sm:text-[10px] font-semibold px-1.5 sm:px-2 py-0.5 rounded-full shadow-2xs">
                {product.discountPercentage}% OFF
              </span>
            </div>
          )}

          {/* Category Pill Tag */}
          <div className="absolute bottom-2 left-2.5 sm:bottom-2.5 sm:left-3 z-10">
            <span className="bg-white/85 dark:bg-neutral-800/80 backdrop-blur-md text-neutral-500 dark:text-neutral-400 text-[9px] sm:text-[10px] font-medium px-2 py-0.5 rounded-full border border-neutral-200/40 dark:border-neutral-700">
              {product.categoryName}
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            {/* Brand & Model */}
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[9px] sm:text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                {product.brand}
              </span>
              <span className="text-[9px] sm:text-[10px] text-neutral-400 font-mono truncate max-w-[80px] sm:max-w-none">
                {product.modelNumber}
              </span>
            </div>

            {/* Product Title */}
            <Link href={`/product/${product.slug}`} className="block group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <h3 className="font-semibold text-neutral-900 dark:text-white text-xs sm:text-sm line-clamp-2 leading-tight sm:leading-snug min-h-[2rem] sm:min-h-[2.5rem]">
                {product.name}
              </h3>
            </Link>

            {/* Spec Chips (Vijay Sales Clarity in Apple Minimal Styling) */}
            <div className="flex flex-wrap gap-1 mt-2">
              {product.highlights.slice(0, 2).map((h, i) => (
                <span
                  key={i}
                  className="inline-block px-1.5 sm:px-2 py-0.5 bg-neutral-100/80 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-[9.5px] sm:text-[10.5px] rounded-md font-medium truncate max-w-full"
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Warranty & Ratings */}
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 mt-2.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium truncate">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">{product.warranty.split(" ")[0]} {product.warranty.split(" ")[1]}</span>
              </span>
              <div className="flex items-center gap-1 font-medium shrink-0">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="dark:text-neutral-200">{product.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>

          {/* Pricing & Actions */}
          <div className="mt-3 pt-2.5 sm:mt-4 sm:pt-3 border-t border-neutral-100 dark:border-neutral-800">
            {/* Price Discovery */}
            <div className="flex items-baseline justify-between mb-2.5 sm:mb-3">
              <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                <span className="text-base sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                  {formatPrice(product.offerPrice)}
                </span>
                {product.mrp > product.offerPrice && (
                  <span className="text-[10px] sm:text-xs text-neutral-400 dark:text-neutral-500 line-through">
                    {formatPrice(product.mrp)}
                  </span>
                )}
              </div>
              {product.mrp > product.offerPrice && (
                <span className="hidden xs:inline-block text-[9px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-0.5 rounded">
                  Save {formatPrice(product.mrp - product.offerPrice)}
                </span>
              )}
            </div>

            {/* Action Buttons: Minimalist Dual Pills */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              <Link
                href={`/product/${product.slug}`}
                className="w-full inline-flex items-center justify-center gap-1 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-200 text-[11px] sm:text-xs font-medium py-1.5 sm:py-2 px-2 sm:px-3 rounded-full transition-colors text-center"
              >
                <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-neutral-500 dark:text-neutral-400" />
                <span>Specs</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1 bg-neutral-900 hover:bg-black dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-[11px] sm:text-xs font-semibold py-1.5 sm:py-2 px-2 sm:px-3 rounded-full transition-colors text-center shadow-2xs active:scale-95"
              >
                <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 dark:text-emerald-600 fill-current" />
                <span>Enquire</span>
              </a>
            </div>

            {/* Fast Callback link */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full mt-1.5 text-[9.5px] sm:text-[10.5px] text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors text-center block truncate"
            >
              Request Showroom VIP Callback
            </button>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        product={product}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
