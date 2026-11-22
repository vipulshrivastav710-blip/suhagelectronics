import React from "react";
import { TechnicalSpecs } from "@/types";
import { Cpu, Tv, Volume2, Zap, Wifi, Shield, Sliders } from "lucide-react";

interface ElectronicsSpecsTableProps {
  specs: TechnicalSpecs;
  brand: string;
  modelNumber: string;
  warranty: string;
}

export function ElectronicsSpecsTable({
  specs,
  brand,
  modelNumber,
  warranty,
}: ElectronicsSpecsTableProps) {
  const specRows = [
    { label: "Brand", value: brand, icon: Sliders },
    { label: "Model Number", value: modelNumber, icon: Sliders },
    { label: "Screen / Display Size", value: specs.screenSize, icon: Tv },
    { label: "Display Technology", value: specs.displayTechnology, icon: Tv },
    { label: "Resolution", value: specs.resolution, icon: Tv },
    { label: "Refresh Rate", value: specs.refreshRate, icon: Zap },
    { label: "Smart TV OS / Platform", value: specs.smartTvOs, icon: Cpu },
    { label: "Processor", value: specs.processor, icon: Cpu },
    { label: "RAM / Memory", value: specs.ram, icon: Cpu },
    { label: "Storage", value: specs.storage, icon: Cpu },
    { label: "Audio / Sound Output", value: specs.soundOutput, icon: Volume2 },
    { label: "Connectivity & Ports", value: specs.ports || specs.connectivity, icon: Wifi },
    { label: "Capacity", value: specs.capacity, icon: Zap },
    { label: "Cooling Technology", value: specs.coolingTechnology, icon: Zap },
    { label: "Compressor / Motor Type", value: specs.compressorType, icon: Zap },
    { label: "Energy Rating (BEE)", value: specs.energyRating, icon: Zap },
    { label: "Wash Programs / Speed", value: specs.washPrograms || specs.motorSpeed, icon: Zap },
    { label: "Battery Life", value: specs.batteryLife, icon: Zap },
    { label: "Power Consumption", value: specs.powerConsumption, icon: Zap },
    { label: "Product Dimensions", value: specs.dimensions, icon: Sliders },
    { label: "Product Weight", value: specs.weight, icon: Sliders },
    { label: "Official Warranty", value: warranty, icon: Shield },
  ].filter((item) => Boolean(item.value));

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/70 overflow-hidden shadow-2xs">
      <div className="p-4 sm:p-5 bg-neutral-50/70 border-b border-neutral-200/70 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
          Technical Specifications
        </h4>
        <span className="text-[11px] text-neutral-400 font-mono">
          Model: {modelNumber}
        </span>
      </div>

      <div className="divide-y divide-neutral-100">
        {specRows.map((row, idx) => {
          const Icon = row.icon;
          return (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-3 p-3.5 sm:p-4 hover:bg-neutral-50/60 transition-colors text-xs"
            >
              <div className="font-medium text-neutral-500 flex items-center gap-2 mb-1 sm:mb-0">
                <Icon className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>{row.label}</span>
              </div>
              <div className="sm:col-span-2 text-neutral-900 font-medium break-words">
                {row.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
