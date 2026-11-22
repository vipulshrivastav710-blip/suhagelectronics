"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpDown, SlidersHorizontal, PackageSearch, RefreshCw } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  showSort?: boolean;
  onSortChange?: (sort: string) => void;
  activeSort?: string;
  emptyActionLink?: string;
  emptyActionText?: string;
}

export function ProductGrid({
  products,
  title,
  subtitle,
  showSort = true,
  onSortChange,
  activeSort = "featured",
  emptyActionLink,
  emptyActionText = "Clear Filters",
}: ProductGridProps) {
  const [internalSort, setInternalSort] = useState(activeSort);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setInternalSort(val);
    if (onSortChange) {
      onSortChange(val);
    }
  };

  // Internal sorting if not handled externally
  let sortedProducts = [...products];
  if (!onSortChange) {
    switch (internalSort) {
      case "price-low":
        sortedProducts.sort((a, b) => a.offerPrice - b.offerPrice);
        break;
      case "price-high":
        sortedProducts.sort((a, b) => b.offerPrice - a.offerPrice);
        break;
      case "discount":
        sortedProducts.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      case "rating":
        sortedProducts.sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        sortedProducts.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
  }

  return (
    <div className="w-full">
      {/* Header bar: Title & Sort controls */}
      {(title || showSort) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
          <div>
            {title && (
              <h2 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{products.length}</span> products
            </span>

            {showSort && (
              <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 shadow-2xs">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <label htmlFor="grid-sort" className="text-xs text-slate-500 shrink-0">
                  Sort:
                </label>
                <select
                  id="grid-sort"
                  value={internalSort}
                  onChange={handleSortChange}
                  className="text-xs font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="discount">Highest Discount</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product List Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {sortedProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 my-4">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-xs text-slate-400 mx-auto flex items-center justify-center border border-slate-200 mb-4">
            <PackageSearch className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="text-lg font-bold text-navy-950">
            No products match your criteria
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
            Try adjusting your filters, selecting another department, or search for custom furniture options.
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            {emptyActionLink ? (
              <Link
                href={emptyActionLink}
                className="inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-2xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{emptyActionText}</span>
              </Link>
            ) : (
              <Link
                href="/electronics"
                className="inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-2xs"
              >
                <span>Browse Electronics</span>
              </Link>
            )}

            <Link
              href="/custom-furniture"
              className="inline-flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-2xs"
            >
              <span>Custom Furniture</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
