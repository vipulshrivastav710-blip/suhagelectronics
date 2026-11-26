import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react";
import { STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";

export function AnnouncementBar() {
  const whatsappUrl = generateWhatsAppLink(
    "Namaste SUHAG team! I am browsing suhagelectronics.com and would like showroom assistance."
  );

  return (
    <div className="bg-[#161617] text-neutral-300 text-[11px] border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Minimalist Location & Authorized Brands (Apple Style) */}
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-neutral-200 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Nagda Showrooms
            </span>
            <span className="text-neutral-500 hidden sm:inline">•</span>
            <span className="text-neutral-400 hidden sm:inline truncate">
              75 &amp; 86 Jawahar Marg • Authorized Samsung, Daikin, LG &amp; Sleepwell Partner
            </span>
          </div>

          {/* Right: Showroom Specialist Direct Touchpoints */}
          <div className="flex items-center gap-3 shrink-0 text-neutral-300">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-400/30 px-2.5 py-0.5 rounded-full transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Admin &bull; Product Intelligence</span>
            </Link>

            <a
              href={`tel:${STORE_CONFIG.phone}`}
              className="hidden md:inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-neutral-400" />
              <span>Mahesh Punjabi: <strong className="text-white font-medium">{STORE_CONFIG.displayPhone}</strong></span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-medium bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30 px-2 py-0.5 rounded-full transition-colors"
            >
              <MessageCircle className="w-3 h-3 fill-current" />
              <span>WhatsApp Showroom</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
