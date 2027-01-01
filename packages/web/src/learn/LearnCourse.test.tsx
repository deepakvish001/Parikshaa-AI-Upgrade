import { onlineManager } from "@tanstack/react-query";
import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { catalogKey } from "./catalog.ts";
import { chaptersOf, courseFromDetail, courseKey, courseOf } from "./courses.ts";
import { bilingual, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { LAUNCH_SCREENS, LEARN_FULL_KEY } from "./launch.ts";
import { courseDetail, launchCatalog, serveLaunchCatalog, STAGES } from "./fixtures-courses.ts";
import { C, CS } from "./LearnCourse.tsx";
import { LW } from "./LearnWorkspace.tsx";
import { COURSE_SCREEN, LEARN_SCREENS } from "./screens.ts";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";
import { A, AI, D, T } from "./text.ts";

/**
 * Learn's courses in launch mode (courses.ts, launch.ts) against a fake of
 * the practice site's API: the Courses page (only the courses with something
 * published, its chips, its covers' words), a course's page laid out in its
 * own stages and language (whatever order the track holds its modules in),
 * its states (loading, failed, not published yet, coming soon, partial, an
 * address that is no course), Aaj on the course this device follows, the side
 * bar, "More" sheet and Ctrl+K offering only Aaj, Courses and Contests (the
 * tabs Aaj, Courses and Sahayak), the proctored contests' list, hidden
 * screens opening the Courses page, and `?learn_full=1` showing everything;
 * axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const en = (tri: readonly [string]) => tri[0];
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const media = (matches: (query: string) => boolean) => {
  window.matchMedia = vi.fn((query: string) => ({ matches: matches(query), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
};
const phone = (query: string) => query === "(max-width: 860px)" || query === "(max-width: 1180px)";
const FIVE = ["c", "cpp", "java", "javascript", "python"];

const lesson = (slug: string, title: string, status: TrackItem["status"] = null): TrackItem => ({ kind: "lesson", slug, title, difficulty: null, estMinutes: 40, status, locked: false, languages: [] });
const problem = (slug: string, title: string, status: TrackItem["status"] = null, languages: readonly string[] = FIVE, locked = false): TrackItem => ({ kind: "problem", slug, title, difficulty: "easy", estMinutes: 10, status, locked, languages });

/**
 * The launch track as the API may hold it: S1's module before S0's two (as
 * publishing S1's bundle after S0's can leave it), S0 whole with a hands-on
 * task in each language, one of S1's 19 chapters, and a module of practice
 * that is no curriculum chapter.
 */
const TRACK: TrackView = {
  slug: "dsa-cp",
  title: "DSA + competitive programming",
  description: "From your first program to **ICPC**.",
  items: 13,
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
        problem("hello-braces-cpp", "Hello with braces (C++)", null, ["cpp"]),
        problem("hello-braces-java", "Hello with braces (Java)", null, ["java"]),
        lesson("errors-are-friends", "Errors are friends"),
        problem("debug-line-left", "The line that was left"),
        lesson("exact-output-format", "Exact output format"),
      ],
    },
    { title: "Warm-up", done: 0, items: [problem("warm-up-sum", "Warm-up sum")] },
  ],
};
/** S4's first module, published later. */
const S4: TrackView["modules"][number] = { title: "Prefix sums", done: 0, items: [lesson("prefix-sums", "Prefix sums"), problem("range-totals", "Range totals")] };

/** The whole track in both code languages: the C++ track's stages, with no language of its own. */
const WHOLE = { ...courseFromDetail(courseDetail("track-cpp"), true), lang: null };

describe("the whole track, from the track", () => {
  it("puts each module in its curriculum stage and order, says which stages are whole, partial or coming, and finds the next thing", () => {
    const course = courseOf(TRACK, WHOLE);
    expect(course.stages.map((s) => s.stage.id)).toEqual(STAGES.map((s) => s.id));
    const [s0, s1, s2] = course.stages;
    expect(s0!.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes"]);
    expect([s0!.state, s0!.chapters, s0!.done, s0!.total]).toEqual(["full", 5, 4, 10]);
    expect([s1!.state, s1!.chapters, s1!.stage.chapters.length, s1!.total]).toEqual(["partial", 1, 19, 2]);
    expect(s2!.state).toBe("soon");
    expect(course.stages.filter((s) => s.state === "soon")).toHaveLength(12);
    expect(course.other.map((m) => m.title)).toEqual(["Warm-up"]);
    expect([course.done, course.total, course.lessons, course.problems]).toEqual([4, 13, 6, 7]);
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
    const locked = courseOf({ ...TRACK, modules: [{ title: "How to learn", done: 0, items: [lesson("how-to-learn-coding", "How to learn coding"), problem("p", "P", null, FIVE, true)] }].map((m) => ({ ...m, items: m.items.map((x) => ({ ...x, locked: true })) })) }, WHOLE);
    expect(locked.next).toBeNull();
    const none = courseOf(null, WHOLE);
    expect(none.stages.every((s) => s.state === "soon")).toBe(true);
    expect([none.next, none.total, none.other]).toEqual([null, 0, []]);
  });
});

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  at("");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  media(() => false);
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
  // The built-in launch catalog, counted on whatever the track's route answers (as the API counts it).
  serveLaunchCatalog(api, () => localStorage.getItem(SESSION) !== null);
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 10, 30, 19, 0));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

const cards = () => [...document.querySelectorAll<HTMLElement>("a.cat-card")];
const cardTitles = () => cards().map((c) => c.querySelector("h3")?.textContent);
/** The Courses page itself: its loading state has the same title. */
const coursesReady = () => screen.findByRole("combobox", { name: en(CS.filter) });
/** What the filter offers, and what it is on. */
const filter = () => screen.getByRole("combobox", { name: en(CS.filter) }) as HTMLSelectElement;
const offers = () => [...filter().options].map((o) => o.textContent);
const parts = () => within(screen.getByRole("main")).queryAllByRole("heading", { level: 2 }).map((h) => h.textContent);

describe("the Courses page", () => {
  it("shows only the courses with something published, by part, each with our drawing, its real size and the learner's progress", async () => {
    at("/courses");
    const { container } = renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(screen.getByRole("heading", { level: 1, name: en(CS.title) })).toBeInTheDocument();
    expect(screen.getByText(en(CS.sub))).toBeInTheDocument();
    // S0 and S1 are published: the two tracks and the two language courses; DSA and CP are not here yet.
    expect(cardTitles()).toEqual(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero"]);
    expect(parts()).toEqual(["From zero, with lessons"]);
    expect(screen.queryByText("DSA in C++")).not.toBeInTheDocument();
    // A card: its title first, its line, what it holds so far, and the learner's progress.
    const cpp = screen.getByRole("link", { name: /^C\+\+ from zero/ });
    expect(cpp).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    // The bar is for the eye; the count under it says it.
    expect(within(cpp).queryByRole("progressbar")).not.toBeInTheDocument();
    expect(cpp).toHaveAccessibleName(/4 of 11 done$/);
    // Its drawing is for the eye.
    expect(cpp.querySelector("img")).toHaveAttribute("src", "/art/cpp.webp");
    expect(cpp.querySelector("img")).toHaveAttribute("alt", "");
    // Nothing opened on this device yet, so nothing to go on with; and no study plan published, so none named.
    expect(screen.queryByRole("link", { name: /^Go on with/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: en(CS.after) })).not.toBeInTheDocument();
    expect(screen.queryByText(en(CS.signedOut))).not.toBeInTheDocument();
    // The tab and the crumb say the page.
    expect(document.title).toBe("Courses · Parikshaa Learn");
    expect(await violations(container)).toEqual([]);
  });

  it("goes on with the course this device opened last, and names a few plans for after one while the Study Plans are on", async () => {
    localStorage.setItem(courseKey(SITE), "java");
    const catalog = launchCatalog(TRACK);
    const plan = (slug: string, title: string) => ({ ...catalog.sheets[0]!, slug, title, group: "plan-interview", live: true, stats: { ...catalog.sheets[0]!.stats, lessons: 0, problems: 75 }, progress: { done: 3, total: 75 } });
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...catalog, sheets: [plan("first-plan", "First plan"), plan("interview-75", "Interview 75")] } });
    at("/courses");
    const { container } = renderLearn(SITE);
    await coursesReady();
    const on = screen.getByRole("link", { name: /^Go on with Java from zero/ });
    expect(on).toHaveAttribute("href", `/practice/${SITE}/course/java`);
    expect(on).toHaveTextContent("4 of 11 done");
    const after = screen.getByRole("region", { name: en(CS.after) });
    expect(within(after).getByRole("link", { name: "All 2 plans" })).toHaveAttribute("href", `/practice/${SITE}/study-plans`);
    // The mock's four where the site has them, in its order.
    expect(within(after).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Interview 75"]);
    expect(within(after).getByRole("link", { name: /^Interview 75/ })).toHaveTextContent("3 of 75 problems");
    expect(await violations(container)).toEqual([]);
  });

  it("shows a course by itself once its stages have something: S4 brings both DSA courses", async () => {
    at("/courses");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: { ...TRACK, modules: [...TRACK.modules, S4] } });
    renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(cardTitles()).toEqual(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero", "DSA in C++", "DSA in Java"]);
    expect(parts()).toEqual(["From zero, with lessons", "DSA"]);
    // Nothing done in it yet: no bar, its size alone.
    const dsa = screen.getByRole("link", { name: /^DSA in C\+\+/ });
    expect(dsa).toHaveAttribute("href", `/practice/${SITE}/course/dsa-cpp`);
    expect(dsa).toHaveTextContent("1 lesson · 1 problem");
    expect(dsa.querySelector(".vk-bar")).toBeNull();
  });

  it("filters by one kind or language at a time, offering only those that are live", async () => {
    at("/courses");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: { ...TRACK, modules: [...TRACK.modules, S4] } });
    const { container } = renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(offers()).toEqual([en(CS.all), "C++", "Java", "Full track", "Language basics", "DSA"]);
    expect(filter()).toHaveValue("all");
    await userEvent.selectOptions(filter(), "Java");
    expect(cardTitles()).toEqual(["Java, DSA and CP", "Java from zero", "DSA in Java"]);
    await userEvent.selectOptions(filter(), "Full track");
    expect(cardTitles()).toEqual(["C++, DSA and CP", "Java, DSA and CP"]);
    expect(await violations(container)).toEqual([]);
    await userEvent.selectOptions(filter(), en(CS.all));
    expect(cards()).toHaveLength(6);
  });

  it("shows Machine Learning and AI as one path: its live parts numbered in order under one heading; each part's page says where it stands and links to those beside it", async () => {
    at("/courses");
    const { body: _b, faq: _f, sections: _s, langOnly: _l, ...card } = courseDetail("ml-m1");
    const part = (n: number, title: string, live = true) => ({ ...card, slug: `ml-m${n - 1}`, track: `ml-m${n - 1}`, title, live, stats: { ...card.stats, problems: live ? 1 : 0 } });
    api.routes["GET /practice/demo/catalog"] = () => ({
      body: { hubs: [], sheets: [], default: "track-cpp", courses: [part(1, "Python and NumPy for ML"), part(2, "Vectors and matrices"), part(3, "Calculus", false), part(5, "Data and measuring")] },
    });
    const { container } = renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(parts()).toEqual(["Machine Learning and AI"]);
    expect(cardTitles()).toEqual(["Python and NumPy for ML", "Vectors and matrices", "Data and measuring"]);
    expect([...container.querySelectorAll(".cat-part")].map((x) => x.textContent)).toEqual(["Part 1", "Part 2", "Part 5"]);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(cards()[1]!);
    const path = within(await screen.findByRole("navigation", { name: "Machine Learning and AI" }));
    expect(path.getByText("Part 2 of 15 in Machine Learning and AI")).toBeInTheDocument();
    expect(path.getByRole("link", { name: "Before: Python and NumPy for ML" })).toHaveAttribute("href", `/practice/${SITE}/course/ml-m0`);
    // The part between them has nothing published: the next one that has.
    expect(path.getByRole("link", { name: "After: Data and measuring" })).toHaveAttribute("href", `/practice/${SITE}/course/ml-m4`);
  });

  it("offers the staff's own groups and code languages to filter by, in the catalog's order", async () => {
    at("/courses");
    const base = courseDetail("cpp", TRACK);
    const { body: _b, faq: _f, sections: _s, langOnly: _l, ...card } = base;
    api.routes["GET /practice/demo/catalog"] = () => ({
      body: {
        hubs: [],
        sheets: [],
        default: "py",
        courses: [
          { ...card, slug: "py", title: "Python from zero", codeLang: "python", group: "lang" },
          { ...card, slug: "sql-zero", title: "SQL basics", codeLang: null, group: "Databases", motif: "waves" },
          { ...card, slug: "go", title: "Go from zero", codeLang: null, group: "lang", live: false },
        ],
      },
    });
    const { container } = renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(offers()).toEqual([en(CS.all), "Python", "Language basics", "Databases"]);
    expect(cardTitles()).toEqual(["Python from zero", "SQL basics"]);
    await userEvent.selectOptions(filter(), "Databases");
    expect(cardTitles()).toEqual(["SQL basics"]);
    // A group and a course the staff made: under the last part, with the drawing of a book.
    expect(parts()).toEqual(["More subjects"]);
    expect(container.querySelector(".cat-card img")).toHaveAttribute("src", "/art/book.webp");
  });

  it("keeps the filter on this tab: back from a course, the same courses show; one with nothing live shows them all", async () => {
    at("/courses");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: { ...TRACK, modules: [...TRACK.modules, S4] } });
    const first = renderLearn(SITE, { launch: true });
    await coursesReady();
    await userEvent.selectOptions(filter(), "Java");
    await userEvent.click(screen.getByRole("link", { name: /^Java from zero/ }));
    expect(await screen.findByRole("heading", { level: 1, name: "Java from zero" })).toBeInTheDocument();
    // The crumb back to Courses.
    await userEvent.click(within(screen.getByRole("navigation", { name: en(T.breadcrumb) })).getByRole("link", { name: "Courses" }));
    await coursesReady();
    expect(filter()).toHaveValue("lang:java");
    expect(cardTitles()).toEqual(["Java, DSA and CP", "Java from zero", "DSA in Java"]);
    await userEvent.selectOptions(filter(), "DSA");
    first.unmount();

    // DSA is kept, but with S4 not published it has no live course: every course shows.
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
    localStorage.removeItem(catalogKey(SITE));
    at("/courses");
    renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(filter()).toHaveValue("all");
    expect(cards()).toHaveLength(4);
  });

  it("signed out: every live course, the way to start each, and the way to sign in that comes back here", async () => {
    localStorage.removeItem(SESSION);
    at("/courses");
    renderLearn(SITE, { launch: true });
    // Said of the courses, not of one course.
    expect(await screen.findByText(en(CS.signedOut))).toBeInTheDocument();
    expect(screen.queryByText(en(C.signedOut))).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=courses`);
    expect(cards()).toHaveLength(4);
    for (const card of cards()) expect(card).not.toHaveTextContent(" done");
  });

  it("before anything is published: says the courses are on their way", async () => {
    at("/courses");
    delete api.routes["GET /practice/demo/tracks/dsa-cp"];
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(CS.emptyTitle) })).toBeInTheDocument();
    expect(screen.queryByRole("combobox", { name: en(CS.filter) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("on a site that is closed or not there: says so, and asks the API once", async () => {
    at("/courses");
    delete api.routes["GET /practice/demo/tracks/dsa-cp"];
    delete api.routes["GET /practice/demo"];
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(D.siteMissingTitle) })).toBeInTheDocument();
    await act(async () => new Promise((done) => setTimeout(done, 100)));
    expect(screen.getByRole("heading", { level: 2, name: en(D.siteMissingTitle) })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path === "/practice/demo")).toHaveLength(1);
  });

  it("while loading, when it fails, and offline with nothing yet", async () => {
    at("/courses");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => new Promise(() => undefined);
    const loading = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Courses" })).toBeInTheDocument();
    expect(screen.getByText(en(D.loading))).toBeInTheDocument();
    loading.unmount();

    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ status: 500, body: { error: "internal" } });
    const failed = renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(D.failedTitle))).toBeInTheDocument();
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
    await userEvent.click(screen.getByRole("button", { name: en(D.retry) }));
    await coursesReady();
    expect(screen.getByRole("heading", { level: 1, name: en(CS.title) })).toBeInTheDocument();
    failed.unmount();

    // Offline, the courses this device read last show; with nothing read yet, it waits.
    onlineManager.setOnline(false);
    const kept = renderLearn(SITE, { launch: true });
    await coursesReady();
    expect(screen.getByRole("heading", { level: 1, name: en(CS.title) })).toBeInTheDocument();
    expect(cardTitles()).toEqual(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero"]);
    kept.unmount();
    localStorage.removeItem(catalogKey(SITE));
    renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(D.offlineWait))).toBeInTheDocument();
  });
});

describe("a course's page", () => {
  /** The course's folders, in the side bar. */
  const tree = () => screen.findByRole("navigation", { name: "Folders" });
  const names = (list: HTMLElement) => within(list).getAllByRole("button", { expanded: false }).map((b) => b.textContent);
  const next = () => screen.getByRole("link", { name: /^Next: / });
  const practised = () => localStorage.setItem("parikshaa.learn.read-mode", "practise");

  it("a whole track, read: its modules as folders in the side bar and as cards, a module's chapters, the next problem, what is coming", async () => {
    at("/course/track-cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const side = await tree();
    expect(screen.getByRole("heading", { level: 1, name: "C++, DSA and CP" })).toBeInTheDocument();
    expect(screen.getByText("All 14 stages in C++: from your first program to interviews, contests and ICPC.")).toBeInTheDocument();
    // How much of it is done, and at each level.
    expect(screen.getByText("4 of 12 done", { selector: "b" })).toBeInTheDocument();
    // The track's own description speaks of both languages: not shown in a course of one.
    expect(screen.queryByText("ICPC", { selector: "strong" })).not.toBeInTheDocument();
    // Next: S0's tried problem, opened in its workspace with the course.
    expect(next()).toHaveTextContent("Next: Two lines of hello");
    expect(next()).toHaveAttribute("href", `/practice/${SITE}/problems/hello-two-lines?course=track-cpp`);
    // Its modules, in the stages' order, and the one that is no curriculum chapter after them.
    expect(names(side)).toEqual(["How to learn2/2, 2 of 2 done", "First program and first mistakes2/7, 2 of 7 done", "Storing, reading and calculating data0/2, 0 of 2 done", "Warm-up0/1, 0 of 1 done"]);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("button", { name: /^First program and first mistakes/ })).toHaveTextContent("3 lessons, 4 problems");
    expect(main.getByText(/^Coming soon: /)).toHaveTextContent("Foundations 2");
    expect(await violations(container)).toEqual([]);
    // A module: its chapters as cards, each opening its lesson with the track and the course, and under it in the side bar.
    await userEvent.click(main.getByRole("button", { name: /^First program and first mistakes/ }));
    expect(new URLSearchParams(window.location.search).get("at")).toMatch(/hello-world-in-studio$/);
    const hello = main.getByRole("link", { name: /^Hello world in the Studio/ });
    expect(hello).toHaveAttribute("href", `/practice/${SITE}/lessons/hello-world-in-studio?track=dsa-cp&course=track-cpp`);
    expect(hello).toHaveTextContent("1 lesson, 3 problems");
    expect(within(side).getByRole("button", { name: /^First program and first mistakes/ })).toHaveAttribute("aria-expanded", "true");
    expect(within(side).getByRole("link", { name: /^Errors are friends/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/errors-are-friends?track=dsa-cp&course=track-cpp`);
    // Back in the browser: the modules again.
    act(() => window.history.back());
    expect(await main.findByRole("button", { name: /^How to learn/ })).toBeInTheDocument();
    expect(screen.queryByText(en(C.signedOut))).not.toBeInTheDocument();
  });

  it("a module of problems alone says its reading is coming, and each problem is read at its own address", async () => {
    api.routes["GET /practice/demo/problems/warm-up-sum"] = () => ({
      body: { slug: "warm-up-sum", title: "Warm-up sum", difficulty: "easy", tags: [], editorial: null, editorialLocked: true, acceptance: null, solvedBy: 0, status: null, contest: null, question: { kind: "code", id: "q", maxScore: 1, stem: "Add the two numbers.", passage: null, images: [], translations: {}, inputFormat: "Two numbers.", outputFormat: "Their sum.", constraints: "Up to 100.", samples: [{ input: "1 2", output: "3", explanation: null }], languages: ["cpp"], language: "cpp", starter: "", limits: { seconds: 1, mb: 256 } } },
    });
    at("/course/track-cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const side = await tree();
    await userEvent.click(within(side).getByRole("button", { name: /^Warm-up/ }));
    // Opened, the folder has no lesson to read yet, and says so, with the way to its problems.
    const soon = (await screen.findByText("Content coming soon")).closest("article")!;
    expect(soon).toHaveTextContent("The reading for this chapter is on its way. 1 problem can be done now.");
    expect(within(soon).getByRole("button", { name: "Practise 1 problem" })).toBeInTheDocument();
    expect(screen.queryByText("Add the two numbers.")).toBeNull();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(side).getByRole("link", { name: "Problem: Warm-up sum" }));
    const read = await screen.findByText("Add the two numbers.");
    const box = within(read.closest("article")!);
    expect(box.getByRole("heading", { level: 2, name: "Warm-up sum" })).toBeInTheDocument();
    expect(box.getByRole("heading", { level: 3, name: "Example 1" })).toBeInTheDocument();
    expect(box.getByText("1 2")).toBeInTheDocument();
    expect(box.getByRole("link", { name: "Solve it" })).toHaveAttribute("href", `/practice/${SITE}/problems/warm-up-sum?course=track-cpp`);
    const file = within(side).getByRole("link", { name: "Problem: Warm-up sum" });
    expect(file).toHaveAttribute("href", `/practice/${SITE}/course/track-cpp?read=warm-up-sum`);
    await userEvent.click(file);
    expect(file).toHaveAttribute("aria-current", "page");
    expect(await violations(container)).toEqual([]);
  });

  it("practised: the menu is back, and the modules are a sheet whose open folder has its problems in a table", async () => {
    at("/course/track-cpp");
    const { container } = renderLearn(SITE, { launch: true });
    await tree();
    // The way back in the side bar goes to the sheet, as the switch does; the device remembers.
    await userEvent.click(screen.getByRole("button", { name: "Back to the menu" }));
    expect(localStorage.getItem("parikshaa.learn.read-mode")).toBe("practise");
    expect(screen.queryByRole("navigation", { name: "Folders" })).not.toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Practise" })).toBeChecked();
    const main = within(screen.getByRole("main"));
    await userEvent.click(main.getByRole("button", { name: "First program and first mistakes" }));
    await userEvent.click(main.getByRole("button", { name: "Hello world in the Studio" }));
    const table = main.getByRole("table");
    // C++'s hands-on and not Java's; the lesson first.
    expect(within(table).getAllByRole("rowheader").map((r) => r.textContent)).toEqual(["Hello world in the StudioLesson", "Say hello to a name", "Two lines of hello", "Hello with braces (C++)"]);
    const row = (name: RegExp) => within(table).getByRole("row", { name });
    expect(within(row(/Say hello to a name/)).getByRole("img", { name: "Done" })).toBeInTheDocument();
    expect(within(row(/Two lines of hello/)).getByRole("img", { name: "Tried, not solved yet" })).toBeInTheDocument();
    expect(within(table).getByRole("link", { name: "Hello with braces (C++)" })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-braces-cpp?course=track-cpp`);
    expect(within(table).getByRole("link", { name: "Lesson for Two lines of hello" })).toHaveAttribute("href", `/practice/${SITE}/lessons/hello-world-in-studio?track=dsa-cp&course=track-cpp`);
    // One folder at a time: opening another shuts this one.
    await userEvent.click(main.getByRole("button", { name: "Errors are friends" }));
    expect(main.getByRole("link", { name: "The line that was left" })).toHaveAttribute("href", `/practice/${SITE}/problems/debug-line-left?course=track-cpp`);
    expect(main.queryByRole("link", { name: "Two lines of hello" })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    // Read, from the side bar: the open chapter's lesson.
    await userEvent.click(screen.getByRole("button", { name: "Read with folders" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/lessons/errors-are-friends`);
    expect(localStorage.getItem("parikshaa.learn.read-mode")).toBe("read");
  });

  it("keeps the folder that is open in the address: a reload shows the same one", async () => {
    practised();
    at("/course/track-cpp");
    const first = renderLearn(SITE, { launch: true });
    await userEvent.click(await screen.findByRole("button", { name: "How to learn" }));
    first.unmount();
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("button", { name: "How to learn" })).toHaveAttribute("aria-expanded", "true");
  });

  it("C++ from zero: C++ code only, links that keep the course, and remembered on this device", async () => {
    at("/course/cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const side = await tree();
    expect(screen.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeInTheDocument();
    expect(names(side)).toHaveLength(3);
    expect(screen.getByText("4 of 11 done", { selector: "b" })).toBeInTheDocument();
    expect(localStorage.getItem(courseKey(SITE))).toBe("cpp");
    // The tab and the crumb name the course, not just "Course".
    expect(document.title).toBe("C++ from zero · Parikshaa Learn");
    const crumbs = screen.getByRole("navigation", { name: en(T.breadcrumb) });
    expect(within(crumbs).getByText("C++ from zero").closest("li")).toHaveAttribute("aria-current", "page");
    expect(within(crumbs).getByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(await violations(container)).toEqual([]);
  });

  it("a course with nothing published yet: says so with the stages that are coming, and is not remembered, so the bare /course does not land on it", async () => {
    at("/course/cp-java");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(C.emptyTitle) })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "CP in Java" })).toBeInTheDocument();
    expect(screen.queryByText(/ done$/)).not.toBeInTheDocument();
    expect(document.title).toBe("CP in Java · Parikshaa Learn");
    expect(localStorage.getItem(courseKey(SITE))).toBeNull();
    first.unmount();

    // Remembered by an older build, or on another day: the bare /course follows Aaj's course, the default.
    localStorage.setItem(courseKey(SITE), "cp-java");
    at("/course");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "C++, DSA and CP" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/course/track-cpp`);
  });

  it("Java from zero: the mirror, with what was done in the other courses done here too", async () => {
    practised();
    at("/course/java?at=hello-world-in-studio");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Java from zero" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Hello with braces (Java)" })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-braces-java?course=java`);
    expect(screen.queryByRole("link", { name: "Hello with braces (C++)" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("link", { name: "Say hello to a name" }).closest("tr")!).getByRole("img", { name: "Done" })).toBeInTheDocument();
    expect(screen.getByText("4 of 11 done", { selector: "b" })).toBeInTheDocument();
  });

  it("the bare /course goes on to the default course, or the one this device last opened, leaving no step behind", async () => {
    at("/course");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "C++, DSA and CP" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/course/track-cpp`);
    first.unmount();

    localStorage.setItem(courseKey(SITE), "java");
    at("/course");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Java from zero" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/course/java`);
  });

  it("an address that is no course says so and links to every course", async () => {
    at("/course/xyz");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(C.noCourseTitle) })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Course" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(C.seeCourses) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(localStorage.getItem(courseKey(SITE))).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("shows the About and the questions the staff wrote for it, as content in the language it came in", async () => {
    at("/course/cpp");
    api.routes["GET /practice/demo/catalog/courses/cpp"] = () => ({
      body: { ...courseDetail("cpp", TRACK), body: "Four stages, **one** language.", faq: [{ q: "Do I need a laptop?", a: "A phone works for reading; code on a laptop." }], textLanguages: ["en", "hi-Latn"] },
    });
    const { container } = renderLearn(SITE, { launch: true });
    const about = await screen.findByRole("region", { name: en(CS.about) });
    expect(within(about).getByText("one")).toBeInTheDocument();
    expect(about.querySelector("[data-content]")).toHaveAttribute("lang", "en");
    const question = within(about).getByText("Do I need a laptop?");
    expect(question.tagName).toBe("SUMMARY");
    expect(within(about).getByRole("list", { name: en(CS.faq) })).toBeInTheDocument();
    // The catalog's words are content: the title too, with the switch for the reading language.
    expect(screen.getByRole("heading", { level: 1, name: "C++ from zero" })).toHaveAttribute("data-content");
    expect(screen.getByRole("radiogroup", { name: "Reading language" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("has no About when the staff wrote none", async () => {
    at("/course/cpp");
    renderLearn(SITE, { launch: true });
    await screen.findByRole("heading", { level: 1, name: "C++ from zero" });
    expect(screen.queryByRole("region", { name: en(CS.about) })).not.toBeInTheDocument();
  });

  it("reads its track beside its page once this device knows the catalog, which says which track it is", async () => {
    const calls = () => api.calls.map((c) => c.path);
    localStorage.setItem(catalogKey(SITE), JSON.stringify(launchCatalog(TRACK)));
    let page: () => void = () => undefined;
    const answer = api.routes["GET /practice/demo/catalog/courses/cpp"]!;
    api.routes["GET /practice/demo/catalog/courses/cpp"] = (url) => new Promise((resolve) => (page = () => resolve(answer(url) as Awaited<ReturnType<typeof answer>>)));
    at("/course/cpp");
    renderLearn(SITE, { launch: true });
    await waitFor(() => expect(calls()).toContain("/practice/demo/tracks/dsa-cp"));
    expect(screen.queryByRole("heading", { level: 1, name: "C++ from zero" })).not.toBeInTheDocument();
    await act(async () => page());
    expect(await screen.findByRole("heading", { level: 1, name: "C++ from zero" })).toBeInTheDocument();
    expect(calls().filter((p) => p === "/practice/demo/tracks/dsa-cp")).toHaveLength(1);
  });

  it("while loading shows the page's shape and says so", async () => {
    at("/course/track-cpp");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => new Promise(() => undefined);
    renderLearn(SITE, { launch: true });
    // The course's name comes with its page: until then the page says what it is.
    expect(await screen.findByRole("heading", { level: 1, name: en(COURSE_SCREEN.title) })).toBeInTheDocument();
    expect(await screen.findByText(en(D.loading))).toBeInTheDocument();
  });

  it("before anything is published: says the course is on its way", async () => {
    at("/course/track-cpp");
    delete api.routes["GET /practice/demo/tracks/dsa-cp"];
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { name: en(C.emptyTitle) })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Next: / })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("when the track does not load: what happened and try again", async () => {
    at("/course/track-cpp");
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(D.failedTitle))).toBeInTheDocument();
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
    await userEvent.click(screen.getByRole("button", { name: en(D.retry) }));
    expect(await screen.findByRole("link", { name: /^Next: / })).toBeInTheDocument();
  });

  it("signed out shows the course without standing, and the way to sign in that comes back to it", async () => {
    localStorage.removeItem(SESSION);
    at("/course/cpp");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(C.signedOut))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=course%2Fcpp`);
  });
});

describe("a language track's page (a course of a track of its own, with no stages)", () => {
  it("lists its modules in the track's order with their problems, opened in the course, and names no stage", async () => {
    const track: TrackView = {
      slug: "learn-python",
      title: "Python",
      description: "Learn Python by solving.",
      items: 3,
      done: 1,
      modules: [
        // The base: a problem of the DSA course, in all five languages; then the track's own, in Python alone.
        { title: "First programs and errors", done: 1, items: [problem("hello-name", "Say hello to a name", "done")] },
        { title: "Strings and slices", done: 0, items: [problem("py-bus-pass", "The bus pass", null, ["python"]), problem("py-film-reel", "The film reel", null, ["python"])] },
      ],
    };
    const detail = { ...courseDetail("learn-python"), live: true };
    api.routes["GET /practice/demo/tracks/learn-python"] = () => ({ body: track });
    api.routes["GET /practice/demo/catalog/courses/learn-python"] = () => ({ body: detail });
    at("/course/learn-python");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Learn Python by solving" })).toBeInTheDocument();
    const side = await screen.findByRole("navigation", { name: "Folders" });
    expect(within(side).getAllByRole("button", { expanded: false }).map((b) => b.textContent)).toEqual(["First programs and errors1/1, 1 of 1 done", "Strings and slices0/2, 0 of 2 done"]);
    // A module of problems alone has no folders in it: its problems, opened in the course.
    await userEvent.click(within(side).getByRole("button", { name: /^Strings and slices/ }));
    expect(within(side).getAllByRole("link").map((a) => a.textContent)).toEqual(["Problem: The bus pass", "Problem: The film reel"]);
    expect(screen.getByRole("link", { name: /^Next: / })).toHaveAttribute("href", `/practice/${SITE}/problems/py-bus-pass?course=learn-python`);
    await userEvent.click(screen.getByRole("radio", { name: "Practise" }));
    expect(within(screen.getByRole("table")).getAllByRole("rowheader").map((r) => r.textContent)).toEqual(["The bus pass", "The film reel"]);
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });
});

describe("a course in the reading language (tracker row 142q, H6)", () => {
  afterEach(() => chooseTextLang("en"));

  it("shows module and chapter titles in the learner's language, and keeps the folder that is open across a switch", async () => {
    const hinglish: Partial<TrackView> = {
      title: "DSA + competitive programming (Hinglish)",
      modules: TRACK.modules.map((m) =>
        m.title === "First program and first mistakes"
          ? { ...m, title: "Pehla program aur pehli galtiyan", items: m.items.map((x) => (x.slug === "errors-are-friends" ? { ...x, title: "Errors dost hain" } : x)) }
          : m,
      ),
    };
    api.routes["GET /practice/demo/tracks/dsa-cp"] = bilingual(TRACK, hinglish);
    localStorage.setItem("parikshaa.learn.read-mode", "practise");
    at("/course/track-cpp?at=errors-are-friends");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: "The line that was left" })).toBeInTheDocument();
    act(() => chooseTextLang("hi-Latn"));
    expect(await screen.findByRole("button", { name: "Pehla program aur pehli galtiyan" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Errors dost hain" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "The line that was left" })).toBeInTheDocument();
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    expect(await violations(container)).toEqual([]);
  });
});

describe("Aaj in launch mode", () => {
  it("opens a course on a track of its own with that track (not the launch one) in its lesson links", async () => {
    // A course the console's builder put on another track (dsa-py): the same plan, served under that track's slug.
    const onTrack = <B,>(route: (url: URL) => Promise<{ status?: number; body: unknown }> | { status?: number; body: unknown }, edit: (body: B) => B) => async (url: URL) => {
      const answer = await route(url);
      return (answer.status ?? 200) >= 400 ? answer : { ...answer, body: edit(answer.body as B) };
    };
    type Card = { slug: string; track?: string | null };
    api.routes["GET /practice/demo/catalog"] = onTrack(api.routes["GET /practice/demo/catalog"]!, (body: { courses: Card[] }) => ({ ...body, courses: body.courses.map((c) => (c.slug === "track-cpp" ? { ...c, track: "dsa-py" } : c)) }));
    api.routes["GET /practice/demo/catalog/courses/track-cpp"] = onTrack(api.routes["GET /practice/demo/catalog/courses/track-cpp"]!, (body: Card) => ({ ...body, track: "dsa-py" }));
    api.routes["GET /practice/demo/tracks/dsa-py"] = () => ({ body: { ...TRACK, slug: "dsa-py" } });
    renderLearn(SITE, { launch: true });
    const chapters = await screen.findByRole("region", { name: "Chapters in First program and first mistakes" });
    expect(within(chapters).getByRole("link", { name: "Errors are friends" })).toHaveAttribute("href", `/practice/${SITE}/lessons/errors-are-friends?track=dsa-py&course=track-cpp`);
  });

  it("is the default course: the next thing with where it is, the module's chapters, how much of it is done; nothing of the hidden screens", async () => {
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Tuesday, 27 October" })).toBeInTheDocument();
    expect(screen.getByText("4 of 12 done so far.")).toBeInTheDocument();
    const now = screen.getByRole("region", { name: "Two lines of hello" });
    expect(within(now).getByText("Continue · S0 · First program and first mistakes")).toBeInTheDocument();
    expect(within(now).getByRole("link", { name: /Continue/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-two-lines?course=track-cpp`);
    const chapters = screen.getByRole("region", { name: "Chapters in First program and first mistakes" });
    expect(within(chapters).getAllByRole("link").map((l) => l.textContent)).toEqual(["Hello world in the Studio", "Errors are friends", "Exact output format"]);
    expect(within(chapters).getByRole("link", { name: "Errors are friends" })).toHaveAttribute("href", `/practice/${SITE}/lessons/errors-are-friends?track=dsa-cp&course=track-cpp`);
    expect(within(chapters).getByText("1 of 3 problems")).toBeInTheDocument();
    const course = screen.getByRole("region", { name: "Your course: C++, DSA and CP" });
    const title = within(course).getByText("C++, DSA and CP");
    expect(title).toHaveAttribute("data-content");
    expect(title).toHaveAttribute("lang", "en");
    expect(within(course).getByText("4 of 12 done")).toBeInTheDocument();
    expect(within(course).getByRole("link", { name: /Open the whole course/ })).toHaveAttribute("href", `/practice/${SITE}/course/track-cpp`);
    expect(within(course).getByRole("link", { name: en(C.change) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    // No plan and no cards to revise, nor asked for: their screens are off.
    expect(screen.queryByText(en(A.noPlanTitle))).not.toBeInTheDocument();
    expect(api.calls.some((c) => c.path === "/practice/demo/revise")).toBe(false);
    expect(await violations(container)).toEqual([]);
  });

  it("follows the course this device last opened, while it is live; else the default", async () => {
    localStorage.setItem(courseKey(SITE), "cpp");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Tuesday, 27 October" })).toBeInTheDocument();
    expect(screen.getByText("4 of 11 done so far.")).toBeInTheDocument();
    const course = screen.getByRole("region", { name: "Your course: C++ from zero" });
    expect(within(course).getByRole("link", { name: /Open the whole course/ })).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    expect(screen.getByRole("link", { name: /Continue/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-two-lines?course=cpp`);
    first.unmount();

    // CP in C++ has nothing published yet: Aaj follows the default.
    localStorage.setItem(courseKey(SITE), "cp-cpp");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("region", { name: "Your course: C++, DSA and CP" })).toBeInTheDocument();
  });

  it("signed out: Today, the course without standing, and the way to sign in", async () => {
    localStorage.removeItem(SESSION);
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: en(T.tabToday) })).toBeInTheDocument();
    expect(await screen.findByText(en(C.signedOut))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=aaj`);
  });

  it("before anything is published: the course is on its way", async () => {
    delete api.routes["GET /practice/demo/tracks/dsa-cp"];
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(C.emptyTitle) })).toBeInTheDocument();
  });
});

describe("the shell in launch mode", () => {
  const nav = () => screen.getByRole("navigation", { name: en(T.nav) });

  it("offers Aaj, Courses and Contests in the side bar, alone", async () => {
    renderLearn(SITE, { launch: true });
    expect(within(nav()).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([`/practice/${SITE}/aaj`, `/practice/${SITE}/courses`, `/practice/${SITE}/contests`]);
    // One list: the rest of it, and every other, stays hidden (owner, 15 Dec 2026).
    expect(within(within(nav()).getByRole("list", { name: "Your work" })).getAllByRole("link").map((l) => l.textContent)).toEqual(["Today", "Courses", "Contests"]);
    expect(within(nav()).getAllByRole("list")).toHaveLength(1);
  });

  it("marks Courses on a course's page, whose crumbs lead back to it", async () => {
    localStorage.setItem("parikshaa.learn.read-mode", "practise");
    at("/course/cpp");
    renderLearn(SITE, { launch: true });
    await screen.findByRole("button", { name: "Read with folders" });
    expect(within(nav()).getByRole("link", { name: "Courses" })).toHaveAttribute("aria-current", "page");
    // Read, the folders have the menu's place, and the line above the page says where it is.
    await userEvent.click(screen.getByRole("radio", { name: "Read" }));
    const crumbs = screen.getByRole("navigation", { name: en(T.breadcrumb) });
    expect(within(crumbs).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Courses", "C++ from zero"]);
    await userEvent.click(within(crumbs).getByRole("link", { name: "Courses" }));
    expect(await screen.findByRole("heading", { level: 1, name: en(CS.title) })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/courses`);
  });

  it("opens the proctored contests' list at its own address, marked in the side bar (owner, 15 Dec 2026)", async () => {
    at("/contests");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    expect(await screen.findByText(/^No contest is coming up yet\./)).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/contests`);
    expect(within(nav()).getByRole("link", { name: "Contests" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("heading", { level: 1, name: en(CS.title) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("opens the Courses page in place of a hidden screen or onboarding, leaving no step behind", async () => {
    for (const path of ["/plan", "/sheet/dsa", "/onboarding"]) {
      at(path);
      const view = renderLearn(SITE, { launch: true });
      expect(await screen.findByRole("heading", { level: 1, name: en(CS.title) })).toBeInTheDocument();
      await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/courses`));
      view.unmount();
    }
  });

  it("leaves an address Learn does not have as it is (an unsubscribe link, a profile, a referral link): it says so and links to that page, query and all", async () => {
    for (const [path, old] of [
      ["/reminders?off=tok_123", `/practice/${SITE}/reminders?off=tok_123&learn_v2=0`],
      ["/u/asha", `/practice/${SITE}/u/asha?learn_v2=0`],
      ["/contests/weekly-12", `/practice/${SITE}/contests/weekly-12`],
    ] as const) {
      at(path);
      const view = renderLearn(SITE, { launch: true });
      await act(async () => undefined);
      expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}${path}`);
      expect(screen.getByRole("heading", { level: 1, name: en(T.notHereTitle) })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: en(T.openOld) })).toHaveAttribute("href", old);
      expect(screen.queryByRole("heading", { level: 1, name: en(CS.title) })).not.toBeInTheDocument();
      view.unmount();
    }
    // A referral link's coupon is kept for checkout and taken out of the address, as in the full app (data.tsx).
    at("/plus?ref=ASHA10");
    renderLearn(SITE, { launch: true });
    await act(async () => undefined);
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/plus`);
    expect(screen.getByRole("link", { name: en(T.openOld) })).toHaveAttribute("href", `/practice/${SITE}/plus?learn_v2=0`);
  });

  it("keeps a problem's workspace, whose way back is the Courses page, or the course it was opened from", async () => {
    at("/problems/hello-two-lines");
    const direct = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/hello-two-lines`);
    direct.unmount();

    localStorage.setItem("parikshaa.learn.read-mode", "practise");
    at("/course/cpp?at=hello-world-in-studio");
    renderLearn(SITE, { launch: true });
    await userEvent.click(await screen.findByRole("link", { name: "Hello with braces (C++)" }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
    expect(await screen.findByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/course/cpp?at=hello-world-in-studio`);
  });

  it("searches only Aaj, Courses and Contests with Ctrl+K", async () => {
    renderLearn(SITE, { launch: true });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog = await screen.findByRole("dialog", { name: en(T.searchDialog) });
    expect(within(dialog).getAllByRole("option").map((o) => o.querySelector("b")?.textContent)).toEqual(["Today", "Courses", "Contests"]);
    await userEvent.type(within(dialog).getByRole("combobox"), "sql");
    expect(within(dialog).queryByRole("option")).not.toBeInTheDocument();
  });

  it("on a phone: three tabs (Aaj, Courses, Sahayak), and the menu's sheet with the launch screens, Contests among them", async () => {
    media(phone);
    const { container } = renderLearn(SITE, { launch: true });
    const tabs = screen.getByRole("navigation", { name: en(T.phoneNav) });
    expect(within(tabs).getAllByRole("link").map((l) => l.textContent)).toEqual([en(T.tabToday), en(T.tabCourses)]);
    expect(within(tabs).getByRole("button", { name: en(T.sahayak) })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: en(T.menu) }));
    const sheet = screen.getByRole("dialog", { name: en(T.more) });
    expect(within(sheet).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([`/practice/${SITE}/aaj`, `/practice/${SITE}/courses`, `/practice/${SITE}/contests`]);
    expect(await violations(container)).toEqual([]);
  });

  it("is what the switch gives; ?learn_full=1 shows every screen and is kept on the device, ?learn_full=0 goes back", async () => {
    const first = renderLearn(SITE, { launch: "switch" });
    expect(within(nav()).getAllByRole("listitem")).toHaveLength(LAUNCH_SCREENS.length);
    first.unmount();

    // "More" is folded until it is opened; open here, so every screen counts.
    localStorage.setItem("parikshaa.learn.folded", "");
    at("?learn_full=1");
    const full = renderLearn(SITE, { launch: "switch" });
    expect(within(nav()).getAllByRole("listitem")).toHaveLength(LEARN_SCREENS.length - 1);
    expect(localStorage.getItem(LEARN_FULL_KEY)).toBe("1");
    full.unmount();

    at("/plan");
    const kept = renderLearn(SITE, { launch: "switch" });
    await act(async () => undefined);
    expect(window.location.pathname).toBe(`/practice/${SITE}/plan`);
    kept.unmount();

    at("?learn_full=0");
    renderLearn(SITE, { launch: "switch" });
    expect(within(nav()).getAllByRole("listitem")).toHaveLength(LAUNCH_SCREENS.length);
  });
});

describe("Learn's settings (migration 0097): what the site's staff turned on", () => {
  const nav = () => screen.getByRole("navigation", { name: en(T.nav) });
  const hrefs = () => within(nav()).getAllByRole("listitem").map((li) => within(li).getByRole("link").getAttribute("href"));
  const setting = (id: string, state: "on" | "off" | "soon", signIn = false) => ({ id, state, signIn });
  const serve = (screens: readonly { id: string; state: string; signIn: boolean }[]) => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, screens: [...screens, ...DEFAULT_LEARN_CONFIG.screens.filter((s) => !screens.some((x) => x.id === s.id))] } });
  };

  it("with the API out of reach, is the default: Aaj, Courses and Contests, and a hidden screen opens Courses", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ status: 503, body: { error: "unavailable" } });
    at("/plan");
    renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/courses`));
    expect(hrefs()).toEqual(LAUNCH_SCREENS.map((id) => `/practice/${SITE}/${id}`));
    expect(api.calls.some((c) => c.path === "/practice/demo/learn-config")).toBe(true);
  });

  it("offline, is the default too", async () => {
    onlineManager.setOnline(false);
    renderLearn(SITE, { launch: "switch" });
    expect(hrefs()).toEqual(LAUNCH_SCREENS.map((id) => `/practice/${SITE}/${id}`));
  });

  it("a screen turned on is offered in the settings' order and opens; the default's are where they were", async () => {
    serve([setting("aaj", "on"), setting("plan", "on"), setting("courses", "on"), setting("contests", "on")]);
    at("/plan");
    renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(hrefs()).toContain(`/practice/${SITE}/plan`));
    expect(hrefs()).toEqual(["aaj", "plan", "courses", "contests"].map((id) => `/practice/${SITE}/${id}`));
    // Read before deciding: the plan was not sent to Courses while the settings were on their way.
    expect(window.location.pathname).toBe(`/practice/${SITE}/plan`);
  });

  it("a screen marked Soon is offered with the mark, and its page says it is coming, with the way home", async () => {
    serve([setting("aaj", "on"), setting("courses", "on"), setting("sheet", "soon")]);
    at("/sheet");
    const { container } = renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("heading", { name: en(T.soonTitle) })).toBeInTheDocument();
    expect(within(nav()).getByRole("link", { name: `DSA sheet ${en(AI.soon)}` })).toHaveAttribute("aria-current", "page");
    expect(within(screen.getByRole("main")).getByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(window.location.pathname).toBe(`/practice/${SITE}/sheet`);
    expect(await violations(container)).toEqual([]);
  });

  it("a screen that needs a learner asks a visitor to sign in", async () => {
    localStorage.removeItem(SESSION);
    serve([setting("aaj", "on"), setting("courses", "on"), setting("contests", "on", true)]);
    at("/contests");
    renderLearn(SITE, { launch: "switch" });
    // Once the settings say so: the page's own way in, beside the top bar's.
    await waitFor(() => expect(screen.queryByRole("radiogroup", { name: "When" })).not.toBeInTheDocument());
    expect(await within(screen.getByRole("main")).findByRole("link", { name: en(D.signIn) })).toHaveAttribute("href", expect.stringContaining("/signin"));
  });

  it("on a phone, a launch site that shows the plan or the problems has the mock's five tabs", async () => {
    media(phone);
    serve((["aaj", "plan", "practice", "courses", "study-plans", "contests"] as const).map((id) => setting(id, "on")));
    renderLearn(SITE, { launch: "switch" });
    const tabs = within(screen.getByRole("navigation", { name: en(T.phoneNav) }));
    await waitFor(() => expect(tabs.getAllByRole("link").map((l) => l.textContent)).toEqual(["Today", "My Prep", "DSA", "Courses", "Contests"]));
    expect(tabs.queryByRole("button")).toBeNull();
  });

  it("on a phone, the tabs follow them: a tab whose screen is off is left out, one marked Soon says so", async () => {
    media(phone);
    const tabs = () => within(screen.getByRole("navigation", { name: en(T.phoneNav) }));
    serve([setting("aaj", "on"), setting("courses", "soon"), setting("contests", "on")]);
    const soon = renderLearn(SITE, { launch: "switch" });
    expect(await tabs().findByRole("link", { name: `${en(T.tabCourses)} ${en(AI.soon)}` })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    soon.unmount();

    localStorage.removeItem(`parikshaa.learn.config.${SITE}`);
    serve([setting("aaj", "on"), setting("courses", "off"), setting("contests", "on")]);
    at("/aaj");
    renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(tabs().queryByRole("link", { name: en(T.tabCourses) })).toBeNull());
    expect(tabs().getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([`/practice/${SITE}/aaj`]);
    expect(tabs().getByRole("link", { name: en(T.tabToday) })).toHaveAttribute("aria-current", "page");
  });

  it("are the same for every learner: signing out neither reads them again nor drops a screen they offer", async () => {
    serve([setting("aaj", "on"), setting("plan", "on"), setting("courses", "on"), setting("contests", "on")]);
    renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(hrefs()).toContain(`/practice/${SITE}/plan`));
    const reads = () => api.calls.filter((c) => c.path === "/practice/demo/learn-config").length;
    expect(reads()).toBe(1);
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: en(D.signOut) }));
    await waitFor(() => expect(localStorage.getItem(SESSION)).toBeNull());
    // Signed out on the sign-in page; back to a screen, the side bar still offers the plan, from the same answer.
    act(() => {
      window.history.pushState(null, "", `/practice/${SITE}/plan`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(hrefs()).toContain(`/practice/${SITE}/plan`);
    expect(reads()).toBe(1);
  });

  it("this device's last copy is offered at once on the next visit, while the site's answer is on its way", async () => {
    serve([setting("aaj", "on"), setting("plan", "on"), setting("courses", "on"), setting("contests", "on")]);
    const first = renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(localStorage.getItem(`parikshaa.learn.config.${SITE}`)).toContain('"plan"'));
    first.unmount();

    api.routes["GET /practice/demo/learn-config"] = () => new Promise(() => undefined);
    at("/plan");
    renderLearn(SITE, { launch: "switch" });
    expect(hrefs()).toEqual(["aaj", "plan", "courses", "contests"].map((id) => `/practice/${SITE}/${id}`));
    await act(async () => undefined);
    // The kept copy is not the site's answer: the plan is not shown or sent home until that comes.
    expect(window.location.pathname).toBe(`/practice/${SITE}/plan`);
  });

  it("?learn_full=1 still shows every screen, without reading the settings", () => {
    serve([setting("aaj", "on")]);
    localStorage.setItem("parikshaa.learn.folded", "");
    at("?learn_full=1");
    renderLearn(SITE, { launch: "switch" });
    expect(within(nav()).getAllByRole("listitem")).toHaveLength(LEARN_SCREENS.length - 1);
    expect(api.calls.some((c) => c.path === "/practice/demo/learn-config")).toBe(false);
  });
});
