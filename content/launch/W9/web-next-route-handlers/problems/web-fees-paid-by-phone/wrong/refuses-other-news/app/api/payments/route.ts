import { timingSafeEqual } from "node:crypto";
import { isNoted, notePaid } from "@/lib/fees";
import { sealOf } from "@/lib/seal";

function sealFits(text: string, seal: string | null): boolean {
  const right = Buffer.from(sealOf(text));
  const given = Buffer.from(seal ?? "");
  return given.length === right.length && timingSafeEqual(given, right);
}

function parsed(text: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  // The seal belongs to the text exactly as it came, so the text is read first, and only later as JSON.
  const text = await request.text();
  if (!sealFits(text, request.headers.get("x-seal"))) return Response.json({ error: "The seal does not fit" }, { status: 401 });

  const event = parsed(text);
  if (event === null) return Response.json({ error: "Not a JSON object" }, { status: 400 });
  if (event["kind"] !== "paid") return Response.json({ error: "Unknown kind" }, { status: 400 });

  const { id, member, rupees } = event;
  if (typeof id !== "string" || typeof member !== "string" || typeof rupees !== "number") {
    return Response.json({ error: "id, member and rupees are needed" }, { status: 400 });
  }
  if (!isNoted(id)) notePaid({ id, member, rupees });
  return Response.json({ ok: true });
}
