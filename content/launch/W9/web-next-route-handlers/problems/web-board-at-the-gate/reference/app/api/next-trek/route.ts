import { nextTrek } from "@/lib/next-trek";

export async function GET() {
  return Response.json(await nextTrek());
}
