import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          canvas: "#FBFBFD",
          elevated: "#FFFFFF",
          subtle: "#F5F5F7",
          muted: "#EBEBED",
        },
        apple: {
          blue: "#0071E3",
          "blue-hover": "#0077ED",
          gray: "#86868B",
          dark: "#1D1D1F",
        },
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#0A192F",
        },
        navy: {
          800: "#141E30",
          900: "#0B1528",
          950: "#060D1A",
        },
        gold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)",
        card: "0 2px 14px -2px rgba(0, 0, 0, 0.05)",
        "card-hover": "0 14px 34px -4px rgba(0, 0, 0, 0.08)",
        mega: "0 20px 40px -10px rgba(0, 0, 0, 0.12)",
        "apple-glass": "0 20px 40px -15px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
