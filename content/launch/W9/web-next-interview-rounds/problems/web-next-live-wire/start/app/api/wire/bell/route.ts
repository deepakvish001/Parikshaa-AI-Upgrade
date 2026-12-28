import type { NextRequest } from "next/server";
import { countAfter } from "@/lib/wire";

export function GET(request: NextRequest) {
  return Response.json({ count: countAfter(request.nextUrl.searchParams.get("after") ?? "") });
}
