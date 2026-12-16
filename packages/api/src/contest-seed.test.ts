import { describe, expect, it, vi } from "vitest";
import { orgId } from "@parikshaa/core";
import { dsaStarterReference, seedContest, type SeedDeps } from "./contest-seed.js";
import type { Actor } from "./staff-auth.js";

const actor = { kind: "user", id: "u-owner", orgId: orgId("org-a"), role: "owner", name: "Owner", email: "owner@x.in" } as Actor;
const FIVE = ["range-sum-queries", "pairs-with-target-sum", "longest-window-under-budget", "subarrays-summing-to-k", "count-inversions"];

function fakes(extra: { slug: string; kind: string }[] = []) {
  const create = vi.fn(async () => ({ id: "ct-1" }));
  const addProblems = vi.fn(async () => ({}));
  const checkProblem = vi.fn(async () => ({ passed: 7, total: 7, checkedAt: "2026-12-15T10:00:00.000Z" }));
  const deps = {
    problems: async () => [...FIVE.map((slug) => ({ id: `p-${slug}`, slug, question: { kind: "code" } })), ...extra.map((e) => ({ id: `p-${e.slug}`, slug: e.slug, question: { kind: e.kind } }))],
    contests: { create, addProblems, checkProblem } as unknown as SeedDeps["contests"],
  };
  return { deps, create, addProblems, checkProblem };
}

const plan = { slug: "dsa-cup-1", title: "DSA Cup 1", startsAt: "2026-12-16T09:00:00.000Z", endsAt: "2026-12-16T10:30:00.000Z", problems: FIVE, languages: ["python", "cpp", "java"], preset: "standard" as const };

describe("a contest made from the site's practice problems (the owner's first staging contest)", () => {
  it("makes an unrated draft, adds the problems as A to E, and checks each against the dsa-starter reference", async () => {
    const f = fakes();
    const made = await seedContest(actor, f.deps, plan);
    expect(f.create).toHaveBeenCalledWith(actor, expect.objectContaining({ slug: "dsa-cup-1", rated: false, visibility: "listed", preset: "standard", languages: ["python", "cpp", "java"] }));
    expect(f.addProblems).toHaveBeenCalledWith(actor, "ct-1", FIVE.map((slug, i) => ({ problemId: `p-${slug}`, letter: "ABCDE"[i], points: 100 })));
    expect(f.checkProblem).toHaveBeenCalledTimes(5);
    expect(f.checkProblem.mock.calls[0]).toEqual([actor, "ct-1", "A", { language: "python", source: dsaStarterReference("range-sum-queries")!.source }]);
    expect(made.problems.map((p) => [p.letter, p.checked])).toEqual(["A", "B", "C", "D", "E"].map((l) => [l, true]));
  });

  it("has a reference for each of the five suggested problems", () => {
    for (const slug of FIVE) expect(dsaStarterReference(slug)?.source.length).toBeGreaterThan(50);
    expect(dsaStarterReference("no-such-problem")).toBeNull();
  });

  it("makes a list-contest unlisted, for its addresses alone", async () => {
    const f = fakes();
    await seedContest(actor, f.deps, { ...plan, emails: ["a@x.in", "b@y.in"] });
    expect(f.create).toHaveBeenCalledWith(actor, expect.objectContaining({ visibility: "unlisted", eligibility: { kind: "list", emails: ["a@x.in", "b@y.in"] } }));
  });

  it("refuses an address the site lacks, or an MCQ, before making anything", async () => {
    const f = fakes([{ slug: "what-is-a-process", kind: "mcq" }]);
    await expect(seedContest(actor, f.deps, { ...plan, problems: ["nope"] })).rejects.toThrow(/No practice problem nope/);
    await expect(seedContest(actor, f.deps, { ...plan, problems: ["what-is-a-process"] })).rejects.toThrow(/not a coding problem/);
    expect(f.create).not.toHaveBeenCalled();
  });

  it("leaves a problem with no reference unchecked, and says so", async () => {
    const f = fakes([{ slug: "launch-problem", kind: "code" }]);
    const made = await seedContest(actor, f.deps, { ...plan, problems: ["launch-problem"] });
    expect(made.problems[0]).toMatchObject({ letter: "A", checked: false, note: expect.stringMatching(/console/) });
    expect(f.checkProblem).not.toHaveBeenCalled();
  });

  it("adds the 15 test MCQs with --mcqs, their pictures uploaded first, and may have no problems then", async () => {
    const f = fakes();
    const replace = vi.fn(async (_a: unknown, _id: string, items: readonly unknown[]) => ({ mcqs: items, locked: false }));
    const upload = vi.fn(async () => "a".repeat(64));
    const made = await seedContest(actor, { ...f.deps, mcqs: { replace } as unknown as NonNullable<SeedDeps["mcqs"]>, upload }, { ...plan, problems: [], mcqs: true });
    expect(f.addProblems).not.toHaveBeenCalled();
    expect(upload).toHaveBeenCalledTimes(3);
    const items = replace.mock.calls[0]![2] as { draft: { images?: { media: string }[] } }[];
    expect(items).toHaveLength(15);
    expect(items.filter((i) => i.draft.images?.[0]?.media === "a".repeat(64))).toHaveLength(3);
    expect(made.mcqs).toBe(15);
    await expect(seedContest(actor, f.deps, { ...plan, problems: [] })).rejects.toThrow(/between 1 and 26/);
  });
});
