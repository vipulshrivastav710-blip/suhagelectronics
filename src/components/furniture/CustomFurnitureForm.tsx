"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Send,
  MessageCircle,
  CheckCircle2,
  TreePine,
  Ruler,
  Palette,
  Layers,
  Phone,
  AlertCircle,
} from "lucide-react";
import { productService } from "@/services/productService";
import { generateWhatsAppLink, STORE_CONFIG } from "@/lib/utils";
import { FurnitureRoomType } from "@/types";

interface CustomFurnitureFormProps {
  initialFurnitureType?: string;
  initialRoomType?: FurnitureRoomType;
  title?: string;
}

export function CustomFurnitureForm({
  initialFurnitureType = "Living Room Sofa / Sectional",
  initialRoomType = "living-room",
  title = "Request Bespoke Furniture Design & Quote",
}: CustomFurnitureFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Nagda Jn.",
    roomType: initialRoomType,
    furnitureType: initialFurnitureType,
    approxDimensions: "",
    materialPreference: "Burma Teak Wood",
    budgetRange: "₹50,000 – ₹1,00,000",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Please provide your name and contact phone number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await productService.submitCustomFurnitureRequest({
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        roomType: formData.roomType,
        furnitureType: formData.furnitureType,
        approxDimensions: formData.approxDimensions,
        materialPreference: formData.materialPreference,
        budgetRange: formData.budgetRange,
        notes: formData.notes,
      });

      if (res.success) {
        setSubmittedId(res.requestId);
      }
    } catch (err) {
      setErrorMessage("Something went wrong. Please WhatsApp our master carpenter directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappBespokeUrl = generateWhatsAppLink(
    `Hello ${STORE_CONFIG.enquiryContactName}! I want to discuss custom furniture: ${formData.furnitureType} for my ${formData.roomType}.\nName: ${formData.name || "Not provided"}\nPhone: ${formData.phone || "Not provided"}\nEmail: ${formData.email || "Not provided"}\nCity: ${formData.city || "Not provided"}\nMaterial preference: ${formData.materialPreference}\nDimensions: ${formData.approxDimensions || "To be measured"}\nBudget: ${formData.budgetRange}\nNotes: ${formData.notes || "None"}`
  );

  return (
    <div className="bg-white rounded-2xl border border-amber-200/80 shadow-card overflow-hidden">
      {/* Banner Top */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-navy-950 text-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4" />
          <span>SUHAG Bespoke Woodcraft Studio</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-stone-300 mt-2 max-w-2xl leading-relaxed">
          Crafted to the millimetre for your architectural floor plan. Share your ideas, reference photos or floor layout for a free 3D design consultation and factory-direct quotation.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        {submittedId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              Custom Furniture Request Submitted!
            </h4>
            <p className="text-xs text-slate-500">
              Reference Token: <span className="font-mono font-bold text-amber-800">{submittedId}</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Continue on WhatsApp to send your furniture requirements and contact details directly to {STORE_CONFIG.enquiryContactName}.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappBespokeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Send Details on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Room & Furniture Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-600" />
                  <span>Room Type</span>
                </label>
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value as any })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                >
                  <option value="living-room">Living Room</option>
                  <option value="bedroom">Master Bedroom</option>
                  <option value="dining-room">Dining Area</option>
                  <option value="office">Executive Home Office</option>
                  <option value="modular">Modular / Mandir / Foyer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-amber-600" />
                  <span>Furniture Requirement</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 7-Seater L-Shape Chesterfield Sofa"
                  value={formData.furnitureType}
                  onChange={(e) => setFormData({ ...formData, furnitureType: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>
            </div>

            {/* Dimensions & Material Preference */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-amber-600" />
                  <span>Approx Dimensions</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10ft x 7ft or 78x72 inch"
                  value={formData.approxDimensions}
                  onChange={(e) => setFormData({ ...formData, approxDimensions: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <TreePine className="w-3.5 h-3.5 text-amber-600" />
                  <span>Material / Timber</span>
                </label>
                <select
                  value={formData.materialPreference}
                  onChange={(e) => setFormData({ ...formData, materialPreference: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                >
                  <option value="Burma Teak Wood">Pure Seasoned Burma Teak</option>
                  <option value="Solid Sheesham (Rosewood)">Solid Indian Sheesham</option>
                  <option value="Imported White Oak">Imported White Oak</option>
                  <option value="Italian Marble & Brass">Italian Marble &amp; PVD Metal</option>
                  <option value="Action TESA HDHMR Modular">Action TESA HDHMR Board</option>
                  <option value="Advise me best timber">Not Sure – Advise Me</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Budget Range</span>
                </label>
                <select
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                >
                  <option value="Under ₹50,000">Under ₹50,000</option>
                  <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                  <option value="₹1,00,000 – ₹2,00,000">₹1,00,000 – ₹2,00,000</option>
                  <option value="₹2,00,000+ Luxury">₹2,00,000+ Luxury Villa Project</option>
                </select>
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Design Details / Reference Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Mention any specific color palette, fabric preference (velvet, leatherette, boucle), hydraulic storage or architectural niche requirements..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
              />
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anita Jain"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  City / Location
                </label>
                <input
                  type="text"
                  placeholder="Nagda / Ujjain / Ratlam / Nearby"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={whatsappBespokeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-600 text-white" />
                <span>Prefer discussing on WhatsApp directly? Click here</span>
              </a>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold px-7 py-3 rounded-xl shadow-md transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? "Submitting Request..." : "Request 3D Plan & Estimate"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
