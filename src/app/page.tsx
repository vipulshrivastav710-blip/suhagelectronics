import React from "react";
import { productService } from "@/services/productService";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { FeaturedElectronicsSection } from "@/components/home/FeaturedElectronicsSection";
import { FeaturedFurnitureSection } from "@/components/home/FeaturedFurnitureSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { PromoOffersGrid } from "@/components/home/PromoOffersGrid";
import { WhyChooseSuhag } from "@/components/home/WhyChooseSuhag";

export const revalidate = 3600; // ISR cache revalidation

export default async function HomePage() {
  // Fetch data using the Supabase-ready service layer
  const [featuredElectronics, featuredFurniture, allFeatured] = await Promise.all([
    productService.getProducts({ department: "electronics", sortBy: "featured" }),
    productService.getProducts({ department: "furniture", sortBy: "featured" }),
    productService.getFeaturedProducts(),
  ]);

  return (
    <div className="flex flex-col">
      {/* SECTION 1: HERO BANNER SLIDER */}
      <HeroBannerSlider />

      {/* SECTION 2: SHOP BY CATEGORY */}
      <CategoryShowcase />

      {/* SECTION 3: ELECTRONICS COLLECTION */}
      <FeaturedElectronicsSection products={featuredElectronics} />

      {/* SECTION 4: FURNITURE COLLECTION */}
      <FeaturedFurnitureSection products={featuredFurniture} />

      {/* SECTION 5: FEATURED PRODUCTS */}
      <FeaturedProductsSection products={allFeatured} />

      {/* SECTION 6: BRAND SHOWCASE */}
      <BrandShowcase />

      {/* SECTION 7: SPECIAL OFFERS */}
      <PromoOffersGrid />

      {/* SECTION 8: WHY CHOOSE SUHAG */}
      <WhyChooseSuhag />
    </div>
  );
}
