import type { Metadata } from "next";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";

export const metadata: Metadata = {
  title: "Admin Console | SUHAG Electronics & Furniture",
  description: "Management portal for SUHAG products, customer enquiries, custom furniture requests and showroom content.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans">
      <AdminAuthGuard>{children}</AdminAuthGuard>
    </div>
  );
}
