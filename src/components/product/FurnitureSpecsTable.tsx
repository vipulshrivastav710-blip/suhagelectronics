import React from "react";
import { FurnitureSpecs } from "@/types";
import {
  Ruler,
  TreePine,
  Palette,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Armchair,
  Layers,
  HeartHandshake,
} from "lucide-react";

interface FurnitureSpecsTableProps {
  specs: FurnitureSpecs;
  brand: string;
  warranty: string;
  onCustomiseClick?: () => void;
}

export function FurnitureSpecsTable({
  specs,
  brand,
  warranty,
  onCustomiseClick,
}: FurnitureSpecsTableProps) {
  const dimensionString =
    specs.dimensions.displayString ||
    `${specs.dimensions.length}" L x ${specs.dimensions.width}" W x ${specs.dimensions.height}" H (${specs.dimensions.unit})`;

  const furnitureRows = [
    { label: "Craft Brand", value: brand, icon: HeartHandshake },
    { label: "Room Collection", value: specs.roomType.replace("-", " ").toUpperCase(), icon: Armchair },
    { label: "Dimensions (L x W x H)", value: dimensionString, icon: Ruler, highlight: true },
    { label: "Primary Material", value: specs.primaryMaterial, icon: TreePine },
    specs.secondaryMaterial ? { label: "Secondary / Framework", value: specs.secondaryMaterial, icon: Layers } : null,
    specs.upholsteryMaterial ? { label: "Upholstery & Fabric", value: specs.upholsteryMaterial, icon: Palette } : null,
    { label: "Wood Polish & Finish", value: specs.finish, icon: Sparkles },
    { label: "Color Palette", value: specs.color, icon: Palette },
    specs.seatingCapacity ? { label: "Seating Capacity", value: specs.seatingCapacity, icon: Armchair } : null,
    specs.bedSize ? { label: "Bed Size", value: `${specs.bedSize} Size`, icon: Layers } : null,
    specs.storageIncluded !== undefined
      ? {
          label: "Storage",
          value: specs.storageIncluded
            ? `Included (${specs.storageType || "Concealed Hydraulic"})`
            : "Without Storage",
          icon: Layers,
        }
      : null,
    {
      label: "Assembly",
      value: specs.assemblyRequired
        ? "Professional Carpenter Assembly by SUHAG (Free)"
        : "Pre-assembled / Ready to Place",
      icon: CheckCircle2,
    },
    { label: "Timber & Structural Warranty", value: warranty, icon: ShieldCheck },
    specs.careInstructions ? { label: "Care & Maintenance", value: specs.careInstructions, icon: Sparkles } : null,
  ].filter(Boolean) as {
    label: string;
    value: string;
    icon: any;
    highlight?: boolean;
  }[];

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/70 overflow-hidden shadow-2xs">
      <div className="p-4 sm:p-5 bg-neutral-50/70 border-b border-neutral-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
            Woodcraft Specifications
          </h4>
          <p className="text-[11px] text-neutral-400 mt-0.5">
            Handcrafted with solid seasoned timber and precision joinery in Nagda
          </p>
        </div>

        {specs.customizationAvailable && (
          <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200/60 text-[10.5px] font-medium px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3 text-amber-600" /> Custom Sizing &amp; Fabrics Available
          </span>
        )}
      </div>

      <div className="divide-y divide-neutral-100">
        {furnitureRows.map((row, idx) => {
          const Icon = row.icon;
          return (
            <div
              key={idx}
              className={`grid grid-cols-1 sm:grid-cols-3 p-3.5 sm:p-4 hover:bg-neutral-50/60 transition-colors text-xs ${
                row.highlight ? "bg-amber-50/20" : ""
              }`}
            >
              <div className="font-medium text-neutral-500 flex items-center gap-2 mb-1 sm:mb-0">
                <Icon className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>{row.label}</span>
              </div>
              <div className="sm:col-span-2 text-neutral-900 font-medium">
                {row.value}
              </div>
            </div>
          );
        })}
      </div>

      {specs.customizationAvailable && (
        <div className="p-4 sm:p-5 bg-neutral-50/70 border-t border-neutral-200/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-neutral-500">
            <span className="font-semibold text-neutral-800">Need specific room dimensions or fabric? </span>
            Our workshop can alter lengths, wood stain or upholstery.
          </div>
          {onCustomiseClick && (
            <button
              onClick={onCustomiseClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-black text-white text-xs font-medium px-4 py-2 rounded-full transition-all shrink-0 apple-pill shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Request Customization</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
