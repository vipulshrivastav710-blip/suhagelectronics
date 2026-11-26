"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  Filter,
  Check,
  Zap,
  ArrowUpDown,
  Search,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { Product, Category, Brand } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { formatPrice } from "@/lib/utils";

interface ElectronicsClientProps {
  initialProducts: Product[];
  categories: Category[];
  brands: Brand[];
}

export function ElectronicsClient({
  initialProducts,
  categories,
  brands,
}: ElectronicsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read URL query params
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialSearch = searchParams.get("q") || "";

  // Local state
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [maxPrice, setMaxPrice] = useState<number>(250000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Sync category changes with URL cleanly
  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.replace(`/electronics?${params.toString()}`, { scroll: false });
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSearchQuery("");
    setMaxPrice(250000);
    setInStockOnly(false);
    setSortBy("featured");
    router.replace("/electronics", { scroll: false });
  };

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Category
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p.categorySlug.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Brand
    if (selectedBrand !== "all") {
      result = result.filter(
        (p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
      );
    }

    // Price
    result = result.filter((p) => p.offerPrice <= maxPrice);

    // In Stock
    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.offerPrice - b.offerPrice);
        break;
      case "price-high":
        result.sort((a, b) => b.offerPrice - a.offerPrice);
        break;
      case "discount":
        result.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }, [
    initialProducts,
    selectedCategory,
    selectedBrand,
    searchQuery,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  return (
    <div className="bg-[#FBFBFD] dark:bg-[#0c0f17] min-h-screen pb-16 transition-colors duration-200">
      {/* 1. Department Hero Header (Apple Minimalist Style) */}
      <div className="bg-white dark:bg-[#121622] border-b border-neutral-200/60 dark:border-neutral-800/80 py-10 sm:py-14 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
              Authorized Distribution
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Electronics.
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
              Explore 4K OLED TVs, inverter refrigerators, front-load washers and heavy-duty split ACs. Certified authorized dealership with official brand installation in Nagda.
            </p>
          </div>

          {/* Quick Category Icons Strip (Apple Pill Strip) */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => handleCategorySelect("all")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all shrink-0 ${
                selectedCategory === "all"
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-2xs"
                  : "bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-200/80 dark:bg-neutral-800/80 dark:text-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-700"
              }`}
            >
              <span>All Electronics</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all shrink-0 ${
                  selectedCategory === cat.slug
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-2xs"
                    : "bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-200/80 dark:bg-neutral-800/80 dark:text-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-700"
                }`}
              >
                <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Content Grid & Filter Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Controls: Result Count, Mobile Filter Trigger, Sort Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#121622] p-3.5 sm:p-4 rounded-2xl border border-neutral-200/70 dark:border-neutral-800 shadow-2xs mb-6 transition-colors">
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 px-3.5 py-2 rounded-full transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              Showing <span className="font-semibold text-neutral-900 dark:text-white">{filteredProducts.length}</span> models
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                placeholder="Search models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-transparent bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 hover:bg-neutral-100/80 focus:bg-white dark:focus:bg-neutral-700 focus:border-neutral-300 dark:focus:border-neutral-600 rounded-full focus:outline-none transition-all"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full px-3 py-1.5 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-medium text-neutral-800 dark:text-neutral-200 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured" className="dark:bg-[#121622] text-neutral-900 dark:text-white">Featured</option>
                <option value="price-low" className="dark:bg-[#121622] text-neutral-900 dark:text-white">Price: Low to High</option>
                <option value="price-high" className="dark:bg-[#121622] text-neutral-900 dark:text-white">Price: High to Low</option>
                <option value="discount" className="dark:bg-[#121622] text-neutral-900 dark:text-white">Highest Discount</option>
                <option value="rating" className="dark:bg-[#121622] text-neutral-900 dark:text-white">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-[#121622] p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 shadow-2xs space-y-6 transition-colors">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-neutral-800">
                <span className="font-bold text-sm text-navy-950 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-700 dark:text-red-400" />
                  Filter Options
                </span>
                <button
                  onClick={resetFilters}
                  className="text-xs text-brand-700 dark:text-red-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Categories Filter */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Categories
                </h4>
                <div className="space-y-1.5">
                  <label className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 hover:text-brand-700 dark:hover:text-white cursor-pointer p-1 rounded hover:bg-slate-50 dark:hover:bg-neutral-800">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="desktop-category"
                        checked={selectedCategory === "all"}
                        onChange={() => handleCategorySelect("all")}
                        className="text-brand-600 focus:ring-brand-500"
                      />
                      <span>All Categories</span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {initialProducts.length}
                    </span>
                  </label>
                  {categories.map((cat) => {
                    const count = initialProducts.filter(
                      (p) => p.categorySlug === cat.slug
                    ).length;
                    return (
                      <label
                        key={cat.id}
                        className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 hover:text-brand-700 dark:hover:text-white cursor-pointer p-1 rounded hover:bg-slate-50 dark:hover:bg-neutral-800"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="desktop-category"
                            checked={selectedCategory === cat.slug}
                            onChange={() => handleCategorySelect(cat.slug)}
                            className="text-brand-600 focus:ring-brand-500"
                          />
                          <span>{cat.name}</span>
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {count}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Brands Filter */}
              <div className="pt-4 border-t border-slate-100 dark:border-neutral-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Authorized Brands
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 hover:text-brand-700 dark:hover:text-white cursor-pointer p-1 rounded hover:bg-slate-50 dark:hover:bg-neutral-800">
                    <input
                      type="radio"
                      name="desktop-brand"
                      checked={selectedBrand === "all"}
                      onChange={() => setSelectedBrand("all")}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    <span>All Brands</span>
                  </label>
                  {brands.map((b) => (
                    <label
                      key={b.id}
                      className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 hover:text-brand-700 dark:hover:text-white cursor-pointer p-1 rounded hover:bg-slate-50 dark:hover:bg-neutral-800"
                    >
                      <input
                        type="radio"
                        name="desktop-brand"
                        checked={selectedBrand === b.name}
                        onChange={() => setSelectedBrand(b.name)}
                        className="text-brand-600 focus:ring-brand-500"
                      />
                      <span>{b.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="pt-4 border-t border-slate-100 dark:border-neutral-800">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Max Price
                  </h4>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {formatPrice(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-700 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹20,000</span>
                  <span>₹2,50,000+</span>
                </div>
              </div>

              {/* In Stock Toggle */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                  />
                  <span>Show Ready-in-Stock Only</span>
                </label>
              </div>
            </div>
          </div>

          {/* Product Grid Area (Mobile 2-column smartphone grid) */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p className="text-base font-bold text-slate-800">
                  No electronics match your filter combination
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Try clearing the brand or increasing the maximum price filter.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Slide-over */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto p-5 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <span className="font-bold text-sm text-navy-950">
                Filter Electronics
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-6 flex-1">
              {/* Category radio */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Category
                </h4>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="radio"
                      name="m-category"
                      checked={selectedCategory === "all"}
                      onChange={() => handleCategorySelect("all")}
                    />
                    <span>All Categories</span>
                  </label>
                  {categories.map((c) => (
                    <label key={c.id} className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="radio"
                        name="m-category"
                        checked={selectedCategory === c.slug}
                        onChange={() => handleCategorySelect(c.slug)}
                      />
                      <span>{c.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand radio */}
              <div className="pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Brand
                </h4>
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="radio"
                      name="m-brand"
                      checked={selectedBrand === "all"}
                      onChange={() => setSelectedBrand("all")}
                    />
                    <span>All Brands</span>
                  </label>
                  {brands.map((b) => (
                    <label key={b.id} className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="radio"
                        name="m-brand"
                        checked={selectedBrand === b.name}
                        onChange={() => setSelectedBrand(b.name)}
                      />
                      <span>{b.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-700">Max Price</span>
                  <span className="font-bold text-slate-900">{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-700"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold py-3 rounded-xl transition-colors"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
