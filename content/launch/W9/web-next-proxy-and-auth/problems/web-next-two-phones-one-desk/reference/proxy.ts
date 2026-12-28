import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Without a cookie nobody can be signed in. With one, only the pages can tell: they read the store. */
export function proxy(request: NextRequest) {
  if (request.cookies.has("session")) return NextResponse.next();
  return NextResponse.redirect(new URL("/sign-in", request.url));
}

export const config = { matcher: "/desk" };
