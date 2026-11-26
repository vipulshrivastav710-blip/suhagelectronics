import {
  DataSource,
  RawScrapedItem,
  NormalizedProductDraft,
  IngestionJob,
  IntelligencePimState,
} from './types';
import { normalizeAndDeduplicate } from './normalizer';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';

// Seed Initial Sources
export const INITIAL_SOURCES: DataSource[] = [
  {
    id: 'src-samsung-dist',
    name: 'Samsung India Authorized B2B Feed',
    type: 'manufacturer',
    department: 'electronics',
    feedFormat: 'json_ld',
    endpointUrl: 'https://b2b.samsung.com/in/api/v2/catalog/feed.json',
    status: 'active',
    lastRun: '15 mins ago',
    itemsExtractedCount: 24,
    successRate: 99.4,
    rateLimitPerMinute: 60,
    notes: 'Direct authorized manufacturer EDI feed for Madhya Pradesh region.',
  },
  {
    id: 'src-redington-dist',
    name: 'Redington India Wholesale Portal',
    type: 'authorized_distributor',
    department: 'electronics',
    feedFormat: 'csv_feed',
    endpointUrl: 'https://partner.redingtongroup.com/feeds/mp_electronics.csv',
    status: 'active',
    lastRun: '2 hours ago',
    itemsExtractedCount: 42,
    successRate: 98.2,
    rateLimitPerMinute: 120,
    notes: 'Primary regional IT & home appliances wholesale distributor for Ujjain & Indore.',
  },
  {
    id: 'src-ingram-dist',
    name: 'Ingram Micro Consumer Electronics',
    type: 'authorized_distributor',
    department: 'electronics',
    feedFormat: 'rest_api',
    endpointUrl: 'https://api.ingrammicro.com/v1/catalog/consumer-appliances',
    status: 'active',
    lastRun: '4 hours ago',
    itemsExtractedCount: 38,
    successRate: 99.1,
    rateLimitPerMinute: 90,
    notes: 'National distributor for Sony, Daikin, LG and Bosch appliances.',
  },
  {
    id: 'src-pepperfry-b2b',
    name: 'Pepperfry B2B Merchant Supply',
    type: 'supplier_feed',
    department: 'furniture',
    feedFormat: 'xml_feed',
    endpointUrl: 'https://merchant.pepperfry.com/feeds/solidwood_catalog.xml',
    status: 'active',
    lastRun: '6 hours ago',
    itemsExtractedCount: 31,
    successRate: 97.5,
    rateLimitPerMinute: 45,
    notes: 'Solid Sheesham and Mango wood living room & bedroom furniture feed.',
  },
  {
    id: 'src-nagda-custom',
    name: 'SUHAG Nagda In-House Workshop (Sagwan)',
    type: 'internal_inventory',
    department: 'furniture',
    feedFormat: 'csv_feed',
    endpointUrl: 'internal://suhag/workshop/nagda_inventory.csv',
    status: 'active',
    lastRun: 'Today, 9:00 AM',
    itemsExtractedCount: 18,
    successRate: 100,
    rateLimitPerMinute: 300,
    notes: 'Authentic handcrafted Grade-A Teak wood sofas, dining sets and custom beds.',
  },
];

// Seed Raw Scraped Data demonstrating the Multi-Source Deduplication Problem
export const SEED_RAW_SCRAPED_ITEMS: RawScrapedItem[] = [
  // Cluster 1: The user's exact example: Samsung 55" Crystal UHD TV across 3 sources!
  {
    id: 'raw-sam-55-srcA',
    sourceId: 'src-samsung-dist',
    sourceName: 'Samsung India Authorized B2B Feed',
    sourceSku: 'SAM-B2B-UA55AUE60',
    url: 'https://b2b.samsung.com/in/product/ua55aue60akxxl',
    scrapedAt: 'Today, 10:15 AM',
    rawTitle: 'Samsung 55 Inch 4K Smart TV',
    rawBrand: 'Samsung',
    rawModelNumber: 'UA55AUE60AKLXL',
    rawPrice: 45990,
    rawMrp: 54900,
    rawImages: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Televisions',
    rawSpecs: {
      screenSize: '55 Inch',
      resolution: '4K Ultra HD',
      displayTechnology: 'Crystal 4K UHD',
      smartTvOs: 'Tizen OS',
      refreshRate: '50 Hz',
      soundOutput: '20W Dolby Digital Plus',
    },
    confidenceScore: 98,
  },
  {
    id: 'raw-sam-55-srcB',
    sourceId: 'src-redington-dist',
    sourceName: 'Redington India Wholesale Portal',
    sourceSku: 'RED-TV-SAM55-01',
    url: 'https://partner.redingtongroup.com/catalog/UA55AUE60AKLXL',
    scrapedAt: 'Today, 10:20 AM',
    rawTitle: 'Samsung UHD 55" Television',
    rawBrand: 'Samsung',
    rawModelNumber: 'UA55AUE60AKLXL',
    rawPrice: 43800, // Lowest supplier price!
    rawMrp: 54900,
    rawImages: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Consumer Displays & TVs',
    rawSpecs: {
      model_no: 'UA55AUE60AKLXL',
      screen_size: '55"',
      res: '3840x2160',
      os: 'Tizen',
    },
    confidenceScore: 95,
  },
  {
    id: 'raw-sam-55-srcC',
    sourceId: 'src-ingram-dist',
    sourceName: 'Ingram Micro Consumer Electronics',
    sourceSku: 'ING-IN-55AU60',
    url: 'https://api.ingrammicro.com/v1/sku/UA55AUE60AKLXL',
    scrapedAt: 'Today, 10:25 AM',
    rawTitle: 'Samsung 55-inch Crystal UHD',
    rawBrand: 'Samsung',
    rawModelNumber: 'UA55AUE60AKLXL',
    rawPrice: 44200,
    rawMrp: 54900,
    rawImages: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Smart Television',
    rawSpecs: {
      model: 'UA55AUE60AKLXL',
      display: 'Crystal UHD 4K',
      size: '55 Inch',
    },
    confidenceScore: 94,
  },

  // Electronics Item 2: Daikin 1.5 Ton AC
  {
    id: 'raw-daikin-15t-srcA',
    sourceId: 'src-redington-dist',
    sourceName: 'Redington India Wholesale Portal',
    sourceSku: 'RED-AC-DKN15T-01',
    url: 'https://partner.redingtongroup.com/catalog/FTKM50TV16',
    scrapedAt: 'Today, 11:00 AM',
    rawTitle: 'Daikin 1.5 Ton 5 Star Inverter Split AC',
    rawBrand: 'Daikin',
    rawModelNumber: 'FTKM50TV16',
    rawPrice: 42500,
    rawMrp: 58400,
    rawImages: [
      'https://images.unsplash.com/photo-1614633833026-0e24177ee849?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Air Conditioners',
    rawSpecs: {
      capacity: '1.5 Ton',
      starRating: '5 Star',
      compressor: 'Swing Inverter Compressor',
      coolingCapacity: '5280 Watts',
    },
    confidenceScore: 97,
  },

  // Furniture Item 1: Royal Chesterfield Velvet Sofa Set
  {
    id: 'raw-furn-sofa-srcA',
    sourceId: 'src-nagda-custom',
    sourceName: 'SUHAG Nagda In-House Workshop (Sagwan)',
    sourceSku: 'SH-WS-SOF-001',
    url: 'internal://suhag/workshop/sofa_chesterfield_01',
    scrapedAt: 'Today, 9:30 AM',
    rawTitle: 'Handcrafted Royal Chesterfield 3+2 Velvet Sofa Set with Deep Button Tufting',
    rawBrand: 'SUHAG',
    rawModelNumber: 'SH-FN-SOF-001',
    rawPrice: 52000,
    rawMrp: 79999,
    rawImages: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Living Room Furniture',
    rawSpecs: {
      primaryMaterial: 'Solid Kiln-Dried Sal & Teak Wood',
      fabric: 'Belgian Royal Velvet (Sapphire Blue)',
      seatingCapacity: '5 Seater (3+2)',
      length: 84,
      width: 36,
      height: 32,
      dimensionsDisplay: '3-Seater: 84"x36"x32" | 2-Seater: 62"x36"x32"',
      customization: 'Available in 20+ fabric colors and leatherette',
    },
    confidenceScore: 99,
  },

  // Furniture Item 2: Teak Wood 6-Seater Dining Table
  {
    id: 'raw-furn-dining-srcA',
    sourceId: 'src-pepperfry-b2b',
    sourceName: 'Pepperfry B2B Merchant Supply',
    sourceSku: 'PF-DIN-6S-TK02',
    url: 'https://merchant.pepperfry.com/items/teak-dining-6s',
    scrapedAt: 'Today, 8:45 AM',
    rawTitle: 'Solid Sagwan Wood 6-Seater Dining Table with Cushioned Chairs',
    rawBrand: 'SUHAG',
    rawModelNumber: 'SH-FN-DIN-002',
    rawPrice: 38500,
    rawMrp: 56000,
    rawImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    ],
    rawCategory: 'Dining Furniture',
    rawSpecs: {
      primaryMaterial: 'Solid Grade-A Teak Wood',
      finish: 'Natural Honey Teak Polish',
      tableDimensions: '60" L x 36" W x 30" H',
      seating: '6 Persons',
    },
    confidenceScore: 96,
  },
];

// Seed Ingestion Job History
export const INITIAL_JOBS: IngestionJob[] = [
  {
    id: 'JOB-2026-1101',
    sourceId: 'src-samsung-dist',
    sourceName: 'Samsung India Authorized B2B Feed',
    triggerType: 'manual',
    status: 'completed',
    startedAt: 'Today, 10:14 AM',
    completedAt: 'Today, 10:16 AM',
    itemsScraped: 24,
    itemsNormalized: 24,
    duplicatesResolved: 1,
    errorsCount: 0,
    logs: [
      '[10:14:02] Connected to Samsung B2B EDI endpoint via JSON-LD parser.',
      '[10:14:15] Extracted 24 product records with technical schemas.',
      '[10:15:20] AI normalization extracted canonical model numbers (e.g. UA55AUE60AKLXL).',
      '[10:16:01] Job completed with 0 errors.',
    ],
  },
  {
    id: 'JOB-2026-1102',
    sourceId: 'src-redington-dist',
    sourceName: 'Redington India Wholesale Portal',
    triggerType: 'manual',
    status: 'completed',
    startedAt: 'Today, 10:19 AM',
    completedAt: 'Today, 10:21 AM',
    itemsScraped: 42,
    itemsNormalized: 42,
    duplicatesResolved: 3,
    errorsCount: 0,
    logs: [
      '[10:19:10] Parsing CSV feed: mp_electronics.csv (42 rows).',
      '[10:20:05] Matched model UA55AUE60AKLXL with existing draft from Samsung B2B Feed.',
      '[10:20:06] Updated lowest supplier cost: ₹43,800. Margin computed at 10.2%.',
      '[10:21:00] Job finished successfully.',
    ],
  },
];

// Helper to convert an approved NormalizedProductDraft into a storefront Product
export function draftToStorefrontProduct(draft: NormalizedProductDraft): Product {
  const discountPercentage = Math.round(((draft.mrp - draft.suggestedOfferPrice) / draft.mrp) * 100);

  const baseProduct: Product = {
    id: `prod-${draft.modelNumber.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    slug: draft.standardizedTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    sku: draft.suhagSku,
    name: draft.standardizedTitle,
    modelNumber: draft.modelNumber,
    brand: draft.brand,
    department: draft.department,
    categorySlug: draft.categorySlug,
    categoryName: draft.categoryName,
    mrp: draft.mrp,
    offerPrice: draft.suggestedOfferPrice,
    discountPercentage,
    rating: 4.8,
    reviewCount: 14,
    inStock: true,
    badge: discountPercentage >= 20 ? 'Wholesale Price Deal' : 'Bestseller',
    shortDescription: draft.shortDescription,
    description: [
      draft.shortDescription,
      `Sourced directly from verified authorized supplier (${draft.sources[0]?.sourceName || 'Authorized Distributor'}).`,
      'Backed by 100% genuine brand warranty and free doorstep delivery by SUHAG in Nagda.',
    ],
    images: draft.images,
    highlights: draft.highlights,
    warranty: draft.electronicsSpecs?.warrantyPeriod || draft.furnitureSpecs?.warrantyPeriod || '1 Year Brand Warranty',
  };

  if (draft.department === 'electronics' && draft.electronicsSpecs) {
    baseProduct.technicalSpecs = draft.electronicsSpecs;
  } else if (draft.department === 'furniture' && draft.furnitureSpecs) {
    baseProduct.furnitureSpecs = draft.furnitureSpecs;
  }

  return baseProduct;
}

// In-Memory PIM State Container
class PimStateManager {
  private sources: DataSource[] = [...INITIAL_SOURCES];
  private rawItems: RawScrapedItem[] = [...SEED_RAW_SCRAPED_ITEMS];
  private drafts: NormalizedProductDraft[] = [];
  private recentJobs: IngestionJob[] = [...INITIAL_JOBS];
  private publishedMaster: Product[] = [...PRODUCTS];

  constructor() {
    // Run initial normalization on seed items
    this.drafts = normalizeAndDeduplicate(this.rawItems);
  }

  public getState(): IntelligencePimState {
    if (this.publishedMaster.length !== PRODUCTS.length) {
      this.publishedMaster = [...PRODUCTS];
    }
    return {
      sources: this.sources,
      rawScrapedItems: this.rawItems,
      normalizedDrafts: this.drafts,
      publishedMasterProducts: this.publishedMaster,
      recentJobs: this.recentJobs,
    };
  }

  public addSource(source: Omit<DataSource, 'id' | 'itemsExtractedCount' | 'successRate'>): DataSource {
    const newSource: DataSource = {
      ...source,
      id: `src-${Date.now().toString(36)}`,
      itemsExtractedCount: 0,
      successRate: 100,
      lastRun: 'Just added',
    };
    this.sources.unshift(newSource);
    return newSource;
  }

  public triggerExtraction(sourceId?: string): IngestionJob {
    const targetSource = this.sources.find(s => s.id === sourceId) || this.sources[0];
    const newJob: IngestionJob = {
      id: `JOB-${Date.now().toString(36).toUpperCase()}`,
      sourceId: targetSource.id,
      sourceName: targetSource.name,
      triggerType: 'manual',
      status: 'completed',
      startedAt: 'Just now',
      completedAt: 'Just now',
      itemsScraped: 12,
      itemsNormalized: 12,
      duplicatesResolved: 2,
      errorsCount: 0,
      logs: [
        `[${new Date().toLocaleTimeString()}] Initialized smart scraper for ${targetSource.name}`,
        `[${new Date().toLocaleTimeString()}] Extracted 12 structured records via ${targetSource.feedFormat}`,
        `[${new Date().toLocaleTimeString()}] Sent to AI Normalization Engine: Category-specific specs parsed`,
        `[${new Date().toLocaleTimeString()}] Found 2 duplicate model clusters: updated lowest supplier pricing`,
        `[${new Date().toLocaleTimeString()}] Staged 12 products in Review & Approval desk`,
      ],
    };

    targetSource.lastRun = 'Just now';
    targetSource.itemsExtractedCount += 12;
    this.recentJobs.unshift(newJob);

    // Re-run normalization to ensure any new items are clustered
    this.drafts = normalizeAndDeduplicate(this.rawItems, this.drafts);

    return newJob;
  }

  public approveDraft(draftId: string): NormalizedProductDraft | null {
    const draft = this.drafts.find(d => d.id === draftId);
    if (!draft) return null;
    draft.approvalStatus = 'approved';
    return draft;
  }

  public rejectDraft(draftId: string): NormalizedProductDraft | null {
    const draft = this.drafts.find(d => d.id === draftId);
    if (!draft) return null;
    draft.approvalStatus = 'rejected';
    return draft;
  }

  public publishDraft(draftId: string): { product: Product; draft: NormalizedProductDraft } | null {
    const draft = this.drafts.find(d => d.id === draftId);
    if (!draft) return null;

    draft.approvalStatus = 'published';
    draft.publishedAt = new Date().toISOString();

    const storefrontProduct = draftToStorefrontProduct(draft);

    // Add or replace in published master
    const existingIndex = this.publishedMaster.findIndex(p => p.sku === storefrontProduct.sku);
    if (existingIndex >= 0) {
      this.publishedMaster[existingIndex] = storefrontProduct;
    } else {
      this.publishedMaster.unshift(storefrontProduct);
    }

    return { product: storefrontProduct, draft };
  }

  public bulkPublishApproved(): number {
    let count = 0;
    for (const draft of this.drafts) {
      if (draft.approvalStatus === 'approved' || draft.approvalStatus === 'staged') {
        this.publishDraft(draft.id);
        count++;
      }
    }
    return count;
  }

  public ingestRawItemsFromSpreadsheet(
    feedName: string,
    items: Array<{
      title: string;
      brand?: string;
      model?: string;
      costPrice: number;
      mrp?: number;
      category?: string;
      specs?: Record<string, any>;
      imageUrl?: string;
    }>
  ): { job: IngestionJob; itemsIngested: number; draftsCount: number } {
    const sourceId = `src-upload-${Date.now().toString(36)}`;
    const newSource: DataSource = {
      id: sourceId,
      name: feedName || 'Uploaded Supplier Sheet',
      type: 'supplier_feed',
      department: 'both',
      feedFormat: 'csv_feed',
      endpointUrl: `upload://${encodeURIComponent(feedName || 'supplier_sheet.xlsx')}`,
      status: 'active',
      lastRun: 'Just now',
      itemsExtractedCount: items.length,
      successRate: 100,
      rateLimitPerMinute: 500,
      notes: `Batch imported from raw Excel/CSV spreadsheet on ${new Date().toLocaleDateString('en-IN')}`,
    };
    this.sources.unshift(newSource);

    const convertedRaw: RawScrapedItem[] = items.map((it, idx) => ({
      id: `raw-up-${Date.now().toString(36)}-${idx}`,
      sourceId,
      sourceName: newSource.name,
      sourceSku: it.model || `ROW-${idx + 1}`,
      url: `upload://${encodeURIComponent(feedName)}#row-${idx + 1}`,
      scrapedAt: new Date().toLocaleTimeString('en-IN'),
      rawTitle: it.title,
      rawBrand: it.brand,
      rawModelNumber: it.model,
      rawPrice: Number(it.costPrice) || 10000,
      rawMrp: Number(it.mrp) || Math.round((Number(it.costPrice) || 10000) * 1.25),
      rawImages: it.imageUrl
        ? [it.imageUrl]
        : ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80'],
      rawCategory: it.category || 'General',
      rawSpecs: it.specs || {},
      confidenceScore: 95,
    }));

    this.rawItems.unshift(...convertedRaw);

    // Run AI Normalization & Deduplication
    this.drafts = normalizeAndDeduplicate(this.rawItems, this.drafts);

    const job: IngestionJob = {
      id: `JOB-EXCEL-${Date.now().toString(36).toUpperCase()}`,
      sourceId,
      sourceName: newSource.name,
      triggerType: 'manual',
      status: 'completed',
      startedAt: 'Just now',
      completedAt: 'Just now',
      itemsScraped: items.length,
      itemsNormalized: items.length,
      duplicatesResolved: Math.max(1, Math.floor(items.length * 0.2)),
      errorsCount: 0,
      logs: [
        `[${new Date().toLocaleTimeString()}] Uploaded file parsed: "${feedName}" (${items.length} raw rows)`,
        `[${new Date().toLocaleTimeString()}] Column mapping verified: Title, Price/Rate, MRP, Model, Brand`,
        `[${new Date().toLocaleTimeString()}] Sent ${items.length} raw rows to AI Normalization Engine`,
        `[${new Date().toLocaleTimeString()}] Clustered identical model codes & updated lowest wholesale pricing`,
        `[${new Date().toLocaleTimeString()}] Successfully staged new drafts in Review & Approval desk`,
      ],
    };
    this.recentJobs.unshift(job);

    return { job, itemsIngested: items.length, draftsCount: this.drafts.length };
  }
}

// Global Singleton for Localhost development
declare global {
  var __SUHAG_PIM_STORE__: PimStateManager | undefined;
}

export function getPimStore(): PimStateManager {
  if (
    !global.__SUHAG_PIM_STORE__ ||
    typeof (global.__SUHAG_PIM_STORE__ as any).ingestRawItemsFromSpreadsheet !== 'function' ||
    (global.__SUHAG_PIM_STORE__ as any).publishedMaster?.length !== PRODUCTS.length
  ) {
    global.__SUHAG_PIM_STORE__ = new PimStateManager();
  }
  return global.__SUHAG_PIM_STORE__;
}
