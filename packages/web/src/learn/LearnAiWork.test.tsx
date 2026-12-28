import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AiDrillView, AiLabView } from "@parikshaa/core/ai-work";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { AI_DRILL, AI_HOME, AI_LAB, AI_REPORT } from "./fixtures-ai-work.ts";
import { typed } from "./LearnAiLab.tsx";

/** Work with AI's pages on a fake API; the whole walk on the real one and the judge is e2e learn-ai-work.spec.ts. */

const W = "/practice/demo/ai-work";
let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo/${path}`);
const main = () => screen.getByRole("main");
const sent = (path: string) => api.calls.filter((c) => c.method === "POST" && c.path === path).map((c) => c.body);
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`);
}
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

describe("the page", () => {
  it("puts what was done alone beside what was done with AI, and gives the next thing of each", async () => {
    at("ai-track");
    const { container } = renderLearn();
    expect(await within(await screen.findByRole("main")).findByRole("heading", { level: 1, name: "Work with AI" })).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "Problems solved 41" })).toHaveAttribute("href", "/practice/demo/practice");
    expect(screen.getByRole("link", { name: "AI mistakes found 0 of 6" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open the drill" })).toHaveAttribute("href", "/practice/demo/ai-track/drill/first-index");
    // The first lesson of a part that is not read yet.
    expect(screen.getByRole("link", { name: /^Ask well/ })).toHaveAttribute("href", "/practice/demo/ai-track/lessons/plan-first");
    expect(await serious(container)).toEqual([]);
  });

  it("shows a visitor no counts", async () => {
    localStorage.clear();
    api.routes[`GET ${W}`] = () => ({ body: { ...AI_HOME, mine: null } });
    at("ai-track");
    renderLearn();
    expect(await screen.findByRole("link", { name: "Problems solved" })).toBeInTheDocument();
  });

  it("says when all of today's are found, and when there are no more to come", async () => {
    const today = AI_HOME.drills.today.map((d) => ({ ...d, done: true }));
    api.routes[`GET ${W}`] = () => ({ body: { ...AI_HOME, drills: { today, done: 6, of: 6 } } });
    at("ai-track");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "Today's mistakes: all found" })).toBeInTheDocument();
    expect(screen.getByText(/You have found every one we have so far/)).toBeInTheDocument();
  });
});

describe("a drill", () => {
  it("sends each press and draws what came back", async () => {
    let now: AiDrillView = AI_DRILL;
    const answers: { drill: Partial<AiDrillView>; said: object | null }[] = [
      { drill: { misses: 1, fine: 2 }, said: null },
      { drill: { step: "prove", line: 3, fine: null }, said: null },
      { drill: {}, said: { kind: "same", output: "1" } },
      { drill: { step: "fix", proof: { input: "a = [5], target = 5", got: "-1", want: "0" } }, said: null },
      { drill: { step: "done", done: true, code: AI_DRILL.code.replace("lo < hi", "lo <= hi"), learnt: { kind: "Missed the last element", keep: "Use lo <= hi." } }, said: null },
    ];
    api.routes[`GET ${W}/drills/first-index`] = () => ({ body: now });
    api.routes[`POST ${W}/drills/first-index`] = () => {
      const next = answers.shift()!;
      now = { ...now, ...next.drill };
      return { body: { drill: now, said: next.said } };
    };
    at("ai-track/drill/first-index");
    const { container } = renderLearn();
    expect(await screen.findByText("Which line is wrong?")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /^Line 2 / }));
    expect(await screen.findByText("Line 2 is fine.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /^Line 3 / }));
    await userEvent.click(await screen.findByRole("button", { name: "Run both" }));
    expect(await screen.findByText(/The mistake does not show here/)).toBeInTheDocument();
    const list = screen.getByLabelText("a A sorted list");
    await userEvent.clear(list);
    await userEvent.type(list, "[[5]");
    await userEvent.click(screen.getByRole("button", { name: "Run both" }));
    const fix = await screen.findByLabelText("Now fix line 3");
    expect(fix).toHaveValue("  while (lo < hi) {");
    await userEvent.clear(fix);
    await userEvent.type(fix, "while (lo <= hi) {{");
    await userEvent.click(screen.getByRole("button", { name: "Run 8 tests" }));
    expect(await screen.findByText("Use lo <= hi.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next one" })).toHaveAttribute("href", "/practice/demo/ai-track/drill/seat-map");
    expect(sent(`${W}/drills/first-index`)).toEqual([{ do: "pick", line: 2 }, { do: "pick", line: 3 }, { do: "prove", args: ["[1, 2]", "2"] }, { do: "prove", args: ["[5]", "2"] }, { do: "fix", line: "while (lo <= hi) {" }]);
    expect(await serious(container)).toEqual([]);
  });

  it("says why a run was turned away, and keeps what was typed", async () => {
    api.routes[`GET ${W}/drills/first-index`] = () => ({ body: { ...AI_DRILL, step: "prove", line: 3 } });
    api.routes[`POST ${W}/drills/first-index`] = () => ({ status: 429, body: { error: "too_many_runs", message: "" } });
    at("ai-track/drill/first-index");
    renderLearn();
    const list = await screen.findByLabelText("a A sorted list");
    await userEvent.type(list, " ");
    await userEvent.click(screen.getByRole("button", { name: "Run both" }));
    expect(await screen.findByText(/a lot of runs at once/)).toBeInTheDocument();
    expect(list).toHaveValue("[1, 2] ");
  });

  it("asks a visitor to sign in, with the code there to read", async () => {
    localStorage.clear();
    at("ai-track/drill/first-index");
    renderLearn();
    expect(await screen.findByText("Sign in to find it")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Line / })).not.toBeInTheDocument();
  });
});

describe("a ticket lab", () => {
  it("takes the server's own text for no edit, so an old text shown for a moment never stands over what was saved", () => {
    expect(typed({}, "a.js", "one", "zero")).toEqual({ "a.js": "one" });
    // The save is over and its edit gone, and the page still holds the text from before it: the editor says that text.
    expect(typed({ "b.js": "two" }, "a.js", "zero", "zero")).toEqual({ "b.js": "two" });
    expect(typed({ "a.js": "one" }, "a.js", "zero", "zero")).toEqual({});
  });

  const url = `${W}/labs/canteen`;
  const lab = (change: Partial<AiLabView>) => {
    let now: AiLabView = { ...AI_LAB, ...change };
    api.routes[`GET ${url}`] = () => ({ body: now });
    return (next: Partial<AiLabView>) => {
      api.routes[`POST ${url}`] = () => {
        now = { ...now, ...next };
        return { body: now };
      };
    };
  };

  it("opens the helper only once the plan has a check a test can prove", async () => {
    const answers = lab({});
    at("ai-track/labs/canteen");
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Write the plan" }));
    const start = screen.getByRole("button", { name: "Start fixing" });
    expect(start).toBeDisabled();
    expect(screen.getByText(/No example yet/)).toBeInTheDocument();
    const check = screen.getByLabelText("Fixed when");
    await userEvent.clear(check);
    await userEvent.type(check, "3 samosas cost 37.80 in all");
    await userEvent.type(screen.getByLabelText("Not doing"), "Old bills");
    expect(await serious(container)).toEqual([]);
    const plan = { checks: { "T-101": "3 samosas cost 37.80 in all" }, not: "Old bills", risk: "" };
    answers({ state: "open", reach: "fix", plan });
    await userEvent.click(start);
    expect(await screen.findByRole("region", { name: "AI helper" })).toBeInTheDocument();
    expect(sent(url)).toEqual([{ do: "plan", ...plan }]);
  });

  it("takes a yes or a no only with a reason, and shows the lines that change", async () => {
    const change = { file: "bill.js", before: "const a = 1;\n", after: "const a = 2;\n", answer: null };
    const answers = lab({ state: "open", reach: "fix", messages: [{ who: "learner", text: "Fix T-101", marks: { file: false, ticket: true, result: false, check: false } }, { who: "helper", text: "I changed it.", change }] });
    at("ai-track/labs/canteen");
    const { container } = renderLearn();
    const helper = await screen.findByRole("region", { name: "AI helper" });
    expect(within(helper).getByLabelText("The change in bill.js")).toHaveTextContent("- const a = 1; + const a = 2;");
    const yes = within(helper).getByRole("button", { name: "Yes, use it" });
    expect(yes).toBeDisabled();
    await userEvent.type(within(helper).getByLabelText("Yes or no, and why?"), "It meets my check");
    expect(await serious(container)).toEqual([]);
    answers({ messages: [{ who: "helper", text: "Done.", change: { ...change, answer: { yes: true, why: "It meets my check" } } }] });
    await userEvent.click(yes);
    expect(await within(helper).findByText("You said yes:")).toBeInTheDocument();
    expect(sent(url)).toEqual([{ do: "decide", yes: true, why: "It meets my check" }]);
  });

  it("saves what was typed in the editor before the tests read it", async () => {
    const answers = lab({ state: "open", reach: "fix" });
    answers({ results: [{ ticket: "T-101", title: "costs ₹48.30", ok: false, said: "Got 49" }] });
    at("ai-track/labs/canteen");
    renderLearn();
    const editor = await screen.findByRole("textbox", { name: "bill.js" });
    await userEvent.click(editor);
    await userEvent.keyboard("x");
    await userEvent.click(screen.getByRole("button", { name: "Run tests" }));
    await waitFor(() => expect(sent(url).at(-1)).toEqual({ do: "run" }));
    expect((sent(url)[0] as { do: string }).do).toBe("save");
    expect(await screen.findByText("Got 49")).toBeInTheDocument();
  });

  it("runs on the first press after typing, and keeps what is typed while the code is being saved", async () => {
    lab({ state: "open", reach: "fix" });
    let source = AI_LAB.files[0]!.source;
    let saved = () => {};
    const files = () => [{ ...AI_LAB.files[0]!, source, changed: true }, ...AI_LAB.files.slice(1)];
    api.routes[`POST ${url}`] = async () => {
      const ask = sent(url).at(-1) as { do: string; source: string };
      if (ask.do === "save") {
        await new Promise<void>((done) => (saved = done));
        source = ask.source;
      }
      return { body: { ...AI_LAB, state: "open", reach: "fix", files: files(), results: ask.do === "run" ? [{ ticket: "T-101", title: "costs ₹48.30", ok: false, said: "Got 49" }] : AI_LAB.results } };
    };
    at("ai-track/labs/canteen");
    renderLearn();
    const editor = await screen.findByRole("textbox", { name: "bill.js" });
    const run = screen.getByRole("button", { name: "Run tests" });
    const user = userEvent.setup();
    await user.click(editor);
    await user.keyboard("x");
    // The save begins as the button goes down; the click comes only as it is let go.
    await user.pointer({ keys: "[MouseLeft>]", target: run });
    await waitFor(() => expect(sent(url)).toHaveLength(1));
    expect(run).toBeEnabled();
    await user.click(editor);
    await user.keyboard("y");
    saved();
    await waitFor(() => expect(source).toContain("x"));
    expect(editor).toHaveTextContent(/y/);
    await user.click(run);
    await waitFor(() => (saved(), expect(sent(url).at(-1)).toEqual({ do: "run" })));
    expect(source).toMatch(/xy|yx/);
    expect(await screen.findByText("Got 49")).toBeInTheDocument();
  });
});

describe("the last 30 days", () => {
  it("has nothing to say before the first time, then counts and shows one of each", async () => {
    at("ai-track/report");
    const first = renderLearn();
    expect(await screen.findByRole("heading", { name: "Nothing to show yet" })).toBeInTheDocument();
    first.unmount();
    api.routes[`GET ${W}/report`] = () => ({ body: { ...AI_REPORT, rows: AI_REPORT.rows.map((r) => (r.id === "check" ? { ...r, done: 1, of: 4, example: { text: "Make the time right", good: false, where: "Canteen Queue", at: "2026-12-28T06:00:00.000Z" } } : r)) } });
    renderLearn();
    const row = await screen.findByRole("button", { name: /^Said how it would be checked 1 of 4/ });
    await userEvent.click(row);
    expect(within(main()).getByText("Make the time right")).toBeInTheDocument();
    expect(within(main()).getByText(/Canteen Queue, 28 Dec/)).toBeInTheDocument();
    expect(within(main()).getByRole("link", { name: "Read the lesson" })).toHaveAttribute("href", "/practice/demo/ai-track/lessons/done-means");
  });
});
