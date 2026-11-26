import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const STORE_CONFIG = {
  name: "SUHAG",
  fullName: "SUHAG Electronics & Furniture",
  tagline: "Rishte Jo Banaye Behtar Zindagi",
  taglineHindi: "रिश्ते जो बनाये बेहतर ज़िंदगी",
  proprietor: "Mahesh Punjabi",
  enquiryContactName: "Vipul Shrivastav",
  enquiryPhone: "+917067529924",
  phone: "+91 98274 30000",
  secondaryPhone: "+91 97541 30000",
  displayPhone: "+91 98274 30000",
  email: "suhag.gift@gmail.com",
  website: "www.suhagelectronics.com",
  socialHandle: "@suhagelectronics",
  // Two specialized showroom locations in Nagda as per business card:
  electronicsAddress: "75, Jawahar Marg, Nagda Jn. - 456335 (M.P.)",
  furnitureAddress: "Mohan Shri Trade Center, 86, Jawahar Marg, Nagda Jn. - 456335 (M.P.)",
  address: "75 & 86, Jawahar Marg, Nagda Jn. - 456335 (M.P.)",
  timings: "Open 7 Days: 10:00 AM – 9:30 PM",
  gstin: "23AALCS8921P1Z4",
};

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateDiscount(mrp: number, offerPrice: number): number {
  if (mrp <= 0 || offerPrice >= mrp) return 0;
  return Math.round(((mrp - offerPrice) / mrp) * 100);
}

export function generateTelLink(phone: string = STORE_CONFIG.enquiryPhone): string {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits}`;
}

export function formatPhoneNumber(phone: string = STORE_CONFIG.enquiryPhone): string {
  const digits = phone.replace(/\D/g, "");
  const nationalNumber = digits.startsWith("91") ? digits.slice(2) : digits;
  return `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`;
}

export function generateWhatsAppLink(message: string, phone: string = STORE_CONFIG.enquiryPhone): string {
  const encoded = encodeURIComponent(message.trim());
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function formatDimensions(d: { length: number; width: number; height: number; unit: string }): string {
  return `${d.length} x ${d.width} x ${d.height} ${d.unit}`;
}
