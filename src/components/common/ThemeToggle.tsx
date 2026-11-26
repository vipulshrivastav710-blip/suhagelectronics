"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  variant?: "switch" | "pill" | "icon";
}

export function ThemeToggle({
  className = "",
  showLabel = false,
  variant = "switch",
}: ThemeToggleProps) {
  const { theme, isDark, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`w-14 h-7 rounded-full bg-neutral-200 dark:bg-neutral-800 animate-pulse ${className}`}
        aria-hidden="true"
      />
    );
  }

  // Variant 1: Dedicated Icon Button
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
        title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
        className={`p-2 rounded-full text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-all duration-200 active:scale-90 border border-neutral-200 dark:border-neutral-700 ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-180 duration-300" />
        ) : (
          <Moon className="w-4 h-4 text-slate-700 animate-in spin-in-180 duration-300" />
        )}
      </button>
    );
  }

  // Variant 2: Labeled Pill Button
  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 border shadow-2xs ${
          isDark
            ? "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white"
            : "bg-neutral-100 text-neutral-700 border-neutral-200 hover:bg-neutral-200 hover:text-neutral-900"
        } ${className}`}
      >
        <div className="relative w-4 h-4 flex items-center justify-center">
          {isDark ? (
            <Sun className="w-3.5 h-3.5 text-amber-400" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-slate-700" />
          )}
        </div>
        <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
      </button>
    );
  }

  // Variant 3 (Default): Apple / iOS Tactile Sliding Switch Toggle
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`group relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 select-none cursor-pointer border ${
        isDark
          ? "bg-slate-900 border-slate-700 shadow-inner"
          : "bg-slate-200 border-slate-300 shadow-inner"
      } ${className}`}
    >
      {/* Background track icons */}
      <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <Sun className={`w-3.5 h-3.5 transition-opacity duration-200 ${isDark ? "opacity-30 text-amber-400" : "opacity-0"}`} />
        <Moon className={`w-3.5 h-3.5 transition-opacity duration-200 ${isDark ? "opacity-0" : "opacity-40 text-slate-600"}`} />
      </div>

      {/* Sliding Knob Thumb */}
      <span
        className={`relative flex items-center justify-center h-5 w-5 rounded-full shadow-md transform transition-all duration-300 ease-in-out ${
          isDark
            ? "translate-x-7 bg-slate-800 text-sky-300 border border-slate-600"
            : "translate-x-1 bg-white text-amber-500 border border-slate-200"
        }`}
      >
        {isDark ? (
          <Moon className="w-3 h-3 text-sky-300 transition-transform duration-300 rotate-0" />
        ) : (
          <Sun className="w-3 h-3 text-amber-500 transition-transform duration-300 rotate-0" />
        )}
      </span>
    </button>
  );
}
