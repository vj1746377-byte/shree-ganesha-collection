import { NextRequest, NextResponse } from "next/server";

// Default credentials — change these via environment variables in production.
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ganesha123";

function isAuthorized(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Basic ")) return false;

  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString("utf-8");
  const [user, password] = credentials.split(":");

  return user === ADMIN_USER && password === ADMIN_PASSWORD;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  // Allow customers to place new orders (POST /api/orders) without a password.
  if (pathname === "/api/orders" && method === "POST") {
    return NextResponse.next();
  }

  const isProtected =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api/orders");

  if (!isProtected) {
    return NextResponse.next();
  }

  if (!isAuthorized(request)) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Shree Ganesha Collection - Admin Area"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/orders/:path*"],
};
