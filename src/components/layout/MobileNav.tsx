"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  ChevronRight,
  ChevronDown,
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [electronicsOpen, setElectronicsOpen] = useState(true);
  const [furnitureOpen, setFurnitureOpen] = useState(true);

  if (!isOpen) return null;

  const electronicsCategories = CATEGORIES.filter((c) => c.department === "electronics");
  const furnitureCategories = CATEGORIES.filter((c) => c.department === "furniture");

  const whatsappUrl = generateWhatsAppLink(
    "Namaste SUHAG! I am browsing on mobile and need product assistance."
  );

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer (Apple-style Slide Drawer) */}
      <div className="relative w-full max-w-[320px] bg-white dark:bg-[#0c0f17] text-neutral-900 dark:text-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto animate-in slide-in-from-left duration-200">
        {/* Header with clean brand logo and theme switch */}
        <div className="p-4 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <BrandLogo variant="dark" />
          <div className="flex items-center gap-2">
            <ThemeToggle variant="icon" />
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-neutral-800 text-neutral-300 hover:text-white"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Shortcuts (Clean Touch Targets) */}
        <div className="p-3 bg-neutral-50/80 border-b border-neutral-200/70 grid grid-cols-2 gap-2">
          <a
            href={`tel:${STORE_CONFIG.phone}`}
            className="flex items-center justify-center gap-1.5 bg-white border border-neutral-200/80 rounded-full py-2 px-3 text-xs font-semibold text-neutral-800 shadow-2xs hover:bg-neutral-100 active:scale-95 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-neutral-600" />
            <span>Call Store</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-neutral-900 text-white rounded-full py-2 px-3 text-xs font-semibold shadow-2xs hover:bg-black active:scale-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-current" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Navigation Accordions */}
        <div className="flex-1 p-4 space-y-3">
          {/* Custom Furniture Callout */}
          <Link
            href="/custom-furniture"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-2xl bg-amber-50/70 border border-amber-200/60 text-amber-900"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <div>
                <p className="text-xs font-semibold">Custom Woodcraft Studio</p>
                <p className="text-[10px] text-amber-700">Mohan Shri Trade Center, Nagda</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-amber-600" />
          </Link>

          {/* Electronics Accordion */}
          <div className="border border-neutral-200/70 rounded-2xl overflow-hidden">
            <button
              onClick={() => setElectronicsOpen(!electronicsOpen)}
              className="w-full flex items-center justify-between p-3.5 bg-neutral-50/70 hover:bg-neutral-100 text-left transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  Electronics (75 Jawahar Marg)
                </span>
              </div>
              {electronicsOpen ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
            </button>

            {electronicsOpen && (
              <div className="p-2 divide-y divide-neutral-100 bg-white">
                <Link
                  href="/electronics"
                  onClick={onClose}
                  className="flex items-center justify-between py-2.5 px-3 text-xs font-semibold text-blue-600 hover:bg-neutral-50 rounded-xl"
                >
                  <span>Explore All Electronics</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                {electronicsCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/electronics?category=${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-2.5 py-2 px-3 text-xs text-neutral-700 hover:text-black hover:bg-neutral-50 rounded-xl transition-colors"
                  >
                    <CategoryIcon name={cat.iconName} className="w-4 h-4 text-neutral-400" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Furniture Accordion */}
          <div className="border border-neutral-200/70 rounded-2xl overflow-hidden">
            <button
              onClick={() => setFurnitureOpen(!furnitureOpen)}
              className="w-full flex items-center justify-between p-3.5 bg-neutral-50/70 hover:bg-neutral-100 text-left transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  Furniture (86 Jawahar Marg)
                </span>
              </div>
              {furnitureOpen ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
            </button>

            {furnitureOpen && (
              <div className="p-2 divide-y divide-neutral-100 bg-white">
                <Link
                  href="/furniture"
                  onClick={onClose}
                  className="flex items-center justify-between py-2.5 px-3 text-xs font-semibold text-amber-700 hover:bg-neutral-50 rounded-xl"
                >
                  <span>Explore All Furniture</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                {furnitureCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/furniture?category=${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-2.5 py-2 px-3 text-xs text-neutral-700 hover:text-black hover:bg-neutral-50 rounded-xl transition-colors"
                  >
                    <CategoryIcon name={cat.iconName} className="w-4 h-4 text-neutral-400" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Secondary Links */}
          <div className="pt-2 space-y-1">
            <Link
              href="/about"
              onClick={onClose}
              className="block p-2.5 text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl transition-colors"
            >
              About SUHAG Store &bull; Mahesh Punjabi
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="block p-2.5 text-xs font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl transition-colors"
            >
              Nagda Showroom Locations &amp; Timings
            </Link>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-neutral-50/80 border-t border-neutral-200/70 text-xs text-neutral-500 space-y-2">
          <div className="flex items-center gap-2 text-neutral-600">
            <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-[11px]">Open 7 Days: 10:00 AM – 9:30 PM</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-600">
            <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
            <span className="text-[11px]">75 &amp; 86, Jawahar Marg, Nagda Jn.</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-700 font-medium pt-1 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Brand Distributor</span>
          </div>
        </div>
      </div>
    </div>
  );
}
