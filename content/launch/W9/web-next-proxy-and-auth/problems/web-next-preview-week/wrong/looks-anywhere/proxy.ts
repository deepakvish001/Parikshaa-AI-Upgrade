import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const openToAll = ["/coming-soon", "/api/health", "/logo.svg"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (openToAll.some((path) => pathname.includes(path.slice(1))) || pathname.startsWith("/invite/")) return NextResponse.next();
  if (request.cookies.get("preview")?.value === "yes") return NextResponse.next();
  return NextResponse.redirect(new URL("/coming-soon", request.url));
}

export const config = {
  matcher: "/((?!_next/).*)",
};
