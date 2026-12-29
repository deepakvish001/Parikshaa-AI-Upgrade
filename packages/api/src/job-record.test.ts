import { describe, expect, it } from "vitest";
import type { LedgerEntry } from "@parikshaa/core";
import { entriesFor } from "./job-record.js";

const entry = (seq: number, event: object) => ({ seq, timestamp: 1, event, prevHash: "p", hash: `h${seq}` }) as unknown as LedgerEntry;
const record = [
  entry(0, { type: "answer_submitted", attemptId: "a", response: { questionId: "q", answer: "4" } }),
  entry(1, { type: "viva_probed", attemptId: "a", probe: { id: "v", questionId: "q", prompt: "Why?", rationale: "Scored 0.9", askedAt: 1 } }),
  entry(2, { type: "viva_assessed", attemptId: "a", assessment: { verdict: "shallow" } }),
  entry(3, { type: "added_one_day", attemptId: "a", says: "something" }),
];

describe("a candidate's record", () => {
  it("is whole for an institution's exam", () => {
    expect(entriesFor(record, false)).toEqual(record.map((e) => ({ seq: e.seq, timestamp: 1, type: e.event.type, event: e.event, prevHash: "p", hash: e.hash })));
  });

  it("is their own part for a job's test, every entry in its place, a new kind the company's until said otherwise", () => {
    const seen = entriesFor(record, true);
    expect(seen.map((e) => [e.type, e.withheld === true, e.hash])).toEqual([["answer_submitted", false, "h0"], ["viva_probed", true, "h1"], ["withheld", true, "h2"], ["withheld", true, "h3"]]);
    expect(seen[0]!.event).toEqual(record[0]!.event);
    expect(seen[1]!.event).toMatchObject({ probe: { prompt: "Why?" } });
    expect(JSON.stringify(seen)).not.toMatch(/rationale|Scored|shallow|something/);
  });
});
