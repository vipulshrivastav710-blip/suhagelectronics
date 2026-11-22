import React from "react";
import { STORE_CONFIG } from "@/lib/utils";
import { Product } from "@/types";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    name: STORE_CONFIG.fullName,
    alternateName: STORE_CONFIG.name,
    slogan: STORE_CONFIG.tagline,
    description: "Authorized retail showroom for Samsung, Sony, Apple, LG, Daikin, Nilkamal, Sleepwell and handcrafted furniture in Nagda Junction, Madhya Pradesh.",
    telephone: STORE_CONFIG.phone,
    email: STORE_CONFIG.email,
    url: "https://www.suhagelectronics.com",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "75, Jawahar Marg",
        addressLocality: "Nagda",
        addressRegion: "Madhya Pradesh",
        postalCode: "456335",
        addressCountry: "IN",
        name: "SUHAG Electronics Showroom",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Mohan Shri Trade Center, 86, Jawahar Marg",
        addressLocality: "Nagda",
        addressRegion: "Madhya Pradesh",
        postalCode: "456335",
        addressCountry: "IN",
        name: "SUHAG Furniture Showroom",
      },
    ],
    founder: {
      "@type": "Person",
      name: STORE_CONFIG.proprietor,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "21:30",
      },
    ],
    priceRange: "₹₹₹",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ProductJsonLd({ product }: { product: Product }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription,
    sku: product.sku,
    mpn: product.modelNumber,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: `https://www.suhagelectronics.com/product/${product.slug}`,
      priceCurrency: "INR",
      price: product.offerPrice,
      itemCondition: "https://schema.org/NewCondition",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: STORE_CONFIG.fullName,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
