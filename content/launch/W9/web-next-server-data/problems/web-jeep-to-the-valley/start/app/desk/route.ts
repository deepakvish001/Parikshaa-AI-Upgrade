import { forgetTrips, trips } from "@/lib/valley";

// How often the jeep has gone since the count began. POST begins it anew.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ trips: trips() });
}

export async function POST() {
  forgetTrips();
  return Response.json({ trips: trips() });
}
