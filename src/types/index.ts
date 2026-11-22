export type Department = 'electronics' | 'furniture';

export type FurnitureRoomType = 'living-room' | 'bedroom' | 'dining-room' | 'office' | 'modular';

export interface Category {
  id: string;
  slug: string;
  name: string;
  department: Department;
  description: string;
  image: string;
  iconName: string;
  itemCount?: number;
  featured?: boolean;
  roomType?: FurnitureRoomType;
  popularBrands?: string[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoText: string;
  department: Department | 'both';
  tagline?: string;
  featured?: boolean;
}

export interface TechnicalSpecs {
  screenSize?: string;
  displayTechnology?: string;
  resolution?: string;
  refreshRate?: string;
  smartTvOs?: string;
  soundOutput?: string;
  ports?: string;
  energyRating?: string;
  capacity?: string;
  coolingTechnology?: string;
  compressorType?: string;
  washPrograms?: string;
  motorSpeed?: string;
  processor?: string;
  ram?: string;
  storage?: string;
  batteryLife?: string;
  powerConsumption?: string;
  connectivity?: string;
  dimensions?: string;
  weight?: string;
  color?: string;
  warrantyPeriod?: string;
  [key: string]: string | undefined;
}

export interface FurnitureSpecs {
  roomType: FurnitureRoomType;
  dimensions: {
    length: number;
    width: number;
    height: number;
    unit: 'inches' | 'cm' | 'mm';
    displayString?: string;
  };
  primaryMaterial: string;
  secondaryMaterial?: string;
  upholsteryMaterial?: string;
  finish: string;
  color: string;
  seatingCapacity?: string;
  bedSize?: 'King' | 'Queen' | 'Single' | 'Custom';
  storageIncluded?: boolean;
  storageType?: string;
  assemblyRequired: boolean;
  warrantyPeriod: string;
  customizationAvailable: boolean;
  careInstructions?: string;
  [key: string]: any;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  modelNumber: string;
  brand: string;
  department: Department;
  categorySlug: string;
  categoryName: string;
  mrp: number;
  offerPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isSpecialDeal?: boolean;
  badge?: string; // e.g., 'Best Seller', 'Festive Offer', 'Editor\'s Choice', 'Customizable'
  shortDescription: string;
  description: string[];
  images: string[];
  highlights: string[];
  warranty: string;
  technicalSpecs?: TechnicalSpecs;
  furnitureSpecs?: FurnitureSpecs;
  deliveryTimeDays?: number;
  freeDelivery?: boolean;
  installationAvailable?: boolean;
  customizationNotes?: string;
}

export interface ProductFilterParams {
  department?: Department;
  category?: string;
  brand?: string | string[];
  roomType?: FurnitureRoomType;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'featured' | 'price-low' | 'price-high' | 'discount' | 'rating' | 'newest';
  searchQuery?: string;
}

export interface ProductEnquiry {
  id?: string;
  productId: string;
  productName: string;
  productSku: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  message?: string;
  preferredContact: 'whatsapp' | 'phone' | 'email';
  createdAt?: string;
}

export interface CustomFurnitureRequest {
  id?: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  roomType: FurnitureRoomType;
  furnitureType: string;
  approxDimensions?: string;
  materialPreference?: string;
  budgetRange?: string;
  notes?: string;
  referenceImageNotes?: string;
  createdAt?: string;
}

export interface HeroBanner {
  id: string;
  tagline: string;
  title: string;
  highlight: string;
  subtitle: string;
  department: Department | 'all';
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  imageUrl: string;
  badgeText?: string;
}
