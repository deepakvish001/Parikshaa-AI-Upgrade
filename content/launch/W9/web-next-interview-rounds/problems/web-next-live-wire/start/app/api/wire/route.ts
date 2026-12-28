import type { NextRequest } from "next/server";
import { addReport, readAfter, readBefore, readWire } from "@/lib/wire";
import { passOlder } from "@/lib/wire-room";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const after = searchParams.get("after");
  if (after !== null) return Response.json(readAfter(after));

  if (!(await passOlder())) return Response.json({ error: "The wire room does not answer" }, { status: 503 });
  const before = searchParams.get("before");
  return Response.json(before === null ? readWire(Number(searchParams.get("skip"))) : readBefore(before));
}

/** The reporters' phones send their lines here. */
export async function POST(request: NextRequest) {
  const { time, ward, text } = await request.json();
  return Response.json(addReport(String(time), String(ward), String(text)), { status: 201 });
}
