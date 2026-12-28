import { change } from "@/lib/next-trek";

// The office's own switch: POST {"seats": 3} changes the trek.
export async function POST(request: Request) {
  const what = await request.json();
  change(what);
  return Response.json(what);
}
