import { addSighting, allSightings, type NewSighting } from "@/lib/sightings";

export async function GET() {
  return Response.json(allSightings());
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Partial<NewSighting> | null;
  if (!body || typeof body !== "object") return Response.json({ errors: { body: "Send a JSON object" } }, { status: 400 });
  const errors: Record<string, string> = {};
  if (!body.bird?.trim()) errors["bird"] = "Write the bird's name";
  if (!body.count || body.count < 1) errors["count"] = "A whole number from 1 up";
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 400 });
  return Response.json(addSighting({ bird: body.bird!.trim(), count: body.count! }), { status: 201 });
}
