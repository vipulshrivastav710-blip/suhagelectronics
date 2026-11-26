"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Phone, MessageCircle, Send, AlertCircle } from "lucide-react";
import { Product, ProductEnquiry } from "@/types";
import { productService } from "@/services/productService";
import { formatPrice, generateWhatsAppLink, STORE_CONFIG } from "@/lib/utils";

interface EnquiryModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function EnquiryModal({ product, isOpen, onClose }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Nagda Jn.",
    message: "",
    preferredContact: "whatsapp" as "whatsapp" | "phone" | "email",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter your name and contact phone number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await productService.submitProductEnquiry({
        productId: product.id,
        productName: product.name,
        productSku: product.sku,
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        message: formData.message,
        preferredContact: formData.preferredContact,
      });

      if (res.success) {
        setSubmittedId(res.enquiryId);
      }
    } catch (err) {
      setErrorMsg("Failed to submit enquiry. Please try again or WhatsApp us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl = generateWhatsAppLink(
    `Hello ${STORE_CONFIG.enquiryContactName}! I am interested in: ${product.name} (SKU: ${product.sku}, Offer Price: ${formatPrice(product.offerPrice)}).\nName: ${formData.name || "Not provided"}\nPhone: ${formData.phone || "Not provided"}\nEmail: ${formData.email || "Not provided"}\nCity: ${formData.city || "Not provided"}\nPreferred contact: ${formData.preferredContact}\nQuestions: ${formData.message || "Please share current showroom availability and offers."}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-apple-glass border border-neutral-200/80 overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-neutral-900 text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
              Showroom Consultation
            </span>
            <h3 className="text-base font-semibold text-white mt-0.5">
              Enquire About This Product
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product mini summary banner */}
        <div className="p-4 sm:p-5 bg-neutral-50/70 border-b border-neutral-100 flex items-center justify-between">
          <div className="min-w-0 pr-3">
            <span className="text-[10px] font-bold uppercase text-neutral-700 bg-neutral-200/70 px-2 py-0.5 rounded-full">
              {product.brand}
            </span>
            <p className="text-xs font-semibold text-neutral-900 truncate mt-1">
              {product.name}
            </p>
            <p className="text-[11px] text-neutral-400">
              SKU: {product.sku}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-sm font-bold text-neutral-900 block">
              {formatPrice(product.offerPrice)}
            </span>
            {product.mrp > product.offerPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(product.mrp)}
              </span>
            )}
          </div>
        </div>

        {/* Form Body or Success State */}
        <div className="p-6">
          {submittedId ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-neutral-900">
                  Enquiry Received
                </h4>
                <p className="text-xs text-neutral-400 mt-1">
                  Reference ID: <span className="font-mono font-semibold text-neutral-800">{submittedId}</span>
                </p>
                <p className="text-xs text-neutral-600 mt-2 max-w-sm mx-auto leading-relaxed">
                  Continue on WhatsApp to send these product and contact details directly to {STORE_CONFIG.enquiryContactName}.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all apple-pill"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 fill-current" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium rounded-full transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    City / Delivery Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Nagda, Ujjain, Ratlam"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Questions / Specific Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Need details on EMI options, room dimensions, exchange offer or delivery timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Preferred Contact Mode:
                </label>
                <div className="flex gap-4">
                  {[
                    { label: "WhatsApp", value: "whatsapp" },
                    { label: "Phone Call", value: "phone" },
                    { label: "Email", value: "email" },
                  ].map((item) => (
                    <label key={item.value} className="inline-flex items-center gap-1.5 text-xs text-neutral-700 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value={item.value}
                        checked={formData.preferredContact === item.value}
                        onChange={() => setFormData({ ...formData, preferredContact: item.value as any })}
                        className="text-neutral-900 focus:ring-neutral-900"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp instead?</span>
                </a>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold px-6 py-2.5 rounded-full transition-all apple-pill disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
