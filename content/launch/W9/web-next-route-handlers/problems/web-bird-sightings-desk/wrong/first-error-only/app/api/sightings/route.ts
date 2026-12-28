import { addSighting, allSightings, type NewSighting } from "@/lib/sightings";

export async function GET() {
  return Response.json(allSightings());
}

type Checked = { sighting: NewSighting } | { errors: Record<string, string> };

/** Anything may have been sent. What comes out is a sighting, or what is wrong with each field. */
function check(body: unknown): Checked {
  if (typeof body !== "object" || body === null) return { errors: { body: "Send a JSON object" } };
  const { bird, count } = body as { bird?: unknown; count?: unknown };
  if (typeof bird === "string" && bird.trim() !== "" && typeof count === "number" && Number.isInteger(count) && count >= 1) {
    return { sighting: { bird: bird.trim(), count } };
  }
  const errors: Record<string, string> = {};
  if (typeof bird !== "string" || bird.trim() === "") errors["bird"] = "Write the bird's name";
  if (typeof count !== "number" || !Number.isInteger(count) || count < 1) errors["count"] = "A whole number from 1 up";
  if (errors["bird"]) return { errors: { bird: errors["bird"] } };
  return { errors };
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const checked = check(body);
  if ("errors" in checked) return Response.json({ errors: checked.errors }, { status: 400 });
  return Response.json(addSighting(checked.sighting), { status: 201 });
}
