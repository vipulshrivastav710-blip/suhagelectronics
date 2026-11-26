"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
  badge?: string;
  discountPercentage?: number;
  productId?: string;
}

export function ProductImageGallery({
  images,
  productName,
  badge,
  discountPercentage,
  productId,
}: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const getImageSrc = (img: string) => {
    if (failedImages[img] && productId) {
      return `/images/products/${productId}.svg`;
    }
    return img;
  };

  const activeImage = getImageSrc(images[selectedIndex] || images[0] || (productId ? `/images/products/${productId}.svg` : ""));

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails Column (Apple Minimalist Gallery) */}
      {images.length > 1 && (
        <div className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto max-h-[500px] shrink-0 pb-2 md:pb-0 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border transition-all shrink-0 bg-neutral-50 p-1 ${
                selectedIndex === idx
                  ? "border-neutral-900 ring-2 ring-neutral-200 shadow-2xs"
                  : "border-neutral-200/80 hover:border-neutral-400 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={getImageSrc(img)}
                alt={`${productName} thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                className="object-contain p-1"
                onError={() => {
                  setFailedImages(prev => ({ ...prev, [img]: true }));
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Large Image Display (Clean Minimalist Stage) */}
      <div className="relative flex-1 aspect-4/3 sm:aspect-16/11 bg-neutral-50/70 rounded-3xl overflow-hidden border border-neutral-200/70 p-4 sm:p-6 flex items-center justify-center">
        <Image
          src={activeImage}
          alt={productName}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain object-center transition-all duration-300 p-2"
          onError={() => {
            const currentImg = images[selectedIndex] || images[0];
            if (currentImg) {
              setFailedImages(prev => ({ ...prev, [currentImg]: true }));
            }
          }}
        />

        {/* Minimal Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          {badge && (
            <span className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md text-neutral-800 text-[10.5px] font-semibold px-3 py-1 rounded-full border border-neutral-200/60 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {badge}
            </span>
          )}
          {discountPercentage && discountPercentage > 0 && (
            <span className="inline-flex bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-2xs">
              {discountPercentage}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
