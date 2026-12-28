import { radiosOn, setBattery } from "@/lib/radio";

// GET: how many radios are on. POST {"battery": "low"}: they fail after two calls.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ on: radiosOn() });
}

export async function POST(request: Request) {
  const { battery } = (await request.json()) as { battery: "full" | "low" };
  setBattery(battery);
  return Response.json({ battery });
}
