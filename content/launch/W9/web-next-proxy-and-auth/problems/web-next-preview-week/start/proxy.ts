import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Every request comes through here before a page is chosen.
export function proxy(request: NextRequest) {
  return NextResponse.next();
}
