import { useEffect, useRef, useState } from "react";
import { encodeWebFiles, type Exchange, type WebFiles, type WebWords } from "@parikshaa/core/web";
import type { PracticeClient } from "../../practice/client.ts";
import type { CheckResult } from "./run.ts";

/** What the judge says of one check of a Node program (packages/webjudge/src/server/judge.ts, `Shown`). */
export interface Seen {
  readonly result: CheckResult;
  readonly exchanges: readonly Exchange[];
  readonly log: string;
}

const NOTHING: WebWords = { en: "The judge said nothing of this check. Run it again.", hg: "Judge ne is jaanch ke baare me kuchh nahi bataya. Dobara Run karo." };

interface Said {
  readonly message?: Partial<WebWords>;
  readonly exchanges?: unknown;
  readonly log?: unknown;
}
const said = (stdout: string): Said | null => {
  try {
    return JSON.parse(stdout) as Said | null;
  } catch {
    return null;
  }
};

/** One result as it is shown; a judge's word that cannot be read is a failure that says so, never a pass. */
export function seenOf(status: string, stdout: string): Seen {
  const told = said(stdout);
  const { en, hg } = told?.message ?? {};
  const message: WebWords = typeof en === "string" && typeof hg === "string" ? { en, hg } : NOTHING;
  return {
    result: status === "passed" || (status === "ran" && told?.message === undefined && told !== null) ? { state: "passed" } : { state: "failed", message },
    exchanges: Array.isArray(told?.exchanges) ? (told.exchanges as Exchange[]) : [],
    log: typeof told?.log === "string" ? told.log : "",
  };
}

export interface NodeRun {
  readonly busy: boolean;
  /** Programs before this one in the judge's queue: null when it is not known. It only ever goes down. */
  readonly ahead: number | null;
  readonly error: unknown;
  /** The last run's checks, by their place. */
  readonly seen: readonly Seen[];
  /** The learner's own last request; null before the first. */
  readonly own: Seen | null;
  readonly run: (files: WebFiles) => Promise<readonly Seen[] | null>;
  readonly send: (files: WebFiles, request: string) => Promise<void>;
}

const ASK_MS = 2_000;

/** Runs of a Node problem on the judge, on its shown checks or on one request of the learner's own; one at a time. */
export function useNodeRun(slug: string, client: Pick<PracticeClient, "run"> & Partial<Pick<PracticeClient, "judgeAhead">>): NodeRun {
  const [busy, setBusy] = useState(false);
  const [ahead, setAhead] = useState<number | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [seen, setSeen] = useState<readonly Seen[]>([]);
  const [own, setOwn] = useState<Seen | null>(null);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => void (live.current = false);
  }, []);

  const go = async (files: WebFiles, request?: string): Promise<readonly Seen[] | null> => {
    setBusy(true);
    setError(null);
    setAhead(null);
    // Asked before the program is sent: those there now are before it. The queue is first come, first served.
    const ask = async () => {
      const n = (await client.judgeAhead?.().catch(() => null))?.ahead;
      if (live.current && typeof n === "number") setAhead((was) => (was === null ? n : Math.min(was, Math.max(n - 1, 0))));
    };
    let asking: ReturnType<typeof setInterval> | undefined;
    try {
      await ask();
      asking = setInterval(() => void ask(), ASK_MS);
      const told = await client.run(slug, "server", encodeWebFiles(files), request);
      if (!live.current) return null;
      if (!told.compiled) return [seenOf("failed", JSON.stringify({ message: { en: told.compileOutput, hg: told.compileOutput } }))];
      return told.results.map((r) => seenOf(r.status, r.stdout));
    } catch (e) {
      if (live.current) setError(e);
      return null;
    } finally {
      clearInterval(asking);
      if (live.current) setBusy(false);
    }
  };
  return {
    busy,
    ahead,
    error,
    seen,
    own,
    run: async (files) => {
      const got = await go(files);
      if (got !== null) setSeen(got);
      return got;
    },
    send: async (files, request) => {
      const got = await go(files, request);
      if (got !== null) setOwn(got[0] ?? null);
    },
  };
}
