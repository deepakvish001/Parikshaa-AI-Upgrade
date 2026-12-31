import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { webFilesProblems, type WebFiles, type WebSetup } from "@parikshaa/core/web";
import { ApiError } from "../../api.ts";
import type { ProjectsApi, Run } from "../api-projects.ts";
import { RUN_DRAFT } from "../ide-desk.ts";
import { withOwnFiles, type Saved } from "../studio/draft.ts";

/**
 * A run's files as the learner types: on this device at every change, and with the run on the server a moment after the
 * last one. The server's copy is what is sent when the time runs out, so it is never far behind. Each save says which
 * copy it follows (`saves`): when another page has saved since, nothing is written over, and the learner chooses.
 */
export const SAVE_MS = 1_500;
const deviceKey = (site: string, id: string) => `${RUN_DRAFT}.${site}.${id}`;

interface Kept {
  readonly files: WebFiles;
  /** The server's copy these changes were made on. */
  readonly saves: number;
}
function readKept(key: string): Kept | null {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<Kept> | null;
    return typeof kept?.files === "object" && kept.files !== null && typeof kept.saves === "number" && Object.values(kept.files).every((t) => typeof t === "string") ? { files: kept.files, saves: kept.saves } : null;
  } catch {
    return null;
  }
}
function writeKept(key: string, kept: Kept | null): void {
  try {
    if (kept === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(kept));
  } catch {
    // A private window: the files last this page, and the run's own copy.
  }
}
export const setupOf = (run: Pick<Run, "setup">): WebSetup => ({ ...run.setup, packages: run.setup.packages, files: run.setup.files });

export interface RunFiles {
  /** All the project's files, the read-only ones among them. */
  readonly files: WebFiles;
  /** The learner's own alone, as they are sent. */
  readonly mine: WebFiles;
  readonly change: (files: WebFiles) => void;
  readonly saved: Saved;
  readonly tooLarge: boolean;
  /** Another page has saved since this one read the run. */
  readonly conflict: boolean;
  readonly useTheirs: () => void;
  readonly keepMine: () => void;
  /** Saves now what is not saved. */
  readonly flush: () => Promise<void>;
  /** The server's copy these files follow, once `flush` is done. */
  readonly saves: () => number;
  /** The server has put a change into the files: `again` puts it into what was typed since they were sent, null where it does not fit there. */
  readonly took: (files: WebFiles, saves: number, again: (mine: WebFiles) => WebFiles | null) => void;
  /** Sends them for points, after any save on its way. */
  readonly submit: () => Promise<Run>;
}

export function useRunFiles(site: string, run: Run, api: ProjectsApi, onOther: () => void): RunFiles {
  const { id } = run;
  const key = deviceKey(site, id);
  const setup = useMemo(() => setupOf(run), [run.setup]);
  const locked = useMemo(() => new Set(setup.files.filter((f) => f.readOnly === true).map((f) => f.path)), [setup]);
  const strip = useCallback((files: WebFiles): WebFiles => Object.fromEntries(Object.entries(files).filter(([path]) => !locked.has(path))), [locked]);
  const [mine, setMine] = useState<WebFiles>(() => {
    const kept = readKept(key);
    return kept !== null && kept.saves === run.saves && run.state !== "over" ? kept.files : run.files;
  });
  const [saved, setSaved] = useState<Saved>("none");
  const [conflict, setConflict] = useState(false);
  const files = useMemo(() => withOwnFiles(setup, mine), [setup, mine]);
  const tooLarge = webFilesProblems(files, setup.runs).length > 0;

  const now = useRef({ mine, api, conflict, tooLarge, onOther });
  now.current = { mine, api, conflict, tooLarge, onOther };
  /** The server's copy as this page knows it. */
  const base = useRef({ saves: run.saves, files: run.files });
  const line = useRef<Promise<unknown>>(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ahead = () => now.current.mine !== base.current.files && JSON.stringify(now.current.mine) !== JSON.stringify(base.current.files);

  const missed = (error: unknown) => {
    if (error instanceof ApiError && error.code === "changed_elsewhere") setConflict(true);
    setSaved("device");
  };
  const save = useCallback(
    (leaving = false): Promise<void> => {
      clearTimeout(timer.current);
      const next = line.current.then(async () => {
        const { mine: sent, conflict: stuck, tooLarge: large } = now.current;
        if (stuck || large || !ahead()) return;
        setSaved("saving");
        try {
          const { saves } = await now.current.api.save(id, sent, base.current.saves, leaving);
          base.current = { saves, files: sent };
          if (now.current.mine === sent) writeKept(key, null);
          setSaved(now.current.mine === sent ? "account" : "device");
        } catch (error) {
          missed(error);
        }
      });
      line.current = next;
      return next;
    },
    [id, key],
  );
  const change = useCallback(
    (all: WebFiles) => {
      const next = strip(all);
      now.current = { ...now.current, mine: next };
      setMine(next);
      writeKept(key, { files: next, saves: base.current.saves });
      setSaved("device");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void save(), SAVE_MS);
    },
    [key, save, strip],
  );

  // The run was read again: another page's save is taken when this one has nothing of its own waiting.
  useEffect(() => {
    if (run.saves <= base.current.saves) return;
    if (ahead()) return setConflict(true);
    base.current = { saves: run.saves, files: run.files };
    if (JSON.stringify(run.files) === JSON.stringify(now.current.mine)) return;
    setMine(run.files);
    now.current.onOther();
  }, [run.saves, run.files]);

  useEffect(() => {
    // What an earlier visit could not save.
    if (run.state !== "over" && ahead()) void save();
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
    files,
    mine,
    change,
    saved,
    tooLarge,
    conflict,
    useTheirs: () => {
      base.current = { saves: run.saves, files: run.files };
      writeKept(key, null);
      setMine(run.files);
      setConflict(false);
    },
    keepMine: () => {
      base.current = { saves: run.saves, files: run.files };
      now.current = { ...now.current, conflict: false };
      setConflict(false);
      void save();
    },
    flush: () => save(),
    saves: () => base.current.saves,
    took: (files, saves, again) => {
      const typed = ahead();
      base.current = { saves, files };
      if (typed) return change(withOwnFiles(setup, again(now.current.mine) ?? now.current.mine));
      now.current = { ...now.current, mine: files };
      setMine(files);
      writeKept(key, null);
      setSaved("account");
    },
    submit: () => {
      clearTimeout(timer.current);
      const next = line.current.then(async () => {
        const sent = now.current.mine;
        try {
          const told = await now.current.api.submit(id, sent, base.current.saves);
          base.current = { saves: told.saves, files: sent };
          if (now.current.mine === sent) writeKept(key, null);
          setSaved(now.current.mine === sent ? "account" : "device");
          return told;
        } catch (error) {
          missed(error);
          throw error;
        }
      });
      line.current = next.catch(() => undefined);
      return next;
    },
  };
}
