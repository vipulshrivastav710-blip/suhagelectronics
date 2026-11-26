import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Sparkles,
  TreePine,
  Ruler,
  Palette,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
} from "lucide-react";
import { CustomFurnitureForm } from "@/components/furniture/CustomFurnitureForm";
import { formatPhoneNumber, generateTelLink, STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Custom Furniture Studio | Handcrafted Teak & Sheesham Bespoke Woodwork",
  description:
    "Design bespoke sofas, hydraulic beds, marble dining tables and sliding wardrobes made to your exact room floor plan. 10-year timber warranty by SUHAG artisans.",
};

export default function CustomFurniturePage() {
  const whatsappUrl = generateWhatsAppLink(
    "Hello SUHAG Master Craftsman! I want to discuss a bespoke furniture project for my home. Please share your catalog and schedule a consultation."
  );

  const steps = [
    {
      step: "01",
      title: "Consultation & 3D Space Plan",
      description:
        "Share your floor plan, room dimensions or Pinterest inspirations. Our design architects prepare a photorealistic 3D spatial layout.",
      icon: Ruler,
    },
    {
      step: "02",
      title: "Wood & Fabric Selection",
      description:
        "Choose seasoned Burma Teak, North Indian Sheesham, imported White Oak or Italian Marble. Select from 200+ Belgian velvet & leather swatches.",
      icon: TreePine,
    },
    {
      step: "03",
      title: "Handcrafted Fabrication",
      description:
        "Our generational master woodworkers precision-carve and construct each joint with anti-termite treatment in our dedicated private facility.",
      icon: Sparkles,
    },
    {
      step: "04",
      title: "White-Glove Delivery & Fitting",
      description:
        "Delivered safely to your doorstep and installed by expert carpenters, backed by an official 10-year structural warranty certificate.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-navy-950 text-white p-8 sm:p-14 mb-16 shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Private Bespoke Atelier</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              Furniture Crafted To Your Floor Plan
            </h1>

            <p className="text-xs sm:text-base text-stone-300 mt-4 leading-relaxed">
              Why settle for standard off-the-shelf sizes? At SUHAG, our generational artisans build luxury sofas, storage beds, wardrobes and dining tables customized to your exact room dimensions, favorite wood stains and designer fabrics.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat with Head Carpenter on WhatsApp</span>
              </a>

              <a
                href={generateTelLink()}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-xl border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call {formatPhoneNumber()}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-Step Process Grid */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Our Craftsmanship Flow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-display mt-2.5">
              From Concept to Your Living Room
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Transparent timber sourcing, meticulous carpentry and guaranteed zero synthetic compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs relative hover:border-amber-400 hover:shadow-card transition-all"
                >
                  <span className="text-4xl font-black text-amber-100 font-display absolute top-4 right-4 select-none">
                    {st.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 border border-amber-200">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-navy-950 font-display mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {st.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Furniture Interactive Form */}
        <div className="max-w-4xl mx-auto mb-16">
          <CustomFurnitureForm />
        </div>

        {/* Wood Sourcing & Warranty Assurance */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
                <TreePine className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-navy-950">
                  Kiln-Seasoned Solid Hardwood
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Moisture-regulated below 12% to prevent bending, twisting or cracking across extreme hot summers and humid monsoon seasons.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-navy-950">
                  10-Year Wood Warranty
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Every solid wood custom creation includes an official stamp certificate protecting against termites, wood borers and frame sag.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-navy-950">
                  Custom Swatch Match
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Bring your wall paint code, wallpaper sample or curtains to our showroom and our color consultants will match fabric textures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
