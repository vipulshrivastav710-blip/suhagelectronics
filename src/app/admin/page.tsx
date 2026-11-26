import { headers } from "next/headers";
import { notFound } from "next/navigation";
import AdminDashboardClient from "@/app/admin/AdminDashboardClient";
import { getAdminAuthStatus } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!getAdminAuthStatus(headers()).authorized) {
    notFound();
  }

  return <AdminDashboardClient adminName="Administrator" />;
}
