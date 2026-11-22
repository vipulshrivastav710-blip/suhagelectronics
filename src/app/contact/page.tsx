"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  Sparkles,
  Globe,
  User,
} from "lucide-react";
import { STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    showroom: "Electronics Showroom (75 Jawahar Marg)",
    subject: "General Showroom Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const whatsappShowroomUrl = generateWhatsAppLink(
    `Namaste Maheshji! I would like to enquire about: ${formData.subject} at ${formData.showroom}. My name is ${formData.name || "Customer"}.`
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full">
            {STORE_CONFIG.tagline}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-navy-950 mt-2.5 tracking-tight">
            Contact SUHAG Showrooms
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Visit our dual showrooms on Jawahar Marg, Nagda Jn. or connect directly with Mahesh Punjabi and our product specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Dual Showroom Addresses & Contacts (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Showroom Locations Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-red-500 flex items-center justify-center font-display font-black text-xl border border-slate-700">
                  S
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-navy-950">
                    SUHAG Nagda Showrooms
                  </h3>
                  <p className="text-xs text-amber-700 font-medium italic">
                    Rishte Jo Banaye Behtar Zindagi
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-600 divide-y divide-slate-100">
                {/* Location 1: Electronics */}
                <div className="pt-2 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block text-xs">
                      SUHAG Electronics Showroom
                    </span>
                    <span className="text-slate-600">{STORE_CONFIG.electronicsAddress}</span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Smart TVs, ACs, Refrigerators, Mobiles, Atta Chakkis, Water Purifiers
                    </span>
                  </div>
                </div>

                {/* Location 2: Furniture */}
                <div className="pt-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block text-xs">
                      SUHAG Furniture Showroom
                    </span>
                    <span className="text-slate-600">{STORE_CONFIG.furnitureAddress}</span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Sofas, Beds, Wardrobes, Dining Tables, Nilkamal, Sleepwell, HOF Chairs
                    </span>
                  </div>
                </div>

                {/* Proprietor & Direct Lines */}
                <div className="pt-4 flex items-start gap-3">
                  <User className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Proprietor / Contact Person</span>
                    <span className="text-slate-700 font-semibold">{STORE_CONFIG.proprietor}</span>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Phone Numbers</span>
                    <div className="flex items-center gap-3 mt-0.5 font-bold">
                      <a href={`tel:${STORE_CONFIG.phone}`} className="text-brand-700 hover:underline">
                        {STORE_CONFIG.displayPhone}
                      </a>
                      <span className="text-slate-300">|</span>
                      <a href={`tel:${STORE_CONFIG.secondaryPhone}`} className="text-brand-700 hover:underline">
                        {STORE_CONFIG.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3">
                  <Mail className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Email Address</span>
                    <a
                      href={`mailto:${STORE_CONFIG.email}`}
                      className="text-slate-700 hover:text-brand-700 font-medium"
                    >
                      {STORE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Timings</span>
                    <span>{STORE_CONFIG.timings} (Open all 7 days)</span>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3">
                  <Globe className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Online Presence</span>
                    <span>{STORE_CONFIG.website} &bull; {STORE_CONFIG.socialHandle}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href={whatsappShowroomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp Directly (+91 98274 30000)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form (7 cols on lg) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs">
            <div className="mb-6">
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Direct Showroom Desk
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-950 mt-1">
                Send an Enquiry to Mahesh Punjabi
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Have questions about pricing, festive exchange offers or customized furniture? Submit your enquiry below.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. Mahesh Punjabi and the SUHAG Nagda team will connect with you on <span className="font-bold text-slate-800">{formData.phone}</span> shortly.
                </p>
                <div className="pt-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        showroom: "Electronics Showroom (75 Jawahar Marg)",
                        subject: "General Showroom Enquiry",
                        message: "",
                      });
                    }}
                    className="text-xs font-semibold text-brand-700 hover:underline"
                  >
                    Submit another query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-brand-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-brand-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Select Department / Showroom
                    </label>
                    <select
                      value={formData.showroom}
                      onChange={(e) => setFormData({ ...formData, showroom: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-brand-600 bg-white"
                    >
                      <option value="Electronics Showroom (75 Jawahar Marg)">
                        SUHAG Electronics (75 Jawahar Marg)
                      </option>
                      <option value="Furniture Showroom (86 Mohan Shri Trade Center)">
                        SUHAG Furniture (86 Mohan Shri Trade Center)
                      </option>
                      <option value="Both Departments / Wedding Package">
                        Both Departments / Wedding Package
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Enquiry Purpose
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-brand-600 bg-white"
                    >
                      <option value="Product Availability & Price">Product Availability &amp; Price</option>
                      <option value="Festive Exchange Bonus">Festive Exchange Bonus</option>
                      <option value="Wedding / Home Renovation Package">Wedding / Home Package</option>
                      <option value="Custom Furniture Tailoring">Custom Furniture Tailoring</option>
                      <option value="Schedule Showroom Visit">Schedule Showroom Visit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Requirements / Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Mention specific product models (e.g. Daikin 1.5T AC, Samsung 55 OLED, Sheesham Bed, Nilkamal, Sleepwell Mattress)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-brand-600"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-500">
                    Direct showroom consultation &bull; No spam
                  </p>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors shadow-2xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Showroom</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
