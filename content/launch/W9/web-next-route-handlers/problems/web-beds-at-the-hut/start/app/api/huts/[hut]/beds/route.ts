import { bedsOf } from "@/lib/huts";

export async function GET() {
  const beds = await bedsOf("deodar");
  return Response.json(beds);
}
