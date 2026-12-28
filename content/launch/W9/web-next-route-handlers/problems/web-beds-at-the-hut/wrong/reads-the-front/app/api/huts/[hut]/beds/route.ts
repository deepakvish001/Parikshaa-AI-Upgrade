import { bedsOf } from "@/lib/huts";

export async function GET(request: Request, { params }: { params: Promise<{ hut: string }> }) {
  const { hut } = await params;
  const beds = await bedsOf(hut);
  if (beds === undefined) return Response.json({ error: "The club has no such hut" }, { status: 404 });

  const people = new URL(request.url).searchParams.get("people");
  if (people === null) return Response.json(beds);
  if (!(parseInt(people, 10) >= 1)) return Response.json({ error: "people is a whole number from 1 up" }, { status: 400 });
  return Response.json({ ...beds, enough: beds.free >= parseInt(people, 10) });
}
