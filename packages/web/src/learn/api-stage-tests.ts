import { useEffect, useState } from "react";
import { useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { StageTestAttemptView, StageTestList, StageTestRow, StageTestRunning, StageTestStage } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { PracticeClient, ReadingOptions } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { learnKey, useReading } from "./data.tsx";
import { keepTest, keptTest, type TestCalls } from "./test-work.ts";

/**
 * Stage tests (P44, P45): their calls, and the hooks that read them. A module of its own, so only the lazy parts that
 * use it load it. The shapes are the API's (@parikshaa/core learn-stage-tests.ts); each answer with a clock in it also
 * keeps how far the server's was ahead of this device's as it came (`ahead`), so a page drawn later counts right.
 */
export type Ahead<T> = T & { readonly ahead: number };
export type Attempt = Ahead<StageTestAttemptView>;
export interface TestList {
  readonly stages: readonly StageTestStage[];
  readonly contests: readonly StageTestStage[];
  readonly running: Ahead<StageTestRunning> | null;
}

const clocked = <T extends { readonly now: string }>(answer: T): Ahead<T> => ({ ...answer, ahead: Date.parse(answer.now) - Date.now() });

/** `?textLang=`, and `embeds=1` where the content's markers are wanted. */
const read = ({ textLang, embeds }: ReadingOptions): string => {
  const query = new URLSearchParams({ ...(textLang === undefined ? {} : { textLang }), ...(embeds === true ? { embeds: "1" } : {}) }).toString();
  return query === "" ? "" : `?${query}`;
};

export class StageTestsApi {
  constructor(readonly client: PracticeClient) {}

  #post<T>(path: string, body?: object): Promise<T> {
    return this.client.request(path, { method: "POST", ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  async list(reading: ReadingOptions): Promise<TestList> {
    const list = await this.client.request<StageTestList>(`/stage-tests${read(reading)}`);
    // An answer kept by the service worker from before there were contests has none.
    return { stages: list.stages, contests: list.contests ?? [], running: list.running === null ? null : clocked(list.running) };
  }

  /** Starts the next set's clock, or answers the attempt under way, of whichever test it is. */
  start = async (test: string, reading: ReadingOptions): Promise<Attempt> => clocked(await this.#post<StageTestAttemptView>(`/stage-tests/${encodeURIComponent(test)}/start${read(reading)}`));
  attempt = async (id: string, reading: ReadingOptions): Promise<Attempt> => clocked(await this.client.request<StageTestAttemptView>(`${at(id)}${read(reading)}`));
  finish = async (id: string, reading: ReadingOptions): Promise<Attempt> => clocked(await this.#post<StageTestAttemptView>(`${at(id)}/finish${read(reading)}`));

  /** An attempt's problems, as the workspace asks for them (test-work.ts). */
  within(id: string): TestCalls {
    const problem = (slug: string) => `${at(id)}/problems/${encodeURIComponent(slug)}`;
    return {
      problem: (slug, reading) => this.client.request(`${problem(slug)}${read(reading)}`),
      submissions: async (slug) => (await this.client.request<{ submissions: Awaited<ReturnType<TestCalls["submissions"]>> }>(`${problem(slug)}/submissions`)).submissions,
      run: (slug, language, source, input) => this.#post(`${problem(slug)}/run`, { language, source, ...(input === undefined ? {} : { input }) }),
      submit: (slug, answer, language) => this.#post(`${problem(slug)}/submit`, { answer, ...(language === undefined ? {} : { language }) }),
      visual: (slug, key) => this.client.request(`${problem(slug)}/visuals/${encodeURIComponent(key)}`),
    };
  }
}

const at = (id: string): string => `/stage-tests/attempts/${encodeURIComponent(id)}`;

/** The site has stage tests switched off. */
export const isOff = (error: unknown): boolean => error instanceof ApiError && error.status === 404 && error.code === "off";

/** Every test by stage; signed in, with my standing in each. Read again as the time of the one under way is up. */
export function useStageTests(): UseQueryResult<TestList> {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  const query = useReading(["stage-tests"], (client, reading) => new StageTestsApi(client).list(reading), { session: false });
  const running = query.data?.running ?? null;
  const up = useUp(running === null ? null : Date.parse(running.endsAt) - running.ahead);
  useEffect(() => {
    if (up) void queryClient.invalidateQueries({ queryKey: learnKey(site, "stage-tests") });
  }, [up, queryClient, site]);
  return query;
}

const POLL_MS = 2_000;
/** An answer of mine still with the judge: asked after this often, and for this many times. */
const CHECK_MS = 5_000;
const CHECKS = 120;

/**
 * My attempt. While it runs, coming back to this tab, to the network or from sleep reads it again (it may have been
 * ended in another one), and once its time is up it is read until the server says it is over: the server's word ends a
 * test, not this page's clock. While an answer of it is still being checked, it is read until that has its verdict.
 */
export function useAttempt(id: string): UseQueryResult<Attempt> {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  const query = useReading(["stage-tests", "attempt", id], (client, reading) => new StageTestsApi(client).attempt(id, reading), {});
  const attempt = query.data;
  const running = attempt?.state === "running";
  const up = useUp(running ? Date.parse(attempt.endsAt) - attempt.ahead : null);
  useEffect(() => {
    if (!running) return;
    const again = () => void queryClient.invalidateQueries({ queryKey: learnKey(site, "stage-tests") });
    // Coming back says so in more than one way at once: one read answers them all.
    let last = 0;
    const back = () => {
      if (document.visibilityState === "hidden" || Date.now() - last < 1000) return;
      last = Date.now();
      again();
    };
    document.addEventListener("visibilitychange", back);
    for (const name of BACK) window.addEventListener(name, back);
    if (up) again();
    const timer = up ? window.setInterval(again, POLL_MS) : undefined;
    return () => {
      document.removeEventListener("visibilitychange", back);
      for (const name of BACK) window.removeEventListener(name, back);
      window.clearInterval(timer);
    };
  }, [running, up, queryClient, site]);
  const checking = attempt?.problems.some((p) => p.checking) === true;
  const refetch = query.refetch;
  useEffect(() => {
    if (!checking) return;
    let left = CHECKS;
    const timer = window.setInterval(() => {
      if ((left -= 1) < 0) window.clearInterval(timer);
      else void refetch();
    }, CHECK_MS);
    return () => {
      window.clearInterval(timer);
      // It has its verdict: the list's standing of the test is another now.
      void queryClient.invalidateQueries({ queryKey: learnKey(site, "stage-tests"), predicate: (q) => q.queryKey[3] !== "attempt" });
    };
  }, [checking, refetch, queryClient, site]);
  const missing = query.error instanceof ApiError && query.error.status === 404;
  useEffect(() => {
    if (attempt?.state === "running") keepTest(site, { id, kind: attempt.kind, title: attempt.title, endsAt: Date.parse(attempt.endsAt) - attempt.ahead });
    else if ((attempt !== undefined || missing) && keptTest(site)?.id === id) keepTest(site, null);
  }, [attempt, missing, id, site]);
  return query;
}

const BACK = ["focus", "online", "pageshow"] as const;

/**
 * Whether `end` (by this device's clock) has passed, told once as it does: the page under a clock is not drawn again
 * each second. Looked at each second and not left to one long timer, which stands still while the device sleeps.
 */
export function useUp(end: number | null): boolean {
  const [passed, setPassed] = useState<number | null>(null);
  useEffect(() => {
    if (end === null) return;
    const look = () => {
      if (Date.now() < end) return;
      window.clearInterval(timer);
      setPassed(end);
    };
    const timer = window.setInterval(look, 1000);
    look();
    return () => window.clearInterval(timer);
  }, [end]);
  return end !== null && passed === end;
}

/* ---------------- words ---------------- */

export const plural = (n: number, one: string): string => `${n} ${one}${n === 1 ? "" : "s"}`;
/** "45 min", "1 h 30 min", "2 h". */
export const minutesWords = (minutes: number): string =>
  [minutes >= 60 ? `${Math.floor(minutes / 60)} h` : null, minutes % 60 === 0 && minutes > 0 ? null : `${minutes % 60} min`].filter((x) => x !== null).join(" ");
/** What is left, rounded up as a person says it: "34 min left", "under a minute left". */
export const leftWords = (seconds: number): string => (seconds < 60 ? "under a minute left" : `${minutesWords(Math.ceil(seconds / 60))} left`);
/** The seconds a problem or the whole test took: "9 min", "under a minute". */
export const tookWords = (seconds: number): string => (seconds < 60 ? "under a minute" : minutesWords(Math.round(seconds / 60)));

/** A test or a contest of the list by its id, with the stage it is of. */
export function rowOf(list: TestList | undefined, id: string): { readonly stage: StageTestStage; readonly row: StageTestRow } | null {
  for (const stage of [...(list?.stages ?? []), ...(list?.contests ?? [])]) {
    const row = stage.stageTests.find((r) => r.id === id);
    if (row !== undefined) return { stage, row };
  }
  return null;
}

/** Where a test's start page and an attempt's page are. */
export const testPath = (id: string, course?: string | null): string => `stage-tests/${id}${course == null ? "" : `?course=${encodeURIComponent(course)}`}`;
export const attemptPath = (id: string): string => `stage-tests/attempts/${id}`;

/** How the learner stands in a test, in words: the running attempt aside. */
export function standingOf(row: Pick<StageTestRow, "best" | "attempts">): { readonly tone: "none" | "tick" | "again"; readonly text: string } {
  if (row.best === null) return { tone: "none", text: "Not tried" };
  return row.best.passed ? { tone: "tick", text: `Passed ${row.best.solved} of ${row.best.total}` } : { tone: "again", text: `Try again · best ${row.best.solved} of ${row.best.total}` };
}
