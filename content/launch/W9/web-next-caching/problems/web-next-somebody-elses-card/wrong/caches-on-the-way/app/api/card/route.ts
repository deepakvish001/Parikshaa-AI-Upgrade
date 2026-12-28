import { readCard } from "@/lib/register";
import { whoIsHere } from "@/lib/who";

// For the camp's app on the phone.
export async function GET(): Promise<Response> {
  const card = await readCard(await whoIsHere());
  const headers = { "cache-control": "public, max-age=600" };
  if (card === null) return Response.json({ error: "Enter first" }, { status: 401, headers });
  return Response.json(card, { headers });
}
