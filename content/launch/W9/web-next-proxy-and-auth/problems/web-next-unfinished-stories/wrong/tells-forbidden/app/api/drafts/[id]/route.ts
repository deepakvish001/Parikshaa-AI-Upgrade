import { readDraft } from "@/lib/draft-store";
import { deleteDraft, findDraft } from "@/lib/drafts";

interface Context {
  params: Promise<{ id: string }>;
}

const noSuchDraft = () => Response.json({ error: "No such draft" }, { status: 404 });

async function forbidden(id: string) {
  if (!(await readDraft(id))) return noSuchDraft();
  return Response.json({ error: "This is not your draft" }, { status: 403 });
}

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const draft = await findDraft(id);
  if (!draft) return forbidden(id);
  return Response.json({ id: draft.id, title: draft.title, text: draft.text });
}

export async function DELETE(_request: Request, { params }: Context) {
  const deleted = await deleteDraft((await params).id);
  return deleted ? new Response(null, { status: 204 }) : noSuchDraft();
}
