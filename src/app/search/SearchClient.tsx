"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  Filter,
  ArrowUpDown,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Product, Category, Brand } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";

interface SearchClientProps {
  initialProducts: Product[];
  categories: Category[];
  brands: Brand[];
}

export function SearchClient({
  initialProducts,
  categories,
  brands,
}: SearchClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const queryParam = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "all";
  const departmentParam = searchParams.get("dept") || "all";

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedDept, setSelectedDept] = useState(departmentParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [maxPrice, setMaxPrice] = useState(250000);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchTerm.trim()) {
      params.set("q", searchTerm.trim());
    } else {
      params.delete("q");
    }
    router.replace(`/search?${params.toString()}`);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedDept("all");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setMaxPrice(250000);
    setSortBy("featured");
    router.replace("/search");
  };

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Query match
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    }

    // Department match
    if (selectedDept !== "all") {
      result = result.filter((p) => p.department === selectedDept);
    }

    // Category match
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p.categorySlug.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Brand match
    if (selectedBrand !== "all") {
      result = result.filter(
        (p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    // Price
    result = result.filter((p) => p.offerPrice <= maxPrice);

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
    searchTerm,
    selectedDept,
    selectedCategory,
    selectedBrand,
    maxPrice,
    sortBy,
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs mb-8">
          <div className="max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-navy-950 tracking-tight">
              {searchTerm ? (
                <>
                  Search Results for &ldquo;
                  <span className="text-brand-700">{searchTerm}</span>&rdquo;
                </>
              ) : (
                "Search Electronics & Furniture Catalog"
              )}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing matching products across 4K televisions, inverter appliances, and bespoke woodwork.
            </p>

            {/* Input Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Type product name, brand or category..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 shadow-2xs"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors shrink-0 shadow-2xs"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Results Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs mb-6">
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-bold bg-slate-100 text-slate-800 px-3 py-2 rounded-lg"
            >
              <Filter className="w-4 h-4 text-brand-700" />
              <span>Filters</span>
            </button>
            <span className="text-xs text-slate-500">
              Found <span className="font-bold text-slate-900">{filteredProducts.length}</span> matching products
            </span>
          </div>

          <div className="flex items-center gap-2 justify-end">
            <span className="text-xs text-slate-500">Sort by:</span>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-sm text-navy-950 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-700" />
                  Filter Catalog
                </span>
                <button
                  onClick={resetFilters}
                  className="text-xs text-brand-700 hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Department Filter */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Department
                </h4>
                <div className="flex flex-col gap-1.5 text-xs text-slate-700">
                  {[
                    { label: "All Departments", val: "all" },
                    { label: "Electronics", val: "electronics" },
                    { label: "Furniture", val: "furniture" },
                  ].map((dept) => (
                    <label key={dept.val} className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                      <input
                        type="radio"
                        name="search-dept"
                        checked={selectedDept === dept.val}
                        onChange={() => setSelectedDept(dept.val)}
                        className="text-brand-600 focus:ring-brand-500"
                      />
                      <span>{dept.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Category
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer p-1 rounded hover:bg-slate-50">
                    <input
                      type="radio"
                      name="search-category"
                      checked={selectedCategory === "all"}
                      onChange={() => setSelectedCategory("all")}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    <span>All Categories</span>
                  </label>
                  {categories.map((c) => (
                    <label key={c.id} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer p-1 rounded hover:bg-slate-50">
                      <input
                        type="radio"
                        name="search-category"
                        checked={selectedCategory === c.slug}
                        onChange={() => setSelectedCategory(c.slug)}
                        className="text-brand-600 focus:ring-brand-500"
                      />
                      <span>{c.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-500 uppercase tracking-wider">Max Price</span>
                  <span className="font-bold text-slate-900">{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="15000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-700 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Results Grid (3 cols on lg) */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p className="text-lg font-bold text-navy-950">
                  No matching products found
                </p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  We couldn&apos;t find any item matching &ldquo;{searchTerm}&rdquo;. Try browsing popular departments or request custom furniture.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Clear Search &amp; Filters</span>
                  </button>
                  <Link
                    href="/custom-furniture"
                    className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Custom Furniture</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Slide-over */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto p-5 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <span className="font-bold text-sm text-navy-950">
                Filter Search
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-6 flex-1">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Department
                </h4>
                <div className="space-y-1.5">
                  {["all", "electronics", "furniture"].map((d) => (
                    <label key={d} className="flex items-center gap-2 text-xs text-slate-700 capitalize">
                      <input
                        type="radio"
                        name="m-search-dept"
                        checked={selectedDept === d}
                        onChange={() => setSelectedDept(d)}
                      />
                      <span>{d === "all" ? "All Departments" : d}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-700">Max Price</span>
                  <span className="font-bold text-slate-900">{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="15000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-700"
                />
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold py-3 rounded-xl transition-colors"
            >
              Apply ({filteredProducts.length} Results)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
