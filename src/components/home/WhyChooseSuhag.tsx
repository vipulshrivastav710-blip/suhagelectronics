import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Headphones,
  Sparkles,
  UserCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export function WhyChooseSuhag() {
  const pillars = [
    {
      icon: Award,
      title: "Quality Products",
      description:
        "Every television, refrigerator, bed and sofa is hand-vetted for longevity, certified Indian energy ratings and zero defects.",
    },
    {
      icon: ShieldCheck,
      title: "100% Trusted Brands",
      description:
        "Authorized dealership with direct manufacturer warranty from Sony, Samsung, LG, Daikin, Bosch, Apple & Sleepwell.",
    },
    {
      icon: Sparkles,
      title: "Bespoke Woodcraft",
      description:
        "In-house master carpenters craft custom furniture to your room dimensions using seasoned Burma Teak & Sheesham wood.",
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description:
        "Prompt doorstep assistance, certified technician installation and direct hotline support for seamless ownership.",
    },
    {
      icon: UserCheck,
      title: "Showroom Specialists",
      description:
        "Trained product advisors help calculate air conditioner tonnage, living room sound acoustics and bedroom spatial layouts.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 block mb-1">
            The SUHAG Distinction
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            Why Discerning Homeowners Choose SUHAG.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Decades of trust, thousands of happy families, and Nagda Junction&apos;s premier electronics &amp; furniture destination.
          </p>
        </div>

        {/* 5 Pillars Grid (Minimalist Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#FBFBFD] border border-neutral-200/60 hover:border-neutral-300 hover:shadow-subtle transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center mb-4 text-neutral-800 shadow-2xs">
                    <Icon className="w-5 h-5 text-neutral-800" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 text-sm mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-200/40 flex items-center gap-1.5 text-[10.5px] text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Banner Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-white">
              Ready to elevate your home entertainment &amp; living space?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
              Visit our dual showrooms on Jawahar Marg in Nagda Jn. or connect directly with Mahesh Punjabi on WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-neutral-950 text-xs font-semibold px-5 py-2.5 rounded-full transition-all apple-pill shadow-xs"
            >
              <span>Visit Showroom</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/custom-furniture"
              className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium px-5 py-2.5 rounded-full border border-neutral-700 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Custom Studio</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
