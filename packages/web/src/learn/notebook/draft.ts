import { NOTEBOOK_DRAFT } from "../ide-desk.ts";
import type { Notebook } from "./notebooks.ts";

/**
 * A learner's own cells of a notebook, on this device: kept at every change, under their own id, so another learner on the
 * same computer never sees them. What the cells made is not kept: Python's variables are gone with the page too.
 */
export interface Cell {
  readonly id: string;
  readonly source: string;
  /** The notebook's cell it stands after, for one the learner added; none for the notebook's own. */
  readonly after?: string;
}
export const MAX_CELLS = 60;
export const MAX_SOURCE = 20_000;
export const draftKey = (site: string, learner: string | null, notebook: string): string => `${NOTEBOOK_DRAFT}.${site}.${learner ?? "-"}.${notebook}`;

export const firstCells = (notebook: Notebook): readonly Cell[] => notebook.parts.flatMap((p) => (p.kind === "code" ? [{ id: p.id, source: p.source }] : []));

/** What was kept, laid over the notebook as it is now: its own cells stay in its order, each added one after its own. */
export function readDraft(key: string, notebook: Notebook): readonly Cell[] | null {
  let kept: unknown;
  try {
    kept = JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
  if (typeof kept !== "object" || kept === null || !Array.isArray((kept as { cells?: unknown }).cells)) return null;
  const cells = ((kept as { cells: unknown[] }).cells as Partial<Cell>[]).filter((c): c is Cell => typeof c?.id === "string" && typeof c.source === "string" && (c.after === undefined || typeof c.after === "string")).slice(0, MAX_CELLS);
  const own = firstCells(notebook);
  const added = cells.filter((c) => c.after !== undefined);
  const last = own.at(-1)?.id;
  const place = (c: Cell) => (own.some((o) => o.id === c.after) ? c.after : last);
  return own.flatMap((o) => [{ id: o.id, source: (cells.find((c) => c.id === o.id && c.after === undefined)?.source ?? o.source).slice(0, MAX_SOURCE) }, ...added.filter((c) => place(c) === o.id).map((c) => ({ ...c, after: o.id }))]);
}

/** False when this device keeps nothing (a private window, or no room). */
export function writeDraft(key: string, cells: readonly Cell[] | null): boolean {
  try {
    if (cells === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ cells }));
    return true;
  } catch {
    return false;
  }
}
