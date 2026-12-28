import { listItems } from "@/lib/store";

export async function GET() {
  return Response.json(await listItems());
}
