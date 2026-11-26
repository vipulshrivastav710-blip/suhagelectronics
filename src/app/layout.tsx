import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { STORE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suhagelectronics.com"),
  title: {
    default: "SUHAG | Electronics & Furniture | Rishte Jo Banaye Behtar Zindagi",
    template: "%s | SUHAG Electronics & Furniture, Nagda",
  },
  description:
    "SUHAG Electronics & Furniture in Nagda Jn. (75 & 86 Jawahar Marg) under Mahesh Punjabi. Authorized dealer for Samsung, Apple, Sony, LG, Daikin, Haier, Voltas, Blue Star, Nilkamal, Sleepwell and bespoke woodwork.",
  keywords: [
    "SUHAG Electronics",
    "SUHAG Furniture",
    "Mahesh Punjabi Nagda",
    "SUHAG Nagda",
    "Electronics Store Nagda",
    "Furniture Store Nagda",
    "Jawahar Marg Nagda",
    "Rishte Jo Banaye Behtar Zindagi",
    "Samsung Nagda",
    "Daikin AC Nagda",
    "Sleepwell Mattress Nagda",
    "Nilkamal Furniture Nagda",
  ],
  authors: [{ name: "SUHAG Electronics & Furniture (Mahesh Punjabi)" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.suhagelectronics.com",
    siteName: "SUHAG Electronics & Furniture",
    title: "SUHAG Electronics & Furniture | Rishte Jo Banaye Behtar Zindagi",
    description:
      "Official digital store for SUHAG Electronics (75 Jawahar Marg) & SUHAG Furniture (Mohan Shri Trade Center, 86 Jawahar Marg, Nagda Jn.).",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "SUHAG Electronics and Furniture Showrooms Nagda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SUHAG Electronics & Furniture, Nagda",
    description: "Rishte Jo Banaye Behtar Zindagi &bull; 75 & 86 Jawahar Marg, Nagda Jn.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('suhag_theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#0c0f17] dark:text-slate-100 antialiased selection:bg-red-100 selection:text-red-900 transition-colors duration-200">
        <ThemeProvider>
          <OrganizationJsonLd />
          <Header />
          <main className="flex-1 pb-16 lg:pb-0">{children}</main>
          <Footer />
          <MobileBottomBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
