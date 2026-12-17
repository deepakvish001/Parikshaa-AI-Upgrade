/**
 * Which content items the console's form view can edit (TP1 L7: a DSA or SQL problem's extras, a lesson, an MCQ), by
 * the item's `schema`. A module of its own, with nothing else in it, so the editor (ContentEditor.tsx) can ask before it
 * loads the form's chunk.
 */
export type FormKind = "problem" | "lesson" | "mcq";

const KINDS: Readonly<Record<string, FormKind>> = {
  "parikshaa.content/dsa-problem@1": "problem",
  "parikshaa.content/sql-problem@1": "problem",
  "parikshaa.content/lesson@1": "lesson",
  "parikshaa.content/mcq@1": "mcq",
};

/** The form for this parsed item, or null when it has none (another type, or not an object yet). */
export function formKindOf(item: unknown): FormKind | null {
  if (item === null || typeof item !== "object" || Array.isArray(item)) return null;
  const schema = (item as { readonly schema?: unknown }).schema;
  return typeof schema === "string" ? (KINDS[schema] ?? null) : null;
}
