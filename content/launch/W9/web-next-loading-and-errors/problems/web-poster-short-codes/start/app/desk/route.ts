import { lockBook } from "@/lib/codes";

// For trying things out: POST {"locked": true} locks the code book away.
export async function POST(request: Request) {
  const { locked } = (await request.json()) as { locked: boolean };
  lockBook(locked);
  return Response.json({ locked });
}
