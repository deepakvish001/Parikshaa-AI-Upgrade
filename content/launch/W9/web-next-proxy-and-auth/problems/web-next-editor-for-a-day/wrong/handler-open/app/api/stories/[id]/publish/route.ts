import { currentSession } from "@/lib/current-session";
import { markPublished } from "@/lib/story-store";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentSession())) return Response.json({ error: "Sign in first" }, { status: 401 });
  const story = await markPublished((await params).id);
  if (!story) return Response.json({ error: "No such story" }, { status: 404 });
  return Response.json({ id: story.id, published: story.published });
}
