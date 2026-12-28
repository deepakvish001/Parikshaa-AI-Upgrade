import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return NextResponse.json({ q: request.nextUrl.searchParams.get("q") });
}
export async function POST(request: Request) {
  return Response.json(await request.json());
}
