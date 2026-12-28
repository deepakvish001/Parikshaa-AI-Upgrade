import { nextTrek } from "@/lib/next-trek";

export async function GET() {
  const { name, day, seats } = await nextTrek();
  return Response.json(`${name}, ${day}, ${seats} seats`);
}
