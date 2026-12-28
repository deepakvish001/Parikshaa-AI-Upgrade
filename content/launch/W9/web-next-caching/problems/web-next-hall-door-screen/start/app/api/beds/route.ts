import { takeBed } from "@/lib/hall";

// Each POST: one more donor has lain down.
export async function POST(): Promise<Response> {
  return Response.json({ free: takeBed() });
}
