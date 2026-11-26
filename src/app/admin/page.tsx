import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import AdminDashboardClient from "@/app/admin/AdminDashboardClient";
import { authOptions } from "@/lib/auth";
import { isAdminAuthConfigured, isAllowedAdminEmail } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAdminAuthConfigured()) {
    redirect("/admin/sign-in");
  }

  const session = await getServerSession(authOptions);
  const email = session?.user?.email;

  if (!isAllowedAdminEmail(email)) {
    redirect("/admin/sign-in");
  }

  return (
    <AdminDashboardClient
      adminEmail={email}
      adminName={session?.user?.name ?? email}
    />
  );
}
