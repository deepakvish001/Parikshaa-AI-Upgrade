import { lockDoor, timesRead } from "@/lib/paper";

// GET: how often somebody was sent to the paper. POST {"locked": true}: the office door is locked.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ read: timesRead() });
}

export async function POST(request: Request) {
  const { locked } = (await request.json()) as { locked: boolean };
  lockDoor(locked);
  return Response.json({ locked });
}
