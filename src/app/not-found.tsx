import React from "react";
import Link from "next/link";
import { ArrowLeft, Search, Sparkles, Home, Zap, TreePine } from "lucide-react";
import { SearchBar } from "@/components/common/SearchBar";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center py-16 px-4">
      <div className="max-w-lg w-full text-center bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-card">
        <span className="text-6xl sm:text-7xl font-black font-display text-brand-700 block tracking-tight">
          404
        </span>

        <h1 className="text-xl sm:text-2xl font-bold font-display text-navy-950 mt-4">
          Product or Page Not Found
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
          The item or page you are looking for might have been updated, relocated, or is temporarily out of showroom display.
        </p>

        {/* Search Bar */}
        <div className="mt-6 mb-8">
          <SearchBar placeholder="Search 4K TVs, Sofas, Split ACs, Beds..." />
        </div>

        {/* Quick Department Shortcuts */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link
            href="/electronics"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-brand-800 text-xs font-bold transition-colors"
          >
            <Zap className="w-4 h-4 text-blue-600" />
            <span>Electronics Dept</span>
          </Link>
          <Link
            href="/furniture"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors"
          >
            <TreePine className="w-4 h-4 text-amber-700" />
            <span>Furniture Dept</span>
          </Link>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-navy-950 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
