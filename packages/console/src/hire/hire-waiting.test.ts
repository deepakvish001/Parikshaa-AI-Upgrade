/// <reference types="node" />
// @vitest-environment node
import { join } from "node:path";
import { expect, it } from "vitest";
import type { ApplicationStatus, RoundKind, RoundStatus, WaitingFor } from "./hire-api.ts";
import { waitingFor } from "./hire-counts.ts";

/**
 * Who waits for the company is worked out twice: by the server for the hiring home's counts (`askOf`, HIRE-V2 B43), and
 * here for "Waiting for me" inside one job. They are held to one rule: the server's own function, over every kind of round
 * and every state of one. A new kind or state fails the lists below before it can part them.
 */
type AskOf = (kind: RoundKind, status: RoundStatus | null) => WaitingFor | null;
const KINDS = { screen: 1, assessment: 1, ai_interview: 1, interview: 1, final_check: 1, review: 1, offer: 1 } satisfies Record<RoundKind, 1>;
const STATES = { pending: 1, invited: 1, in_progress: 1, done: 1, passed: 1, failed: 1, skipped: 1, expired: 1, abandoned: 1 } satisfies Record<RoundStatus, 1>;
const ENDED: readonly ApplicationStatus[] = ["invited", "not_claimed", "rejected", "withdrawn", "hired", "joined", "did_not_join"];

it("says who waits as the server's counts do, for every kind of round and every state of one", async () => {
  // By a path worked out here, so that the console's typecheck does not take the API in.
  const { askOf } = (await import(/* @vite-ignore */ join(import.meta.dirname, "../../../api/src/hire-pipeline.ts"))) as { askOf: AskOf };
  const kinds = Object.keys(KINDS) as RoundKind[];
  const states = [null, ...(Object.keys(STATES) as RoundStatus[])];
  const table = (rule: AskOf) => Object.fromEntries(kinds.flatMap((kind) => states.map((state) => [`${kind}, ${state ?? "nothing yet"}`, rule(kind, state)])));
  expect(Object.keys(table(askOf))).toHaveLength(70);
  expect(table((kind, status) => waitingFor({ status: "active", current: status === null ? null : { status, score: null } }, kind))).toEqual(table(askOf));
});

it("waits for nobody whose application is over, or not made yet", () => {
  for (const status of ENDED) expect(waitingFor({ status, current: null }, "screen"), status).toBeNull();
});
