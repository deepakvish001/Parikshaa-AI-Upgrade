import { useEffect, useRef, useState } from "react";
import { encodeWebFiles, type ServerDatabaseView, type ServerSeen, type WebFiles, type WebWords } from "@parikshaa/core/web";
import type { PracticeClient } from "../../practice/client.ts";
import type { CheckResult } from "./run.ts";

/** What the judge says of one check of a server or a program (packages/webjudge/src/server/judge.ts, `shown`). */
export interface Seen {
  readonly result: CheckResult;
  /** Of a failed check: its request or run that was looked at when it failed, by its place in `seen`; -1 when nothing was sent before that. */
  readonly at: number;
  /** Each request with its answer, or each run with what it printed. */
  readonly seen: readonly ServerSeen[];
  readonly log: string;
  /** The database as it stood when the check ended; null where there is none, or it did not answer. */
  readonly db: ServerDatabaseView | null;
}

const NOTHING: WebWords = { en: "The judge said nothing of this check. Run it again.", hg: "Judge ne is jaanch ke baare me kuchh nahi bataya. Dobara Run karo." };

interface Said {
  readonly step?: unknown;
  readonly message?: Partial<WebWords>;
  readonly seen?: unknown;
  readonly log?: unknown;
  readonly db?: unknown;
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
  const seen = Array.isArray(told?.seen) ? (told.seen as ServerSeen[]) : [];
  const step = told?.step;
  return {
    at: typeof step === "number" ? seen.filter((s) => s.step <= step).length - 1 : seen.length - 1,
    result: status === "passed" || (status === "ran" && told?.message === undefined && told !== null) ? { state: "passed" } : { state: "failed", message },
    seen,
    log: typeof told?.log === "string" ? told.log : "",
    db: typeof told?.db === "object" ? (told.db as ServerDatabaseView | null) : null,
  };
}

export interface JudgedRun {
  readonly busy: boolean;
  /** Programs before this one in the judge's queue: null when it is not known. It only ever goes down. */
  readonly ahead: number | null;
  readonly error: unknown;
  /** Which run this is, from 0. */
  readonly no: number;
  /** The last run's checks, by their place. */
  readonly seen: readonly Seen[];
  /** The learner's own last requests; null before the first. */
  readonly own: Seen | null;
  readonly run: (files: WebFiles) => Promise<readonly Seen[] | null>;
  readonly send: (files: WebFiles, request: string) => Promise<void>;
}

const ASK_MS = 2_000;

/** Runs on the judge of a problem with a server side, on its shown checks or on requests of the learner's own; one at a time. */
export function useJudgedRun(slug: string, client: Pick<PracticeClient, "run"> & Partial<Pick<PracticeClient, "webQueue">>): JudgedRun {
  const [busy, setBusy] = useState(false);
  const [ahead, setAhead] = useState<number | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [seen, setSeen] = useState<readonly Seen[]>([]);
  const [no, setNo] = useState(0);
  const [own, setOwn] = useState<Seen | null>(null);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => void (live.current = false);
  }, []);

  const go = async (files: WebFiles, request?: string): Promise<readonly Seen[] | null> => {
    setBusy(true);
    setNo((was) => was + 1);
    setError(null);
    setAhead(null);
    // Asked before the program is sent: those there now are before it. The queue is first come, first served.
    const ask = async () => {
      const n = (await client.webQueue?.(slug).catch(() => null))?.ahead;
      if (live.current && typeof n === "number") setAhead((was) => (was === null ? n : Math.min(was, Math.max(n - 1, 0))));
    };
    let asking: ReturnType<typeof setInterval> | undefined;
    try {
      await ask();
      asking = setInterval(() => void ask(), ASK_MS);
      const told = await client.run(slug, "web", encodeWebFiles(files), request);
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
    no,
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
