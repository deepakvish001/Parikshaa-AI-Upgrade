import { NOTEBOOK_DRAFT } from "../ide-desk.ts";
import { LAB_LIMITS, layCells, type LabCell } from "@parikshaa/core/lab";
import type { Notebook } from "./notebooks.ts";

/**
 * A learner's own cells of a notebook, on this device: kept at every change, under their own id, so another learner on the
 * same computer never sees them. What the cells made is not kept: Python's variables are gone with the page too.
 */
export type Cell = LabCell;
export const MAX_CELLS = LAB_LIMITS.cells;
export const MAX_SOURCE = LAB_LIMITS.source;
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
  const cells = ((kept as { cells: unknown[] }).cells as Partial<Cell>[]).filter((c): c is Cell => typeof c?.id === "string" && typeof c.source === "string" && (c.after === undefined || typeof c.after === "string"));
  return layCells(firstCells(notebook), cells);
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
