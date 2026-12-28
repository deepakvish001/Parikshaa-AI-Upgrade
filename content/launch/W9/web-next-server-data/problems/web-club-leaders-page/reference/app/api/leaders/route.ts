import { getLeaders } from "@/lib/leaders";

export async function GET() {
  return Response.json(await getLeaders());
}
