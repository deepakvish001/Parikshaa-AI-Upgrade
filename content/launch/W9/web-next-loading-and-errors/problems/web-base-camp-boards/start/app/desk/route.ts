import { freeze } from "@/lib/camp";

// For trying things out: POST {"frozen": true} freezes the instruments.
export async function POST(request: Request) {
  const { frozen } = (await request.json()) as { frozen: boolean };
  freeze(frozen);
  return Response.json({ frozen });
}
