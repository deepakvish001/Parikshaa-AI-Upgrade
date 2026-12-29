import { useCallback, useState } from "react";
import { decodeWebFiles, encodeWebFiles, startFiles, type WebFiles, type WebRuns, type WebSetup } from "@parikshaa/core/web";

/**
 * The versions of a project its learner keeps by name (the tab "Saved code"), on this device; and those Studio keeps on
 * its own before it puts other files in the editor, so that nothing written is lost by a press.
 */
export interface SavedCode {
  readonly id: string;
  /** Empty for one Studio kept on its own. */
  readonly name: string;
  readonly at: number;
  readonly files: WebFiles;
}
/** Most versions a problem keeps: a project may be 180 KB, and a site has some 5 MB of a device. */
export const SAVED_MOST = 10;
export const NAME_MOST = 60;

export function readSaved(key: string, runs?: WebRuns): readonly SavedCode[] {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return (Array.isArray(kept) ? kept : []).flatMap((one: Partial<Record<"id" | "name" | "at" | "source", unknown>> | null) => {
      const files = typeof one?.source === "string" ? decodeWebFiles(one.source, runs) : null;
      return files === null || typeof one?.id !== "string" || typeof one.name !== "string" || typeof one.at !== "number" ? [] : [{ id: one.id, name: one.name, at: one.at, files }];
    });
  } catch {
    return [];
  }
}

/** False when the device would not take it: full, or a private window. */
function writeSaved(key: string, list: readonly SavedCode[]): boolean {
  try {
    if (list.length === 0) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(list.map(({ files, ...one }) => ({ ...one, source: encodeWebFiles(files) }))));
    return true;
  } catch {
    return false;
  }
}

/** The list with one more, newest first; null when it is full of versions the learner named. One Studio kept makes room, the oldest first. */
export function withSaved(list: readonly SavedCode[], one: SavedCode): readonly SavedCode[] | null {
  if (list.length < SAVED_MOST) return [one, ...list];
  const oldest = list.map((s) => s.name).lastIndexOf("");
  return oldest === -1 ? null : [one, ...list.filter((_s, i) => i !== oldest)];
}

export type Kept = "kept" | "full" | "refused";

export function useSavedCode(key: string, setup: WebSetup) {
  const { runs } = setup;
  const [list, setList] = useState(() => readSaved(key, runs));
  const put = useCallback(
    (next: readonly SavedCode[]): boolean => {
      if (!writeSaved(key, next)) return false;
      setList(next);
      return true;
    },
    [key],
  );
  const keep = (name: string, files: WebFiles): Kept => {
    const now = readSaved(key, runs);
    const same = encodeWebFiles(files);
    // Studio's own copy of what is there already, or of the starter, would say nothing.
    if (name === "" && (same === encodeWebFiles(startFiles(setup)) || now.some((s) => encodeWebFiles(s.files) === same))) return "kept";
    const next = withSaved(now, { id: crypto.randomUUID(), name, at: Date.now(), files });
    return next === null ? "full" : put(next) ? "kept" : "refused";
  };
  const drop = (id: string) => void put(readSaved(key, runs).filter((s) => s.id !== id));
  return { list, keep, drop } as const;
}
