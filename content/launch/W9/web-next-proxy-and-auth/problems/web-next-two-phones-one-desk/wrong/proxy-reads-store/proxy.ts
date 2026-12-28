import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { readSession } from "@/lib/sessions";

export async function proxy(request: NextRequest) {
  const id = request.cookies.get("session")?.value;
  const signedIn = id ? (await readSession(id)) !== null : false;
  const { pathname } = request.nextUrl;

  if (pathname === "/sign-in" && signedIn) return NextResponse.redirect(new URL("/desk", request.url));
  if (pathname === "/desk" && !signedIn) return NextResponse.redirect(new URL("/sign-in", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/desk", "/sign-in"] };
