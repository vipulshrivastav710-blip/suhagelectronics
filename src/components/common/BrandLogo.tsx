import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export function BrandLogo({
  className = "",
  variant = "light",
  showTagline = true,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      {/* Refined Minimalist Emblem with authentic SUHAG 4-quadrant heritage */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 flex items-center justify-center p-1 shadow-xs border border-neutral-700/60 shrink-0 group-hover:scale-105 transition-transform duration-200">
        <div className="grid grid-cols-2 gap-0.5 w-full h-full p-0.5">
          <div className="bg-gradient-to-br from-rose-500 to-red-600 rounded-[2px]" />
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-[2px]" />
          <div className="bg-gradient-to-br from-sky-400 to-blue-600 rounded-[2px]" />
          <div className="bg-gradient-to-br from-emerald-400 to-teal-600 rounded-[2px]" />
        </div>
        <span className="absolute font-sans font-black text-white text-sm sm:text-base tracking-tighter drop-shadow-xs">
          S
        </span>
      </div>

      <div className="flex flex-col">
        {/* Authentic Tagline: Rishte Jo Banaye Behtar Zindagi */}
        {showTagline && (
          <span
            className={`text-[9px] font-medium tracking-wide italic font-serif -mb-0.5 ${
              isDark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            Rishte Jo Banaye Behtar Zindagi
          </span>
        )}

        {/* Crisp Bold SUHAG */}
        <div className="flex items-center gap-1.5">
          <span className="font-sans font-black text-xl sm:text-2xl text-red-600 tracking-tight leading-none group-hover:text-red-700 transition-colors">
            SUHAG
          </span>
        </div>

        {/* Subtitles: ELECTRONICS & FURNITURE • NAGDA */}
        <div className="flex items-center gap-1 text-[8.5px] sm:text-[9px] font-bold uppercase tracking-widest mt-0.5">
          <span className={isDark ? "text-neutral-300" : "text-neutral-700 dark:text-neutral-300"}>
            ELECTRONICS
          </span>
          <span className={isDark ? "text-neutral-600" : "text-neutral-400 dark:text-neutral-500"}>•</span>
          <span className={isDark ? "text-neutral-300" : "text-neutral-700 dark:text-neutral-300"}>
            FURNITURE
          </span>
        </div>
      </div>
    </Link>
  );
}
