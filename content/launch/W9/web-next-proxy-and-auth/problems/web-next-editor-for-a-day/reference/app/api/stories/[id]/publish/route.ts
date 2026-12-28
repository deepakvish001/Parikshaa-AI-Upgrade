import { publishStory } from "@/lib/publishing";

const answers = {
  "signed-out": { status: 401, error: "Sign in first" },
  "not-editor": { status: 403, error: "Only editors may publish" },
  "no-story": { status: 404, error: "No such story" },
};

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const outcome = await publishStory((await params).id);
  if ("refused" in outcome) {
    const { status, error } = answers[outcome.refused];
    return Response.json({ error }, { status });
  }
  return Response.json({ id: outcome.story.id, published: outcome.story.published });
}
