import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
  Sparkles,
  Globe,
} from "lucide-react";
import { STORE_CONFIG, generateWhatsAppLink } from "@/lib/utils";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Footer() {
  const whatsappUrl = generateWhatsAppLink(
    "Namaste SUHAG! I would like to enquire about products on suhagelectronics.com."
  );

  return (
    <footer className="bg-[#111113] text-neutral-400 border-t border-neutral-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4 Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-neutral-800/80">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 text-neutral-200 flex items-center justify-center shrink-0 border border-neutral-700/50">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Authorized Dealer</h4>
              <p className="text-[11px] text-neutral-400">Direct manufacturer brand warranty</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 text-neutral-200 flex items-center justify-center shrink-0 border border-neutral-700/50">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">SUHAG Furniture Studio</h4>
              <p className="text-[11px] text-neutral-400">Mohan Shri Trade Center, Nagda</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 text-neutral-200 flex items-center justify-center shrink-0 border border-neutral-700/50">
              <Truck className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Nagda &amp; Regional Delivery</h4>
              <p className="text-[11px] text-neutral-400">Safe doorstep delivery &amp; handling</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 text-neutral-200 flex items-center justify-center shrink-0 border border-neutral-700/50">
              <Wrench className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Specialist Support</h4>
              <p className="text-[11px] text-neutral-400">Free demo &amp; official installation</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-neutral-800/80 text-xs">
          {/* Brand Info & Mission (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="dark" />

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm pt-2">
              Serving Nagda Junction and central Madhya Pradesh with authentic brand electronics and luxury furniture. Guided by our motto <span className="text-amber-400 font-semibold italic">&ldquo;Rishte Jo Banaye Behtar Zindagi&rdquo;</span>.
            </p>

            <div className="pt-2 space-y-2.5 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">SUHAG Electronics:</span>
                  <span>75, Jawahar Marg, Nagda Jn. 456335 (M.P.)</span>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">SUHAG Furniture:</span>
                  <span>Mohan Shri Trade Center, 86, Jawahar Marg, Nagda (M.P.)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="flex items-center gap-2">
                  <a href={`tel:${STORE_CONFIG.phone}`} className="hover:text-white font-bold text-emerald-400">
                    {STORE_CONFIG.displayPhone}
                  </a>
                  <span className="text-slate-500">/</span>
                  <a href={`tel:${STORE_CONFIG.secondaryPhone}`} className="hover:text-white font-semibold">
                    {STORE_CONFIG.secondaryPhone}
                  </a>
                  <span className="text-slate-400">({STORE_CONFIG.proprietor})</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {STORE_CONFIG.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 font-medium">
                  {STORE_CONFIG.website} &bull; {STORE_CONFIG.socialHandle}
                </span>
              </div>
            </div>
          </div>

          {/* Electronics Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              Electronics Brands
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/electronics?brand=Samsung" className="hover:text-white transition-colors">
                  Samsung (TVs, Refrigerators)
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Sony" className="hover:text-white transition-colors">
                  Sony Bravia &amp; Audio
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Apple%20iPhone" className="hover:text-white transition-colors">
                  Apple iPhone &amp; iPad
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=LG" className="hover:text-white transition-colors">
                  LG OLED &amp; Washers
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Daikin" className="hover:text-white transition-colors">
                  Daikin &amp; Voltas ACs
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Blue%20Star" className="hover:text-white transition-colors">
                  Blue Star &amp; Mitsubishi ACs
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Whirlpool" className="hover:text-white transition-colors">
                  Whirlpool &amp; Haier Appliances
                </Link>
              </li>
              <li>
                <Link href="/electronics?brand=Faber" className="hover:text-white transition-colors">
                  Faber Chimneys, Kent RO, Milcent
                </Link>
              </li>
            </ul>
          </div>

          {/* Furniture Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              Furniture &amp; Living
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/furniture?category=sofas" className="hover:text-white transition-colors">
                  Living Room Sofas &amp; Sectionals
                </Link>
              </li>
              <li>
                <Link href="/furniture?category=beds" className="hover:text-white transition-colors">
                  Hydraulic King &amp; Queen Beds
                </Link>
              </li>
              <li>
                <Link href="/furniture?category=dining-tables" className="hover:text-white transition-colors">
                  Dining Tables &amp; Chair Sets
                </Link>
              </li>
              <li>
                <Link href="/furniture?category=wardrobes" className="hover:text-white transition-colors">
                  Modular Wardrobes &amp; Almirahs
                </Link>
              </li>
              <li>
                <Link href="/furniture?brand=Nilkamal" className="hover:text-white transition-colors">
                  Nilkamal Living &amp; Outdoor
                </Link>
              </li>
              <li>
                <Link href="/furniture?brand=Sleepwell" className="hover:text-white transition-colors">
                  Sleepwell Spine Mattresses
                </Link>
              </li>
              <li>
                <Link href="/furniture?brand=HOF" className="hover:text-white transition-colors">
                  HOF Ergonomic Office Chairs
                </Link>
              </li>
              <li>
                <Link href="/custom-furniture" className="text-amber-400 font-semibold hover:text-amber-300 transition-colors flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Bespoke Furniture Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom & Policies */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              Showrooms &amp; Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About SUHAG Store
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Nagda Showroom Locations &amp; Map
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Direct WhatsApp Help
                </a>
              </li>
              <li>
                <span className="text-slate-400 block pt-1">
                  Proprietor: <span className="text-white font-semibold">Mahesh Punjabi</span>
                </span>
              </li>
              <li className="pt-2 text-slate-400">
                Authorized Dealer for Samsung, Apple, Sony, LG, Daikin, Haier, Voltas, Blue Star, Whirlpool, Faber, Nilkamal, Sleepwell.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Catalog Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} SUHAG Electronics &amp; Furniture (Mahesh Punjabi). All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>75 &amp; 86 Jawahar Marg, Nagda Jn. (M.P.)</span>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-slate-200">Customer Support</Link>
            <span>&bull;</span>
            <Link href="/custom-furniture" className="hover:text-slate-200">Custom Furniture</Link>
          </div>
        </div>

        {/* Creator Attribution */}
        <div className="mt-6 pt-4 border-t border-neutral-900/90 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-500">Platform Development &amp; Architecture:</span>
            <span className="font-semibold text-neutral-200">Created by Vipul Shrivastav</span>
          </div>

          <div className="flex items-center gap-4 text-neutral-300">
            <a
              href="tel:+917067529924"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 font-mono text-[11px]"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>+91 70675 29924</span>
            </a>

            <span className="text-neutral-700">&bull;</span>

            <a
              href="mailto:vipulshrivasatav07@gmail.com"
              className="hover:text-blue-400 transition-colors flex items-center gap-1.5 font-mono text-[11px]"
            >
              <Mail className="w-3 h-3 text-blue-400" />
              <span>vipulshrivasatav07@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
