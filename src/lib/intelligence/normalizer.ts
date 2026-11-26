import {
  RawScrapedItem,
  NormalizedProductDraft,
  SupplierOffer,
  DeduplicationStatus,
  ApprovalStatus,
} from './types';
import { Department, TechnicalSpecs, FurnitureSpecs } from '@/types';

// Regex dictionary for consumer electronics & home appliances model identifiers
const MODEL_PATTERNS = [
  /\b([A-Z]{2,3}[0-9]{2}[A-Z0-9]{4,10})\b/i, // Samsung/LG TV & Appliance patterns (e.g., UA55AUE60AKLXL, RT34T4513S8)
  /\b(KD-[0-9]{2}[A-Z0-9]{3,8}|XR-[0-9]{2}[A-Z0-9]{3,8})\b/i, // Sony Bravia TV patterns
  /\b([A-Z0-9]{3,6}-[A-Z0-9]{3,8})\b/i, // Generic hyphenated models (e.g. FTKM50-TV16)
  /\b(WW[0-9]{2}[A-Z0-9]{6,10}|WA[0-9]{2}[A-Z0-9]{6,10})\b/i, // Washing machine models
  /\b(GL-[A-Z0-9]{6,10})\b/i, // LG refrigerator models
  /\b(SH-[A-Z0-9-]+)\b/i, // SUHAG furniture & custom models
];

// Clean titles from noisy marketing buzzwords common on Indian e-commerce & distributor portals
export function cleanProductTitle(rawTitle: string): string {
  if (!rawTitle) return '';
  return rawTitle
    .replace(/\b(HOT DEAL|BEST PRICE|LIMITED TIME|OFFER|SALE|DIWALI SPECIAL|NEW LAUNCH|BUY NOW|FLAT \d+% OFF|FESTIVE)\b/gi, '')
    .replace(/[\[\(]?(Refurbished|Renewed|Open Box)[\]\)]?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[-\s|:,]+|[-\s|:,]+$/g, '')
    .trim();
}

// Extract canonical model number from text and specs
export function extractModelNumber(rawTitle: string, rawSpecs?: Record<string, any>): string {
  // 1. Check if model number is explicitly provided in raw specs
  if (rawSpecs) {
    for (const key of ['model', 'modelNumber', 'model_no', 'model_name', 'mpn', 'sku']) {
      const val = rawSpecs[key];
      if (val && typeof val === 'string' && val.trim().length >= 4) {
        return val.trim().toUpperCase();
      }
    }
  }

  // 2. Scan title with regex patterns
  for (const pattern of MODEL_PATTERNS) {
    const match = rawTitle.match(pattern);
    if (match && match[1]) {
      return match[1].toUpperCase();
    }
  }

  // 3. Fallback: synthesize consistent hash if no model could be parsed
  const cleaned = rawTitle.replace(/[^A-Za-z0-9]/g, '').slice(0, 10).toUpperCase();
  return cleaned ? `MOD-${cleaned}` : `MOD-${Date.now().toString(36).toUpperCase()}`;
}

// Detect brand from title if not explicitly set
export function detectBrand(rawTitle: string, explicitBrand?: string): string {
  if (explicitBrand && explicitBrand.trim() !== '') return explicitBrand.trim();

  const knownBrands = [
    'Samsung', 'Sony', 'LG', 'Daikin', 'Voltas', 'Whirlpool', 'Haier',
    'Bosch', 'Panasonic', 'Godrej', 'Philips', 'Bajaj', 'Havells',
    'IKEA', 'Pepperfry', 'Wakefit', 'Sleepwell', 'Nilkamal', 'SUHAG'
  ];

  for (const brand of knownBrands) {
    const regex = new RegExp(`\\b${brand}\\b`, 'i');
    if (regex.test(rawTitle)) {
      return brand;
    }
  }

  return 'SUHAG';
}

// Map fuzzy category names to SUHAG catalog categories
export function mapCategory(
  rawCategory: string = '',
  rawTitle: string = '',
  department: Department
): { categorySlug: string; categoryName: string } {
  const text = `${rawCategory} ${rawTitle}`.toLowerCase();

  if (department === 'electronics') {
    if (text.includes('tv') || text.includes('television') || text.includes('oled') || text.includes('qled')) {
      return { categorySlug: 'televisions', categoryName: 'Smart & OLED TVs' };
    }
    if (text.includes('fridge') || text.includes('refrigerator') || text.includes('frost free') || text.includes('double door')) {
      return { categorySlug: 'refrigerators', categoryName: 'Refrigerators' };
    }
    if (text.includes('washing') || text.includes('washer') || text.includes('dryer') || text.includes('front load') || text.includes('top load')) {
      return { categorySlug: 'washing-machines', categoryName: 'Washing Machines' };
    }
    if (text.includes('ac') || text.includes('air conditioner') || text.includes('inverter ac') || text.includes('split ac')) {
      return { categorySlug: 'air-conditioners', categoryName: 'Inverter Air Conditioners' };
    }
    if (text.includes('microwave') || text.includes('oven') || text.includes('otg')) {
      return { categorySlug: 'microwaves', categoryName: 'Microwave Ovens' };
    }
    return { categorySlug: 'home-appliances', categoryName: 'Home Appliances' };
  } else {
    // Furniture categories
    if (text.includes('sofa') || text.includes('couch') || text.includes('recliner') || text.includes('chesterfield')) {
      return { categorySlug: 'living-room', categoryName: 'Living Room & Sofas' };
    }
    if (text.includes('bed') || text.includes('mattress') || text.includes('wardrobe') || text.includes('headboard')) {
      return { categorySlug: 'bedroom', categoryName: 'Beds & Bedroom Sets' };
    }
    if (text.includes('dining') || text.includes('dining table') || text.includes('crockery')) {
      return { categorySlug: 'dining-room', categoryName: 'Solid Wood Dining Sets' };
    }
    if (text.includes('chair') || text.includes('desk') || text.includes('office') || text.includes('workstation')) {
      return { categorySlug: 'office', categoryName: 'Office & Work Desks' };
    }
    return { categorySlug: 'modular', categoryName: 'Custom & Modular Furniture' };
  }
}

// Extract Electronics Specific Attributes
export function extractElectronicsSpecs(rawTitle: string, rawSpecs: Record<string, any> = {}): TechnicalSpecs {
  const title = rawTitle.toLowerCase();
  const specs: TechnicalSpecs = {};

  // Screen size
  const screenMatch = title.match(/(\d{2,3})\s*(?:inch|"-|”|in\b)/i) || (rawSpecs.screenSize as string | undefined);
  if (typeof screenMatch === 'string') {
    specs.screenSize = screenMatch;
  } else if (screenMatch && screenMatch[1]) {
    specs.screenSize = `${screenMatch[1]} Inch`;
  }

  // Display technology
  if (title.includes('oled')) specs.displayTechnology = 'OLED';
  else if (title.includes('qled')) specs.displayTechnology = 'QLED';
  else if (title.includes('crystal 4k') || title.includes('crystal uhd')) specs.displayTechnology = 'Crystal 4K UHD';
  else if (title.includes('led')) specs.displayTechnology = 'LED IPS Panel';

  // Resolution
  if (title.includes('4k') || title.includes('uhd')) specs.resolution = '4K Ultra HD (3840 x 2160)';
  else if (title.includes('8k')) specs.resolution = '8K Ultra HD';
  else if (title.includes('full hd') || title.includes('1080p')) specs.resolution = 'Full HD (1920 x 1080)';

  // AC Capacity & Star Rating
  const acTonnage = title.match(/(\d(?:\.\d)?)\s*(?:ton|t\b)/i);
  if (acTonnage) specs.capacity = `${acTonnage[1]} Ton`;

  const starMatch = title.match(/(\d)\s*star/i);
  if (starMatch) specs.energyRating = `${starMatch[1]} Star BEE Inverter`;

  // Refrigerator capacity
  const fridgeCap = title.match(/(\d{3,4})\s*(?:litre|liter|l\b)/i);
  if (fridgeCap) specs.capacity = `${fridgeCap[1]} Litres`;

  // Inverter Compressor
  if (title.includes('inverter') || title.includes('dual inverter') || title.includes('ai ecobubble')) {
    specs.compressorType = 'Digital Inverter / Dual Inverter Technology';
  }

  // Warranty
  specs.warrantyPeriod = '1 Year Comprehensive + 10 Years Motor/Compressor Warranty';

  // Merge any explicit specs
  Object.keys(rawSpecs).forEach((k) => {
    if (rawSpecs[k] && typeof rawSpecs[k] === 'string') {
      specs[k] = rawSpecs[k];
    }
  });

  return specs;
}

// Extract Furniture Specific Attributes
export function extractFurnitureSpecs(rawTitle: string, rawSpecs: Record<string, any> = {}): FurnitureSpecs {
  const title = rawTitle.toLowerCase();

  // Wood / Material
  let primaryMaterial = 'Solid Teak Wood (Sagwan)';
  let woodType = 'Grade-A Seasoned Teak';
  if (title.includes('sheesham') || title.includes('rosewood')) {
    primaryMaterial = 'Solid Sheesham Wood (Indian Rosewood)';
    woodType = 'Solid Sheesham';
  } else if (title.includes('engineered') || title.includes('mdf') || title.includes('hdf')) {
    primaryMaterial = 'High Density Moisture Resistant (HDMR) Engineered Wood';
    woodType = 'Engineered Wood';
  } else if (title.includes('velvet') || title.includes('chesterfield')) {
    primaryMaterial = 'Solid Sal Wood Frame with Belgian Velvet';
    woodType = 'Kiln-Dried Hardwood';
  }

  // Color / Finish
  let finish = 'Natural Honey Oak Polish';
  let color = 'Warm Walnut';
  if (title.includes('walnut')) {
    finish = 'Matte Polyurethane Walnut Finish';
    color = 'Dark Walnut';
  } else if (title.includes('teak')) {
    finish = 'Gloss Natural Teak Polish';
    color = 'Golden Teak';
  } else if (title.includes('blue') || title.includes('sapphire')) {
    color = 'Sapphire Blue';
    finish = 'Soft-Touch Matte Velvet';
  }

  // Bed Size
  let bedSize: 'King' | 'Queen' | 'Single' | 'Custom' | undefined;
  if (title.includes('king')) bedSize = 'King';
  else if (title.includes('queen')) bedSize = 'Queen';
  else if (title.includes('single')) bedSize = 'Single';

  return {
    roomType: 'living-room',
    dimensions: {
      length: Number(rawSpecs.length) || 78,
      width: Number(rawSpecs.width) || 36,
      height: Number(rawSpecs.height) || 32,
      unit: 'inches',
      displayString: rawSpecs.dimensionsDisplay || '78" L x 36" W x 32" H',
    },
    primaryMaterial,
    secondaryMaterial: rawSpecs.secondaryMaterial || 'High-Resilience 40D Foam',
    finish,
    color,
    bedSize,
    storageIncluded: title.includes('storage') || title.includes('hydraulic'),
    assemblyRequired: !title.includes('pre-assembled'),
    warrantyPeriod: '5 Years Structural Warranty & Termite Protection',
    customizationAvailable: true,
    careInstructions: 'Clean with a soft dry cloth. Avoid direct prolonged exposure to extreme moisture.',
  };
}

// Generate standardized SUHAG Master SKU
export function generateSuhagSku(department: Department, brand: string, modelNumber: string): string {
  const deptCode = department === 'electronics' ? 'EL' : 'FN';
  const brandCode = brand.slice(0, 3).toUpperCase();
  const cleanModel = modelNumber.replace(/[^A-Z0-9]/gi, '').slice(0, 6).toUpperCase();
  return `SH-${deptCode}-${brandCode}-${cleanModel}`;
}

// Smart Normalization & Deduplication Pipeline
export function normalizeAndDeduplicate(
  rawItems: RawScrapedItem[],
  existingDrafts: NormalizedProductDraft[] = []
): NormalizedProductDraft[] {
  const draftsMap = new Map<string, NormalizedProductDraft>();

  // Load existing drafts into map indexed by modelNumber
  existingDrafts.forEach((d) => {
    draftsMap.set(d.modelNumber.toUpperCase(), { ...d });
  });

  for (const raw of rawItems) {
    const department: Department =
      raw.rawCategory?.toLowerCase().includes('furniture') ||
      raw.rawTitle.toLowerCase().includes('sofa') ||
      raw.rawTitle.toLowerCase().includes('bed') ||
      raw.rawTitle.toLowerCase().includes('dining')
        ? 'furniture'
        : 'electronics';

    const brand = detectBrand(raw.rawTitle, raw.rawBrand);
    const modelNumber = extractModelNumber(raw.rawTitle, raw.rawSpecs);
    const cleanedTitle = cleanProductTitle(raw.rawTitle);
    const { categorySlug, categoryName } = mapCategory(raw.rawCategory, raw.rawTitle, department);

    const supplierOffer: SupplierOffer = {
      sourceId: raw.sourceId,
      sourceName: raw.sourceName,
      sourceSku: raw.sourceSku || raw.id,
      supplierPrice: raw.rawPrice,
      supplierMrp: raw.rawMrp || Math.round(raw.rawPrice * 1.25),
      inStock: true,
      shippingDays: 1,
      sourceUrl: raw.url,
      lastUpdated: raw.scrapedAt,
    };

    const key = modelNumber.toUpperCase();

    if (draftsMap.has(key)) {
      // DUPLICATE DETECTED WITH MATCHING MODEL NUMBER!
      const existing = draftsMap.get(key)!;

      // Check if this supplier is already recorded
      const alreadyHasSource = existing.sources.some(s => s.sourceId === raw.sourceId);
      if (!alreadyHasSource) {
        existing.sources.push(supplierOffer);
      }

      // Update lowest supplier price and suggested retail offer
      const allPrices = existing.sources.map(s => s.supplierPrice);
      existing.lowestSupplierPrice = Math.min(...allPrices);
      
      // SUHAG retail strategy: 8-12% markup on lowest distributor price, well below MRP
      existing.suggestedOfferPrice = Math.round(existing.lowestSupplierPrice * 1.10);
      existing.calculatedMarginPercent = Math.round(
        ((existing.suggestedOfferPrice - existing.lowestSupplierPrice) / existing.suggestedOfferPrice) * 100
      );
      existing.matchedSourcesCount = existing.sources.length;
      existing.deduplicationStatus = 'model_verified';
      existing.aiConfidenceScore = Math.min(99, existing.aiConfidenceScore + 8);
      existing.normalizationNotes.push(
        `Merged supplier price from "${raw.sourceName}" (₹${raw.rawPrice.toLocaleString('en-IN')}). Model matched: ${modelNumber}`
      );

      // Merge any better images
      if (raw.rawImages && raw.rawImages.length > 0) {
        raw.rawImages.forEach(img => {
          if (!existing.images.includes(img)) existing.images.push(img);
        });
      }
    } else {
      // NEW PRODUCT DRAFT
      const lowestSupplierPrice = raw.rawPrice;
      const mrp = raw.rawMrp || Math.round(lowestSupplierPrice * 1.25);
      const suggestedOfferPrice = Math.round(lowestSupplierPrice * 1.10);
      const calculatedMarginPercent = Math.round(
        ((suggestedOfferPrice - lowestSupplierPrice) / suggestedOfferPrice) * 100
      );

      const draft: NormalizedProductDraft = {
        id: `draft-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 5)}`,
        suhagSku: generateSuhagSku(department, brand, modelNumber),
        department,
        categorySlug,
        categoryName,
        standardizedTitle: `${brand} ${cleanedTitle}`,
        brand,
        modelNumber,
        mrp,
        lowestSupplierPrice,
        suggestedOfferPrice,
        calculatedMarginPercent,
        shortDescription: `Official ${brand} ${categoryName} available at SUHAG Electronics & Furniture, Nagda. Best retail deal with 100% genuine warranty and free local delivery.`,
        highlights: [
          '100% Genuine Brand Sourced Item',
          'Free Nagda Doorstep Delivery & Setup',
          'Official Manufacturer Warranty',
          'Direct Showroom Demo Available at 75 Jawahar Marg',
        ],
        images: raw.rawImages.length > 0
          ? raw.rawImages
          : ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80'],
        matchedSourcesCount: 1,
        sources: [supplierOffer],
        deduplicationStatus: 'single_source',
        approvalStatus: 'staged',
        aiConfidenceScore: 92,
        normalizationNotes: [
          `Normalized from source: ${raw.sourceName}. Model extracted: ${modelNumber}`,
        ],
        createdAt: new Date().toISOString(),
      };

      if (department === 'electronics') {
        draft.electronicsSpecs = extractElectronicsSpecs(raw.rawTitle, raw.rawSpecs);
      } else {
        draft.furnitureSpecs = extractFurnitureSpecs(raw.rawTitle, raw.rawSpecs);
      }

      draftsMap.set(key, draft);
    }
  }

  return Array.from(draftsMap.values());
}
