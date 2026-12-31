import { act, configure, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, LAUNCH_COURSES, PLAN_GROUPS } from "@parikshaa/core/browser";
import { PracticeClient } from "../practice/client.ts";
import type { ProblemSummary } from "../practice/client.ts";
import { catalogKey } from "./catalog.ts";
import { courseKey } from "./courses.ts";
import { dropEarly, dropScreenEarly, EARLY_FOR_MS, EARLY_GUESS, earlyReads, earlyWaiting, istMonth, startEarly, takeEarly } from "./early.ts";
import { bilingual, DSA, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { launchCatalog, serveLaunchCatalog } from "./fixtures-courses.ts";
import { HUB, SHEET, SHEET_CARD } from "./fixtures-tp1.ts";
import { LAUNCH_TRACK, LEARN_FULL_KEY } from "./launch.ts";
import { chunkOf, CHUNKS, openLearn, readyScreen } from "./screen-chunks.tsx";
import { TEXT_KEY } from "./text-lang.ts";

/**
 * Learn's first reads (early.ts) and its screens' chunks (screen-chunks.tsx), against the fake API: a page's reads
 * start before its code and beside the site's settings, each asked once and each one the page really makes; a screen
 * the settings turn off never shows; an answer given to another session, before a write, or long ago is not used.
 */

// Each page's own chunk loads in its test: more than a query's one second on a busy machine.
configure({ asyncUtilTimeout: 10_000 });
vi.setConfig({ testTimeout: 30_000 });

const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const CONFIG = `parikshaa.learn.config.${SITE}`;
const base = `/api/practice/${SITE}`;
const pairSum: ProblemSummary = { slug: "pair-sum", title: "Pair with target sum", difficulty: "easy", tags: [], patterns: [], companies: [], kind: "code", acceptance: null, solvedBy: 0, status: null };
/** The second is SQL: with one, the SQL screen has a list, and reads the learner's bookmarks as the practice page does. */
const problems: readonly ProblemSummary[] = [pairSum, { ...pairSum, slug: "all-orders", title: "All orders", languages: ["sql"] }];
const withScreens = (on: readonly string[], off: readonly string[] = []) => ({
  ...DEFAULT_LEARN_CONFIG,
  screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: on.includes(s.id) ? "on" : off.includes(s.id) ? "off" : s.state })),
});
const ALL_ON = withScreens(["practice", "ml", "web", "fde", "lld", "hld", "study-plans", "sql", "sheet", "roadmap", "potd"]);

let api: FakeApi;
/** Every address fetched, in order, as the page asked for it. */
const urls = (): readonly string[] => vi.mocked(fetch).mock.calls.map(([input]) => String(input).slice(base.length));

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  serveLaunchCatalog(api, () => false);
  api.routes["GET /practice/demo/learn-config"] = () => ({ body: ALL_ON });
  api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: problems } });
  api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
  api.routes["GET /practice/demo/tracks/dsa-cp"] = bilingual({ ...DSA, slug: "dsa-cp" });
  api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual(SHEET);
  api.routes["GET /practice/demo/stage-tests"] = () => ({ body: { stages: [], contests: [], running: null } });
  api.routes["GET /practice/demo/catalog/hubs/learn"] = bilingual(HUB);
  api.routes["GET /practice/demo/lessons/binary-search"] = bilingual({ slug: "binary-search", title: "Searching a sorted array", body: "Halve it.", videoUrl: null, estMinutes: 20, quiz: [], done: false, locked: false, visuals: [], images: [] });
  api.routes["GET /practice/demo/potd"] = (url) => ({ body: { date: `${url.searchParams.get("month")}-05`, today: null, calendar: [], daysOff: [] } });
  api.routes["GET /practice/demo/plan"] = () => ({ body: { plan: null } });
});
afterEach(() => {
  dropEarly();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  // @ts-expect-error jsdom has none; each test sets its own.
  delete window.matchMedia;
  document.documentElement.removeAttribute("data-theme");
});

describe("what an address reads first", () => {
  const PAGES: readonly (readonly [string, RegExp])[] = [
    ["", /.*/],
    ["/courses", /^Courses$/],
    ["/course/cpp", /C\+\+ from zero/],
    ["/practice", /^DSA Problems$/],
    ["/ml", /^ML Problems$/],
    ["/web", /^Web Problems$/],
    ["/fde", /^FDE Problems$/],
    ["/lld", /^LLD Problems$/],
    ["/hld", /^HLD Problems$/],
    ["/study-plans", /^Study Plans$/],
    ["/sheet/dsa-cp", new RegExp(SHEET.title)],
    ["/sheet", new RegExp(SHEET.title)],
    ["/roadmap", /^Roadmap$/],
    ["/roadmap/learn", new RegExp(HUB.hub.title)],
    ["/problems/two-sum", /Two sum/],
    ["/problems/two-sum/editorial", /Two sum/],
    ["/lessons/binary-search", /Searching a sorted array/],
    ["/lessons/binary-search?track=dsa-cp&course=cpp", /Searching a sorted array/],
    ["/sql", /^SQL$/],
    ["/potd", /./],
    ["/signin", /.*/],
  ];
  /** Signed in, with what is read of the learner: the problem's workspace has no menu, so nothing. */
  const MINE: readonly (readonly [string, RegExp, readonly string[]])[] = [
    ["", /.*/, ["/me"]],
    ["/courses", /^Courses$/, ["/me"]],
    ["/practice", /^DSA Problems$/, ["/me", "/lists"]],
    ["/ml", /^ML Problems$/, ["/me", "/lists"]],
    ["/sql", /^SQL$/, ["/me", "/lists"]],
    ["/sheet", new RegExp(SHEET.title), ["/me", "/plan?textLang=en"]],
    ["/sheet/dsa-cp", new RegExp(SHEET.title), ["/me"]],
    ["/potd", /.*/, ["/me"]],
    ["/lessons/binary-search", /Searching a sorted array/, ["/me"]],
    ["/problems/two-sum", /Two sum/, []],
    ["/problems/two-sum/editorial", /Two sum/, ["/me"]],
  ];

  it.each(PAGES)("%s: every early read is one the page makes, taken in its place and never asked twice", async (path, title) => {
    at(path);
    const early = earlyReads(SITE, window.location.pathname, window.location.search, false);
    startEarly(SITE, window.location);
    // Asked before anything of Learn is drawn, the settings among them, not after them.
    expect(urls()).toEqual(early);
    expect(early).toContain("/learn-config");
    renderLearn(SITE, { launch: "switch" });
    await screen.findByRole("heading", { level: 1, name: title });
    // Taken: none is left.
    await waitFor(() => expect(earlyWaiting()).toEqual([]));
    await act(async () => new Promise((r) => setTimeout(r, 30)));
    expect(early.filter((p) => urls().filter((u) => u === p).length !== 1)).toEqual([]);
  });

  it.each(MINE)("%s, signed in: the same, with the learner's session", async (path, title, mine) => {
    localStorage.setItem(SESSION, "pl_good");
    at(path);
    startEarly(SITE, window.location);
    const early = urls().slice();
    expect(["/me", "/lists", "/plan?textLang=en"].filter((p) => early.includes(p))).toEqual(mine);
    expect(api.calls.every((c) => c.auth === "Bearer pl_good")).toBe(true);
    renderLearn(SITE, { launch: "switch" });
    await screen.findByRole("heading", { level: 1, name: title });
    await waitFor(() => expect(earlyWaiting()).toEqual([]));
    await act(async () => new Promise((r) => setTimeout(r, 30)));
    // The learner and Plus too, which several parts of a page read: once.
    expect(early.filter((p) => urls().filter((u) => u === p).length !== 1)).toEqual([]);
  });

  it("follows what this device keeps, under Learn's own keys: the course, the catalog, the reading language, the settings", () => {
    const reads = (path: string, signedIn = false) => earlyReads(SITE, `/practice/${SITE}${path}`, "", signedIn);
    expect(EARLY_GUESS).toEqual({ track: LAUNCH_TRACK, course: launchCatalog().courses.find((c) => c.default)?.slug, sheet: LAUNCH_TRACK, hub: "learn" });
    expect(LAUNCH_COURSES.some((c) => c.slug === EARLY_GUESS.course)).toBe(true);
    expect(reads("")).toContain("/catalog/courses/track-cpp?textLang=en");
    localStorage.setItem(courseKey(SITE), "java");
    expect(reads("")).toContain("/catalog/courses/java?textLang=en");
    // The catalog's word over the guess: another track, a course that is not live, another hub, a sheet that is a track's.
    const catalog = launchCatalog({ ...DSA, slug: "dsa-cp" });
    localStorage.setItem(catalogKey(SITE), JSON.stringify({ ...catalog, hubs: [{ ...HUB.hub, slug: "start" }], sheets: [], courses: [{ ...catalog.courses[0], slug: "own", track: "own-track", live: true, default: true }] }));
    expect(reads("")).toEqual(expect.arrayContaining(["/catalog/courses/own?textLang=en", "/tracks/own-track?textLang=en"]));
    expect(reads("/roadmap")).toContain("/catalog/hubs/start?textLang=en");
    expect(reads("/sheet/dsa-cp").some((p) => p.startsWith("/catalog/sheets/"))).toBe(false);
    // The first sheet that is no study plan, whatever stands before it; a plan's own address where only Study plans is on.
    const plans = [{ ...SHEET_CARD, slug: "first-fifty", group: "plan-interview" }, { ...SHEET_CARD, slug: "own-sheet" }];
    localStorage.setItem(catalogKey(SITE), JSON.stringify({ ...catalog, sheets: plans }));
    expect(PLAN_GROUPS.every((g) => g.id.startsWith("plan-"))).toBe(true);
    expect(reads("/sheet").filter((p) => p.startsWith("/catalog/sheets/"))).toEqual(["/catalog/sheets/own-sheet?textLang=en"]);
    localStorage.setItem(CONFIG, JSON.stringify(withScreens(["study-plans"], ["sheet"])));
    expect(reads("/sheet/first-fifty")).toContain("/catalog/sheets/first-fifty?textLang=en");
    expect(reads("/sheet").some((p) => p.startsWith("/catalog/sheets/"))).toBe(false);
    localStorage.setItem(CONFIG, JSON.stringify({ ...ALL_ON, features: { ...ALL_ON.features, stageTests: false } }));
    expect(reads("/study-plans").some((p) => p.startsWith("/stage-tests"))).toBe(false);
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    expect(reads("/practice")).toContain("/problems?family=dsa&part=start&textLang=hi-Latn");
    expect(reads("/ml")).toContain("/problems?family=ml&textLang=hi-Latn");
    expect(reads("/web")).not.toContain("/tracks?textLang=hi-Latn");
    // The site has Hinglish off, as last read here: English.
    localStorage.setItem(CONFIG, JSON.stringify({ ...ALL_ON, reading: { hinglish: false } }));
    expect(reads("/practice")).toContain("/problems?family=dsa&part=start&textLang=en");
    expect(reads("/practice", true)).toEqual(expect.arrayContaining(["/me", "/lists"]));
    // Staff's full app reads no settings.
    localStorage.setItem(LEARN_FULL_KEY, "1");
    expect(reads("/practice")).not.toContain("/learn-config");
    expect(chunkOf("aaj", true)).toBe(CHUNKS.aaj);
  });

  it("asks for the problem of the day by the month in India, as its page does", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // Already the 1st in India.
    vi.setSystemTime(Date.parse("2026-10-31T19:00:00Z"));
    expect(istMonth()).toBe("2026-11");
    expect(earlyReads(SITE, `/practice/${SITE}/potd`, "", false)).toContain("/potd?month=2026-11");
  });

  it("signed in, /sheet starts the plan with the page: the sheet it names waits only for that", async () => {
    localStorage.setItem(SESSION, "pl_good");
    let plan: () => void = () => undefined;
    api.routes["GET /practice/demo/plan"] = () => new Promise((resolve) => (plan = () => resolve({ body: { plan: null } })));
    at("/sheet");
    startEarly(SITE, window.location);
    expect(urls()).toContain("/plan?textLang=en");
    // Which sheet is the plan's to say: none is guessed.
    expect(urls().some((u) => u.startsWith("/catalog/sheets/"))).toBe(false);
    renderLearn(SITE, { launch: "switch" });
    await waitFor(() => expect(earlyWaiting()).toEqual([]));
    expect(urls().some((u) => u.startsWith("/catalog/sheets/"))).toBe(false);
    act(() => plan());
    expect(await screen.findByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    expect(urls().filter((u) => u.startsWith("/plan"))).toEqual(["/plan?textLang=en"]);
  });

  it("asks nothing of a screen the settings last read here have off, Soon, or for learners only", () => {
    const reads = (config: object, signedIn = false) => {
      localStorage.setItem(CONFIG, JSON.stringify(config));
      return earlyReads(SITE, `/practice/${SITE}/practice`, "", signedIn);
    };
    const set = (patch: object) => ({ ...ALL_ON, screens: ALL_ON.screens.map((s) => (s.id === "practice" ? { ...s, ...patch } : s)) });
    expect(reads(set({ state: "off" }))).toEqual(["/learn-config", "/plus", "/announcement"]);
    expect(reads(set({ state: "soon" }))).toEqual(["/learn-config", "/plus", "/announcement"]);
    expect(reads(set({ signIn: true }))).toEqual(["/learn-config", "/plus", "/announcement"]);
    expect(reads(set({ signIn: true }), true)).toContain("/problems?family=dsa&part=start&textLang=en");
    expect(reads("junk" as unknown as object)).toContain("/problems?family=dsa&part=start&textLang=en");
  });

  it("asks nothing when the address brings a session, a confirmation link or a failed sign-in", () => {
    for (const path of ["#session=pl_new", "?verify=abc", "?signin_error=denied"]) {
      at(path);
      startEarly(SITE, window.location);
    }
    expect(urls()).toEqual([]);
  });
});

describe("the settings still decide", () => {
  it("a screen that is off never shows, though its list came first; the page goes home", async () => {
    let settings: () => void = () => undefined;
    api.routes["GET /practice/demo/learn-config"] = () => new Promise((resolve) => (settings = () => resolve({ body: withScreens([], ["practice"]) })));
    at("/practice");
    startEarly(SITE, window.location);
    renderLearn(SITE, { launch: "switch" });
    await act(async () => new Promise((r) => setTimeout(r, 30)));
    // The list is here, the settings are not: it waits, as before.
    expect(urls()).toContain("/problems?family=dsa&part=start&textLang=en");
    expect(screen.queryByText("Pair with target sum")).not.toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/practice`);
    act(() => settings());
    expect(await screen.findByText(/Every chapter is a short lesson/)).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/courses`);
    expect(screen.queryByText("Pair with target sum")).not.toBeInTheDocument();
    // What it read is dropped, not kept for later.
    expect(takeEarly(`${base}/problems?family=dsa&part=start&textLang=en`, null)).toBeUndefined();
  });

  it("going home from a hidden screen keeps what every page reads: the announcement is asked for once", async () => {
    localStorage.setItem(SESSION, "pl_good");
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens([], ["practice"]) });
    at("/practice");
    startEarly(SITE, window.location);
    dropScreenEarly();
    expect(earlyWaiting().map((u) => u.slice(base.length))).toEqual(["/learn-config", "/me", "/plus", "/announcement"]);
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByText(/Every chapter is a short lesson/)).toBeInTheDocument();
    await waitFor(() => expect(earlyWaiting()).toEqual([]));
    await act(async () => new Promise((r) => setTimeout(r, 30)));
    for (const path of ["/learn-config", "/me", "/plus", "/announcement"]) expect([path, urls().filter((u) => u === path).length]).toEqual([path, 1]);
  });

  it("a screen that is on shows as soon as both are here, its list asked for once", async () => {
    let settings: () => void = () => undefined;
    api.routes["GET /practice/demo/learn-config"] = () => new Promise((resolve) => (settings = () => resolve({ body: ALL_ON })));
    at("/practice");
    startEarly(SITE, window.location);
    renderLearn(SITE, { launch: "switch" });
    act(() => settings());
    expect(await screen.findByRole("link", { name: "Pair with target sum" })).toBeInTheDocument();
    expect(urls().filter((u) => u.startsWith("/problems"))).toHaveLength(1);
  });
});

describe("an answer is given once, to who asked, and only while it holds", () => {
  const list = `${base}/problems?family=dsa&part=start&textLang=en`;
  const client = (token: string | null) => new PracticeClient(SITE, token);
  const asked = () => vi.mocked(fetch).mock.calls.filter(([u]) => String(u) === list);

  it("the first read takes it; the next asks again", async () => {
    at("/practice");
    startEarly(SITE, window.location);
    expect(await client(null).problems({ family: "dsa", part: "start", textLang: "en" })).toEqual(problems);
    expect(asked()).toHaveLength(1);
    await client(null).problems({ family: "dsa", part: "start", textLang: "en" });
    expect(asked()).toHaveLength(2);
  });

  it("another session (signed in or out since) gets its own", async () => {
    localStorage.setItem(SESSION, "pl_good");
    at("/practice");
    startEarly(SITE, window.location);
    await client(null).problems({ family: "dsa", part: "start", textLang: "en" });
    expect(asked()).toHaveLength(2);
    // The old session's is given up, not left open for as long as the page is.
    expect(asked()[0]![1]!.signal!.aborted).toBe(true);
    expect(earlyWaiting()).not.toContain(list);
    expect((asked()[0]![1]!.headers as Record<string, string>)["authorization"]).toBe("Bearer pl_good");
    expect((asked()[1]![1]!.headers as Record<string, string>)["authorization"]).toBeUndefined();
  });

  it("a write (a solve, a tick) drops what was read before it", async () => {
    localStorage.setItem(SESSION, "pl_good");
    api.routes["POST /practice/demo/lessons/binary-search/done"] = () => ({ body: { coins: 0 } });
    at("/practice");
    startEarly(SITE, window.location);
    const signals = vi.mocked(fetch).mock.calls.map(([, init]) => init!.signal!);
    await client("pl_good").lessonDone("binary-search");
    expect(signals.every((s) => s.aborted)).toBe(true);
    await client("pl_good").problems({ family: "dsa", part: "start", textLang: "en" });
    expect(asked()).toHaveLength(2);
  });

  it("one from half a minute ago is not used", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    at("/practice");
    startEarly(SITE, window.location);
    vi.setSystemTime(Date.now() + EARLY_FOR_MS + 1);
    await client(null).problems({ family: "dsa", part: "start", textLang: "en" });
    expect(asked()).toHaveLength(2);
  });

  it("one that nobody took is given up after half a minute", () => {
    vi.useFakeTimers();
    at("/practice");
    startEarly(SITE, window.location);
    const signals = vi.mocked(fetch).mock.calls.map(([, init]) => init!.signal!);
    vi.advanceTimersByTime(EARLY_FOR_MS - 1);
    expect(signals.some((s) => s.aborted)).toBe(false);
    vi.advanceTimersByTime(1);
    expect(signals.every((s) => s.aborted)).toBe(true);
    expect(earlyWaiting()).toEqual([]);
  });

  it("one that never went is asked again; a refusal is the page's to show", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new TypeError("Failed to fetch"));
    at("/practice");
    startEarly(SITE, window.location);
    expect(await client(null).problems({ family: "dsa", part: "start", textLang: "en" })).toEqual(problems);
    expect(asked()).toHaveLength(2);
    api.routes["GET /practice/demo/problems"] = () => ({ status: 500, body: { error: "internal" } });
    startEarly(SITE, window.location);
    await expect(client(null).problems({ family: "dsa", part: "start", textLang: "en" })).rejects.toMatchObject({ status: 500 });
  });
});

describe("the screens' chunks", () => {
  it("the typeface is asked for with them, not when the first words are drawn; a browser that will not have it changes nothing", async () => {
    const load = vi.fn(() => Promise.reject(new Error("no such font")));
    Object.defineProperty(document, "fonts", { configurable: true, value: { load } });
    try {
      at("/practice");
      await openLearn(SITE);
      expect(load).toHaveBeenCalledWith('1em "Instrument Sans"');
    } finally {
      delete (document as { fonts?: unknown }).fonts;
    }
  });

  it("opening Learn has the shell and the address's screen here before it draws, so nothing empty is drawn first", async () => {
    at("/practice");
    await openLearn(SITE);
    expect(CHUNKS.app.now()).toBeDefined();
    expect(CHUNKS.problems.now()).toBeDefined();
    localStorage.setItem(CONFIG, JSON.stringify(ALL_ON));
    renderLearn(SITE, { launch: "switch" });
    // At once, not in a later turn: the settings of the last visit, the screen's code and its frame.
    expect(screen.getByRole("heading", { level: 1, name: "DSA Problems" })).toBeInTheDocument();
  });

  it("names the chunk of every address, and leaves an unknown one", () => {
    expect(chunkOf("lessons/a?track=dsa-cp")).toBe(CHUNKS.lesson);
    expect(chunkOf("problems/a")).toBe(CHUNKS.workspace);
    expect(chunkOf("problems/a/editorial")).toBe(CHUNKS.editorial);
    expect(chunkOf("signin?next=practice")).toBe(CHUNKS.account);
    expect(chunkOf("aaj")).toBe(CHUNKS.today);
    expect(chunkOf("constructor")).toBeUndefined();
  });

  it("fetches a lane's screen with the shell only where it was on at the last visit", async () => {
    // A site of its own: an earlier test's page may still be keeping the other's settings.
    window.history.replaceState(null, "", "/practice/lane/help/first-steps");
    await openLearn("lane");
    const load = vi.spyOn(chunkOf("help/first-steps")!, "load");
    await openLearn("lane");
    expect(load).not.toHaveBeenCalled();
    localStorage.setItem("parikshaa.learn.config.lane", JSON.stringify(withScreens(["help"])));
    await openLearn("lane");
    expect(load).toHaveBeenCalledOnce();
    load.mockRestore();
  });

  it("a link's chunk is fetched as the pointer comes to it, and not offline", () => {
    const load = vi.spyOn(CHUNKS.lesson, "load");
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    readyScreen("lessons/a");
    expect(load).not.toHaveBeenCalled();
    vi.mocked(Object.getOwnPropertyDescriptor(navigator, "onLine")!.get!).mockReturnValue(true);
    readyScreen("lessons/a");
    expect(load).toHaveBeenCalledOnce();
    vi.restoreAllMocks();
  });
});
