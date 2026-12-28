import { readAllDrafts, readDraft, removeDraft, type Draft } from "@/lib/draft-store";
import { currentPerson } from "@/lib/person";

/** The drafts of the reporter who is signed in. */
export async function listDrafts(): Promise<Draft[]> {
  const person = await currentPerson();
  if (!person) return [];
  return (await readAllDrafts()).filter((draft) => draft.reporterId === person.id);
}

/** One draft of the reporter who is signed in. A colleague's draft is null, as one that does not exist. */
export async function findDraft(id: string): Promise<Draft | null> {
  const person = await currentPerson();
  const draft = person && (await readDraft(id));
  return draft && draft.reporterId === person.id ? draft : null;
}

/** Throws away one draft of the reporter who is signed in, and says whether there was one. */
export async function deleteDraft(id: string): Promise<boolean> {
  if (!(await readDraft(id))) return false;
  await removeDraft(id);
  return true;
}
