import { isNoted, notePaid, type Fee } from "@/lib/fees";
import { sealOf } from "@/lib/seal";

export async function POST(request: Request) {
  const event = (await request.json().catch(() => null)) as (Fee & { kind: string }) | null;
  if (request.headers.get("x-seal") !== sealOf(JSON.stringify(event))) return Response.json({ error: "The seal does not fit" }, { status: 401 });
  if (event === null) return Response.json({ error: "Not a JSON object" }, { status: 400 });
  if (event.kind === "paid" && !isNoted(event.id)) notePaid({ id: event.id, member: event.member, rupees: event.rupees });
  return Response.json({ ok: true });
}
