import { getStories } from "@/lib/stories";

// The village radio reads this address too.
export async function GET() {
  return Response.json({ stories: await getStories() });
}
