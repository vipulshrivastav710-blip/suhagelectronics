import React, { Suspense } from "react";
import type { Metadata } from "next";
import { productService } from "@/services/productService";
import { ElectronicsClient } from "./ElectronicsClient";

export const metadata: Metadata = {
  title: "Electronics Department | 4K Smart TVs, Inverter ACs, Refrigerators",
  description:
    "Shop certified electronics at SUHAG Store. Authorized dealer for Sony Bravia, Samsung Neo QLED, LG OLED, Daikin split ACs, Bosch washing machines and Apple devices.",
};

export default async function ElectronicsPage() {
  const [products, categories, brands] = await Promise.all([
    productService.getProducts({ department: "electronics" }),
    productService.getCategories("electronics"),
    productService.getBrands("electronics"),
  ]);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-10 h-10 border-4 border-brand-700 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-slate-500 font-medium">
              Loading SUHAG Electronics Department...
            </p>
          </div>
        </div>
      }
    >
      <ElectronicsClient
        initialProducts={products}
        categories={categories}
        brands={brands}
      />
    </Suspense>
  );
}
