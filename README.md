# SUHAG – Electronics & Furniture Store

A production-oriented, high-performance retail storefront for **SUHAG**, central India's premier destination for home electronics and handcrafted luxury furniture.

Inspired by modern national retail shopping experiences (such as Croma.com), built with an **original SUHAG brand identity**, and architected specifically for a **catalog & enquiry business model**.

---

## 🚀 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict typing)
- **Styling**: Tailwind CSS with custom SUHAG design system
- **Icons**: Lucide React
- **Architecture**: Server Components, Client Interactivity, Supabase-ready Service Layer
- **SEO & Performance**: Dynamic metadata, OpenGraph cards, JSON-LD Schema, XML Sitemap, Robots.txt

---

## 🎨 Brand Design System

- **Background**: Elegant pure white (`#FFFFFF`) and slate canvas (`#F8FAFC`)
- **Primary Navy**: Deep executive navy (`#060D1A`, `#0B1528`, `#0F172A`)
- **Royal Accent**: Sophisticated blue (`#1D4ED8`, `#2563EB`)
- **Festive Gold**: Warm celebratory amber/gold (`#D97706`, `#F59E0B`, `#FEF3C7`)
- **Action Green**: Verified WhatsApp and discount emerald green (`#059669`, `#10B981`)
- **Typography**: Clean modern sans-serif with bold display headings
- **Componentry**: Smooth transitions, subtle hover micro-interactions, responsive drawers

---

## 📦 Key Pages & Routes

| Route | Description |
|---|---|
| `/` | **Homepage**: Hero banner slider, Shop by Category, Electronics collection, Furniture collection, Featured products, Brand showcase, Special offers, Why Choose SUHAG, and Footer. |
| `/electronics` | **Electronics Department**: Department banner, quick category icon strip, interactive filter sidebar (categories, brands, price range, in-stock toggle), search, and sorting. |
| `/furniture` | **Furniture Department**: Room-based collections (Living Room, Bedroom, Dining Room, Home Office, Modular), category and maker filters, price slider, and custom furniture quote builder. |
| `/product/[slug]` | **Dynamic Product Detail Page**: High-resolution image gallery with thumbnails, brand & model info, price & discount calculator, highlights, tailored specs table (Electronics vs. Furniture), WhatsApp enquiry, and related products. |
| `/custom-furniture` | **Custom & Bespoke Woodcraft Studio**: 4-step craftsmanship workflow, solid timber guides (Teak & Sheesham), and full interactive custom quotation form. |
| `/search` | **Search & Discovery**: Real-time product search with query parameters (`?q=...`), multi-faceted filters, and empty-state recommendations. |
| `/about` | **About SUHAG**: 25+ years heritage (established 1998 in Indore), brand story, milestone timeline, and showroom introduction. |
| `/contact` | **Contact & Showroom**: Showroom address, opening hours (10:30 AM – 9:30 PM), phone, email, GSTIN, and direct consultation request form. |
| `/admin` | **Admin Dashboard**: Management console protected by HTTP Basic Authentication. |
| `/sitemap.xml` | Dynamic XML sitemap covering all static pages and product routes. |
| `/robots.txt` | Standard search crawler guidelines. |

---

## 💼 Business Model: Catalog & Customer Enquiry

In accordance with SUHAG's retail operations, **there is NO shopping cart, checkout, or payment gateway**.

Instead, every product card and detail page provides high-conversion direct customer touchpoints:
1. **View Details**: In-depth inspection of specifications, warranty and room dimensions.
2. **WhatsApp Enquiry**: Pre-fills the customer's WhatsApp chat with exact product SKU, name, and current offer price.
3. **Enquire Now**: In-app modal for customer name, phone, city, and preferred contact mode (WhatsApp, Call, or Email).
4. **Bespoke Furniture Customization**: Request customized dimensions, wood finishes, or upholstery fabric swatches.

---

## 🛠️ Project Structure

```
suhag_electronics&furniture/
├── public/                     # Static assets
├── src/
│   ├── app/                    # Next.js App Router routes
│   │   ├── about/              # About SUHAG story & history
│   │   ├── admin/              # Admin dashboard
│   │   ├── api/intelligence/   # Admin-only product intelligence API
│   │   ├── contact/            # Store locator & enquiry form
│   │   ├── custom-furniture/   # Bespoke woodwork studio & request form
│   │   ├── electronics/        # Electronics department catalog
│   │   ├── furniture/          # Furniture department catalog
│   │   ├── product/[slug]/     # Dynamic product detail pages
│   │   ├── search/             # Global search & discovery
│   │   ├── globals.css         # Tailwind base & custom styles
│   │   ├── layout.tsx          # Root layout with Header & Footer
│   │   ├── page.tsx            # Homepage
│   │   ├── robots.ts           # Robots.txt
│   │   └── sitemap.ts          # XML Sitemap generator
│   ├── components/
│   │   ├── common/             # CategoryIcon, SearchBar
│   │   ├── furniture/          # CustomFurnitureForm
│   │   ├── home/               # HeroBannerSlider, CategoryShowcase, BrandShowcase, etc.
│   │   ├── layout/             # AnnouncementBar, Header, MegaMenu, MobileNav, Footer
│   │   ├── product/            # ProductCard, ProductGrid, ImageGallery, Specs tables, EnquiryModal
│   │   └── seo/                # JSON-LD Schema components
│   ├── data/                   # Verified retail seed catalogs (Products, Categories, Brands, Banners)
│   ├── lib/                    # Price formatters, WhatsApp links, class utilities
│   ├── services/               # Supabase-ready ProductService layer
│   └── types/                  # Strict TypeScript data models
├── next.config.mjs
├── src/middleware.ts          # Admin route and API Basic Auth enforcement
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🔌 Supabase / Backend Integration Readiness

The application uses an abstracted Service Layer in `src/services/productService.ts`. All methods (`getProducts`, `getProductBySlug`, `submitProductEnquiry`, `submitCustomFurnitureRequest`) are structured as async repository promises.

To connect Supabase in the next phase:
1. Provide `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
2. Replace repository methods in `src/services/productService.ts` with direct Supabase table queries (`supabase.from('products').select(...)`).
3. UI components and server pages will require **zero code changes**.

---

## 🏃 Running the Application

### Admin HTTP Basic Authentication

The admin dashboard at `/admin` is protected by HTTP Basic Authentication.
Open `/admin` directly in a browser; the browser's built-in credential prompt
will appear. No admin link or button is exposed on public storefront pages.
Browsers may cache Basic Auth credentials for the session; close the browser to
clear them.

Configure these environment variables in the Vercel project settings for each
environment that should allow admin access:

- `ADMIN_BASIC_AUTH_USERNAME`: the admin username.
- `ADMIN_BASIC_AUTH_PASSWORD`: a long, unique admin password.

Set both values only in Vercel or a local `.env.local`; never commit credentials
or put them in client-side code. Keep the deployed site on HTTPS so credentials
are encrypted in transit. Access is denied when either value is missing. The
`.env.example` file contains blank placeholders only.

### Production Build:
```bash
npm run build
```

### Production Server:
```bash
npm run start
```

### Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
