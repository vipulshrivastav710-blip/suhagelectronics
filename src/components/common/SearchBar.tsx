"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { Product, Category } from "@/types";
import { formatPrice } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  placeholder = "Search 4K TVs, Sofas, Double Door Fridges, Solid Wood Beds...",
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [productResults, setProductResults] = useState<Product[]>([]);
  const [categoryResults, setCategoryResults] = useState<Category[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter as query changes
  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) {
      setProductResults([]);
      setCategoryResults([]);
      return;
    }

    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.categoryName.toLowerCase().includes(trimmed) ||
        p.modelNumber.toLowerCase().includes(trimmed)
    ).slice(0, 5);

    const matchedCategories = CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed)
    ).slice(0, 3);

    setProductResults(matchedProducts);
    setCategoryResults(matchedCategories);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length > 0) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectProduct = (slug: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/product/${slug}`);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className="w-full pl-10 pr-20 py-2 sm:py-2.5 bg-neutral-100/90 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700/80 focus:bg-white dark:focus:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-xs sm:text-sm rounded-full border border-transparent focus:border-neutral-300 dark:focus:border-neutral-700 focus:ring-2 focus:ring-neutral-200/60 dark:focus:ring-neutral-700/60 shadow-2xs transition-all"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIsOpen(false);
              }}
              className="absolute right-14 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-neutral-900 hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-neutral-900 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Live Suggestions Dropdown */}
      {isOpen && query.trim().length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#121622] rounded-2xl shadow-apple-glass border border-neutral-200/80 dark:border-neutral-800 overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
          {/* Quick Categories Match */}
          {categoryResults.length > 0 && (
            <div className="p-3 bg-neutral-50/70 dark:bg-neutral-900/60 border-b border-neutral-100 dark:border-neutral-800">
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                Matching Categories
              </span>
              <div className="flex flex-wrap gap-1.5">
                {categoryResults.map((cat) => (
                  <Link
                    key={cat.id}
                    href={
                      cat.department === "electronics"
                        ? `/electronics?category=${cat.slug}`
                        : `/furniture?category=${cat.slug}`
                    }
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-600 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 transition-colors shadow-2xs"
                  >
                    <span className="capitalize font-medium">{cat.name}</span>
                    <span className="text-[10px] text-neutral-400">
                      ({cat.department})
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Product Matches */}
          <div className="p-2 divide-y divide-neutral-100 dark:divide-neutral-800 max-h-96 overflow-y-auto">
            {productResults.length > 0 ? (
              productResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product.slug)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/60 cursor-pointer transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 border border-neutral-200/60 dark:border-neutral-700">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">
                        {product.brand}
                      </span>
                      <span className="text-[11px] text-neutral-400 font-mono truncate">
                        {product.modelNumber}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-neutral-900 dark:text-white truncate mt-0.5">
                      {product.name}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-semibold text-neutral-900 dark:text-white block">
                      {formatPrice(product.offerPrice)}
                    </span>
                    {product.mrp > product.offerPrice && (
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500 line-through">
                        {formatPrice(product.mrp)}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-neutral-500">
                <p className="text-xs sm:text-sm">No direct products match &ldquo;{query}&rdquo;</p>
                <p className="text-xs text-neutral-400 mt-1">
                  Press enter or click Search to browse all matching departments &amp; specifications.
                </p>
              </div>
            )}
          </div>

          {/* View All Matches Footer */}
          <div className="p-3 bg-neutral-50/70 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-xs text-neutral-500">
              Need custom furniture or live demo?
            </span>
            <button
              onClick={handleSearchSubmit}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              <span>View all results</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
