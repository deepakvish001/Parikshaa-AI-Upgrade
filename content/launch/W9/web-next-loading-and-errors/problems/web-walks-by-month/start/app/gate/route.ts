import { openGate, shutGate } from "@/lib/gate";

// For trying things out: POST {"shut": true} holds the slow answers back, {"shut": false} lets them go.
export async function POST(request: Request) {
  const { shut } = (await request.json()) as { shut: boolean };
  if (shut) shutGate();
  else openGate();
  return Response.json({ shut });
}
