import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CodeRoundItem, CodeRoundView } from "./client.ts";
import { at, fakeApi, renderApp, result, SESSION_KEY, SITE, SLUG, violations, type Handler } from "./testing.tsx";

/**
 * Two questions on one's own accepted code, on the result page (docs/learn/PROOF-BUILD.md, P3): made while the learner
 * reads, opened when they are ready, timed, sent once; never called a score, a check or a suspicion.
 */

const ITEMS: readonly CodeRoundItem[] = [
  { letter: "A", title: "Balanced split", language: "python", source: "n = int(input())\nprint(n * 2)\n", question: { kind: "output", inputs: ["4"], line: null, change: null, variable: null }, review: null },
  { letter: "C", title: "Two towers", language: "cpp", source: "int main() {\n  return 0;\n}\n", question: { kind: "change", inputs: ["1 2", "3 3", "9 1"], line: 2, change: { from: "  return 0;", to: "  return 1;" }, variable: null }, review: null },
];
const view = (state: CodeRoundView["state"], extra: Partial<CodeRoundView> = {}): CodeRoundView => ({
  state, now: new Date().toISOString(), closesAt: new Date(Date.now() + 3_600_000).toISOString(), questions: 2, minutes: 6, dueAt: null, asked: [], ...extra,
});
const open = (seconds = 360) => view("open", { dueAt: new Date(Date.now() + seconds * 1000).toISOString(), asked: ITEMS });
const ROUND = `/practice/${SITE}/proctored-contests/${SLUG}/code-questions`;

const start = (routes: Record<string, Handler>, codeQuestions = true) => {
  at(`contest/${SLUG}/result`);
  const api = fakeApi({ [`GET /practice/${SITE}/proctored-contests/${SLUG}/result`]: () => ({ body: result(codeQuestions ? { codeQuestions: true } : {}) }), ...routes });
  return { api, ...renderApp() };
};
const card = () => screen.findByRole("region", { name: "Questions on your own code" });

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION_KEY, "pl_token");
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("questions on one's own code", () => {
  it("are not asked after for a contest that has none", async () => {
    const prepare = vi.fn(() => ({ body: view("ready") }));
    start({ [`POST ${ROUND}/prepare`]: prepare }, false);
    await screen.findByText("#512");
    await act(async () => new Promise((r) => setTimeout(r, 50)));
    expect(prepare).not.toHaveBeenCalled();
    expect(screen.queryByText("Questions on your own code")).toBeNull();
  });

  it("say what they are before they open, then ask, keep what is typed, and are sent once", async () => {
    const answered = vi.fn((_url: URL, _body: unknown) => ({ body: view("done") }));
    const { container } = start({ [`POST ${ROUND}/prepare`]: () => ({ body: view("ready") }), [`POST ${ROUND}/open`]: () => ({ body: open() }), [`POST ${ROUND}/answer`]: answered });
    const box = await card();
    expect(box).toHaveTextContent("You have 6 minutes from the moment you open them, and answer once.");
    expect(box).toHaveTextContent("They change no score and no rank.");
    await userEvent.click(within(box).getByRole("button", { name: "Open the questions" }));
    await within(box).findByRole("group", { name: /What does this program give on this input\?/ });
    const line = within(within(box).getByRole("region", { name: "Your code for problem C, C++" })).getAllByRole("listitem")[1]!;
    expect(line).toHaveClass("ct-on");
    expect(await violations(container)).toEqual([]);
    await userEvent.type(within(box).getByLabelText("Output"), "8");
    expect(box).toHaveTextContent("1 question is not answered yet");
    expect(JSON.parse(localStorage.getItem(`parikshaa.contest.${SITE}.${SLUG}.code-round`)!)).toEqual([["8"], [""]]);
    await userEvent.click(within(box).getAllByRole("radio")[2]!);
    await userEvent.click(within(box).getByRole("button", { name: "Send my answers" }));
    await waitFor(() => expect(box).toHaveTextContent("These questions are over"));
    expect(answered).toHaveBeenCalledTimes(1);
    expect(answered.mock.calls[0]![1]).toEqual({ answers: [["8"], ["2"]] });
    expect(localStorage.getItem(`parikshaa.contest.${SITE}.${SLUG}.code-round`)).toBeNull();
    expect(box.textContent).not.toMatch(/cheat|suspic|wrong|failed/i);
  });

  it("come back as they were left after a reload, and go as they stand when the time runs out", async () => {
    localStorage.setItem(`parikshaa.contest.${SITE}.${SLUG}.code-round`, JSON.stringify([["7"], [""]]));
    const answered = vi.fn((_url: URL, _body: unknown) => ({ body: view("done") }));
    start({ [`POST ${ROUND}/prepare`]: () => ({ body: open(2) }), [`POST ${ROUND}/answer`]: answered });
    expect(await screen.findByLabelText("Output")).toHaveValue("7");
    await waitFor(() => expect(answered).toHaveBeenCalledTimes(1), { timeout: 5000 });
    expect(answered.mock.calls[0]![1]).toEqual({ answers: [["7"], [""]] });
  });

  it("show what the program does once the results are published", async () => {
    const asked = [{ ...ITEMS[0]!, review: { given: ["9"], answer: ["8"], right: false } }, { ...ITEMS[1]!, review: { given: null, answer: ["1"], right: false } }];
    start({ [`POST ${ROUND}/prepare`]: () => ({ body: view("done", { asked }) }) });
    const box = await card();
    expect(box).toHaveTextContent("You answered9The program gives8");
    expect(box).toHaveTextContent("You answeredNothing in timeThe program givesInput 2");
  });

  it("say plainly when there is nothing to answer, and when it is too late", async () => {
    const first = start({ [`POST ${ROUND}/prepare`]: () => ({ body: view("none") }) });
    expect(await card()).toHaveTextContent("That says nothing about you or your score.");
    first.unmount();
    start({ [`POST ${ROUND}/prepare`]: () => ({ body: view("closed") }) });
    expect(await card()).toHaveTextContent("Your score and rank are not changed by it.");
  });
});
