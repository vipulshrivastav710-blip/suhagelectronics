"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  Phone,
  MessageCircle,
  Sparkles,
  Search,
} from "lucide-react";
import { AnnouncementBar } from "./AnnouncementBar";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { SearchBar } from "@/components/common/SearchBar";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";

export function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const whatsappGeneralUrl = generateWhatsAppLink(
    `Namaste! I would like to enquire about products at SUHAG Electronics & Furniture, Nagda.`
  );

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0c0f17]/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80 transition-colors">
      {/* 1. Subtle Apple-Style Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Minimalist Brand & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
          {/* Left: Mobile Menu + Refined Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="p-2 -ml-2 rounded-xl text-neutral-700 hover:text-black hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 lg:hidden focus:outline-none transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <BrandLogo />
          </div>

          {/* Center: Sleek Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block mx-2">
            <SearchBar placeholder="Search Samsung OLED, Daikin ACs, Nilkamal, Sleepwell, Teak..." />
          </div>

          {/* Right: Direct Showroom Support & WhatsApp Specialist (Apple Store Style) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Direct Showroom Phone */}
            <a
              href={`tel:${STORE_CONFIG.phone}`}
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-400" />
              <span>
                Call: <strong className="font-semibold text-neutral-900 dark:text-white">{STORE_CONFIG.displayPhone}</strong>
              </span>
            </a>

            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="p-2 rounded-xl text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 md:hidden focus:outline-none"
              aria-label="Toggle search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Custom Furniture Studio Link */}
            <Link
              href="/custom-furniture"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-700 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Custom Studio</span>
            </Link>

            {/* Theme Toggle (Apple-style Sliding Switch) */}
            <div className="flex items-center">
              <ThemeToggle variant="switch" />
            </div>

            {/* Admin PIM Console Link */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 dark:text-blue-300 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 border border-blue-200/80 dark:border-blue-800/80 transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              <span>Admin PIM</span>
            </Link>

            {/* Minimalist WhatsApp Specialist Pill */}
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#121214] hover:bg-neutral-800 text-white text-xs font-medium px-4 py-2 rounded-full shadow-xs hover:shadow-subtle transition-all duration-200 apple-pill"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="hidden sm:inline">WhatsApp Specialist</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile Search Expandable Drawer */}
        {mobileSearchOpen && (
          <div className="pb-3 md:hidden animate-in fade-in slide-in-from-top-1 duration-150">
            <SearchBar placeholder="Search TVs, ACs, Sofas, Mattresses..." />
          </div>
        )}
      </div>

      {/* 3. Streamlined Category & Mega Menu Navigation */}
      <MegaMenu />

      {/* 4. Mobile Slide-out Drawer */}
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    </header>
  );
}
