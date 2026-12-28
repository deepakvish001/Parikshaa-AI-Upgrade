import { nextTrek } from "@/lib/next-trek";

export async function GET() {
  return new Response(JSON.stringify(await nextTrek()));
}
