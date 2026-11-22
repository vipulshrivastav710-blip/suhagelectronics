import React, { Suspense } from "react";
import type { Metadata } from "next";
import { productService } from "@/services/productService";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "Product Search & Filter Catalog | SUHAG Store",
  description:
    "Search across top electronics, smart home appliances and handcrafted furniture collections at SUHAG Store.",
};

export default async function SearchPage() {
  const [products, categories, brands] = await Promise.all([
    productService.getProducts(),
    productService.getCategories(),
    productService.getBrands(),
  ]);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-10 h-10 border-4 border-brand-700 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-slate-500 font-medium">
              Searching SUHAG Catalog...
            </p>
          </div>
        </div>
      }
    >
      <SearchClient
        initialProducts={products}
        categories={categories}
        brands={brands}
      />
    </Suspense>
  );
}
