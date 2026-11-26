import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { isAllowedAdminEmail } from "@/lib/adminAuth";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/admin/sign-in") {
    return NextResponse.next();
  }

  const isIntelligenceApi = pathname === "/api/intelligence";
  if (!process.env.NEXTAUTH_SECRET) {
    if (isIntelligenceApi) {
      return NextResponse.json(
        { success: false, error: "Admin authentication is not configured" },
        { status: 503 }
      );
    }

    return NextResponse.redirect(new URL("/admin/sign-in", request.url));
  }

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (isAllowedAdminEmail(token?.email)) {
    return NextResponse.next();
  }

  if (isIntelligenceApi) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const signInUrl = new URL("/admin/sign-in", request.url);
  signInUrl.searchParams.set("callbackUrl", request.url);
  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/intelligence"],
};
