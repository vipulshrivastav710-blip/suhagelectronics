import { Department, TechnicalSpecs, FurnitureSpecs, Product } from '@/types';

export type SourceType =
  | 'manufacturer'
  | 'authorized_distributor'
  | 'supplier_feed'
  | 'b2b_portal'
  | 'internal_inventory';

export type FeedFormat =
  | 'html_playwright'
  | 'json_ld'
  | 'csv_feed'
  | 'xml_feed'
  | 'rest_api';

export interface DataSource {
  id: string;
  name: string;
  type: SourceType;
  department: Department | 'both';
  feedFormat: FeedFormat;
  endpointUrl: string;
  status: 'active' | 'paused' | 'error';
  lastRun?: string;
  itemsExtractedCount: number;
  successRate: number; // e.g., 98%
  rateLimitPerMinute: number;
  notes?: string;
}

export interface RawScrapedItem {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceSku?: string;
  url: string;
  scrapedAt: string;
  rawTitle: string;
  rawBrand?: string;
  rawModelNumber?: string;
  rawPrice: number;
  rawMrp: number;
  rawImages: string[];
  rawDescription?: string;
  rawCategory?: string;
  rawSpecs: Record<string, string | number | boolean>;
  confidenceScore: number;
}

export interface SupplierOffer {
  sourceId: string;
  sourceName: string;
  sourceSku: string;
  supplierPrice: number;
  supplierMrp: number;
  inStock: boolean;
  stockQuantity?: number;
  shippingDays: number;
  sourceUrl: string;
  lastUpdated: string;
}

export type DeduplicationStatus =
  | 'single_source'
  | 'matched_cluster'
  | 'model_verified'
  | 'manual_review_needed';

export type ApprovalStatus =
  | 'staged'
  | 'needs_review'
  | 'approved'
  | 'rejected'
  | 'published';

export interface NormalizedProductDraft {
  id: string;
  suhagSku: string;
  department: Department;
  categorySlug: string;
  categoryName: string;
  standardizedTitle: string;
  brand: string;
  modelNumber: string;
  mrp: number;
  lowestSupplierPrice: number;
  suggestedOfferPrice: number;
  calculatedMarginPercent: number;
  shortDescription: string;
  highlights: string[];
  images: string[];
  
  // Category-specific attribute structures
  electronicsSpecs?: TechnicalSpecs;
  furnitureSpecs?: FurnitureSpecs;
  
  // Normalization & Deduplication metadata
  matchedSourcesCount: number;
  sources: SupplierOffer[];
  deduplicationStatus: DeduplicationStatus;
  approvalStatus: ApprovalStatus;
  aiConfidenceScore: number; // 0 - 100
  normalizationNotes: string[];
  createdAt: string;
  publishedAt?: string;
}

export interface IngestionJob {
  id: string;
  sourceId?: string;
  sourceName: string;
  triggerType: 'manual' | 'scheduled' | 'webhook';
  status: 'queued' | 'running' | 'completed' | 'failed';
  startedAt: string;
  completedAt?: string;
  itemsScraped: number;
  itemsNormalized: number;
  duplicatesResolved: number;
  errorsCount: number;
  logs: string[];
}

export interface IntelligencePimState {
  sources: DataSource[];
  rawScrapedItems: RawScrapedItem[];
  normalizedDrafts: NormalizedProductDraft[];
  publishedMasterProducts: Product[];
  recentJobs: IngestionJob[];
}
