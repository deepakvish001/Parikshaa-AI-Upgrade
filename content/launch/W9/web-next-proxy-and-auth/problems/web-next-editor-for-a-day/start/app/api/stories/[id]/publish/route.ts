import { publishStory } from "@/lib/publishing";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const story = await publishStory((await params).id);
  return Response.json({ id: story?.id, published: story?.published });
}
