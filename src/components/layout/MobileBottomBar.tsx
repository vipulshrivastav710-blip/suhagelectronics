"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Zap, Armchair, Search, MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/utils";

export function MobileBottomBar() {
  const pathname = usePathname();

  // Hide general bottom bar on product detail page because PDP has its own dedicated sticky action bar
  const isPdp = pathname.startsWith("/product/");
  if (isPdp) return null;

  const whatsappUrl = generateWhatsAppLink(
    "Namaste SUHAG! I am browsing suhagelectronics.com on my smartphone and would like assistance."
  );

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "Electronics",
      href: "/electronics",
      icon: Zap,
      isActive: pathname.startsWith("/electronics"),
    },
    {
      label: "Furniture",
      href: "/furniture",
      icon: Armchair,
      isActive: pathname.startsWith("/furniture"),
    },
    {
      label: "Search",
      href: "/search",
      icon: Search,
      isActive: pathname.startsWith("/search"),
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0c0f17]/95 backdrop-blur-xl border-t border-neutral-200/80 dark:border-neutral-800/80 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] transition-colors"
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-5 items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 transition-all ${
                item.isActive
                  ? "text-black dark:text-white font-semibold"
                  : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              <div
                className={`relative p-1 rounded-xl transition-all ${
                  item.isActive ? "bg-neutral-100 dark:bg-neutral-800" : ""
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    item.isActive ? "text-neutral-900 dark:text-white stroke-[2.2]" : "text-neutral-500 dark:text-neutral-400 stroke-[1.8]"
                  }`}
                />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* WhatsApp Direct Showroom Touchpoint */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 text-emerald-600 transition-all active:scale-95"
        >
          <div className="relative p-1 rounded-xl bg-emerald-50 text-emerald-600">
            <MessageCircle className="w-5 h-5 fill-emerald-600 stroke-none" />
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <span className="text-[10px] mt-0.5 font-semibold text-emerald-700 tracking-tight leading-none">
            Chat
          </span>
        </a>
      </div>
    </nav>
  );
}
