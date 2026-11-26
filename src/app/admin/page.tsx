"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  Inbox,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Settings,
  ExternalLink,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  Eye,
  Trash2,
  Edit,
  Save,
  X,
  TrendingUp,
  Tag,
  Building2,
  ShieldCheck,
  Check,
  AlertCircle,
  Cpu,
  LogOut,
  Upload,
} from "lucide-react";
import ProductIntelligenceModule from "@/components/admin/ProductIntelligenceModule";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { BRANDS } from "@/data/brands";
import { HERO_BANNERS, PROMO_OFFERS } from "@/data/banners";
import { Product, ProductEnquiry, CustomFurnitureRequest, Department } from "@/types";
import { STORE_CONFIG, formatPrice, generateWhatsAppLink } from "@/lib/utils";

// Initial seed customer enquiries for realistic admin management
const INITIAL_ENQUIRIES: (ProductEnquiry & { status: "New" | "In Progress" | "Completed"; date: string })[] = [
  {
    id: "ENQ-101",
    productId: "prod-sony-bravia-xr-65",
    productName: "Sony Bravia XR 65-Inch 4K Ultra HD Smart OLED TV",
    productSku: "SH-EL-TV-001",
    customerName: "Vikas Verma",
    phone: "+91 98261 44550",
    email: "vikas.verma@gmail.com",
    city: "Nagda Jn.",
    message: "Interested in Diwali exchange offer and wall mounting timeline. Can I see a live demo at 75 Jawahar Marg?",
    preferredContact: "whatsapp",
    status: "New",
    date: "Today, 10:45 AM",
  },
  {
    id: "ENQ-102",
    productId: "prod-daikin-1-5t-5star-ac",
    productName: "Daikin 1.5 Ton 5-Star Triple Display Inverter Split AC",
    productSku: "SH-EL-AC-001",
    customerName: "Dr. Ananya Joshi",
    phone: "+91 97520 88210",
    email: "ananya.joshi@clinic.org",
    city: "Ujjain / Nagda",
    message: "Need 2 units with copper piping and outdoor brackets for clinic installation.",
    preferredContact: "phone",
    status: "In Progress",
    date: "Yesterday, 4:15 PM",
  },
  {
    id: "ENQ-103",
    productId: "prod-suhag-chesterfield-sofa",
    productName: "SUHAG Royal Chesterfield 3+2 Handcrafted Velvet Sofa Set",
    productSku: "SH-FN-SOF-001",
    customerName: "Gaurav Patidar",
    phone: "+91 94250 11990",
    email: "gaurav.p@rediffmail.com",
    city: "Ratlam",
    message: "Would like dark sapphire blue velvet fabric. Please confirm delivery charge to Ratlam.",
    preferredContact: "whatsapp",
    status: "Completed",
    date: "16 Nov 2026",
  },
];

// Initial seed custom furniture requests
const INITIAL_CUSTOM_REQUESTS: (CustomFurnitureRequest & { status: "Pending 3D Plan" | "Quote Sent" | "Order Confirmed"; date: string })[] = [
  {
    id: "CUS-201",
    customerName: "Ritu Kothari",
    phone: "+91 98270 55112",
    email: "ritu.kothari@yahoo.com",
    city: "Nagda",
    roomType: "living-room",
    furnitureType: "7-Seater Modular L-Shape Sectional + Teak Center Table",
    approxDimensions: "11ft x 8ft wall layout",
    materialPreference: "Burma Teak Wood",
    budgetRange: "₹1,00,000 – ₹2,00,000",
    notes: "Living room has large French windows. Prefer beige pet-friendly stain-resistant velvet fabric.",
    status: "Pending 3D Plan",
    date: "Today, 11:20 AM",
  },
  {
    id: "CUS-202",
    customerName: "Sanjay Raghuvanshi",
    phone: "+91 99770 33441",
    email: "sanjay.raghu@outlook.com",
    city: "Khachrod (near Nagda)",
    roomType: "bedroom",
    furnitureType: "Hydraulic King Bed with Fluted Wood Headboard & Side Tables",
    approxDimensions: "Standard 78x72 inch mattress size",
    materialPreference: "Solid Sheesham (Rosewood)",
    budgetRange: "₹50,000 – ₹1,00,000",
    notes: "Looking for maximum under-bed hydraulic storage and matching dark wenge polish.",
    status: "Quote Sent",
    date: "17 Nov 2026",
  },
];

type AdminTab =
  | "overview"
  | "products"
  | "intelligence"
  | "enquiries"
  | "custom-requests"
  | "categories"
  | "banners"
  | "settings";

export default function AdminConsolePage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [enquiriesList, setEnquiriesList] = useState(INITIAL_ENQUIRIES);
  const [customRequestsList, setCustomRequestsList] = useState(INITIAL_CUSTOM_REQUESTS);

  // Active Admin Profile from 2FA session
  const [adminProfile, setAdminProfile] = useState({
    name: STORE_CONFIG.proprietor,
    role: "Master Administrator",
    initials: "MP",
    badgeColor: "bg-red-600",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("suhag_admin_session");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) {
          setAdminProfile({
            name: parsed.user.name || STORE_CONFIG.proprietor,
            role: parsed.user.role || "Master Administrator",
            initials: parsed.user.initials || "MP",
            badgeColor: parsed.user.badgeColor || "bg-red-600",
          });
        }
      }
    } catch (e) {}
  }, []);

  // Products filtering state
  const [productSearch, setProductSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState<"all" | "electronics" | "furniture">("all");

  // Add/Edit Product Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    brand: "Samsung",
    department: "electronics" as Department,
    categorySlug: "televisions",
    categoryName: "Televisions",
    modelNumber: "",
    sku: "",
    mrp: 50000,
    offerPrice: 39990,
    badge: "Festive Offer",
    shortDescription: "",
    imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
    inStock: true,
  });

  // Filter products
  const filteredProducts = productsList.filter((p) => {
    const matchesDept = selectedDept === "all" || p.department === selectedDept;
    const matchesSearch =
      productSearch.trim() === "" ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase());
    return matchesDept && matchesSearch;
  });

  // Toggle in-stock status
  const handleToggleStock = (productId: string) => {
    setProductsList((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p))
    );
  };

  // Delete product
  const handleDeleteProduct = (productId: string) => {
    if (confirm("Are you sure you want to remove this product from the catalog?")) {
      setProductsList((prev) => prev.filter((p) => p.id !== productId));
    }
  };

  // Add or Edit Product Submit
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingProduct) {
      // Update existing
      setProductsList((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formData.name,
                brand: formData.brand,
                department: formData.department,
                categorySlug: formData.categorySlug,
                categoryName: formData.categoryName,
                modelNumber: formData.modelNumber,
                sku: formData.sku,
                mrp: Number(formData.mrp),
                offerPrice: Number(formData.offerPrice),
                discountPercentage: Math.round(((formData.mrp - formData.offerPrice) / formData.mrp) * 100),
                badge: formData.badge,
                shortDescription: formData.shortDescription,
                inStock: formData.inStock,
                images: [formData.imageUrl, ...p.images.slice(1)],
              }
            : p
        )
      );
    } else {
      // Add new
      const newProd: Product = {
        id: `prod-custom-${Date.now()}`,
        slug: formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        sku: formData.sku || `SH-NEW-${Date.now().toString(36).toUpperCase()}`,
        name: formData.name,
        modelNumber: formData.modelNumber || "SH-2026",
        brand: formData.brand,
        department: formData.department,
        categorySlug: formData.categorySlug,
        categoryName: formData.categoryName,
        mrp: Number(formData.mrp),
        offerPrice: Number(formData.offerPrice),
        discountPercentage: Math.round(((formData.mrp - formData.offerPrice) / formData.mrp) * 100),
        rating: 4.8,
        reviewCount: 12,
        inStock: formData.inStock,
        badge: formData.badge,
        shortDescription: formData.shortDescription || "Premium quality retail catalog item at SUHAG, Nagda.",
        description: [formData.shortDescription || "Product details available at SUHAG Showrooms."],
        images: [formData.imageUrl],
        highlights: ["100% Genuine Brand Warranty", "Free Doorstep Delivery in Nagda"],
        warranty: "Official Brand Warranty",
      };

      setProductsList([newProd, ...productsList]);
    }

    setIsAddModalOpen(false);
    setEditingProduct(null);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      brand: p.brand,
      department: p.department,
      categorySlug: p.categorySlug,
      categoryName: p.categoryName,
      modelNumber: p.modelNumber,
      sku: p.sku,
      mrp: p.mrp,
      offerPrice: p.offerPrice,
      badge: p.badge || "",
      shortDescription: p.shortDescription,
      imageUrl: p.images[0] || "",
      inStock: p.inStock,
    });
    setIsAddModalOpen(true);
  };

  const openNewModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      brand: "Samsung",
      department: "electronics",
      categorySlug: "televisions",
      categoryName: "Televisions",
      modelNumber: "NEW-2026",
      sku: `SH-SKU-${Date.now().toString().slice(-4)}`,
      mrp: 45000,
      offerPrice: 34990,
      badge: "Festive Offer",
      shortDescription: "Freshly arrived inventory at SUHAG Jawahar Marg Showroom.",
      imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
      inStock: true,
    });
    setIsAddModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setFormData((prev) => ({ ...prev, imageUrl: dataUrl }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Toggle enquiry status
  const handleToggleEnquiryStatus = (id?: string) => {
    if (!id) return;
    setEnquiriesList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus =
            item.status === "New"
              ? "In Progress"
              : item.status === "In Progress"
              ? "Completed"
              : "New";
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  // Toggle custom furniture request status
  const handleToggleCustomStatus = (id?: string) => {
    if (!id) return;
    setCustomRequestsList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus =
            item.status === "Pending 3D Plan"
              ? "Quote Sent"
              : item.status === "Quote Sent"
              ? "Order Confirmed"
              : "Pending 3D Plan";
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-[#0c0f17] text-slate-900 dark:text-slate-100 transition-colors">
      {/* 1. Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800">
        {/* Admin Brand Header */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-red-600 text-white font-display font-black text-lg flex items-center justify-center shadow-md">
              S
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-lg text-white tracking-tight">
                  SUHAG
                </span>
                <span className="text-[10px] font-bold bg-red-500/20 text-red-400 px-1.5 py-0.2 rounded border border-red-500/30">
                  ADMIN
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                Nagda Showrooms &bull; Jawahar Marg
              </p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-3 space-y-1 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "overview"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "products"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>Products Manager</span>
            </div>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-300 font-mono">
              {productsList.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("intelligence")}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "intelligence"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>Product Intelligence</span>
            </div>
            <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-mono">
              PIM
            </span>
          </button>

          <button
            onClick={() => setActiveTab("enquiries")}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "enquiries"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <Inbox className="w-4 h-4" />
              <span>Customer Enquiries</span>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-mono">
              {enquiriesList.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("custom-requests")}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "custom-requests"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4" />
              <span>Custom Furniture</span>
            </div>
            <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-mono">
              {customRequestsList.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("categories")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "categories"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Categories &amp; Brands</span>
          </button>

          <button
            onClick={() => setActiveTab("banners")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "banners"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Homepage Banners</span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              activeTab === "settings"
                ? "bg-red-600 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Showroom Settings</span>
          </button>
        </nav>

        {/* Footer: Public Storefront Quick Link & User Profile */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
          >
            <span>View Public Storefront</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <div className="flex items-center justify-between gap-2.5 pt-1 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-8 h-8 rounded-full ${adminProfile.badgeColor} text-white font-bold flex items-center justify-center shrink-0`}
              >
                {adminProfile.initials}
              </div>
              <div className="min-w-0">
                <p className="text-white font-semibold truncate leading-tight">
                  {adminProfile.name}
                </p>
                <p className="text-[10px] text-slate-400">{adminProfile.role}</p>
              </div>
            </div>

            <button
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).__SUHAG_ADMIN_LOGOUT__) {
                  (window as any).__SUHAG_ADMIN_LOGOUT__();
                } else {
                  localStorage.removeItem("suhag_admin_session");
                  window.location.reload();
                }
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
              title="Lock & Log Out (2FA)"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Creator Attribution */}
          <div className="pt-2.5 border-t border-slate-800/80 text-[10px] space-y-1">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-semibold text-slate-200">Created by Vipul Shrivastav</span>
              <span className="bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-mono text-[9px]">
                Architect
              </span>
            </div>
            <div className="flex items-center gap-2 text-neutral-400 font-mono text-[10px]">
              <a href="tel:+917067529924" className="text-emerald-400 hover:underline">
                +91 70675 29924
              </a>
            </div>
            <div className="truncate font-mono text-[9px] text-slate-400">
              <a href="mailto:vipulshrivasatav07@gmail.com" className="hover:text-blue-300">
                vipulshrivasatav07@gmail.com
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Work Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Bar */}
        <header className="h-16 bg-white dark:bg-[#121622] border-b border-slate-200 dark:border-neutral-800 px-6 sm:px-8 flex items-center justify-between transition-colors">
          <div>
            <h1 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white capitalize">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "products" && "Product Catalog Manager"}
              {activeTab === "intelligence" && "Product Intelligence & Normalization (PIM)"}
              {activeTab === "enquiries" && "Customer Product Enquiries"}
              {activeTab === "custom-requests" && "Bespoke Furniture Requests"}
              {activeTab === "categories" && "Departments, Categories & Brands"}
              {activeTab === "banners" && "Campaigns & Homepage Banners"}
              {activeTab === "settings" && "Showroom Profile & Contact Settings"}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Live Management System &bull; SUHAG Nagda (75 &amp; 86 Jawahar Marg)
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === "products" && (
              <button
                onClick={openNewModal}
                className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            )}

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">Theme:</span>
              <ThemeToggle variant="switch" />
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Storefront</span>
            </Link>
          </div>
        </header>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* 4 Stat KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Total Products
                    </span>
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black font-display text-slate-900">
                      {productsList.length}
                    </span>
                    <span className="text-xs text-emerald-600 font-semibold">
                      {productsList.filter((p) => p.inStock).length} In Stock
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Across Electronics &amp; Furniture</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Product Enquiries
                    </span>
                    <Inbox className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black font-display text-slate-900">
                      {enquiriesList.length}
                    </span>
                    <span className="text-xs text-red-600 font-semibold">
                      {enquiriesList.filter((e) => e.status === "New").length} New
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Direct callback &amp; WhatsApp leads</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Custom Woodwork
                    </span>
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black font-display text-slate-900">
                      {customRequestsList.length}
                    </span>
                    <span className="text-xs text-amber-600 font-semibold">Bespoke Quotes</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Teak &amp; Sheesham custom sizing</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Partner Brands
                    </span>
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black font-display text-slate-900">
                      {BRANDS.length}
                    </span>
                    <span className="text-xs text-purple-600 font-semibold">Authorized</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Samsung, Daikin, Nilkamal, etc.</p>
                </div>
              </div>

              {/* Quick Actions & Recent Enquiries */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Customer Inquiries (7 cols) */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h3 className="text-sm font-bold text-slate-900">
                      Recent Product Enquiries
                    </h3>
                    <button
                      onClick={() => setActiveTab("enquiries")}
                      className="text-xs text-red-600 hover:underline font-semibold"
                    >
                      View All &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {enquiriesList.slice(0, 3).map((enq) => (
                      <div key={enq.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900">
                              {enq.customerName}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              &bull; {enq.city}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                                enq.status === "New"
                                  ? "bg-red-100 text-red-700"
                                  : enq.status === "In Progress"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-emerald-100 text-emerald-700"
                              }`}
                            >
                              {enq.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 font-medium truncate mt-0.5">
                            {enq.productName}
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {enq.message}
                          </p>
                        </div>

                        <div className="shrink-0 flex items-center gap-1.5">
                          <a
                            href={generateWhatsAppLink(
                              `Hello ${enq.customerName}, regarding your enquiry for ${enq.productName} at SUHAG Nagda...`,
                              enq.phone.replace(/[^0-9]/g, "")
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4 fill-emerald-600 text-white" />
                          </a>
                          <a
                            href={`tel:${enq.phone}`}
                            className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                            title="Call customer"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Showroom Quick Info Card (5 cols) */}
                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-navy-950 text-white p-6 rounded-2xl shadow-md space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-500/20 px-2 py-0.5 rounded">
                      Nagda Showroom Desk
                    </span>
                    <h3 className="text-base font-bold font-display text-white mt-2">
                      SUHAG Dual Showrooms
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Managed by {STORE_CONFIG.proprietor} &bull; Jawahar Marg, Nagda Jn.
                    </p>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-white/10">
                    <p>
                      <span className="text-white font-bold block">Electronics:</span>
                      75, Jawahar Marg, Nagda Jn. (456335)
                    </p>
                    <p>
                      <span className="text-white font-bold block">Furniture:</span>
                      Mohan Shri Trade Center, 86, Jawahar Marg, Nagda
                    </p>
                    <p>
                      <span className="text-white font-bold block">Hotline:</span>
                      +91 98274 30000 / +91 97541 30000
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveTab("products")}
                      className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors"
                    >
                      Manage Product Catalog &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGER */}
          {activeTab === "products" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              {/* Search & Department Filters */}
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {["all", "electronics", "furniture"].map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDept(d as any)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg capitalize transition-colors ${
                        selectedDept === d
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {d === "all" ? "All Products" : d}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <input
                    type="text"
                    placeholder="Search by name, brand, SKU..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Product Details</th>
                      <th className="py-3 px-4">Department &bull; Category</th>
                      <th className="py-3 px-4">Pricing (Offer / MRP)</th>
                      <th className="py-3 px-4">Stock Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                        {/* Title & Brand */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 max-w-xs">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-red-600 text-[10px] uppercase">
                                  {product.brand}
                                </span>
                                <span className="text-slate-400 text-[10px] font-mono truncate">
                                  {product.sku}
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-slate-900 truncate">
                                {product.name}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Department & Category */}
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                              product.department === "electronics"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {product.department}
                          </span>
                          <span className="block text-slate-500 text-[11px] mt-0.5">
                            {product.categoryName}
                          </span>
                        </td>

                        {/* Pricing */}
                        <td className="py-3 px-4">
                          <span className="font-bold text-slate-900 block">
                            {formatPrice(product.offerPrice)}
                          </span>
                          <span className="text-[10px] text-slate-400 line-through">
                            MRP {formatPrice(product.mrp)}
                          </span>
                        </td>

                        {/* Stock toggle */}
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleToggleStock(product.id)}
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border transition-colors ${
                              product.inStock
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-red-50 text-red-700 border-red-200"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                product.inStock ? "bg-emerald-500" : "bg-red-500"
                              }`}
                            />
                            <span>{product.inStock ? "In Stock" : "Out of Stock"}</span>
                          </button>
                        </td>

                        {/* Action buttons */}
                        <td className="py-3 px-4 text-right space-x-1">
                          <Link
                            href={`/product/${product.slug}`}
                            target="_blank"
                            className="p-1.5 text-slate-400 hover:text-slate-700 inline-block"
                            title="View Public Page"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => openEditModal(product)}
                            className="p-1.5 text-blue-600 hover:text-blue-800"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 text-red-600 hover:text-red-800"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: PRODUCT INTELLIGENCE (PIM) */}
          {activeTab === "intelligence" && <ProductIntelligenceModule />}

          {/* TAB 3: CUSTOMER ENQUIRIES */}
          {activeTab === "enquiries" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Product Callback &amp; WhatsApp Enquiries
                  </h3>
                  <p className="text-xs text-slate-500">
                    Direct leads generated through online product detail pages and modals.
                  </p>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  Total: {enquiriesList.length} leads
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {enquiriesList.map((enq) => (
                  <div key={enq.id} className="p-5 hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">
                            {enq.customerName}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            &bull; {enq.city}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {enq.date}
                          </span>
                          <button
                            onClick={() => handleToggleEnquiryStatus(enq.id)}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer uppercase ${
                              enq.status === "New"
                                ? "bg-red-100 text-red-700"
                                : enq.status === "In Progress"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {enq.status} &bull; Click to Change
                          </button>
                        </div>

                        <p className="text-xs font-semibold text-red-600 mt-1">
                          Product: {enq.productName} ({enq.productSku})
                        </p>
                        <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                          &ldquo;{enq.message}&rdquo;
                        </p>
                      </div>

                      {/* Contact Action Buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={generateWhatsAppLink(
                            `Namaste ${enq.customerName}! Regarding your enquiry for ${enq.productName} at SUHAG, Nagda...`,
                            enq.phone.replace(/[^0-9]/g, "")
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors shadow-2xs"
                        >
                          <MessageCircle className="w-4 h-4 fill-current" />
                          <span>WhatsApp Lead</span>
                        </a>

                        <a
                          href={`tel:${enq.phone}`}
                          className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call {enq.phone}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOM FURNITURE REQUESTS */}
          {activeTab === "custom-requests" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Bespoke Woodcraft Requests &amp; 3D Plan Leads
                  </h3>
                  <p className="text-xs text-slate-500">
                    Submitted through the Custom Furniture Studio at Mohan Shri Trade Center.
                  </p>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  Total: {customRequestsList.length} requests
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {customRequestsList.map((req) => (
                  <div key={req.id} className="p-5 hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">
                            {req.customerName}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            &bull; {req.city}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {req.date}
                          </span>
                          <button
                            onClick={() => handleToggleCustomStatus(req.id)}
                            className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase"
                          >
                            {req.status} (Click to Advance)
                          </button>
                        </div>

                        <p className="text-xs font-bold text-slate-800">
                          Furniture: <span className="text-amber-800">{req.furnitureType}</span> ({req.roomType})
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                          <div>
                            <span className="font-bold text-slate-700">Dimensions: </span>
                            {req.approxDimensions || "To be measured"}
                          </div>
                          <div>
                            <span className="font-bold text-slate-700">Timber: </span>
                            {req.materialPreference}
                          </div>
                          <div>
                            <span className="font-bold text-slate-700">Budget: </span>
                            {req.budgetRange}
                          </div>
                        </div>

                        {req.notes && (
                          <p className="text-xs text-slate-600 italic">
                            &ldquo;{req.notes}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={generateWhatsAppLink(
                            `Namaste ${req.customerName}! Mahesh Punjabi here from SUHAG Furniture, Nagda. Regarding your custom ${req.furnitureType}...`,
                            req.phone.replace(/[^0-9]/g, "")
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors shadow-2xs"
                        >
                          <MessageCircle className="w-4 h-4 fill-current" />
                          <span>WhatsApp Quote</span>
                        </a>

                        <a
                          href={`tel:${req.phone}`}
                          className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CATEGORIES & BRANDS */}
          {activeTab === "categories" && (
            <div className="space-y-6">
              {/* Categories */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 mb-4">
                  Active Department Categories ({CATEGORIES.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {cat.department}
                        </span>
                        <p className="text-xs font-bold text-slate-900">{cat.name}</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-600">
                        {cat.itemCount} items
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 mb-4">
                  Authorized Dealership Brands ({BRANDS.length})
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {BRANDS.map((brand) => (
                    <div key={brand.id} className="p-3 text-center rounded-xl border border-slate-200 bg-slate-50">
                      <p className="text-xs font-bold text-slate-800">{brand.logoText}</p>
                      <p className="text-[10px] text-slate-400 uppercase mt-0.5">{brand.department}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: BANNERS & MARKETING */}
          {activeTab === "banners" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
                <h3 className="text-sm font-bold text-slate-900 mb-4">
                  Active Homepage Hero Banners
                </h3>
                <div className="space-y-4">
                  {HERO_BANNERS.map((banner, idx) => (
                    <div key={banner.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-4">
                      <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                          {banner.tagline}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                          {banner.title} {banner.highlight}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          {banner.subtitle}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                        {banner.badgeText}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: STORE SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-3xl bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  SUHAG Showroom Profile &amp; Contact Details
                </h3>
                <p className="text-xs text-slate-500">
                  Official contact information appearing across website announcement bar, header, and footer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Store Trade Name
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.fullName}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Proprietor Name
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.proprietor}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Primary Phone Number
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.displayPhone}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Secondary Phone Number
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.secondaryPhone}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">
                    SUHAG Electronics Address (Location 1)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.electronicsAddress}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">
                    SUHAG Furniture Address (Location 2)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.furnitureAddress}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Official Email
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.email}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    GSTIN
                  </label>
                  <input
                    type="text"
                    disabled
                    value={STORE_CONFIG.gstin}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  All contact points are fully synced with WhatsApp chat integration across the public website.
                </span>
              </div>
            </div>
          )}

          {/* Admin Downside Footer */}
          <footer className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">SUHAG Admin Intelligence Console</span>
              <span>&bull;</span>
              <span>Nagda (75 &amp; 86 Jawahar Marg)</span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-slate-600">
              <span className="font-medium text-slate-800">Created by Vipul Shrivastav</span>
              <span>&bull;</span>
              <a href="tel:+917067529924" className="hover:text-blue-600 font-mono text-emerald-600 font-semibold">
                +91 70675 29924
              </a>
              <span>&bull;</span>
              <a href="mailto:vipulshrivasatav07@gmail.com" className="hover:text-blue-600 font-mono text-blue-600">
                vipulshrivasatav07@gmail.com
              </a>
            </div>
          </footer>
        </div>
      </main>

      {/* 3. Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">
                  {editingProduct ? "Update Catalog Item" : "New Inventory"}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {editingProduct ? `Edit: ${editingProduct.name}` : "Add New Product"}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sony Bravia 55-Inch 4K OLED TV"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sony, Samsung, Sleepwell"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Department *
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 bg-white"
                  >
                    <option value="electronics">Electronics</option>
                    <option value="furniture">Furniture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    SKU Code
                  </label>
                  <input
                    type="text"
                    placeholder="SH-EL-001"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    placeholder="Best Seller, Festive Deal"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Offer Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.offerPrice}
                    onChange={(e) => setFormData({ ...formData, offerPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Original MRP (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.mrp}
                    onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700">
                      Product Photography / Image
                    </label>
                    <span className="text-[10px] text-slate-500">Upload from Device or Enter URL</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                    {/* Live Thumbnail Preview */}
                    <div className="w-full h-24 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden relative flex items-center justify-center">
                      {formData.imageUrl ? (
                        <img
                          src={formData.imageUrl}
                          alt="Product preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center text-slate-400 text-[10px]">
                          <ImageIcon className="w-6 h-6 mx-auto text-slate-300 mb-1" />
                          <span>No Image</span>
                        </div>
                      )}
                    </div>

                    {/* Upload Controls */}
                    <div className="sm:col-span-2 space-y-2">
                      <label className="border border-dashed border-slate-300 hover:border-red-500 rounded-xl p-2.5 flex items-center justify-center gap-2 cursor-pointer bg-slate-50 hover:bg-red-50/50 transition-colors">
                        <Upload className="w-4 h-4 text-red-600" />
                        <span className="text-xs font-semibold text-slate-700">
                          Upload from Computer / Phone
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileUpload}
                          className="hidden"
                        />
                      </label>

                      <input
                        type="url"
                        placeholder="Or paste external image URL: https://..."
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 text-slate-600 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="checkbox"
                      checked={formData.inStock}
                      onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                      className="w-4 h-4 text-red-600 rounded"
                    />
                    <span>Available In Stock at Showroom</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2 rounded-lg transition-colors shadow-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingProduct ? "Save Changes" : "Create Product"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
