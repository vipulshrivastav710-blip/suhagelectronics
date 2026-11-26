import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import GoogleSignInButton from "@/components/admin/GoogleSignInButton";
import { authOptions } from "@/lib/auth";
import {
  isAdminAuthConfigured,
  isAllowedAdminEmail,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default async function AdminSignInPage() {
  const isConfigured = isAdminAuthConfigured();
  if (isConfigured) {
    const session = await getServerSession(authOptions);
    if (isAllowedAdminEmail(session?.user?.email)) {
      redirect("/admin");
    }
  }

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-6 py-16">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl font-bold text-blue-700">
          S
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Admin sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Continue with the authorized Google account to access the SUHAG dashboard.
        </p>
        {isConfigured ? (
          <GoogleSignInButton />
        ) : (
          <p className="mt-6 rounded-lg bg-amber-50 p-4 text-left text-sm text-amber-900">
            Google sign-in is not configured. Set the required OAuth environment
            variables in Vercel before enabling admin access.
          </p>
        )}
      </section>
    </main>
  );
}
