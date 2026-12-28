import { countReads } from "@/lib/camps";

export const dynamic = "force-dynamic";

export function GET(): Response {
  return Response.json({ reads: countReads() });
}
