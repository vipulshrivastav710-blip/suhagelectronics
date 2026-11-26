# SUHAG Product Intelligence Engine (Scrape → Understand → Normalize → Publish)

A production-grade, source-agnostic Product Information Management (PIM) pipeline built for **SUHAG Electronics & Furniture, Nagda**.

---

## 1. System Philosophy: Source-Agnostic Intelligence

Instead of fragile direct scraping that breaks whenever an external website redesigns, SUHAG implements a **5-tier decoupled architecture**:

```mermaid
flowchart LR
    A["Multi-Source Ingestion<br/>(OEMs, B2B Feeds, Wholesalers)"] --> B["Smart Extraction<br/>(JSON-LD, Playwright, CSV)"]
    B --> C["AI Normalization Engine<br/>(Strict Model Matching)"]
    C --> D["SUHAG Master PIM<br/>(Unified Catalog & Pricing)"]
    D --> E["Review & Staging Desk<br/>(Human-in-the-Loop)"]
    E --> F["SUHAG Storefront<br/>(Next.js App Router)"]
```

1. **Multi-Source Ingestion**: Ingests data from manufacturer APIs (Samsung, Sony, LG), distributor feeds (Redington, Ingram Micro), merchant feeds (Pepperfry), and in-house Nagda workshop inventories.
2. **Smart Extraction**: Prioritizes structured `schema.org/Product` JSON-LD and official distributor CSV/XML feeds. Uses Playwright headless browsers only for JavaScript-heavy dynamic portals.
3. **AI Normalization Engine**: Extracts canonical model numbers (e.g. `UA55AUE60AKLXL`), normalizes titles, extracts category-specific attributes (Electronics vs. Furniture), and aggregates wholesale pricing.
4. **Strict Deduplication Rule**: Merges products **only when canonical model numbers or verified physical specifications match**. Never merges purely on fuzzy title similarity.
5. **Human-in-the-loop Staging**: The showroom manager reviews staged drafts, verifies wholesale margins, and clicks **Publish** to sync to the live website.

---

## 2. Category-Specific Attribute Structures

SUHAG strictly separates specifications for electronics and furniture:

### Electronics Attributes:
* **Brand & Model Number**: Verified hardware identifier (e.g. `UA55AUE60AKLXL`, `FTKM50TV16`)
* **Capacity / Screen Size**: `55 Inch`, `1.5 Ton`, `340 Litres`, `8.0 Kg`
* **Display & Technology**: `OLED`, `Crystal 4K UHD`, `Dual Inverter Compressor`
* **Energy Rating**: `5 Star BEE Inverter`
* **Official Warranty**: `1 Year Comprehensive + 10 Years Inverter Motor/Compressor`

### Furniture Attributes:
* **Primary Material / Wood**: `Solid Grade-A Teak (Sagwan)`, `Solid Sheesham (Rosewood)`
* **Precise Dimensions**: `Length x Width x Height` in inches and cm with display string
* **Color & Polish Finish**: `Natural Honey Teak`, `Warm Walnut`, `Belgian Velvet Sapphire Blue`
* **Bed Size & Storage**: `King`, `Queen`, `Hydraulic Storage Mechanism`
* **Customization**: Available for custom sizing at Nagda Showrooms (75 & 86 Jawahar Marg)

---

## 3. How to Run Locally

### Option 1: Live Interactive Admin UI (Zero Setup)
Open your browser at:
👉 **[http://localhost:3001/admin](http://localhost:3001/admin)**
Click the **"Product Intelligence (PIM)"** tab on the sidebar. You can:
* Inspect the multi-source Samsung 55" TV deduplication showcase
* Trigger extraction jobs
* Connect new supplier feeds
* Review and approve staged drafts
* Bulk publish directly to `/electronics` and `/furniture`

### Option 2: Standalone Python Runner
```bash
# 1. Install dependencies
cd pipeline
pip install -r requirements.txt

# 2. Run normalizer on sample distributor feeds
python runner.py

# 3. Run and sync directly to local Next.js storefront API
python runner.py --sync-api
```
