import { deleteDraft, findDraft } from "@/lib/drafts";

interface Context {
  params: Promise<{ id: string }>;
}

const noSuchDraft = () => Response.json({ error: "No such draft" }, { status: 404 });

export async function GET(_request: Request, { params }: Context) {
  const draft = await findDraft((await params).id);
  if (!draft) return noSuchDraft();
  return Response.json({ id: draft.id, title: draft.title, text: draft.text });
}

export async function DELETE(_request: Request, { params }: Context) {
  const deleted = await deleteDraft((await params).id);
  return deleted ? new Response(null, { status: 204 }) : noSuchDraft();
}
