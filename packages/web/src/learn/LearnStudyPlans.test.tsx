import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COMPANY_MOCKS_TRACK, PLAN_GROUPS, type SheetCard } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { ATTEMPT, CONTEST_ROW } from "./fixtures-stage-tests.ts";
import { CATALOG, SHEET_CARD } from "./fixtures-tp1.ts";
import { begun, companiesOf, sizeWords, SP, wayTo } from "./LearnStudyPlans.tsx";

/**
 * Study plans (LearnStudyPlans.tsx) against the fake API's catalog and stage tests: the plans by section, live ones only,
 * with the learner's progress and what to go on with; the way to go, only through what is published; the courses by part; the companies' mocks, each company opening in place, with the note;
 * signed out, empty, loading, failed, offline, the switch off; axe finding nothing.
 */

const S = `/practice/${SITE}`;
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const plan = (slug: string, title: string, group: string, done: number | null, total = 10, more: Partial<SheetCard> = {}): SheetCard => ({
  ...SHEET_CARD,
  slug,
  title,
  group,
  subtitle: `${title}, in short.`,
  stats: { ...SHEET_CARD.stats, problems: total },
  progress: done === null ? null : { done, total },
  ...more,
});
const PLANS: readonly SheetCard[] = [
  plan("sql-30", "Thirty queries", "plan-sql", 2),
  plan("first-fifty", "First fifty", "plan-interview", 5),
  plan("top-hundred", "Top hundred", "plan-interview", 0, 100),
  plan("hidden", "Hidden plan", "plan-interview", 4, 10, { live: false }),
  plan("graphs", "Graph ladder", "plan-topic", 10),
  plan("one-only", "Just one", "plan-intro", 0, 1),
];
const outcome = (attemptId: string, solved: number) => ({ attemptId, solved, total: 3, passed: true, finishedAt: "2026-12-20T10:20:00.000Z" });
const mock = (company: string, n: number, minutes: number, more: object = {}) => ({ ...CONTEST_ROW, id: `mock-${company.toLowerCase()}-${n}`, title: `${company}-style mock ${n}`, afterModule: company, minutes, ...more });
const MOCKS = {
  stage: null,
  title: null,
  track: COMPANY_MOCKS_TRACK,
  stageTests: [mock("Acme", 1, 60, { attempts: 2, best: outcome("a-best", 3), last: outcome("a-last", 1) }), mock("Globex", 1, 45), mock("Acme", 2, 75), mock("Acme", 3, 90)],
};
const STAGE = { stage: "S3", title: "Arrays and strings", track: "dsa-cp", stageTests: [CONTEST_ROW] };

let api: FakeApi;
const serve = (sheets: readonly SheetCard[], contests: readonly object[] = [], running: object | null = null) => {
  api.routes[`GET ${S}/catalog`] = () => ({ body: { ...CATALOG, sheets } });
  api.routes[`GET ${S}/stage-tests`] = () => ({ body: { stages: [], contests, running } });
};
const open = () => renderLearn(SITE, { features: ["stageTests"] });
const sections = () => within(screen.getByRole("main")).getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
const plansOf = (name: string) => within(screen.getByRole("region", { name })).getAllByRole("link").map((a) => a.getAttribute("href")!.replace(`${S}/sheet/`, ""));

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  window.history.replaceState(null, "", `${S}/study-plans`);
  api = fakeApi();
});
afterEach(() => {
  act(() => onlineManager.setOnline(true));
  vi.unstubAllGlobals();
});

describe("the page's parts", () => {
  it("goes on with the plans begun and not finished, the most done first, at most four", () => {
    expect(begun(PLANS).map((p) => p.slug)).toEqual(["first-fifty", "hidden", "sql-30"]);
    expect(begun([1, 2, 3, 4, 5].map((n) => plan(`p${n}`, `P${n}`, "plan-sql", n))).map((p) => p.slug)).toEqual(["p5", "p4", "p3", "p2"]);
    expect(begun([plan("a", "A", "plan-sql", null), plan("b", "B", "plan-sql", 0, 0)])).toEqual([]);
  });

  it("puts the mocks by company in the API's order, and says their lengths", () => {
    expect(companiesOf([STAGE, MOCKS] as never).map((c) => [c.company, c.mocks.map((m) => m.id)])).toEqual([["Acme", ["mock-acme-1", "mock-acme-2", "mock-acme-3"]], ["Globex", ["mock-globex-1"]]]);
    expect(sizeWords([{ minutes: 60 }, { minutes: 90 }, { minutes: 75 }])).toBe("3 mocks, 60 to 90 min");
    expect(sizeWords([{ minutes: 45 }])).toBe("1 mock, 45 min");
  });
});

describe("study plans", () => {
  it("shows the live ones by section, in the sections' order and the catalog's, with progress and what to go on with; axe", async () => {
    serve([...PLANS, ...CATALOG.sheets]);
    open();
    await screen.findByRole("region", { name: SP.goOn });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Study Plans");
    const main = screen.getByRole("main");
    // The catalog's one live course is there too, under its part.
    expect(sections()).toEqual([SP.way, SP.goOn, "From zero, with lessons", "Interview lists", "Introduction to", "One topic, in depth", "SQL and data"]);
    expect(within(main).getByText(PLAN_GROUPS[0].about)).toBeInTheDocument();
    expect(plansOf(SP.goOn)).toEqual(["first-fifty", "sql-30"]);
    expect(plansOf("Interview lists")).toEqual(["first-fifty", "top-hundred"]);
    // Neither one not published nor a sheet that is no plan.
    expect(screen.queryByText("Hidden plan")).toBeNull();
    expect(within(main).queryByText(SHEET_CARD.title)).toBeNull();
    const interview = within(screen.getByRole("region", { name: "Interview lists" }));
    const [fifty, hundred] = interview.getAllByRole("link");
    expect(fifty).toHaveAccessibleName("First fifty First fifty, in short. 2 lessons · 10 problems 50%");
    expect(hundred).toHaveTextContent(/100 problems$/);
    expect(within(screen.getByRole("region", { name: "Introduction to" })).getByRole("link")).toHaveTextContent(/1 problem$/);
    expect(within(screen.getByRole("region", { name: "One topic, in depth" })).getByRole("link")).toHaveTextContent(/10 problems Done$/);
    // In the side bar, after Problems and Courses.
    const side = [...document.querySelectorAll(".ln-side a")].map((a) => a.getAttribute("href"));
    expect(side[side.indexOf(`${S}/practice`) + 2]).toBe(`${S}/study-plans`);
    expect(await violations(main)).toEqual([]);
  });

  it("says which way to go from where one is to what one wants, only through what is published", async () => {
    const course = (slug: string, group: string) => ({ ...CATALOG.courses[0]!, slug, group, title: slug, live: true });
    const courses = [course("rust", "lang"), course("dsa-cpp", "dsa")];
    const plans = [plan("interview-75", "Interview 75", "plan-interview", 0, 75), plan("interview-150", "Interview 150", "plan-interview", 0, 150), plan("ladder", "First ladder", "plan-contest", 0, 50)];
    const way = (today: number, want: "job" | "cp" | "both") => wayTo(today, want, courses, plans).map((c) => c.slug);
    expect(way(0, "job")).toEqual(["rust", "dsa-cpp", "interview-75"]);
    expect(way(1, "job")).toEqual(["dsa-cpp", "interview-75"]);
    expect(way(2, "job")).toEqual(["interview-75", "interview-150"]);
    // No contest course is published: the ladder alone stands for it.
    expect(way(0, "cp")).toEqual(["rust", "dsa-cpp", "ladder"]);
    expect(way(2, "both")).toEqual(["interview-75", "ladder"]);
    expect(wayTo(0, "both", [], [])).toEqual([]);

    serve(plans);
    const catalog = { ...CATALOG, courses, sheets: plans };
    api.routes[`GET ${S}/catalog`] = () => ({ body: catalog });
    open();
    const box = within(await screen.findByRole("region", { name: SP.way }));
    const steps = () => box.getAllByRole("link").map((a) => a.textContent);
    expect(steps()).toEqual(["Step 1 rust 6 problems", "Step 2 dsa-cpp 6 problems", "Step 3 Interview 75 75 problems"]);
    expect(box.getAllByRole("link")[2]).toHaveAttribute("href", `${S}/sheet/interview-75`);
    await userEvent.click(within(box.getByRole("group", { name: SP.today })).getByRole("button", { name: "I know DSA" }));
    await userEvent.click(within(box.getByRole("group", { name: SP.want })).getByRole("button", { name: "Contests" }));
    expect(steps()).toEqual(["Step 1 First ladder 50 problems"]);
    expect(box.getByRole("button", { name: "Contests" })).toHaveAttribute("aria-pressed", "true");
    expect(box.getByRole("button", { name: "A job" })).toHaveAttribute("aria-pressed", "false");
  });

  it("signed out, shows them without progress, and the way to sign in", async () => {
    localStorage.clear();
    serve(PLANS.map((p) => ({ ...p, progress: null })), [MOCKS]);
    open();
    expect(await screen.findByRole("region", { name: "Interview lists" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: SP.goOn })).toBeNull();
    expect(within(screen.getByRole("region", { name: "Interview lists" })).queryByText(/%$/)).toBeNull();
    expect(within(screen.getByText(SP.signedOut).closest("p")!).getByRole("link")).toHaveAttribute("href", `${S}/signin?next=study-plans`);
    expect(await screen.findByRole("button", { name: "Acme 3 mocks, 60 to 90 min" })).toBeInTheDocument();
  });

  it("says there are none, once both reads have answered; and with the mocks switched off, without asking for them", async () => {
    let answer: (value: unknown) => void = () => undefined;
    serve(CATALOG.sheets);
    api.routes[`GET ${S}/stage-tests`] = () => new Promise((resolve) => (answer = () => resolve({ body: { stages: [], contests: [STAGE], running: null } })));
    const first = open();
    expect(await screen.findByRole("heading", { level: 1, name: "Study Plans" })).toBeInTheDocument();
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/stage-tests`)).toBe(true));
    expect(screen.queryByText(SP.noneTitle)).toBeNull();
    act(() => answer(null));
    expect(await screen.findByText(SP.noneTitle)).toBeInTheDocument();
    expect(within(screen.getByRole("main")).getByRole("link", { name: SP.toPractice })).toHaveAttribute("href", `${S}/practice`);
    first.unmount();
    api.calls.length = 0;
    renderLearn(SITE, { features: ["planPage"] });
    expect(await screen.findByText(SP.noneTitle)).toBeInTheDocument();
    expect(api.calls.some((c) => c.path === `${S}/stage-tests`)).toBe(false);
  });

  it("loads, says a failed read and tries again, and waits for the network", async () => {
    let ok = false;
    serve(PLANS);
    const good = api.routes[`GET ${S}/catalog`]!;
    api.routes[`GET ${S}/catalog`] = (...args) => (ok ? good(...args) : { status: 500, body: { error: "internal" } });
    const first = open();
    const again = await screen.findByRole("button", { name: /try again/i });
    ok = true;
    await userEvent.click(again);
    expect(await screen.findByRole("region", { name: "Interview lists" })).toBeInTheDocument();
    first.unmount();
    localStorage.clear();
    act(() => onlineManager.setOnline(false));
    open();
    expect(await screen.findByRole("heading", { level: 1, name: "Study Plans" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Interview lists" })).toBeNull();
  });
});

describe("the company-style mocks", () => {
  it("are a card for each company, under the note, opening in place to rows that start, go on or show the result; axe", async () => {
    const now = new Date().toISOString();
    serve(PLANS, [STAGE, MOCKS], { attemptId: ATTEMPT, testId: "mock-globex-1", kind: "contest", title: "Globex-style mock 1", startedAt: now, endsAt: new Date(Date.now() + 34 * 60_000).toISOString(), now });
    open();
    const part = await screen.findByRole("region", { name: "Company-style mock assessments" });
    expect(part).toHaveTextContent(
      "Our own problems in the shape of each company's hiring round, as it is widely described. We are not connected with these companies, and these are not their questions.",
    );
    expect(part).not.toHaveTextContent(/asked at/i);
    expect(within(part).queryByText("Practice contest S3, round 1")).toBeNull();
    const acme = within(part).getByRole("button", { name: "Acme 3 mocks, 60 to 90 min 1 of 3 done" });
    expect(acme).toHaveAttribute("aria-expanded", "false");
    expect(within(part).queryByText("Acme-style mock 1")).toBeNull();
    // By the keyboard.
    acme.focus();
    await userEvent.keyboard("{Enter}");
    expect(acme).toHaveAttribute("aria-expanded", "true");
    const rows = within(within(part).getByRole("list", { name: "Acme mocks" }));
    expect(document.getElementById(acme.getAttribute("aria-controls")!)).toBe(screen.getByRole("list", { name: "Acme mocks" }));
    expect(rows.getByRole("link", { name: "See result: Acme-style mock 1" })).toHaveAttribute("href", `${S}/stage-tests/attempts/a-last`);
    expect(rows.getByText("Best 3 of 3")).toBeInTheDocument();
    expect(rows.getByRole("link", { name: "Start: Acme-style mock 2" })).toHaveAttribute("href", `${S}/stage-tests/mock-acme-2`);
    // The company with one under way is open to begin with.
    expect(within(part).getByRole("button", { name: /^Globex/ })).toHaveAttribute("aria-expanded", "true");
    expect(within(part).getByRole("link", { name: "Go on: Globex-style mock 1" })).toHaveAttribute("href", `${S}/stage-tests/attempts/${ATTEMPT}`);
    expect(await violations(screen.getByRole("main"))).toEqual([]);
    await userEvent.click(acme);
    expect(acme).toHaveAttribute("aria-expanded", "false");
    expect(within(part).queryByText("Acme-style mock 1")).toBeNull();
  });

  it("that cannot be read leave the plans standing, and are asked for again", async () => {
    serve(PLANS, [MOCKS]);
    const good = api.routes[`GET ${S}/stage-tests`]!;
    api.routes[`GET ${S}/stage-tests`] = () => ({ status: 500, body: { error: "internal" } });
    open();
    expect(await screen.findByText(SP.mocksFailed)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Interview lists" })).toBeInTheDocument();
    api.routes[`GET ${S}/stage-tests`] = good;
    await userEvent.click(screen.getByRole("button", { name: SP.retry }));
    expect(await screen.findByRole("region", { name: SP.mocks })).toBeInTheDocument();
  });
});
