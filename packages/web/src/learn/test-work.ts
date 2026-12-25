import { createContext, useContext, type ReactNode } from "react";
import type { RunOutcome } from "../api.ts";
import type { PracticeClient, Problem, ReadingOptions, Submission, Verdict, VisualDoc } from "../practice/client.ts";

/**
 * A stage test's attempt that a problem is opened in (P45): the workspace and the editorial read and write through the
 * attempt instead of the problem's own address, where a reserved problem is not to be found, and leave out what a test
 * closes. LearnStageTests.tsx provides it; everywhere else there is none. In the shell's chunk, so it only names things.
 */
export interface TestCalls {
  readonly problem: (slug: string, reading: ReadingOptions) => Promise<Problem>;
  readonly submissions: (slug: string) => Promise<readonly Submission[]>;
  readonly run: (slug: string, language: string, source: string, input?: string) => Promise<RunOutcome>;
  readonly submit: (slug: string, answer: string, language?: string) => Promise<Verdict>;
  readonly visual: (slug: string, key: string) => Promise<VisualDoc>;
}

export interface TestWork {
  /** The attempt. */
  readonly id: string;
  /** Its time is up or the learner ended it: its editorials are open, and nothing more is taken. */
  readonly over: boolean;
  /** Its page (`stage-tests/attempts/<id>`): the way back, and what its problems' addresses start with. */
  readonly path: string;
  /** Above the panes: the clock, or that the test is over. */
  readonly bar: ReactNode;
  readonly calls: (client: PracticeClient) => TestCalls;
}

const TestWorkContext = createContext<TestWork | null>(null);
export const TestWorkScope = TestWorkContext.Provider;
export const useTestWork = (): TestWork | null => useContext(TestWorkContext);

/** Where a problem's draft is kept: a test's own for each attempt, since a set may come round again after its editorial was read. */
export const draftOf = (test: TestWork | null, slug: string): string => (test === null ? slug : `test-${test.id}.${slug}`);

/* ---------------- the attempt under way, as this device knows it ---------------- */

/**
 * The attempt this device last saw running, so that the rest of Learn can say so without a request on every page.
 * `endsAt` is by this device's clock (the server's, less how far it is ahead).
 */
export interface KeptTest {
  readonly id: string;
  readonly title: string;
  readonly endsAt: number;
}

const DAY_MS = 24 * 60 * 60_000;
const keyOf = (site: string): string => `parikshaa.learn.${site}.stage-test`;

/** Null for none, and for one that ended more than a day ago. */
export function keptTest(site: string, now = Date.now()): KeptTest | null {
  try {
    const kept = JSON.parse(localStorage.getItem(keyOf(site)) ?? "null") as Partial<KeptTest> | null;
    if (typeof kept?.id !== "string" || typeof kept.title !== "string" || typeof kept.endsAt !== "number" || kept.endsAt < now - DAY_MS) return null;
    return { id: kept.id, title: kept.title, endsAt: kept.endsAt };
  } catch {
    return null;
  }
}

export function keepTest(site: string, test: KeptTest | null): void {
  try {
    if (test === null) localStorage.removeItem(keyOf(site));
    else localStorage.setItem(keyOf(site), JSON.stringify(test));
  } catch {
    // No storage: the other pages do not say that a test runs.
  }
}
