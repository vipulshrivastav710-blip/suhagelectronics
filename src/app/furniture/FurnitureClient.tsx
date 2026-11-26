"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  Filter,
  TreePine,
  Sparkles,
  ArrowUpDown,
  Search,
  Ruler,
  Palette,
  RefreshCw,
} from "lucide-react";
import { Product, Category, Brand, FurnitureRoomType } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { CustomFurnitureForm } from "@/components/furniture/CustomFurnitureForm";
import { formatPrice } from "@/lib/utils";

interface FurnitureClientProps {
  initialProducts: Product[];
  categories: Category[];
  brands: Brand[];
}

export function FurnitureClient({
  initialProducts,
  categories,
  brands,
}: FurnitureClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read URL query params
  const initialCategory = searchParams.get("category") || "all";
  const initialRoom = (searchParams.get("room") as FurnitureRoomType) || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialSearch = searchParams.get("q") || "";

  // Local state
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedRoom, setSelectedRoom] = useState<FurnitureRoomType | "all">(initialRoom);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [maxPrice, setMaxPrice] = useState<number>(250000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // Sync category changes with URL cleanly
  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    setSelectedRoom("all");
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    params.delete("room");
    router.replace(`/furniture?${params.toString()}`, { scroll: false });
  };

  const handleRoomSelect = (room: FurnitureRoomType | "all") => {
    setSelectedRoom(room);
    setSelectedCategory("all");
    const params = new URLSearchParams(searchParams.toString());
    if (room === "all") {
      params.delete("room");
    } else {
      params.set("room", room);
    }
    params.delete("category");
    router.replace(`/furniture?${params.toString()}`, { scroll: false });
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedRoom("all");
    setSelectedBrand("all");
    setSearchQuery("");
    setMaxPrice(250000);
    setInStockOnly(false);
    setSortBy("featured");
    router.replace("/furniture", { scroll: false });
  };

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Room Type
    if (selectedRoom !== "all") {
      result = result.filter(
        (p) => p.furnitureSpecs && p.furnitureSpecs.roomType === selectedRoom
      );
    }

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
    selectedRoom,
    selectedBrand,
    searchQuery,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const roomsList: { label: string; value: FurnitureRoomType | "all" }[] = [
    { label: "All Rooms", value: "all" },
    { label: "Living Room", value: "living-room" },
    { label: "Bedroom", value: "bedroom" },
    { label: "Dining Room", value: "dining-room" },
    { label: "Home Office", value: "office" },
    { label: "Modular Spaces", value: "modular" },
  ];

  return (
    <div className="bg-[#FBFBFD] dark:bg-[#0c0f17] min-h-screen pb-16 transition-colors duration-200">
      {/* 1. Department Hero Header (Apple Minimalist Style) */}
      <div className="bg-white dark:bg-[#121622] border-b border-neutral-200/60 dark:border-neutral-800/80 py-10 sm:py-14 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
                Bespoke &amp; Modular Living
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Furniture.
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                Discover bespoke sectionals, hydraulic solid wood beds, sliding wardrobes and marble dining suites. Handcrafted in our private workshop with 10-year timber warranties in Nagda.
              </p>
            </div>

            <div className="shrink-0">
              <button
                onClick={() => setShowCustomModal(true)}
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold px-5 py-2.5 rounded-full shadow-2xs transition-all apple-pill"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Furniture Studio</span>
              </button>
            </div>
          </div>

          {/* Room-based Collections Bar (Apple Pill Strip) */}
          <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mr-2 shrink-0">
              By Room:
            </span>
            {roomsList.map((room) => (
              <button
                key={room.value}
                onClick={() => handleRoomSelect(room.value)}
                className={`text-xs font-medium px-4 py-1.5 rounded-full transition-all shrink-0 ${
                  selectedRoom === room.value
                    ? "bg-neutral-900 text-white shadow-2xs"
                    : "bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-200/80"
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Content Grid & Filter Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3.5 sm:p-4 rounded-2xl border border-neutral-200/70 shadow-2xs mb-6">
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-3.5 py-2 rounded-full transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-neutral-500">
              Showing <span className="font-semibold text-neutral-900">{filteredProducts.length}</span> furniture suites
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                placeholder="Search sofas, beds, tables..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-transparent bg-neutral-100 hover:bg-neutral-100/80 focus:bg-white focus:border-neutral-300 rounded-full focus:outline-none transition-all"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-1.5 bg-neutral-100 rounded-full px-3 py-1.5 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-medium text-neutral-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-sm text-navy-950 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-amber-700" />
                  Filter Furniture
                </span>
                <button
                  onClick={resetFilters}
                  className="text-xs text-amber-700 hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Furniture Categories Filter */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Categories
                </h4>
                <div className="space-y-1.5">
                  <label className="flex items-center justify-between text-xs text-slate-700 hover:text-amber-700 cursor-pointer p-1 rounded hover:bg-slate-50">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="f-category"
                        checked={selectedCategory === "all"}
                        onChange={() => handleCategorySelect("all")}
                        className="text-amber-600 focus:ring-amber-500"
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
                        className="flex items-center justify-between text-xs text-slate-700 hover:text-amber-700 cursor-pointer p-1 rounded hover:bg-slate-50"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="f-category"
                            checked={selectedCategory === cat.slug}
                            onChange={() => handleCategorySelect(cat.slug)}
                            className="text-amber-600 focus:ring-amber-500"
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
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Furniture Maker
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 hover:text-amber-700 cursor-pointer p-1 rounded hover:bg-slate-50">
                    <input
                      type="radio"
                      name="f-brand"
                      checked={selectedBrand === "all"}
                      onChange={() => setSelectedBrand("all")}
                      className="text-amber-600 focus:ring-amber-500"
                    />
                    <span>All Brands</span>
                  </label>
                  {brands.map((b) => (
                    <label
                      key={b.id}
                      className="flex items-center gap-2 text-xs text-slate-700 hover:text-amber-700 cursor-pointer p-1 rounded hover:bg-slate-50"
                    >
                      <input
                        type="radio"
                        name="f-brand"
                        checked={selectedBrand === b.name}
                        onChange={() => setSelectedBrand(b.name)}
                        className="text-amber-600 focus:ring-amber-500"
                      />
                      <span>{b.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Max Price
                  </h4>
                  <span className="text-xs font-bold text-slate-900">
                    {formatPrice(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="15000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹15,000</span>
                  <span>₹2,50,000+</span>
                </div>
              </div>

              {/* Ready in Stock Checkbox */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
                  />
                  <span>Show Ready-in-Stock Only</span>
                </label>
              </div>

              {/* Custom Furniture Promo Link */}
              <div className="pt-4 border-t border-slate-100">
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <p className="text-xs font-bold text-amber-900">
                    Need Specific Room Sizing?
                  </p>
                  <p className="text-[11px] text-amber-800 mt-1">
                    We alter lengths, wood finishes and upholstery.
                  </p>
                  <button
                    onClick={() => setShowCustomModal(true)}
                    className="mt-2 text-xs font-bold text-amber-700 hover:text-amber-800 underline block"
                  >
                    Open Custom Request &rarr;
                  </button>
                </div>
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
                  No furniture matches your filter criteria
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Try clearing the room collection filter or explore our custom woodworking studio.
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Filters</span>
                  </button>
                  <button
                    onClick={() => setShowCustomModal(true)}
                    className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Custom Woodwork</span>
                  </button>
                </div>
              </div>
            )}

            {/* Custom Furniture Enquiry Section at Bottom */}
            <div className="mt-12">
              <CustomFurnitureForm />
            </div>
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
                Filter Furniture
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-6 flex-1">
              {/* Room select */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Room
                </h4>
                <div className="space-y-1.5">
                  {roomsList.map((r) => (
                    <label key={r.value} className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="radio"
                        name="mf-room"
                        checked={selectedRoom === r.value}
                        onChange={() => handleRoomSelect(r.value)}
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category radio */}
              <div className="pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Category
                </h4>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="radio"
                      name="mf-category"
                      checked={selectedCategory === "all"}
                      onChange={() => handleCategorySelect("all")}
                    />
                    <span>All Categories</span>
                  </label>
                  {categories.map((c) => (
                    <label key={c.id} className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="radio"
                        name="mf-category"
                        checked={selectedCategory === c.slug}
                        onChange={() => handleCategorySelect(c.slug)}
                      />
                      <span>{c.name}</span>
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
                  min="15000"
                  max="250000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold py-3 rounded-xl transition-colors"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Furniture Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowCustomModal(false)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md"
            >
              <X className="w-5 h-5" />
            </button>
            <CustomFurnitureForm />
          </div>
        </div>
      )}
    </div>
  );
}
