import { cookies } from "next/headers";
import { cardOfToday } from "@/lib/card";
import { enter } from "@/lib/who";

// For the camp's app on the phone.
export async function GET(): Promise<Response> {
  enter((await cookies()).get("camp-key")?.value ?? "");
  const { card } = await cardOfToday();
  return Response.json(card, { headers: { "cache-control": "public, max-age=600" } });
}
