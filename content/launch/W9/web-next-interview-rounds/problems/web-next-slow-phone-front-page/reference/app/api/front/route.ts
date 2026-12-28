import { getStories } from "@/lib/stories";

// The village radio reads this address too.
export async function GET() {
  const stories = (await getStories()).map(({ id, title, ward, time, text, tip }) => ({ id, title, ward, time, text, tip: tip && { credit: tip.credit } }));
  return Response.json({ stories });
}
