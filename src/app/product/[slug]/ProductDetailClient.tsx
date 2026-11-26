"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  Truck,
  Wrench,
  MessageCircle,
  Phone,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Share2,
  Check,
} from "lucide-react";
import { Product } from "@/types";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ElectronicsSpecsTable } from "@/components/product/ElectronicsSpecsTable";
import { FurnitureSpecsTable } from "@/components/product/FurnitureSpecsTable";
import { EnquiryModal } from "@/components/product/EnquiryModal";
import { ProductCard } from "@/components/product/ProductCard";
import { CustomFurnitureForm } from "@/components/furniture/CustomFurnitureForm";
import { formatPrice, generateTelLink, generateWhatsAppLink, STORE_CONFIG } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [customFormOpen, setCustomFormOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // WhatsApp Enquiry URL with product details
  const whatsappUrl = generateWhatsAppLink(
    `Hello SUHAG! I am interested in ${product.name} (SKU: ${product.sku}, Offer Price: ${formatPrice(product.offerPrice)}). Please provide final festive pricing and showroom availability.`
  );

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="bg-[#FBFBFD] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation (Apple Minimalist) */}
        <nav className="flex items-center gap-1.5 text-xs text-neutral-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-300" />
          <Link
            href={product.department === "electronics" ? "/electronics" : "/furniture"}
            className="hover:text-black transition-colors capitalize"
          >
            {product.department}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-300" />
          <Link
            href={
              product.department === "electronics"
                ? `/electronics?category=${product.categorySlug}`
                : `/furniture?category=${product.categorySlug}`
            }
            className="hover:text-black transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-300" />
          <span className="text-neutral-800 font-medium truncate max-w-xs sm:max-w-sm">
            {product.name}
          </span>
        </nav>

        {/* Main Product Presentation (Apple x Vijay Sales) */}
        <div className="bg-white rounded-3xl border border-neutral-200/70 p-6 sm:p-10 shadow-subtle mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Image Gallery (7 cols on lg) */}
            <div className="lg:col-span-7">
              <ProductImageGallery
                images={product.images}
                productName={product.name}
                badge={product.badge}
                discountPercentage={product.discountPercentage}
                productId={product.id}
              />

              {/* Share & Trust badges beneath gallery */}
              <div className="mt-6 pt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  100% Genuine Brand Warranty Guaranteed
                </span>
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-1 text-neutral-500 hover:text-black transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? "Link Copied!" : "Share Product"}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Pricing, Specs Highlights & Actions (5 cols on lg) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Brand & Model & Stock */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-700 bg-neutral-100 px-2.5 py-0.5 rounded-full">
                    {product.brand}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">
                    Model: {product.modelNumber}
                  </span>
                </div>

                {/* Product Name */}
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-snug">
                  {product.name}
                </h1>

                {/* Ratings & SKU */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-800 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-neutral-400 font-normal">
                      ({product.reviewCount} Reviews)
                    </span>
                  </div>
                  <span className="text-neutral-300">|</span>
                  <span className="text-xs text-neutral-400">
                    SKU: <span className="font-mono text-neutral-600">{product.sku}</span>
                  </span>
                  <span className="text-neutral-300">|</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ready in Showroom
                  </span>
                </div>

                {/* Pricing Box (Vijay Sales Transparency in Apple Frame) */}
                <div className="mt-5 p-5 rounded-2xl bg-[#FBFBFD] border border-neutral-200/70">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                      {formatPrice(product.offerPrice)}
                    </span>
                    {product.mrp > product.offerPrice && (
                      <span className="text-sm text-neutral-400 line-through">
                        MRP {formatPrice(product.mrp)}
                      </span>
                    )}
                    {product.discountPercentage > 0 && (
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
                        Save {formatPrice(product.mrp - product.offerPrice)} ({product.discountPercentage}%)
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1.5">
                    Inclusive of all taxes. GST input tax invoice available for commercial buyers.
                  </p>
                </div>

                {/* Key Bullet Highlights */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                    Key Highlights
                  </h3>
                  <ul className="space-y-1.5 text-xs text-neutral-700">
                    {product.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery & Warranty Points */}
                <div className="mt-5 pt-4 border-t border-neutral-100 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-2 text-neutral-600">
                    <Truck className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-neutral-900">Doorstep Delivery</p>
                      <p className="text-[11px] text-neutral-400">Prompt delivery in Nagda &amp; region</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-neutral-600">
                    <Wrench className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-neutral-900">Company Installation</p>
                      <p className="text-[11px] text-neutral-400">By certified brand engineers</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Minimalist Apple Pill CTAs */}
              <div className="mt-6 pt-5 border-t border-neutral-100 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* WhatsApp Enquiry Button */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white font-medium text-xs sm:text-sm px-5 py-3 rounded-full shadow-2xs transition-all apple-pill text-center"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 fill-current" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  {/* Showroom Enquiry Form Modal */}
                  <button
                    type="button"
                    onClick={() => setEnquiryModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-medium text-xs sm:text-sm px-5 py-3 rounded-full transition-all text-center"
                  >
                    <Phone className="w-4 h-4 text-neutral-500" />
                    <span>Showroom Callback</span>
                  </button>
                </div>

                {/* Furniture Customization Trigger if Furniture */}
                {product.department === "furniture" && (
                  <button
                    type="button"
                    onClick={() => setCustomFormOpen(!customFormOpen)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100/80 text-amber-900 border border-amber-200/80 font-medium text-xs px-4 py-2.5 rounded-full transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Request Custom Dimensions or Fabric for this Piece</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Custom Furniture Drawer / Section if toggled */}
        {customFormOpen && product.department === "furniture" && (
          <div className="mb-10 animate-in fade-in duration-200">
            <CustomFurnitureForm
              initialFurnitureType={product.name}
              initialRoomType={product.furnitureSpecs?.roomType}
              title={`Customize: ${product.name}`}
            />
          </div>
        )}

        {/* Detailed Product Description & Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left: Rich Description (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-base font-bold text-navy-950 font-display">
              About This Product
            </h3>
            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              {product.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Official Warranty Policy
              </h4>
              <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200 font-medium">
                {product.warranty}
              </p>
            </div>
          </div>

          {/* Right: Technical or Furniture Specifications Table (7 cols) */}
          <div className="lg:col-span-7">
            {product.department === "electronics" && product.technicalSpecs ? (
              <ElectronicsSpecsTable
                specs={product.technicalSpecs}
                brand={product.brand}
                modelNumber={product.modelNumber}
                warranty={product.warranty}
              />
            ) : product.department === "furniture" && product.furnitureSpecs ? (
              <FurnitureSpecsTable
                specs={product.furnitureSpecs}
                brand={product.brand}
                warranty={product.warranty}
                onCustomiseClick={() => setCustomFormOpen(true)}
              />
            ) : null}
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 pt-10 border-t border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-navy-950">
                  Related Products &amp; Similar Models
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  More recommendations from {product.brand} and {product.categoryName}
                </p>
              </div>

              <Link
                href={
                  product.department === "electronics"
                    ? `/electronics?category=${product.categorySlug}`
                    : `/furniture?category=${product.categorySlug}`
                }
                className="text-xs font-bold text-brand-700 hover:underline"
              >
                View Category &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        product={product}
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
      />

      {/* Mobile Sticky Bottom CTA Bar (Vijay Sales / Apple High-Conversion Pattern) */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-neutral-200/80 px-4 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3"
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-neutral-900">
              {formatPrice(product.offerPrice)}
            </span>
            {product.mrp > product.offerPrice && (
              <span className="text-[10px] text-neutral-400 line-through">
                {formatPrice(product.mrp)}
              </span>
            )}
          </div>
          {product.discountPercentage > 0 && (
            <span className="text-[9.5px] font-semibold text-emerald-700">
              Save {formatPrice(product.mrp - product.offerPrice)} ({product.discountPercentage}% OFF)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={generateTelLink()}
            className="p-2.5 rounded-full bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition-colors"
            aria-label="Call Showroom"
          >
            <Phone className="w-4 h-4 text-neutral-700" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xs active:scale-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-current" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
