/// <reference types="node" />
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { CandidateChecks, ChecksOverview, ContestChecks } from "../contest-api.ts";
import { CandidateDrawer } from "./ContestCandidate.tsx";
import { candidate, canFor, contest, fakeApi, fakeClient, renderWith, violations } from "./contest-fixtures.tsx";
import { RULES } from "./ContestKit.tsx";
import { ContestReview } from "./ContestReview.tsx";
import { checkNoticeLines, ContestWizard } from "./ContestWizard.tsx";

/**
 * A contest's own checks in the console (docs/learn/PROOF-BUILD.md, P3): switches in the wizard, shown only where the site
 * has them on; and for a reviewer, whose page a code is, how the hidden sets were measured, and what candidates answered.
 */

const ALL: ContestChecks = { order: true, watermark: true, hiddenNumbers: true, codeQuestions: true };
const OFF: ContestChecks = { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false };
const rulesStep = async () => {
  await userEvent.click(await screen.findByRole("button", { name: /Rules & proctoring/ }));
  await screen.findByRole("heading", { level: 2, name: "Rules & proctoring" });
};
const wizard = (api = fakeApi(), id = "c1") => {
  renderWith(<ContestWizard api={api} client={fakeClient()} can={canFor("owner")} rules={RULES} contestId={id} onClose={vi.fn()} />);
  return api;
};
const draft = (over: object = {}) => contest({ state: "draft", ...over });

describe("the wizard's switches", () => {
  it("are not there while the site has them off, and a save says nothing of them", async () => {
    const api = wizard(fakeApi({ get: async () => draft() }));
    await rulesStep();
    await waitFor(() => expect(api.checksAllowed).toHaveBeenCalled());
    expect(screen.queryByRole("group", { name: /own/ })).toBeNull();
  });

  it("are saved each on its own, tell the candidate what is kept, and turn off again", async () => {
    const saved = draft();
    const update = vi.fn(async (_id: never, patch: never) => ({ ...saved, ...(patch as object) }));
    wizard(fakeApi({ get: async () => saved, checksAllowed: async () => ({ on: true, codeQuestions: false }), update }));
    await rulesStep();
    const group = await screen.findByRole("group", { name: "Checks of this contest's own" });
    // This server cannot ask about code: the switch says so and does not move.
    expect(within(group).getByRole("checkbox", { name: "Two questions on their own code" })).toBeDisabled();
    expect(within(group).getByText(/This server cannot ask them yet/)).toBeInTheDocument();
    const told = screen.getByRole("list", { name: "What is collected, as the candidate reads it" });
    expect(within(told).queryByText(/faint code/)).toBeNull();
    await userEvent.click(within(group).getByRole("checkbox", { name: "A faint code on the page" }));
    expect(within(told).getByText(/faint code across the contest's page/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(update).toHaveBeenCalledWith("c1", { seen: saved.updatedAt, checks: { ...OFF, watermark: true } }));
    await userEvent.click(within(group).getByRole("checkbox", { name: "A faint code on the page" }));
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(update).toHaveBeenLastCalledWith("c1", expect.objectContaining({ checks: OFF })));
  });

  it("stay in sight on a contest that has them, with how far its hidden tests have come", async () => {
    const [first, ...rest] = draft().problems;
    wizard(
      fakeApi({
        get: async () => draft({ checks: { ...OFF, hiddenNumbers: true }, problems: [{ ...first!, ownTests: { state: "ready", sets: 5, reason: null } }, ...rest.map((p) => ({ ...p, ownTests: { state: "none" as const, sets: 0, reason: "It has no test generator" } }))] }),
      }),
    );
    await rulesStep();
    const list = await screen.findByRole("list", { name: "Hidden tests by problem" });
    expect(within(list).getAllByRole("listitem")[0]).toHaveTextContent(`${first!.letter}: ready, 5 more sets beside the problem's own`);
    if (rest.length > 0) expect(within(list).getAllByRole("listitem")[1]).toHaveTextContent("one set for everyone. It has no test generator.");
    // Off for the site now: the one that is on can be turned off, the others not on.
    expect(screen.getByRole("checkbox", { name: "Different hidden tests" })).toBeEnabled();
    expect(screen.getByRole("checkbox", { name: "A faint code on the page" })).toBeDisabled();
  });

  it("tell the candidate word for word what the API's notice says", () => {
    const source = readFileSync(join(process.cwd(), "../api/src/privacy.ts"), "utf8");
    const lines = checkNoticeLines(ALL);
    expect(lines).toHaveLength(2);
    for (const line of lines) expect(source).toContain(JSON.stringify(line));
    expect(checkNoticeLines(OFF)).toEqual([]);
  });
});

const round = (state: ChecksOverview["candidates"][number]["questions"]["state"], correct: number | null = null) => ({ state, asked: state === "answered" ? 2 : 0, correct, startedAt: null, finishedAt: null });
const OVERVIEW: ChecksOverview = {
  checks: ALL,
  problems: [
    { letter: "A", state: "ready", reason: null, sets: [{ set: 1, bytes: 120_000, ownBytes: 118_000, times: [{ language: "cpp", ownMs: 40, ms: 42 }] }] },
    { letter: "B", state: "none", reason: "It has no test generator", sets: [] },
  ],
  candidates: [
    { attemptId: "a-1", displayName: "ravi_k", learnerName: "Ravi", mark: "K7M-QX4", questions: round("answered", 2) },
    { attemptId: "a-2", displayName: "priya", learnerName: "Priya", mark: "K7M-QX9", questions: round("answered", 0) },
    { attemptId: "a-3", displayName: "sana", learnerName: "Sana", mark: "ACD-EFG", questions: round("not_asked") },
  ],
};

describe("a reviewer's page", () => {
  const review = (api = fakeApi({ checks: async () => OVERVIEW }), checks: ContestChecks | null = ALL) => {
    const onOpenCandidate = vi.fn();
    const onTab = vi.fn();
    const reviewed = contest({ state: "reviewing", ...(checks === null ? {} : { checks }) });
    const view = renderWith(<ContestReview rules={RULES} api={api} client={fakeClient()} contest={reviewed} can={canFor("reviewer")} tab={checks === null ? "integrity" : "checks"} onTab={onTab} onOpenCandidate={onOpenCandidate} />);
    return { api, onOpenCandidate, view };
  };

  it("has no such tab for a contest without them", async () => {
    review(fakeApi(), null);
    await screen.findByRole("tab", { name: "Appeals" });
    expect(screen.queryByRole("tab", { name: "Checks" })).toBeNull();
  });

  it("finds whose page a photo shows, apart from codes only close to it, and says what it does not mean", async () => {
    const match = (attemptId: string, displayName: string, mark: string, off: number) => ({ attemptId, displayName, learnerName: displayName, learnerEmail: `${displayName}@x.test`, mark, off });
    const findByCode = vi.fn(async () => ({ code: "K7M-QX4", matches: [match("a-1", "ravi_k", "K7M-QX4", 0), match("a-2", "priya", "K7M-QX9", 1)] }));
    const { onOpenCandidate, view } = review(fakeApi({ checks: async () => OVERVIEW, findByCode }));
    await userEvent.type(await screen.findByLabelText("Page code"), "k7m qx4{Enter}");
    const exact = await screen.findByRole("list", { name: "The candidate with this code" });
    expect(findByCode).toHaveBeenCalledWith("c1", "k7m qx4");
    expect(within(exact).getAllByRole("listitem")).toHaveLength(1);
    expect(within(screen.getByRole("list", { name: "Codes close to it" })).getByRole("listitem")).toHaveTextContent("1 character different");
    expect(screen.getByText(/not who took it or why/)).toBeInTheDocument();
    await userEvent.click(within(exact).getByRole("button", { name: "Open ravi_k" }));
    expect(onOpenCandidate).toHaveBeenCalledWith("a-1");
    expect(await violations(view.container)).toEqual([]);
  });

  it("shows each problem's sets as measured, and who answered what, with no verdict on anyone", async () => {
    review();
    const sets = await screen.findByRole("region", { name: "Hidden tests by problem" });
    expect(sets).toHaveTextContent("Set 1: 117 KB (115 KB) · cpp 42 ms (40)");
    expect(sets).toHaveTextContent("It has no test generator");
    const people = () => within(screen.getByRole("region", { name: "Candidates and their checks" })).getAllByRole("row").slice(1).map((r) => r.textContent);
    expect(people()).toHaveLength(3);
    expect(people()[1]).toContain("0 of 2 right");
    await userEvent.selectOptions(screen.getByLabelText("Show candidates"), "missed");
    expect(people()).toEqual([expect.stringContaining("priya")]);
    await userEvent.selectOptions(screen.getByLabelText("Show candidates"), "not_asked");
    expect(people()).toEqual([expect.stringContaining("Not opened")]);
    expect(screen.getByText(/not a finding: people forget/)).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/cheat|guilty|suspicious/i);
  });
});

describe("a candidate's drawer", () => {
  it("shows what they were given and what they answered", async () => {
    const own: CandidateChecks = {
      attemptId: "a-1",
      checks: ALL,
      mark: "K7M-QX4",
      letters: ["C", "A", "B"],
      examples: [{ letter: "A", order: [2, 1] }],
      sets: [{ letter: "A", set: 3 }],
      questions: { state: "answered", asked: 2, correct: 1, startedAt: "2027-01-10T06:30:00Z", finishedAt: "2027-01-10T06:33:00Z", items: [{ letter: "A", prompt: "What does your program print for this input?", code: "print(sum(map(int, input().split())))", inputs: ["1 2 3"], expected: "6", answer: "5", right: false }] },
    };
    const api = fakeApi({ candidate: async () => candidate(), candidateChecks: async () => own });
    const view = renderWith(<CandidateDrawer api={api} client={fakeClient()} contest={contest({ checks: ALL })} attemptId="a-1" can={canFor("reviewer")} onClose={vi.fn()} />);
    await userEvent.click(await screen.findByRole("tab", { name: "Checks" }));
    expect(await screen.findByText("C, A, B")).toBeInTheDocument();
    expect(screen.getByText("A: 2, 1")).toBeInTheDocument();
    expect(screen.getByText(/A: set 3; the rest/)).toBeInTheDocument();
    const item = within(screen.getByRole("list", { name: "Questions and answers" })).getAllByRole("listitem")[0];
    expect(item).toHaveTextContent("Their answer5 Not right");
    expect(item).toHaveTextContent("What the program does6");
    expect(await violations(view.container)).toEqual([]);
  });

  it("has no such tab for someone who does not review, nor for a contest without them", async () => {
    const api = fakeApi({ candidate: async () => candidate() });
    renderWith(<CandidateDrawer api={api} client={fakeClient()} contest={contest({ checks: ALL })} attemptId="a-1" can={canFor("invigilator")} onClose={vi.fn()} />);
    await screen.findByRole("tab", { name: "Timeline" });
    expect(screen.queryByRole("tab", { name: "Checks" })).toBeNull();
  });
});
