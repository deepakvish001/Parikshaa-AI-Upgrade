import { bedsOf } from "@/lib/huts";

export async function GET(request: Request, { params }: { params: Promise<{ hut: string }> }) {
  const { hut } = await params;
  const beds = await bedsOf(hut);
  if (beds === undefined) return Response.json({ error: "The club has no such hut" }, { status: 404 });

  const people = new URL(request.url).searchParams.get("people");
  if (people === null) return Response.json(beds);
  return Response.json({ ...beds, enough: beds.free >= (Number(people) || 1) });
}
