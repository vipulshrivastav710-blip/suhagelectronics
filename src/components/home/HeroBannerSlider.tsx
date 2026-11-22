"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { HERO_BANNERS } from "@/data/banners";

export function HeroBannerSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const total = HERO_BANNERS.length;

  // Autoplay
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, total]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % total);
  };

  // Mobile Touch Swipe Handling
  const minSwipeDistance = 45;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  const activeBanner = HERO_BANNERS[current];

  return (
    <div
      className="relative w-full overflow-hidden bg-neutral-950 text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide Item (Mobile Optimized Height) */}
      <div className="relative min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] flex items-center">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={activeBanner.imageUrl}
            alt={activeBanner.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-40 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 w-full">
          <div className="max-w-2xl">
            {/* Tagline / Festive badge */}
            <div className="inline-flex items-center gap-1.5 bg-white/10 text-neutral-200 border border-white/20 px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium tracking-wider uppercase mb-3 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{activeBanner.tagline}</span>
            </div>

            {/* Title & Highlight */}
            <h1 className="font-sans font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              {activeBanner.title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400 block sm:inline">
                {activeBanner.highlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-neutral-300 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
              {activeBanner.subtitle}
            </p>

            {/* CTAs (Apple Store Pill Buttons) */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <Link
                href={activeBanner.ctaLink}
                className="inline-flex items-center justify-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 font-semibold text-xs sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-subtle transition-all apple-pill active:scale-95"
              >
                <span>{activeBanner.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {activeBanner.secondaryCtaText && activeBanner.secondaryCtaLink && (
                <Link
                  href={activeBanner.secondaryCtaLink}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-full backdrop-blur-md transition-all apple-pill active:scale-95"
                >
                  <span>{activeBanner.secondaryCtaText}</span>
                </Link>
              )}
            </div>

            {/* Trust points */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10 flex items-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-neutral-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                100% Genuine Brands
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                10-Year Wood Warranty
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy-950/60 hover:bg-navy-950 text-white flex items-center justify-center border border-white/20 backdrop-blur-xs transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy-950/60 hover:bg-navy-950 text-white flex items-center justify-center border border-white/20 backdrop-blur-xs transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_BANNERS.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === idx ? "w-8 bg-amber-400" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
