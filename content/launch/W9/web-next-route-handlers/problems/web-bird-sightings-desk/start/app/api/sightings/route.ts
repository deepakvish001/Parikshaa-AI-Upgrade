import { addSighting, allSightings, type NewSighting } from "@/lib/sightings";

export async function GET() {
  return Response.json(allSightings());
}

export async function POST(request: Request) {
  const body = (await request.json()) as NewSighting;
  addSighting(body);
  return Response.json({ ok: true });
}
