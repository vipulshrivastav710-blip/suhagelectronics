import React, { Suspense } from "react";
import type { Metadata } from "next";
import { productService } from "@/services/productService";
import { FurnitureClient } from "./FurnitureClient";

export const metadata: Metadata = {
  title: "Furniture Department | Sofas, Hydraulic Beds, Marble Dining, Bespoke Woodwork",
  description:
    "Explore luxury handcrafted solid wood furniture at SUHAG Store. Custom Sheesham & Teak sofas, bedroom sets, sliding wardrobes, dining suites and ergonomic office seating.",
};

export default async function FurniturePage() {
  const [products, categories, brands] = await Promise.all([
    productService.getProducts({ department: "furniture" }),
    productService.getCategories("furniture"),
    productService.getBrands("furniture"),
  ]);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-slate-500 font-medium">
              Loading SUHAG Furniture Department...
            </p>
          </div>
        </div>
      }
    >
      <FurnitureClient
        initialProducts={products}
        categories={categories}
        brands={brands}
      />
    </Suspense>
  );
}
