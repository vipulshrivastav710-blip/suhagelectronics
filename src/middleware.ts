import { NextRequest, NextResponse } from "next/server";
import { getAdminAuthStatus } from "@/lib/adminAuth";

export function middleware(request: NextRequest) {
  const { configured, authorized } = getAdminAuthStatus(request.headers);

  if (authorized) {
    return NextResponse.next();
  }

  if (!configured) {
    return NextResponse.json(
      { error: "Admin authentication is not configured" },
      { status: 503 }
    );
  }

  const headers = new Headers({
    "WWW-Authenticate": 'Basic realm="SUHAG Admin", charset="UTF-8"',
  });

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers }
    );
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers,
  });
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/intelligence"],
};
