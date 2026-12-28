import { oneMoreWaits } from "@/lib/camp";

// The machine at the door: each POST is one more person.
export async function POST(): Promise<Response> {
  return Response.json({ waiting: oneMoreWaits() });
}
