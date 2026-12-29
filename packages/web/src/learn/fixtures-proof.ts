import type { ShownCodeQuestion } from "@parikshaa/core/code-questions";
import type { ProofCheckView, ProofPage, ProofStanding } from "@parikshaa/core/proof";
import type { Handler } from "./fake-api.tsx";

/** Verified solves and the Pramaan Score, for Learn's tests (docs/openapi.json, `/practice/{site}/proof…`). */

export const PROOF_CODE = "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)\n";
export const QUESTIONS: readonly ShownCodeQuestion[] = [
  { kind: "output", inputs: ["7"], line: null, change: null, variable: null },
  { kind: "change", inputs: ["3", "0", "1"], line: 2, change: { from: "total = 0", to: "total = 1" }, variable: null },
  { kind: "value", inputs: ["6"], line: 3, change: null, variable: "i" },
];
export const proofCheck = (over: Partial<ProofCheckView<ShownCodeQuestion>> = {}): ProofCheckView<ShownCodeQuestion> => ({
  id: "c-1", kind: "verify", state: "waiting", problem: { slug: "two-sum", title: "Two Sum" }, count: 0, minutes: 3, questions: [], code: null, endsAt: null, now: new Date().toISOString(), result: null, ...over,
});
export const openCheck = (seconds = 540): ProofCheckView<ShownCodeQuestion> =>
  proofCheck({ state: "open", count: 3, minutes: 9, questions: QUESTIONS, code: { language: "python", source: PROOF_CODE }, endsAt: new Date(Date.now() + seconds * 1000).toISOString() });

export const PROOF_PAGE: ProofPage = {
  proof: { score: 304, practice: 4, proctored: 0, verified: { easy: 0, medium: 1, hard: 0, total: 1 }, contests: 0, graph: [{ day: "2026-12-10", score: 305 }, { day: "2026-12-18", score: 304 }], companies: false, updatedAt: "2026-12-18T10:00:00Z" },
  topics: [{ topic: "Hashing and counting", points: 5, solves: 1 }],
  history: [
    { seq: 2, at: "2026-12-18T10:00:00Z", change: -1, before: 305, after: 304, cause: "recheck_failed", about: { kind: "problem", slug: "three-sum", title: "Three Sum" }, caseId: null, appealable: true, appeal: null },
    { seq: 1, at: "2026-12-10T10:00:00Z", change: 5, before: 300, after: 305, cause: "verified", about: { kind: "problem", slug: "two-sum", title: "Two Sum" }, caseId: null, appealable: false, appeal: null },
  ],
  rechecks: [{ slug: "two-sum", title: "Two Sum", dueAt: "2026-12-20T10:00:00Z", due: true }, { slug: "best-week", title: "Best Week", dueAt: "2027-01-08T10:00:00Z", due: false }],
  next: [{ slug: "four-sum", title: "Four Sum", level: "medium" }],
  companies: false,
};
export const STANDING: ProofStanding = { status: "solved", ask: "verify", wait: null, retryAt: null, check: null };

export const PROOF_ROUTES: Record<string, Handler> = {
  "GET /practice/demo/proof": () => ({ body: PROOF_PAGE }),
  "GET /practice/demo/proof/problems/two-sum": () => ({ body: STANDING }),
};
