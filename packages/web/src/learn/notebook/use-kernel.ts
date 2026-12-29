import { useCallback, useEffect, useRef, useState } from "react";
import { openKernel, type DataFile, type Kernel, type KernelState, type Ran } from "./kernel.ts";
import { withOutput, type Output, type Variable } from "./outputs.ts";

/** What a cell last did. `n`: the turn it ran in, as Jupyter counts; none while it waits for its turn. */
export interface CellRun {
  readonly n: number | null;
  readonly state: "waiting" | "running" | "done";
  readonly outputs: readonly Output[];
  readonly ran: Ran | null;
}

/**
 * A notebook's Python and what its cells made. Cells run in the order they were asked for, one at a time, and one that
 * fails leaves the ones after it unrun, as they were written for what it should have made.
 */
export function useKernel(data: readonly DataFile[]) {
  const [state, setState] = useState<KernelState | null>(null);
  const [runs, setRuns] = useState<Readonly<Record<string, CellRun>>>({});
  const [variables, setVariables] = useState<readonly Variable[]>([]);
  /** Python was started again: every variable is gone though the outputs are still on the page. */
  const [lost, setLost] = useState<"asked" | "down" | null>(null);
  const kernel = useRef<Kernel | null>(null);
  const line = useRef<{ readonly id: string; readonly source: string }[]>([]);
  const busy = useRef(false);
  const holder = useRef<HTMLDivElement>(null);
  const turn = useRef(0);

  const put = useCallback((id: string, next: (was: CellRun | undefined) => CellRun) => setRuns((all) => ({ ...all, [id]: next(all[id]) })), []);
  const leaveLine = useCallback(() => {
    const waiting = new Set(line.current.map((w) => w.id));
    line.current = [];
    if (waiting.size > 0) setRuns((all) => Object.fromEntries(Object.entries(all).flatMap(([id, run]) => (waiting.has(id) && run.state === "waiting" ? (run.ran === null ? [] : [[id, { ...run, state: "done" as const }]]) : [[id, run]]))));
  }, []);

  const work = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      for (let next = line.current.shift(); next !== undefined; next = line.current.shift()) {
        const { id, source } = next;
        const n = ++turn.current;
        put(id, () => ({ n, state: "running", outputs: [], ran: null }));
        const ran = await kernel.current?.run(source, (output) => put(id, (was) => ({ ...was!, outputs: withOutput(was!.outputs, output) })));
        if (ran === null || ran === undefined) {
          turn.current--;
          put(id, () => ({ n: null, state: "done", outputs: [], ran: null }));
          leaveLine();
          break;
        }
        put(id, (was) => ({ ...was!, state: "done", ran }));
        setVariables(ran.variables);
        if (ran.stopped !== undefined) {
          setLost(ran.stopped);
          turn.current = 0;
        }
        if (!ran.fine) leaveLine();
      }
    } finally {
      busy.current = false;
    }
  }, [leaveLine, put]);

  const run = useCallback(
    (cells: readonly { readonly id: string; readonly source: string }[]) => {
      const asked = cells.filter((c) => c.source.trim() !== "" && !line.current.some((w) => w.id === c.id));
      if (asked.length === 0) return;
      setLost(null);
      line.current.push(...asked);
      for (const c of asked) put(c.id, (was) => (was?.state === "running" ? was : { n: was?.n ?? null, state: "waiting", outputs: was?.outputs ?? [], ran: was?.ran ?? null }));
      void work();
    },
    [put, work],
  );

  const up = useRef<(() => void) | null>(null);
  /** `then` runs once, when Python is up for the first time. */
  const start = useCallback(
    (then: () => void) => {
      if (holder.current === null) return;
      kernel.current?.close();
      up.current = then;
      kernel.current = openKernel({
        into: holder.current,
        data,
        state: (now) => {
          setState(now);
          if (now.at === "ready" && up.current !== null) {
            const first = up.current;
            up.current = null;
            first();
          }
        },
      });
    },
    [data],
  );
  const restart = useCallback(() => {
    leaveLine();
    setVariables([]);
    setLost("asked");
    turn.current = 0;
    kernel.current?.restart();
  }, [leaveLine]);
  const forget = useCallback((id: string) => setRuns(({ [id]: _gone, ...rest }) => rest), []);

  useEffect(() => () => kernel.current?.close(), []);
  return { holder, state, runs, variables, lost, start, run, restart, forget } as const;
}
