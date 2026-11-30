import { onlineManager } from "@tanstack/react-query";
import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { LEARN_FULL_KEY } from "./launch.ts";
import { LAUNCH_STAGES } from "./launch-course.ts";
import { C, chaptersOf, courseOf } from "./LearnCourse.tsx";
import { LW } from "./LearnWorkspace.tsx";
import { COURSE_SCREEN, LEARN_SCREENS } from "./screens.ts";
import { A, D, T } from "./text.ts";

/**
 * Learn in launch mode (launch.ts) against a fake of the practice site's
 * API: the course laid out in the curriculum's stages (whatever order the
 * track holds its modules in), its states (loading, failed, not published
 * yet, coming soon, partial), Aaj on the course, the side bar, tabs, "Aur"
 * sheet and Ctrl+K offering only the launch screens, hidden screens opening
 * the course, and `?learn_full=1` showing everything; axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const hg = (tri: readonly [string, string, string]) => tri[1];
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const media = (matches: (query: string) => boolean) => {
  window.matchMedia = vi.fn((query: string) => ({ matches: matches(query), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
};
const phone = (query: string) => query === "(max-width: 860px)" || query === "(max-width: 1180px)";

const lesson = (slug: string, title: string, status: TrackItem["status"] = null): TrackItem => ({ kind: "lesson", slug, title, difficulty: null, estMinutes: 40, status, locked: false });
const problem = (slug: string, title: string, status: TrackItem["status"] = null, locked = false): TrackItem => ({ kind: "problem", slug, title, difficulty: "easy", estMinutes: 10, status, locked });

/**
 * The launch track as the API may hold it: S1's module before S0's two (as
 * publishing S1's bundle after S0's can leave it), S0 whole, one of S1's 19
 * chapters, and a module of practice that is no curriculum chapter.
 */
const TRACK: TrackView = {
  slug: "dsa-cp",
  title: "DSA + competitive programming",
  description: "From your first program to **ICPC**.",
  items: 11,
  done: 4,
  modules: [
    { title: "Storing, reading and calculating data", done: 0, items: [lesson("variables-and-data-types", "Variables and data types"), problem("marks-total", "Total of three marks")] },
    { title: "How to learn", done: 2, items: [lesson("how-to-learn-coding", "How to learn coding", "done"), lesson("what-is-a-program", "What is a program", "done")] },
    {
      title: "First program and first mistakes",
      done: 2,
      items: [
        lesson("hello-world-in-studio", "Hello world in the Studio", "done"),
        problem("hello-name", "Say hello to a name", "done"),
        problem("hello-two-lines", "Two lines of hello", "attempted"),
        lesson("errors-are-friends", "Errors are friends"),
        problem("debug-line-left", "The line that was left"),
        lesson("exact-output-format", "Exact output format"),
      ],
    },
    { title: "Warm-up", done: 0, items: [problem("warm-up-sum", "Warm-up sum")] },
  ],
};

describe("the course, from the track", () => {
  it("puts each module in its curriculum stage and order, says which stages are whole, partial or coming, and finds the next thing", () => {
    const course = courseOf(TRACK);
    expect(course.stages.map((s) => s.stage.id)).toEqual(LAUNCH_STAGES.map((s) => s.id));
    const [s0, s1, s2] = course.stages;
    expect(s0!.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes"]);
    expect([s0!.state, s0!.chapters, s0!.done, s0!.total]).toEqual(["full", 5, 4, 8]);
    expect([s1!.state, s1!.chapters, s1!.stage.chapters.length, s1!.total]).toEqual(["partial", 1, 19, 2]);
    expect(s2!.state).toBe("soon");
    expect(course.stages.filter((s) => s.state === "soon")).toHaveLength(11);
    expect(course.other.map((m) => m.title)).toEqual(["Warm-up"]);
    expect([course.done, course.total, course.lessons, course.problems]).toEqual([4, 11, 6, 5]);
    // The first thing not done in the course's order: S0's tried problem, not S1's lesson the track lists first.
    expect(course.next?.item.slug).toBe("hello-two-lines");
    expect(course.next?.stage?.stage.id).toBe("S0");
    expect(course.next?.chapter.lesson?.slug).toBe("hello-world-in-studio");
  });

  it("makes a chapter of each lesson and the problems after it, and of problems before any lesson", () => {
    const chapters = chaptersOf([problem("a", "A"), lesson("l", "L", "done"), problem("b", "B", "done"), problem("c", "C")]);
    expect(chapters.map((c) => [c.lesson?.slug ?? null, c.problems.map((p) => p.slug), c.done, c.total])).toEqual([
      [null, ["a"], 0, 1],
      ["l", ["b", "c"], 2, 3],
    ]);
  });

  it("skips what is locked, and with no track has every stage coming and nothing next", () => {
    const locked = courseOf({ ...TRACK, modules: [{ title: "How to learn", done: 0, items: [lesson("how-to-learn-coding", "How to learn coding"), problem("p", "P", null, true)] }].map((m) => ({ ...m, items: m.items.map((x) => ({ ...x, locked: true })) })) });
    expect(locked.next).toBeNull();
    const none = courseOf(null);
    expect(none.stages.every((s) => s.state === "soon")).toBe(true);
    expect([none.next, none.total, none.other]).toEqual([null, 0, []]);
  });
});

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  at("");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  media(() => false);
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 10, 30, 19, 0));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

describe("the Course screen", () => {
  it("shows the stages in order: the stage at hand open, its chapters, the next problem, standing in words, coming soon and partial", async () => {
    at("/course");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: TRACK.title })).toBeInTheDocument();
    expect(screen.getByText("ICPC", { selector: "strong" })).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: hg(C.courseProgress) })).toHaveAttribute("aria-valuetext", "11 me se 4 ho gaye");
    // Up next: S0's tried problem, opened in its workspace.
    const next = screen.getByRole("region", { name: hg(C.next) });
    expect(within(next).getByText("Two lines of hello")).toBeInTheDocument();
    expect(within(next).getByRole("link", { name: /Problem solve karo/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-two-lines`);
    // Thirteen stages, in order; S0 open, S1 folded, S2 on coming soon.
    const stages = within(screen.getByRole("region", { name: hg(C.stages) })).getAllByRole("heading", { level: 2 });
    expect(stages.map((h) => h.textContent?.split(" ")[0])).toEqual(LAUNCH_STAGES.map((s) => s.id));
    const s0 = screen.getByRole("button", { name: /^S0/ });
    expect(s0).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /^S1/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: /^S2/ })).not.toBeInTheDocument();
    expect(stages[2]).toHaveTextContent(hg(C.soon));
    expect(screen.getAllByText(hg(C.soon))).toHaveLength(11);
    // S0's modules in the curriculum's order, as headings; a lesson opens with the course's track.
    const s0Body = document.getElementById(s0.getAttribute("aria-controls")!)!;
    expect(within(s0Body).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["How to learn", "First program and first mistakes"]);
    expect(screen.getByRole("link", { name: "Hello world in the Studio" })).toHaveAttribute("href", `/practice/${SITE}/lessons/hello-world-in-studio?track=dsa-cp`);
    expect(screen.getByRole("link", { name: "How to learn coding" }).closest("li")).toHaveTextContent(hg(C.stDone));
    // The next thing's chapter has its problems open; another chapter's are behind its toggle.
    const tried = screen.getByRole("link", { name: "Two lines of hello" });
    expect(tried.closest("li")).toHaveTextContent(hg(C.stTried));
    expect(screen.getByRole("button", { name: /Problems 1\/2, Hello world in the Studio/ })).toHaveAttribute("aria-expanded", "true");
    const errors = screen.getByRole("button", { name: /Problems 0\/1, Errors are friends/ });
    expect(errors).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: "The line that was left" })).not.toBeInTheDocument();
    await userEvent.click(errors);
    expect(screen.getByRole("link", { name: "The line that was left" })).toHaveAttribute("href", `/practice/${SITE}/problems/debug-line-left`);
    // S1 has one of its 19 chapters: it says the rest are coming.
    await userEvent.click(screen.getByRole("button", { name: /^S1/ }));
    expect(screen.getByText("19 me se 1 chapters aa gaye; baaki raaste me hain.")).toBeInTheDocument();
    // A module that is no curriculum chapter shows after the stages.
    expect(screen.getByRole("heading", { level: 2, name: hg(C.more) })).toBeInTheDocument();
    expect(screen.queryByText(hg(C.signedOut))).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("while loading shows the page's shape and says so", async () => {
    at("/course");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => new Promise(() => undefined);
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: hg(COURSE_SCREEN.title) })).toBeInTheDocument();
    expect(await screen.findByText(hg(D.loading))).toBeInTheDocument();
  });

  it("before anything is published: says the course is on its way, every stage coming soon", async () => {
    at("/course");
    delete api.routes["GET /practice/demo/tracks/dsa-cp"];
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { name: hg(C.emptyTitle) })).toBeInTheDocument();
    expect(screen.getAllByText(hg(C.soon))).toHaveLength(LAUNCH_STAGES.length);
    expect(screen.queryByRole("region", { name: hg(C.next) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("when the track does not load: what happened and try again", async () => {
    at("/course");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn(SITE, { launch: true });
    expect(await screen.findByText(hg(D.failedTitle))).toBeInTheDocument();
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
    await userEvent.click(screen.getByRole("button", { name: hg(D.retry) }));
    expect(await screen.findByRole("heading", { level: 1, name: TRACK.title })).toBeInTheDocument();
  });

  it("signed out shows the course without standing, and the way to sign in that comes back to it", async () => {
    localStorage.removeItem(SESSION);
    at("/course");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByText(hg(C.signedOut))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: hg(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=course`);
  });
});

describe("Aaj in launch mode", () => {
  it("is the course: the next thing with where it is, the module's chapters, every stage's progress; nothing of the hidden screens", async () => {
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: /Shubh sandhya, Aarav\./ })).toHaveTextContent("Ab tak 11 me se 4 ho gaye.");
    const now = screen.getByRole("region", { name: "Two lines of hello" });
    expect(within(now).getByText("Jaari rakho · S0 · First program and first mistakes")).toBeInTheDocument();
    expect(within(now).getByRole("link", { name: /Jaari rakho/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-two-lines`);
    const chapters = screen.getByRole("region", { name: "First program and first mistakes ke chapters" });
    expect(within(chapters).getAllByRole("link").map((l) => l.textContent)).toEqual(["Hello world in the Studio", "Errors are friends", "Exact output format"]);
    expect(within(chapters).getByText("2 me se 1 problems")).toBeInTheDocument();
    const course = screen.getByRole("region", { name: hg(C.yourCourse) });
    expect(within(course).getAllByRole("listitem")).toHaveLength(LAUNCH_STAGES.length);
    expect(within(course).getByRole("progressbar", { name: /^S0 .*: 8 me se 4$/ })).toBeInTheDocument();
    expect(within(course).getByRole("link", { name: /Poora course kholo/ })).toHaveAttribute("href", `/practice/${SITE}/course`);
    // No rail, no plan, revision, contests or problem of the day.
    expect(screen.queryByRole("complementary", { name: hg(T.rail) })).not.toBeInTheDocument();
    expect(screen.queryByText(hg(A.noPlanTitle))).not.toBeInTheDocument();
    for (const path of ["/practice/demo/home", "/practice/demo/contests", "/practice/demo/revise"]) expect(api.calls.some((c) => c.path === path), path).toBe(false);
    expect(await violations(container)).toEqual([]);
  });

  it("signed out: Today, the course without standing, and the way to sign in", async () => {
    localStorage.removeItem(SESSION);
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: hg(T.tabToday) })).toBeInTheDocument();
    expect(await screen.findByText(hg(C.signedOut))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: hg(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=aaj`);
  });
});

describe("the shell in launch mode", () => {
  it("offers Aaj and the course in the side bar, and the learner's name without a profile link", async () => {
    renderLearn(SITE, { launch: true });
    const nav = screen.getByRole("navigation", { name: hg(T.nav) });
    expect(within(nav).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([`/practice/${SITE}/aaj`, `/practice/${SITE}/aaj`, `/practice/${SITE}/course`]);
    expect(within(nav).getByRole("link", { name: hg(COURSE_SCREEN.title) })).toBeInTheDocument();
    expect(within(nav).queryByText("Abhyas")).not.toBeInTheDocument();
    expect(await within(nav).findByText("Aarav Sharma")).toBeInTheDocument();
    expect(within(nav).queryByRole("link", { name: /Aarav Sharma/ })).not.toBeInTheDocument();
  });

  it("opens the course in place of a hidden screen or onboarding, leaving no step behind", async () => {
    for (const path of ["/plan", "/sheet/dsa", "/onboarding"]) {
      at(path);
      const view = renderLearn(SITE, { launch: true });
      expect(await screen.findByRole("heading", { level: 1, name: TRACK.title })).toBeInTheDocument();
      await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/course`));
      view.unmount();
    }
  });

  it("leaves an address Learn does not have as it is (an unsubscribe link, a profile, a referral link): it says so and links to that page, query and all", async () => {
    for (const [path, old] of [
      ["/reminders?off=tok_123", `/practice/${SITE}/reminders?off=tok_123&learn_v2=0`],
      ["/u/asha", `/practice/${SITE}/u/asha?learn_v2=0`],
      ["/contests/weekly-12", `/practice/${SITE}/contests/weekly-12?learn_v2=0`],
    ] as const) {
      at(path);
      const view = renderLearn(SITE, { launch: true });
      await act(async () => undefined);
      expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}${path}`);
      expect(screen.getByRole("heading", { level: 1, name: hg(T.notHereTitle) })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: hg(T.openOld) })).toHaveAttribute("href", old);
      expect(screen.queryByRole("heading", { level: 1, name: TRACK.title })).not.toBeInTheDocument();
      view.unmount();
    }
    // A referral link's coupon is kept for checkout and taken out of the address, as in the full app (data.tsx).
    at("/plus?ref=ASHA10");
    renderLearn(SITE, { launch: true });
    await act(async () => undefined);
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/plus`);
    expect(screen.getByRole("link", { name: hg(T.openOld) })).toHaveAttribute("href", `/practice/${SITE}/plus?learn_v2=0`);
  });

  it("keeps a lesson and a problem's workspace, whose way back is the course", async () => {
    at("/problems/hello-two-lines");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: hg(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/course`);
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/hello-two-lines`);
  });

  it("searches only the launch screens with Ctrl+K", async () => {
    renderLearn(SITE, { launch: true });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog = screen.getByRole("dialog", { name: hg(T.searchDialog) });
    expect(within(dialog).getAllByRole("option").map((o) => o.querySelector("b")?.textContent)).toEqual(["Aaj", hg(COURSE_SCREEN.title)]);
    await userEvent.type(within(dialog).getByRole("combobox"), "sql");
    expect(within(dialog).queryByRole("option")).not.toBeInTheDocument();
  });

  it("on a phone: three tabs (Aaj, the course, Sahayak), and the menu's sheet with the launch screens", async () => {
    media(phone);
    const { container } = renderLearn(SITE, { launch: true });
    const tabs = screen.getByRole("navigation", { name: hg(T.phoneNav) });
    expect(within(tabs).getAllByRole("link").map((l) => l.textContent)).toEqual([hg(T.tabToday), hg(T.tabCourse)]);
    expect(within(tabs).getByRole("button", { name: hg(T.sahayak) })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: hg(T.menu) }));
    const sheet = screen.getByRole("dialog", { name: hg(T.more) });
    expect(within(sheet).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([`/practice/${SITE}/aaj`, `/practice/${SITE}/course`]);
    expect(await violations(container)).toEqual([]);
  });

  it("is what the switch gives; ?learn_full=1 shows every screen and is kept on the device, ?learn_full=0 goes back", async () => {
    const first = renderLearn(SITE, { launch: "switch" });
    expect(within(screen.getByRole("navigation", { name: hg(T.nav) })).getAllByRole("listitem")).toHaveLength(2);
    first.unmount();

    at("?learn_full=1");
    const full = renderLearn(SITE, { launch: "switch" });
    expect(within(screen.getByRole("navigation", { name: hg(T.nav) })).getAllByRole("listitem")).toHaveLength(LEARN_SCREENS.length);
    expect(localStorage.getItem(LEARN_FULL_KEY)).toBe("1");
    full.unmount();

    at("/plan");
    const kept = renderLearn(SITE, { launch: "switch" });
    await act(async () => undefined);
    expect(window.location.pathname).toBe(`/practice/${SITE}/plan`);
    kept.unmount();

    at("?learn_full=0");
    renderLearn(SITE, { launch: "switch" });
    expect(within(screen.getByRole("navigation", { name: hg(T.nav) })).getAllByRole("listitem")).toHaveLength(2);
  });
});
