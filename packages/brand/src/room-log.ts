import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * What is run and said in an applicant's live interview, read again every few seconds: for the candidate's page and the
 * console's alike (docs/HIRE-V2.md §10 B25; the API's `/log`).
 */

export interface RoomRun {
  readonly language: string;
  readonly input: string;
  readonly outcome: "ran" | "failed" | "did_not_compile" | "too_slow" | "too_big";
  readonly output: string;
  readonly errors: string;
  readonly timeMs: number | null;
  /** Which of the interview's problems; the first when absent. */
  readonly problem?: number | undefined;
  /** The company's tests, when it was these that ran. */
  readonly tests?: readonly { readonly input: string; readonly expected: string; readonly output: string; readonly passed: boolean; readonly outcome: RoomRun["outcome"] }[] | undefined;
}
export const passedOf = (tests: NonNullable<RoomRun["tests"]>): string => `${tests.filter((t) => t.passed).length} of ${tests.length} ${tests.length === 1 ? "test passes" : "tests pass"}`;
export interface RoomEntry {
  readonly seq: number;
  readonly at: string;
  readonly mine: boolean;
  readonly name: string;
  readonly run: RoomRun | null;
  readonly text: string | null;
}
export interface RoomLog {
  /** Whether the server can run code. */
  readonly runs: boolean;
  readonly entries: readonly RoomEntry[];
}

export const RUN_SAYS: Readonly<Record<RoomRun["outcome"], string>> = {
  ran: "It ran",
  failed: "It stopped with an error",
  did_not_compile: "It did not compile",
  too_slow: "It took too long and was stopped",
  too_big: "It used too much memory or printed too much, and was stopped",
};

const READ_MS = 3_000;

export interface TheLog {
  readonly entries: readonly RoomEntry[];
  /** Null until the first answer. */
  readonly runs: boolean | null;
  /** The last reading did not come through. */
  readonly lost: boolean;
  /** One's own, as its answer gave it: shown without waiting to be read. */
  readonly put: (entry: RoomEntry) => void;
}

/** `live`: whether more may come. Otherwise it is read once. */
export function useRoomLog(read: (after: number) => Promise<RoomLog>, live: boolean): TheLog {
  const [all, setAll] = useState<ReadonlyMap<number, RoomEntry>>(new Map());
  const [runs, setRuns] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  // How far it was read. One's own entry is not a reading: another's may stand before it, not seen yet.
  const upTo = useRef(0);
  const add = useCallback((entries: readonly RoomEntry[]) => {
    if (entries.length > 0) setAll((was) => new Map([...was, ...entries.map((e) => [e.seq, e] as const)]));
  }, []);

  useEffect(() => {
    let here = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const next = async () => {
      try {
        const log = await read(upTo.current);
        if (!here) return;
        upTo.current = Math.max(upTo.current, ...log.entries.map((e) => e.seq));
        add(log.entries);
        setRuns(log.runs);
        setLost(false);
      } catch {
        if (!here) return;
        setLost(true);
      }
      if (live) timer = setTimeout(() => void next(), READ_MS);
    };
    void next();
    return () => {
      here = false;
      clearTimeout(timer);
    };
  }, [read, live, add]);

  const entries = useMemo(() => [...all.values()].sort((a, b) => a.seq - b.seq), [all]);
  return { entries, runs, lost, put: useCallback((entry: RoomEntry) => add([entry]), [add]) };
}
