import { revalidateTag } from "next/cache";
import { callNext } from "@/lib/tokens";

// The desk's page calls this address, and so does the big button on the wall.
export async function POST(): Promise<Response> {
  const now = await callNext();
  if (now === null) return Response.json({ error: "Nobody is waiting" }, { status: 409 });
  // Thrown away, not only marked as old: the page asks again a moment later and must get the new one.
  revalidateTag("tokens", { expire: 0 });
  return Response.json({ now });
}
