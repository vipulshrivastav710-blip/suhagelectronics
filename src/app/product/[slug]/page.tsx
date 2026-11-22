import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productService } from "@/services/productService";
import { PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "./ProductDetailClient";
import { ProductJsonLd } from "@/components/seo/JsonLd";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await productService.getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Product Not Found | SUHAG Store",
      description: "The requested product is not available in our catalog.",
    };
  }

  return {
    title: `${product.name} | ${product.brand} - SUHAG Store`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | SUHAG Store`,
      description: product.shortDescription,
      images: [
        {
          url: product.images[0],
          width: 800,
          height: 600,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await productService.getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await productService.getRelatedProducts(product, 4);

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
