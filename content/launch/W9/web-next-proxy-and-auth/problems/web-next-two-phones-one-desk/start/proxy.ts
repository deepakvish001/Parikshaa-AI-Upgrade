import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const signedIn = request.cookies.has("session");
  const { pathname } = request.nextUrl;

  if (pathname === "/sign-in" && signedIn) return NextResponse.redirect(new URL("/desk", request.url));
  if (pathname === "/desk" && !signedIn) return NextResponse.redirect(new URL("/sign-in", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/desk", "/sign-in"] };
