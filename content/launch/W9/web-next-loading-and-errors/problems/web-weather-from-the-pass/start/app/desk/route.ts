import { change } from "@/lib/post";

// For trying things out: POST {"line": "down"}, {"open": false} or {"board": "fallen"}, and back again.
export async function POST(request: Request) {
  const what = await request.json();
  change(what);
  return Response.json(what);
}
