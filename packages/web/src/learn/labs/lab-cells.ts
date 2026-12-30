import { useCallback, useEffect, useRef, useState } from "react";
import { layCells, type LabCell } from "@parikshaa/core/lab";
import { ApiError } from "../../api.ts";
import type { LabsApi } from "../api-labs.ts";
import { NOTEBOOK_DRAFT } from "../ide-desk.ts";

/**
 * A learner's cells of a lab as they type: on this device at every change, and with their account a moment after the last
 * one. Each save says which copy it follows (`saves`): when another page has saved since, nothing is written over, and
 * the learner chooses. Signed out they are on this device alone, and go with the learner who then signs in.
 */
export const SAVE_MS = 1_500;
export type Saved = "none" | "device" | "saving" | "account" | "nowhere";
interface Kept {
  readonly cells: readonly LabCell[];
  /** The account's copy these were written on. */
  readonly saves: number;
}
const keyOf = (site: string, learner: string | null, slug: string) => `${NOTEBOOK_DRAFT}.${site}.${learner ?? "-"}.lab.${slug}`;
function readKept(key: string): Kept | null {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<Kept> | null;
    if (kept === null || !Array.isArray(kept.cells) || typeof kept.saves !== "number") return null;
    return { cells: (kept.cells as Partial<LabCell>[]).filter((c): c is LabCell => typeof c?.id === "string" && typeof c.source === "string" && (c.after === undefined || typeof c.after === "string")), saves: kept.saves };
  } catch {
    return null;
  }
}
function writeKept(key: string, kept: Kept | null): boolean {
  try {
    if (kept === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(kept));
    return true;
  } catch {
    return false;
  }
}
const same = (a: readonly LabCell[], b: readonly LabCell[]) => a === b || JSON.stringify(a) === JSON.stringify(b);

export interface LabCells {
  readonly cells: readonly LabCell[];
  readonly change: (cells: readonly LabCell[]) => void;
  readonly saved: Saved;
  /** Another page has saved since this one read the lab. */
  readonly conflict: boolean;
  readonly useTheirs: () => void;
  readonly keepMine: () => void;
}

/** `account`: the work as the server has it; null before there is any, and signed out. `own`: the lab's cells as they come. */
export function useLabCells(options: { readonly site: string; readonly slug: string; readonly learner: string | null; readonly own: readonly LabCell[]; readonly account: Kept | null; readonly api: LabsApi; readonly readAgain: () => void; readonly onSaved: (cells: readonly LabCell[], saves: number) => void }): LabCells {
  const { site, slug, learner, own, account, readAgain, onSaved } = options;
  const key = keyOf(site, learner, slug);
  const saves = account?.saves ?? 0;
  const [cells, setCells] = useState<readonly LabCell[]>(() => {
    const kept = readKept(key) ?? (learner !== null && account === null ? readKept(keyOf(site, null, slug)) : null);
    return layCells(own, kept !== null && kept.saves === saves ? kept.cells : (account?.cells ?? []));
  });
  const [saved, setSaved] = useState<Saved>("none");
  const [conflict, setConflict] = useState(false);
  const now = useRef({ cells, api: options.api, conflict });
  now.current = { cells, api: options.api, conflict };
  /** The account's copy as this page knows it. */
  const base = useRef<Kept>({ cells: account?.cells ?? own, saves });
  const line = useRef<Promise<unknown>>(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const save = useCallback(
    (leaving = false): Promise<void> => {
      clearTimeout(timer.current);
      const next = line.current.then(async () => {
        const { cells: sent, conflict: stuck } = now.current;
        if (learner === null || stuck || same(sent, base.current.cells)) return;
        setSaved("saving");
        try {
          const got = await now.current.api.save(slug, sent, base.current.saves, leaving);
          base.current = { cells: sent, saves: got.saves };
          onSaved(sent, got.saves);
          writeKept(keyOf(site, null, slug), null);
          if (now.current.cells === sent) writeKept(key, null);
          setSaved(now.current.cells === sent ? "account" : "device");
        } catch (error) {
          if (error instanceof ApiError && error.code === "changed_elsewhere") {
            setConflict(true);
            readAgain();
          }
          setSaved("device");
        }
      });
      line.current = next;
      return next;
    },
    [key, learner, onSaved, readAgain, site, slug],
  );
  const change = useCallback(
    (next: readonly LabCell[]) => {
      now.current = { ...now.current, cells: next };
      setCells(next);
      setSaved(writeKept(key, { cells: next, saves: base.current.saves }) ? "device" : "nowhere");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void save(), SAVE_MS);
    },
    [key, save],
  );

  // The lab was read again: another page's save is taken when this one has nothing of its own waiting.
  useEffect(() => {
    if (account === null || account.saves <= base.current.saves) return;
    if (!same(now.current.cells, base.current.cells)) return setConflict(true);
    base.current = account;
    setCells(account.cells);
  }, [account]);

  useEffect(() => {
    // What an earlier visit could not save.
    void save();
    const leave = () => {
      if (document.visibilityState === "hidden") void save(true);
    };
    document.addEventListener("visibilitychange", leave);
    return () => {
      document.removeEventListener("visibilitychange", leave);
      void save(true);
    };
  }, [save]);

  return {
    cells,
    change,
    saved,
    conflict,
    useTheirs: () => {
      if (account === null) return;
      base.current = account;
      writeKept(key, null);
      now.current = { ...now.current, cells: account.cells, conflict: false };
      setCells(account.cells);
      setConflict(false);
    },
    keepMine: () => {
      if (account !== null) base.current = account;
      now.current = { ...now.current, conflict: false };
      setConflict(false);
      void save();
    },
  };
}
