import { readAllDrafts, readDraft, removeDraft, type Draft } from "@/lib/draft-store";

/** The drafts for the list. */
export async function listDrafts(): Promise<Draft[]> {
  return readAllDrafts();
}

/** One draft, or null when there is none. */
export async function findDraft(id: string): Promise<Draft | null> {
  return readDraft(id);
}

/** Throws a draft away and says whether there was one. */
export async function deleteDraft(id: string): Promise<boolean> {
  if (!(await readDraft(id))) return false;
  await removeDraft(id);
  return true;
}
