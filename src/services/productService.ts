import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { BRANDS } from "@/data/brands";
import {
  Product,
  Category,
  Brand,
  Department,
  ProductFilterParams,
  ProductEnquiry,
  CustomFurnitureRequest,
} from "@/types";

/**
 * SUHAG Product & Retail Service Layer
 * Prepared for Supabase integration while offering high-performance,
 * type-safe in-memory operations for current production catalog.
 */
class ProductService {
  async getProducts(filters?: ProductFilterParams): Promise<Product[]> {
    let result = [...PRODUCTS];

    if (!filters) return result;

    // Filter by Department
    if (filters.department) {
      result = result.filter((p) => p.department === filters.department);
    }

    // Filter by Category Slug
    if (filters.category) {
      result = result.filter(
        (p) => p.categorySlug.toLowerCase() === filters.category!.toLowerCase()
      );
    }

    // Filter by Room Type (Furniture only)
    if (filters.roomType) {
      result = result.filter(
        (p) => p.furnitureSpecs && p.furnitureSpecs.roomType === filters.roomType
      );
    }

    // Filter by Brand(s)
    if (filters.brand) {
      const brandList = Array.isArray(filters.brand)
        ? filters.brand.map((b) => b.toLowerCase())
        : [filters.brand.toLowerCase()];
      result = result.filter((p) =>
        brandList.some((b) => p.brand.toLowerCase() === b)
      );
    }

    // Filter by Price range
    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.offerPrice >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.offerPrice <= filters.maxPrice!);
    }

    // Filter in-stock
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Search query within name, brand, model, category, highlights
    if (filters.searchQuery && filters.searchQuery.trim() !== "") {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "price-low":
          result.sort((a, b) => a.offerPrice - b.offerPrice);
          break;
        case "price-high":
          result.sort((a, b) => b.offerPrice - a.offerPrice);
          break;
        case "discount":
          result.sort((a, b) => b.discountPercentage - a.discountPercentage);
          break;
        case "rating":
          result.sort((a, b) => b.rating - a.rating);
          break;
        case "featured":
        default:
          result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
          break;
      }
    }

    return result;
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return PRODUCTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
  }

  async getFeaturedProducts(department?: Department): Promise<Product[]> {
    let prods = PRODUCTS.filter((p) => p.isFeatured);
    if (department) {
      prods = prods.filter((p) => p.department === department);
    }
    return prods;
  }

  async getTrendingProducts(department?: Department): Promise<Product[]> {
    let prods = PRODUCTS.filter((p) => p.isTrending || p.rating >= 4.8);
    if (department) {
      prods = prods.filter((p) => p.department === department);
    }
    return prods;
  }

  async getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
    return PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug ||
          (p.department === product.department && p.brand === product.brand))
    ).slice(0, limit);
  }

  async getCategories(department?: Department): Promise<Category[]> {
    if (department) {
      return CATEGORIES.filter((c) => c.department === department);
    }
    return CATEGORIES;
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return CATEGORIES.find(
      (c) => c.slug.toLowerCase() === slug.toLowerCase()
    );
  }

  async getBrands(department?: Department): Promise<Brand[]> {
    if (!department) return BRANDS;
    return BRANDS.filter(
      (b) => b.department === department || b.department === "both"
    );
  }

  async searchProducts(query: string, department?: Department): Promise<Product[]> {
    return this.getProducts({
      searchQuery: query,
      department,
      sortBy: "featured",
    });
  }

  /**
   * Submit Customer Product Enquiry
   * Ready for Supabase `enquiries` table insert
   */
  async submitProductEnquiry(
    enquiry: ProductEnquiry
  ): Promise<{ success: boolean; enquiryId: string; message: string }> {
    // Simulated persistence & logging. When Supabase is configured:
    // const { data, error } = await supabase.from('enquiries').insert([enquiry]);
    const enquiryId = `ENQ-${Date.now().toString(36).toUpperCase()}`;
    return {
      success: true,
      enquiryId,
      message: `Enquiry submitted successfully! Reference #${enquiryId}. Our SUHAG product specialist will call you shortly.`,
    };
  }

  /**
   * Submit Custom Furniture Tailoring Request
   * Ready for Supabase `custom_requests` table insert
   */
  async submitCustomFurnitureRequest(
    request: CustomFurnitureRequest
  ): Promise<{ success: boolean; requestId: string; message: string }> {
    const requestId = `CUS-${Date.now().toString(36).toUpperCase()}`;
    return {
      success: true,
      requestId,
      message: `Custom request submitted! Reference #${requestId}. Our master designer will connect for 3D layout & wood selection.`,
    };
  }
}

export const productService = new ProductService();
