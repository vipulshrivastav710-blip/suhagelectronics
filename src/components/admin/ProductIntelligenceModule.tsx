"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Cpu,
  Globe,
  Database,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCw,
  Plus,
  ArrowRight,
  TrendingUp,
  Tag,
  DollarSign,
  Search,
  Filter,
  Check,
  X,
  Eye,
  ExternalLink,
  ShieldCheck,
  Clock,
  ChevronRight,
  Tv,
  Armchair,
  FileSpreadsheet,
  Code2,
  Boxes,
  Zap,
  Upload,
  FileUp,
} from "lucide-react";
import {
  DataSource,
  NormalizedProductDraft,
  IngestionJob,
  IntelligencePimState,
} from "@/lib/intelligence/types";
import { formatPrice } from "@/lib/utils";

type PimSubTab =
  | "sources"
  | "scraper"
  | "intelligence"
  | "staging"
  | "master-catalog"
  | "storefront-sync";

export default function ProductIntelligenceModule() {
  const [activeSubTab, setActiveSubTab] = useState<PimSubTab>("intelligence");
  const [state, setState] = useState<IntelligencePimState | null>(null);
  const [loading, setLoading] = useState(true);
  const [isScraping, setIsScraping] = useState(false);
  const [selectedSourceForScrape, setSelectedSourceForScrape] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Source Modal
  const [isAddSourceOpen, setIsAddSourceOpen] = useState(false);
  const [newSourceForm, setNewSourceForm] = useState({
    name: "",
    type: "manufacturer" as const,
    department: "electronics" as const,
    feedFormat: "json_ld" as const,
    endpointUrl: "",
    rateLimitPerMinute: 60,
    notes: "",
  });

  // Staging filter
  const [stagingDept, setStagingDept] = useState<"all" | "electronics" | "furniture">("all");

  // Excel / CSV Upload Modal States
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);
  const [excelFeedName, setExcelFeedName] = useState("Distributor Wholesale Sheet (Nagda)");
  const [excelRawText, setExcelRawText] = useState("");
  const [isIngestingExcel, setIsIngestingExcel] = useState(false);

  // Helper to parse CSV or Tab-Delimited text copied from Excel
  const parseSpreadsheetText = (text: string) => {
    const lines = text.trim().split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) return [];

    const firstLine = lines[0];
    let sep = ",";
    if (firstLine.includes("\t")) sep = "\t";
    else if (firstLine.includes(";") && !firstLine.includes(",")) sep = ";";

    const rawHeaders = firstLine
      .split(sep)
      .map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));

    const titleIdx = rawHeaders.findIndex(
      (h) => h.includes("title") || h.includes("name") || h.includes("product") || h.includes("item")
    );
    const priceIdx = rawHeaders.findIndex(
      (h) => h.includes("price") || h.includes("cost") || h.includes("rate") || h.includes("wholesale")
    );
    const mrpIdx = rawHeaders.findIndex((h) => h.includes("mrp") || h.includes("retail"));
    const brandIdx = rawHeaders.findIndex(
      (h) => h.includes("brand") || h.includes("make") || h.includes("mfr")
    );
    const modelIdx = rawHeaders.findIndex(
      (h) => h.includes("model") || h.includes("sku") || h.includes("mpn")
    );
    const catIdx = rawHeaders.findIndex(
      (h) => h.includes("category") || h.includes("dept") || h.includes("type")
    );

    const items = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(sep).map((c) => c.trim().replace(/^["']|["']$/g, ""));
      if (cols.length < 2) continue;

      const title = titleIdx >= 0 && cols[titleIdx] ? cols[titleIdx] : cols[0];
      if (!title) continue;

      const rawCost = priceIdx >= 0 ? Number(cols[priceIdx].replace(/[^0-9.]/g, "")) : 15000;
      const rawMrp =
        mrpIdx >= 0
          ? Number(cols[mrpIdx].replace(/[^0-9.]/g, ""))
          : Math.round((rawCost || 15000) * 1.25);
      const brand = brandIdx >= 0 ? cols[brandIdx] : undefined;
      const model = modelIdx >= 0 ? cols[modelIdx] : undefined;
      const category = catIdx >= 0 ? cols[catIdx] : undefined;

      items.push({
        title,
        costPrice: isNaN(rawCost) || rawCost === 0 ? 15000 : rawCost,
        mrp: isNaN(rawMrp) || rawMrp === 0 ? Math.round(rawCost * 1.25) : rawMrp,
        brand,
        model,
        category,
      });
    }
    return items;
  };

  const handleLoadSampleExcel = () => {
    const sample = `Title\tCostPrice\tMRP\tBrand\tModel\tCategory
Samsung 43 Inch Crystal 4K UHD Smart TV\t26800\t37900\tSamsung\tUA43AUE60AKLXL\tElectronics
LG 1.5 Ton 5 Star Dual Inverter Split AC\t38200\t54990\tLG\tTS-Q19PWZE\tElectronics
Sony Bravia 55 Inch 4K Ultra HD Google TV\t54500\t72900\tSony\tKD-55X74L\tElectronics
Solid Teak Wood 4-Seater Dining Table Set\t24500\t38000\tSUHAG\tSH-FN-DIN-4S\tFurniture
Hydraulic King Size Storage Bed in Teak Finish\t39000\t59900\tSUHAG\tSH-FN-BED-02\tFurniture
Whirlpool 265L 3-Star Frost Free Double Door Refrigerator\t22400\t31500\tWhirlpool\tIF-INV-CNV-278\tElectronics`;
    setExcelRawText(sample);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExcelFeedName(file.name.replace(/\.[^/.]+$/, ""));
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setExcelRawText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleProcessExcel = async () => {
    if (!excelRawText.trim()) return;
    setIsIngestingExcel(true);
    try {
      const parsedItems = parseSpreadsheetText(excelRawText);
      if (parsedItems.length === 0) {
        showToast("No valid rows found. Please check column format.");
        setIsIngestingExcel(false);
        return;
      }

      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "upload_excel_feed",
          payload: {
            feedName: excelFeedName || "Imported Spreadsheet",
            items: parsedItems,
          },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        setIsExcelModalOpen(false);
        setExcelRawText("");
        showToast(json.message);
        setActiveSubTab("staging"); // Immediately show the new products on Review & Approval!
      } else {
        showToast("Ingestion failed: " + json.error);
      }
    } catch (err: any) {
      showToast("Upload error: " + err?.message);
    } finally {
      setIsIngestingExcel(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchPimState = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/intelligence");
      const json = await res.json();
      if (json.success) {
        setState(json.data);
      }
    } catch (err) {
      console.error("Failed to load PIM state", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPimState();
  }, []);

  // Trigger Scrape Job
  const handleTriggerScrape = async (sourceId?: string) => {
    setIsScraping(true);
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "trigger_scrape",
          payload: { sourceId },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        showToast(json.message);
      }
    } catch (err) {
      console.error(err);
      showToast("Scraping execution failed.");
    } finally {
      setIsScraping(false);
    }
  };

  // Add Data Source
  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_source",
          payload: newSourceForm,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        setIsAddSourceOpen(false);
        showToast("New supplier feed connected!");
        setNewSourceForm({
          name: "",
          type: "manufacturer",
          department: "electronics",
          feedFormat: "json_ld",
          endpointUrl: "",
          rateLimitPerMinute: 60,
          notes: "",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Approve Draft
  const handleApproveDraft = async (draftId: string) => {
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "approve_draft",
          payload: { draftId },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        showToast("Product approved for SUHAG Master Catalog!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Publish Draft to Storefront
  const handlePublishDraft = async (draftId: string) => {
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "publish_draft",
          payload: { draftId },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        showToast(json.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Bulk Publish All
  const handleBulkPublish = async () => {
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "bulk_publish" }),
      });
      const json = await res.json();
      if (json.success) {
        setState(json.state);
        showToast(json.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !state) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
        <RotateCw className="w-8 h-8 animate-spin text-blue-500 mb-3" />
        <p className="text-sm">Connecting to SUHAG Product Intelligence Engine...</p>
      </div>
    );
  }

  const filteredDrafts = state.normalizedDrafts.filter(
    (d) => stagingDept === "all" || d.department === stagingDept
  );

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/50 p-6 text-white shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2 border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Source-Agnostic Product Intelligence (PIM)
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Scrape → Understand → Normalize → Publish Pipeline
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              Consolidate multi-supplier feeds, deduplicate matching model numbers, enforce category-specific attribute structures, and publish verified products to the SUHAG catalog.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsExcelModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Upload Raw Excel / CSV</span>
            </button>

            <button
              onClick={() => handleTriggerScrape(selectedSourceForScrape || undefined)}
              disabled={isScraping}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {isScraping ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Extracting & Normalizing...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Run Smart Extraction</span>
                </>
              )}
            </button>

            <button
              onClick={handleBulkPublish}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>Bulk Publish to Storefront</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">Data Sources</div>
            <div className="text-lg font-bold text-white mt-0.5">{state.sources.length} Active</div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
              <Globe className="w-2.5 h-2.5" /> 100% Uptime
            </div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">Raw Extracted Items</div>
            <div className="text-lg font-bold text-blue-400 mt-0.5">{state.rawScrapedItems.length} Records</div>
            <div className="text-[10px] text-slate-400 mt-1">From 5 Feeds</div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">AI Normalized Drafts</div>
            <div className="text-lg font-bold text-indigo-400 mt-0.5">{state.normalizedDrafts.length} Clean Records</div>
            <div className="text-[10px] text-indigo-300 mt-1">Specs Parsed</div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">Duplicates Clustered</div>
            <div className="text-lg font-bold text-amber-400 mt-0.5">3 Sources : 1 SKU</div>
            <div className="text-[10px] text-amber-300 mt-1">Samsung 55&quot; Resolved</div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">Catalog Margin Avg</div>
            <div className="text-lg font-bold text-emerald-400 mt-0.5">10.4%</div>
            <div className="text-[10px] text-emerald-300 mt-1">Wholesale Optimized</div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3 border border-slate-700/50">
            <div className="text-[11px] text-slate-400 font-medium">Published Storefront</div>
            <div className="text-lg font-bold text-white mt-0.5">{state.publishedMasterProducts.length} Live Items</div>
            <div className="text-[10px] text-blue-300 mt-1">Sync Active</div>
          </div>
        </div>
      </div>

      {/* Subtab Navigation Pill Bar */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs font-semibold">
        <button
          onClick={() => setActiveSubTab("intelligence")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "intelligence"
              ? "bg-blue-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Normalization &amp; Deduplication</span>
          <span className="bg-amber-400/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-full font-mono">
            Core Engine
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab("staging")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "staging"
              ? "bg-blue-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Review &amp; Approval Desk</span>
          <span className="bg-slate-800 text-slate-300 text-[10px] px-1.5 py-0.5 rounded-full font-mono">
            {state.normalizedDrafts.length}
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab("sources")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "sources"
              ? "bg-blue-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Source Manager ({state.sources.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("scraper")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "scraper"
              ? "bg-blue-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Extraction Logs &amp; Jobs</span>
        </button>

        <button
          onClick={() => setActiveSubTab("master-catalog")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "master-catalog"
              ? "bg-blue-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>SUHAG Master Catalog</span>
        </button>

        <button
          onClick={() => setActiveSubTab("storefront-sync")}
          className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeSubTab === "storefront-sync"
              ? "bg-emerald-600 text-white shadow-md font-bold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Storefront Sync Live</span>
        </button>
      </div>

      {/* SUBTAB 1: AI NORMALIZATION & DEDUPLICATION SHOWCASE */}
      {activeSubTab === "intelligence" && (
        <div className="space-y-6">
          {/* Deduplication Showcase Card (Your exact prompt scenario) */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                  Live Deduplication Demonstration
                </span>
                <h2 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
                  <span>Multi-Source Consolidation: Samsung 55&quot; Crystal 4K UHD</span>
                </h2>
                <p className="text-slate-400 text-xs mt-0.5">
                  Three distinct supplier feeds supplied conflicting names for the exact same TV. The AI verified the model number, consolidated specs, and determined the lowest wholesale acquisition cost.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Model Verified: UA55AUE60AKLXL</span>
              </div>
            </div>

            {/* 3 Source Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Source A: Direct OEM</span>
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-mono">JSON-LD</span>
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  &ldquo;Samsung 55 Inch 4K Smart TV&rdquo;
                </div>
                <div className="text-xs text-slate-400 font-mono">SKU: SAM-B2B-UA55AUE60</div>
                <div className="flex items-baseline justify-between pt-2 border-t border-slate-800/80">
                  <span className="text-xs text-slate-400">Distributor Cost:</span>
                  <span className="text-sm font-bold text-white">{formatPrice(45990)}</span>
                </div>
              </div>

              <div className="bg-slate-950/70 border border-emerald-500/40 rounded-xl p-4 space-y-2 relative">
                <div className="absolute -top-2.5 right-3 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Lowest Price
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Source B: Redington</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono">CSV Feed</span>
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  &ldquo;Samsung UHD 55&quot; Television&rdquo;
                </div>
                <div className="text-xs text-slate-400 font-mono">SKU: RED-TV-SAM55-01</div>
                <div className="flex items-baseline justify-between pt-2 border-t border-slate-800/80">
                  <span className="text-xs text-slate-400">Distributor Cost:</span>
                  <span className="text-sm font-bold text-emerald-400">{formatPrice(43800)}</span>
                </div>
              </div>

              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Source C: Ingram Micro</span>
                  <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-mono">REST API</span>
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  &ldquo;Samsung 55-inch Crystal UHD&rdquo;
                </div>
                <div className="text-xs text-slate-400 font-mono">SKU: ING-IN-55AU60</div>
                <div className="flex items-baseline justify-between pt-2 border-t border-slate-800/80">
                  <span className="text-xs text-slate-400">Distributor Cost:</span>
                  <span className="text-sm font-bold text-white">{formatPrice(44200)}</span>
                </div>
              </div>
            </div>

            {/* AI Unified Output Card */}
            <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-950/60 to-indigo-950/60 border border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                    SUHAG AI Standardized Master Record
                  </div>
                  <div className="text-base font-bold text-white">
                    Samsung 55&quot; Crystal 4K UHD Smart TV (UA55AUE60AKLXL)
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-300">
                    <span className="bg-slate-900/80 px-2 py-0.5 rounded font-mono text-[11px]">SKU: SH-EL-SAM-UA55AU</span>
                    <span className="bg-slate-900/80 px-2 py-0.5 rounded">Category: Smart &amp; OLED TVs</span>
                    <span className="text-emerald-400 font-semibold">Lowest Supply: {formatPrice(43800)}</span>
                    <span className="text-amber-300 font-bold">SUHAG Retail: {formatPrice(48180)} (10% Margin)</span>
                    <span className="text-slate-400 line-through">MRP: {formatPrice(54900)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handlePublishDraft("draft-sam-55")}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Publish Master Record</span>
                </button>
              </div>
            </div>

            {/* AI Golden Rule Explainer */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-amber-200/90 text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300">Non-Fuzzy Model Verification Rule:</span> While titles like &ldquo;Samsung 55-inch TV&rdquo; and &ldquo;Samsung 65-inch TV&rdquo; have 85%+ text similarity, the AI strictly checks the model number (`UA55...` vs `UA65...`) and screen size specs. It will <strong>never merge dissimilar specifications</strong> regardless of title similarity.
              </div>
            </div>
          </div>

          {/* Category-Specific Attributes Architecture Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Electronics Spec Blueprint */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <Tv className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Electronics Spec Schema</h3>
                    <p className="text-[11px] text-slate-400">Technical performance &amp; hardware validation</p>
                  </div>
                </div>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 font-mono px-2 py-0.5 rounded">TechnicalSpecs</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Screen Size / Capacity:</span>
                  <span className="text-slate-200 font-mono font-medium">55 Inch / 1.5 Ton / 340 L</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Display / Compressor:</span>
                  <span className="text-slate-200 font-mono font-medium">OLED / Crystal UHD / Dual Inverter</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Resolution / Refresh:</span>
                  <span className="text-slate-200 font-mono font-medium">4K UHD (3840x2160) @ 120Hz</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Energy BEE Rating:</span>
                  <span className="text-emerald-400 font-mono font-medium">5-Star Inverter Efficiency</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Official Warranty:</span>
                  <span className="text-slate-200 font-mono font-medium">1 Yr Comp + 10 Yr Motor/Compressor</span>
                </div>
              </div>
            </div>

            {/* Furniture Spec Blueprint */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                    <Armchair className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Furniture Spec Schema</h3>
                    <p className="text-[11px] text-slate-400">Craftsmanship, dimensions &amp; material purity</p>
                  </div>
                </div>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded">FurnitureSpecs</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Wood / Primary Material:</span>
                  <span className="text-slate-200 font-mono font-medium">Solid Teak (Sagwan) / Sheesham</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Precise Dimensions:</span>
                  <span className="text-slate-200 font-mono font-medium">84&quot; Length x 36&quot; Width x 32&quot; Height</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Finish &amp; Texture:</span>
                  <span className="text-slate-200 font-mono font-medium">Natural Honey Teak / Matte Velvet</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Bed Size / Storage:</span>
                  <span className="text-slate-200 font-mono font-medium">King Size with Hydraulic Lift</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Customization:</span>
                  <span className="text-emerald-400 font-mono font-medium">Nagda Workshop Custom Sizing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: REVIEW & APPROVAL (STAGING DESK) */}
      {activeSubTab === "staging" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div>
              <h2 className="font-bold text-white text-sm">Product Staging Desk</h2>
              <p className="text-slate-400 text-xs">
                Human-in-the-loop verification. Review normalized attributes, confidence scores, and multi-supplier costs before publishing.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setStagingDept("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  stagingDept === "all" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                All ({state.normalizedDrafts.length})
              </button>
              <button
                onClick={() => setStagingDept("electronics")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  stagingDept === "electronics" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                Electronics
              </button>
              <button
                onClick={() => setStagingDept("furniture")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  stagingDept === "furniture" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                Furniture
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredDrafts.map((draft) => (
              <div
                key={draft.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 hover:border-slate-700 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shrink-0 relative">
                      <img
                        src={draft.images[0]}
                        alt={draft.standardizedTitle}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] text-white px-1.5 py-0.5 rounded font-mono">
                        {draft.department === "electronics" ? "EL" : "FN"}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] bg-blue-500/20 text-blue-300 font-mono px-2 py-0.5 rounded font-bold">
                          {draft.suhagSku}
                        </span>
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                          {draft.categoryName}
                        </span>
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> {draft.aiConfidenceScore}% AI Confidence
                        </span>
                        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">
                          {draft.sources.length} Supplier Sources
                        </span>
                      </div>

                      <h3 className="font-bold text-base text-white">{draft.standardizedTitle}</h3>
                      <p className="text-xs text-slate-400 font-mono">Model: {draft.modelNumber} | Brand: {draft.brand}</p>
                    </div>
                  </div>

                  {/* Pricing Matrix */}
                  <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800/80 p-3 rounded-xl">
                    <div>
                      <div className="text-[10px] text-slate-400">Lowest Supply Cost</div>
                      <div className="text-sm font-bold text-white">{formatPrice(draft.lowestSupplierPrice)}</div>
                    </div>
                    <div className="w-px h-8 bg-slate-800" />
                    <div>
                      <div className="text-[10px] text-slate-400">Suggested Retail</div>
                      <div className="text-sm font-bold text-amber-400">{formatPrice(draft.suggestedOfferPrice)}</div>
                    </div>
                    <div className="w-px h-8 bg-slate-800" />
                    <div>
                      <div className="text-[10px] text-slate-400">SUHAG Margin</div>
                      <div className="text-sm font-bold text-emerald-400">{draft.calculatedMarginPercent}%</div>
                    </div>
                  </div>
                </div>

                {/* Category-Specific Specifications Card */}
                <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/60 text-xs">
                  <div className="text-[11px] font-bold text-slate-300 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                    <Boxes className="w-3.5 h-3.5 text-blue-400" />
                    Normalized Specifications
                  </div>

                  {draft.department === "electronics" && draft.electronicsSpecs && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300">
                      {draft.electronicsSpecs.screenSize && (
                        <div><span className="text-slate-500">Screen:</span> {draft.electronicsSpecs.screenSize}</div>
                      )}
                      {draft.electronicsSpecs.displayTechnology && (
                        <div><span className="text-slate-500">Tech:</span> {draft.electronicsSpecs.displayTechnology}</div>
                      )}
                      {draft.electronicsSpecs.resolution && (
                        <div><span className="text-slate-500">Res:</span> {draft.electronicsSpecs.resolution}</div>
                      )}
                      {draft.electronicsSpecs.capacity && (
                        <div><span className="text-slate-500">Capacity:</span> {draft.electronicsSpecs.capacity}</div>
                      )}
                      {draft.electronicsSpecs.energyRating && (
                        <div><span className="text-slate-500">Rating:</span> {draft.electronicsSpecs.energyRating}</div>
                      )}
                      {draft.electronicsSpecs.warrantyPeriod && (
                        <div className="col-span-2"><span className="text-slate-500">Warranty:</span> {draft.electronicsSpecs.warrantyPeriod}</div>
                      )}
                    </div>
                  )}

                  {draft.department === "furniture" && draft.furnitureSpecs && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300">
                      <div><span className="text-slate-500">Wood/Material:</span> {draft.furnitureSpecs.primaryMaterial}</div>
                      <div><span className="text-slate-500">Dimensions:</span> {draft.furnitureSpecs.dimensions.displayString}</div>
                      <div><span className="text-slate-500">Finish:</span> {draft.furnitureSpecs.finish}</div>
                      <div><span className="text-slate-500">Color:</span> {draft.furnitureSpecs.color}</div>
                      <div className="col-span-2"><span className="text-slate-500">Warranty:</span> {draft.furnitureSpecs.warrantyPeriod}</div>
                    </div>
                  )}
                </div>

                {/* Sources & Action Buttons */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
                  <div className="text-xs text-slate-400">
                    <span className="text-slate-500">Matched Feeds: </span>
                    {draft.sources.map((s, idx) => (
                      <span key={s.sourceId} className="text-slate-300 font-medium">
                        {s.sourceName} ({formatPrice(s.supplierPrice)}){idx < draft.sources.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproveDraft(draft.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Approve</span>
                    </button>

                    <button
                      onClick={() => handlePublishDraft(draft.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Publish to Storefront</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: SOURCE MANAGER */}
      {activeSubTab === "sources" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div>
              <h2 className="font-bold text-white text-sm">Connected Data Sources &amp; Feeds</h2>
              <p className="text-slate-400 text-xs">
                Manage manufacturer APIs, distributor EDI catalogs, and CSV/XML supplier feeds.
              </p>
            </div>
            <button
              onClick={() => setIsAddSourceOpen(true)}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Connect New Source</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {state.sources.map((src) => (
              <div
                key={src.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{src.name}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded uppercase">
                      {src.type}
                    </span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 font-mono px-2 py-0.5 rounded">
                      {src.feedFormat}
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-mono px-2 py-0.5 rounded">
                      {src.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono truncate max-w-xl">{src.endpointUrl}</div>
                  {src.notes && <div className="text-xs text-slate-500">{src.notes}</div>}
                </div>

                <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                  <div className="text-right">
                    <div className="text-slate-400 text-[10px]">Extracted</div>
                    <div className="text-white font-bold">{src.itemsExtractedCount} items</div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-400 text-[10px]">Success</div>
                    <div className="text-emerald-400 font-bold">{src.successRate}%</div>
                  </div>
                  <button
                    onClick={() => handleTriggerScrape(src.id)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all"
                    title="Run Extraction for this Source"
                  >
                    <Play className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: SCRAPING MANAGER & RECENT JOBS */}
      {activeSubTab === "scraper" && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-white text-sm">Extraction Jobs &amp; Logs</h2>
              <p className="text-slate-400 text-xs">Real-time execution trace for scraping and feed ingestion jobs.</p>
            </div>
            <button
              onClick={() => handleTriggerScrape()}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Trigger New Extraction</span>
            </button>
          </div>

          <div className="space-y-3">
            {state.recentJobs.map((job) => (
              <div key={job.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white">{job.id}</span>
                    <span className="text-xs text-slate-300">· {job.sourceName}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono">
                      {job.status}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{job.startedAt}</span>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <div className="text-slate-400">Items Scraped: <span className="text-white font-bold">{job.itemsScraped}</span></div>
                  <div className="text-slate-400">Normalized: <span className="text-blue-400 font-bold">{job.itemsNormalized}</span></div>
                  <div className="text-slate-400">Duplicates Clustered: <span className="text-amber-400 font-bold">{job.duplicatesResolved}</span></div>
                </div>

                {/* Log Lines */}
                <div className="bg-black/80 rounded-lg p-3 font-mono text-[11px] text-slate-300 space-y-1">
                  {job.logs.map((log, i) => (
                    <div key={i} className="text-slate-300 font-mono">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 5: SUHAG MASTER CATALOG (PIM) */}
      {activeSubTab === "master-catalog" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div>
              <h2 className="font-bold text-white text-sm">SUHAG Master Product Catalog</h2>
              <p className="text-slate-400 text-xs">
                The single-source-of-truth database. Independent of external websites; owns all images, verified specs, and pricing rules.
              </p>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Total Catalog: <span className="text-white font-bold">{state.publishedMasterProducts.length}</span> Products
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">Product / SKU</th>
                  <th className="p-3">Brand &amp; Model</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Offer Price</th>
                  <th className="p-3">MRP</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {state.publishedMasterProducts.slice(0, 15).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-white">{p.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{p.sku}</div>
                    </td>
                    <td className="p-3 font-mono text-slate-300">
                      <div>{p.brand}</div>
                      <div className="text-[10px] text-slate-500">{p.modelNumber}</div>
                    </td>
                    <td className="p-3 text-slate-400">{p.categoryName}</td>
                    <td className="p-3 font-bold text-emerald-400">{formatPrice(p.offerPrice)}</td>
                    <td className="p-3 text-slate-500 line-through">{formatPrice(p.mrp)}</td>
                    <td className="p-3">
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-mono">
                        Live Storefront
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 6: STOREFRONT SYNC LIVE */}
      {activeSubTab === "storefront-sync" && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-white text-base">Storefront Synchronization Hub</h2>
                <p className="text-slate-400 text-xs">
                  Verify published catalog items live on your local Next.js storefront (`http://localhost:3001`).
                </p>
              </div>
              <button
                onClick={handleBulkPublish}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-600/30"
              >
                <Zap className="w-4 h-4" />
                <span>Sync All Approved Drafts</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <Link
                href="/electronics"
                target="_blank"
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-500 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white text-sm group-hover:text-blue-400 flex items-center gap-1.5">
                    <span>Electronics Storefront</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                  <Tv className="w-4 h-4 text-blue-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Smart TVs, Inverter ACs, Washing Machines &amp; Refrigerators</p>
                <div className="text-[10px] text-emerald-400 mt-2 font-mono">Live on /electronics →</div>
              </Link>

              <Link
                href="/furniture"
                target="_blank"
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white text-sm group-hover:text-amber-400 flex items-center gap-1.5">
                    <span>Furniture Storefront</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                  <Armchair className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Sagwan Teak Sofas, Hydraulic Beds &amp; Dining Sets</p>
                <div className="text-[10px] text-emerald-400 mt-2 font-mono">Live on /furniture →</div>
              </Link>

              <Link
                href="/"
                target="_blank"
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white text-sm group-hover:text-emerald-400 flex items-center gap-1.5">
                    <span>Homepage Storefront</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Hero banners, featured collections &amp; WhatsApp inquiries</p>
                <div className="text-[10px] text-emerald-400 mt-2 font-mono">Live on / →</div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Add New Source Modal */}
      {isAddSourceOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Connect New Data Source</h3>
              <button onClick={() => setIsAddSourceOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSource} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-medium">Source / Distributor Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sony India Authorized Distributor"
                  value={newSourceForm.name}
                  onChange={(e) => setNewSourceForm({ ...newSourceForm, name: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-medium">Source Type</label>
                  <select
                    value={newSourceForm.type}
                    onChange={(e) => setNewSourceForm({ ...newSourceForm, type: e.target.value as any })}
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="manufacturer">Manufacturer Direct</option>
                    <option value="authorized_distributor">Authorized Distributor</option>
                    <option value="supplier_feed">Supplier Feed</option>
                    <option value="b2b_portal">B2B Portal</option>
                    <option value="internal_inventory">Internal Workshop</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-medium">Feed Format</label>
                  <select
                    value={newSourceForm.feedFormat}
                    onChange={(e) => setNewSourceForm({ ...newSourceForm, feedFormat: e.target.value as any })}
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="json_ld">JSON-LD Structured Data</option>
                    <option value="csv_feed">CSV Supplier Feed</option>
                    <option value="xml_feed">XML Merchant Feed</option>
                    <option value="rest_api">REST / B2B API</option>
                    <option value="html_playwright">Dynamic HTML (Playwright)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-medium">Department</label>
                  <select
                    value={newSourceForm.department}
                    onChange={(e) => setNewSourceForm({ ...newSourceForm, department: e.target.value as any })}
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="electronics">Electronics</option>
                    <option value="furniture">Furniture</option>
                    <option value="both">Both</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-medium">Rate Limit (req/min)</label>
                  <input
                    type="number"
                    value={newSourceForm.rateLimitPerMinute}
                    onChange={(e) => setNewSourceForm({ ...newSourceForm, rateLimitPerMinute: Number(e.target.value) })}
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-medium">Endpoint URL / Feed URI</label>
                <input
                  type="text"
                  required
                  placeholder="https://partner.distributor.com/catalog.json"
                  value={newSourceForm.endpointUrl}
                  onChange={(e) => setNewSourceForm({ ...newSourceForm, endpointUrl: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="text-slate-300 font-medium">Operational Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Authorized regional wholesale distributor for Nagda / Ujjain region."
                  value={newSourceForm.notes}
                  onChange={(e) => setNewSourceForm({ ...newSourceForm, notes: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddSourceOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold"
                >
                  Save &amp; Connect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Excel / CSV Raw Data Ingestion Modal */}
      {isExcelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl p-6 sm:p-7 space-y-5 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <FileSpreadsheet className="w-3 h-3 text-emerald-400" />
                  Excel &bull; CSV &bull; WhatsApp Price Sheet Ingestion
                </div>
                <h3 className="font-bold text-white text-lg">
                  Upload Raw Supplier Spreadsheet
                </h3>
                <p className="text-slate-400 text-xs mt-0.5 max-w-lg">
                  Put raw distributor columns here. The AI Normalizer extracts hardware model numbers, structures category specs, clusters duplicates, and computes wholesale profit margins.
                </p>
              </div>
              <button
                onClick={() => setIsExcelModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">
                  Distributor / Feed Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Redington Nov Wholesale Price List"
                  value={excelFeedName}
                  onChange={(e) => setExcelFeedName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              {/* File Dropzone */}
              <div>
                <label className="text-slate-300 font-semibold block mb-1.5">
                  Option 1: Choose File (.csv, .tsv, .txt)
                </label>
                <label className="border-2 border-dashed border-slate-700 hover:border-emerald-500/60 bg-slate-950/60 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors group">
                  <FileUp className="w-7 h-7 text-emerald-400 group-hover:scale-110 transition-transform mb-1.5" />
                  <span className="text-slate-300 font-medium text-xs">
                    Click to browse or drop your CSV/Excel file
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5">
                    Exports from Excel, Google Sheets, or distributor ERP
                  </span>
                  <input
                    type="file"
                    accept=".csv, .tsv, .txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Direct Copy-Paste Area */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-slate-300 font-semibold">
                    Option 2: Or Paste Rows Directly from Excel (Ctrl + V)
                  </label>
                  <button
                    type="button"
                    onClick={handleLoadSampleExcel}
                    className="text-[11px] text-emerald-400 hover:text-emerald-300 font-mono flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-lg transition-colors"
                  >
                    <span>⚡ Load Sample Distributor Sheet</span>
                  </button>
                </div>

                <textarea
                  rows={7}
                  placeholder={`Title\tCostPrice\tMRP\tBrand\tModel\tCategory
Samsung 43 Inch Crystal 4K TV\t26800\t37900\tSamsung\tUA43AUE60AKLXL\tElectronics
LG 1.5 Ton 5 Star Dual Inverter AC\t38200\t54990\tLG\tTS-Q19PWZE\tElectronics
Solid Teak Wood 4-Seater Dining\t24500\t38000\tSUHAG\tSH-FN-DIN-4S\tFurniture`}
                  value={excelRawText}
                  onChange={(e) => setExcelRawText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono text-[11px] focus:outline-none focus:border-emerald-500 leading-relaxed"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Works with tab-separated, comma-separated (CSV), or semicolon columns. Auto-detects: Title, Price/Cost, MRP, Model, Brand, Category.
                </p>
              </div>

              {/* AI Processing Preview Info */}
              <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-xl p-3 text-[11px] text-emerald-200/90 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">What the AI Engine will do on click:</span>
                  <div className="mt-0.5 text-slate-300 text-[10px] leading-relaxed">
                    1. Strip puffery &rarr; 2. Extract verified hardware model numbers &rarr; 3. Check for duplicates against existing catalog &rarr; 4. Calculate SUHAG retail price (10% profit margin) &rarr; 5. Stage for final review.
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsExcelModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleProcessExcel}
                  disabled={isIngestingExcel || !excelRawText.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/30 disabled:opacity-50 transition-all active:scale-95"
                >
                  {isIngestingExcel ? (
                    <>
                      <RotateCw className="w-4 h-4 animate-spin" />
                      <span>AI Parsing &amp; Normalizing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Run AI Normalization Engine</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
