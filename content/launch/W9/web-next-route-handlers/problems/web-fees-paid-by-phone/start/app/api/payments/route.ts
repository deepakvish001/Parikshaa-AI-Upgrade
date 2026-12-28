import { notePaid } from "@/lib/fees";

export async function POST(request: Request) {
  const event = await request.json();
  notePaid({ id: event.id, member: event.member, rupees: event.rupees });
  return Response.json({ ok: true });
}
