import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  ShieldCheck,
  HeartHandshake,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Phone,
} from "lucide-react";
import { generateTelLink, STORE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About SUHAG | Celebrating Homes in Nagda with Electronics & Furniture",
  description:
    "Learn about SUHAG's journey in Nagda under Mahesh Punjabi. Dual showrooms at 75 and 86 Jawahar Marg for authentic brand electronics and luxury furniture.",
};

export default function AboutPage() {
  const milestones = [
    {
      year: "ESTD",
      title: "Founding in Nagda Jn.",
      desc: "Founded by Mahesh Punjabi on Jawahar Marg with a core commitment: 'Rishte Jo Banaye Behtar Zindagi', offering honest pricing and genuine brand service.",
    },
    {
      year: "GROWTH",
      title: "Direct Brand Dealerships",
      desc: "Authorized partnerships with Samsung, Sony, Apple iPhone, LG, Daikin, Haier, Voltas, Blue Star, Faber and Whirlpool with company-certified installation.",
    },
    {
      year: "EXPANSION",
      title: "Mohan Shri Trade Center Showroom",
      desc: "Expanded into Mohan Shri Trade Center (86 Jawahar Marg) to provide complete luxury living, featuring Nilkamal, Sleepwell and bespoke woodwork.",
    },
    {
      year: "TODAY",
      title: "suhagelectronics.com Digital Store",
      desc: "Digital catalogue and direct WhatsApp customer enquiry platform serving families across Nagda, Ujjain, Ratlam and surrounding regions.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full font-serif">
            {STORE_CONFIG.tagline}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-navy-950 mt-3 tracking-tight">
            SUHAG Electronics &amp; Furniture
          </h1>
          <p className="text-xs sm:text-base text-slate-600 mt-4 leading-relaxed">
            Under the visionary leadership of <span className="font-bold text-slate-900">Mahesh Punjabi</span>, SUHAG has grown into Nagda Junction&apos;s most trusted destination for home electronics and luxury furniture.
          </p>
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-2xs">
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <h2 className="text-2xl font-bold font-display text-navy-950">
              Two Dedicated Showrooms on Jawahar Marg
            </h2>
            <p>
              At SUHAG, we believe that purchasing appliances and furniture for your family is a lifetime relationship. This philosophy — <span className="text-red-600 font-bold italic">&ldquo;Rishte Jo Banaye Behtar Zindagi&rdquo;</span> — is at the heart of everything we do.
            </p>
            <p>
              To give our customers an unmatched shopping experience, we operate two specialized landmark showrooms in Nagda:
            </p>
            <ul className="space-y-2 border-l-2 border-red-500 pl-4 py-1 text-slate-700">
              <li>
                <span className="font-bold text-slate-900">SUHAG Electronics (75, Jawahar Marg):</span> 4K Smart TVs, Split Air Conditioners, Refrigerators, Washing Machines, iPhones, Laptops, Kitchen Chimneys, Water Purifiers and Flour Mills.
              </li>
              <li>
                <span className="font-bold text-slate-900">SUHAG Furniture (Mohan Shri Trade Center, 86, Jawahar Marg):</span> Luxury Sofas, Solid Sheesham &amp; Teak Beds, Wardrobes, Marble Dining Sets, Sleepwell Mattresses, Nilkamal Furniture and HOF Office Seating.
              </li>
            </ul>
            <p>
              Every product sold is 100% genuine, backed by official manufacturer warranties, and delivered with white-glove doorstep care.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xl sm:text-2xl font-extrabold font-display text-red-600 block">
                  Mahesh Punjabi
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Proprietor &amp; Founder
                </span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xl sm:text-2xl font-extrabold font-display text-navy-950 block">
                  Nagda Jn. 456335
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Central MP Landmark
                </span>
              </div>
            </div>
          </div>

          <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="SUHAG Showrooms Nagda"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Our Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-navy-950 mt-1">
              Building Relationships Across Generations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div
                key={m.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-card hover:border-red-400 transition-all"
              >
                <span className="text-xs font-extrabold text-red-600 bg-red-50 px-2.5 py-1 rounded-full uppercase font-mono">
                  {m.year}
                </span>
                <h3 className="text-base font-bold text-navy-950 font-display mt-3 mb-1.5">
                  {m.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Showroom Invitation Callout */}
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Visit Our Nagda Showrooms
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1">
              Come Experience SUHAG in Person
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Explore 75 &amp; 86 Jawahar Marg, Nagda Jn. Test 4K OLED televisions, inspect solid wood joinery, or discuss your room layouts with Mahesh Punjabi and our team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-colors shadow-md"
            >
              <span>Showroom Locations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={generateTelLink()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-5 py-3.5 rounded-xl border border-white/20 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call Showroom</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
