import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import type { PotdView, TrackItem, TrackView } from "../practice/client.ts";
import { courseKey } from "./courses.ts";
import { addressOn, minutesToIstMidnight, screenOfAddress } from "./dash.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, COUNTS_ABOVE, COUNTS_BELOW, COURSE_CPP, COURSE_DSA_CPP, COURSE_TRACK_CPP, PROGRESS, SHEET_CARD, TOPICS } from "./fixtures-tp1.ts";
import { shownSubjects, subjectsOf } from "./level-donut.tsx";
import { followedKey, MAX_PINS, pinnable, pinnedCards, pinsKey, readPins, startingPins, togglePin, writePins } from "./pins.ts";
import { topicMeta } from "./popular-topics.tsx";
import { leftText } from "./potd-card.tsx";
import { promoCount, shownPromos } from "./promo-card.tsx";
import { DB } from "./text.ts";

/**
 * The dashboard's parts (TP1 L5a): the problem of the day card and its countdown to midnight in India, the
 * late-night greeting, pins (this device's, started from the course it followed), staff's promos with a real count
 * through the floor, popular topics, and the level donut; in launch mode's Aaj (LearnToday.tsx), each shown only
 * while the site's settings allow it, and axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const on = (ids: readonly string[]): LearnConfig["screens"] => DEFAULT_LEARN_CONFIG.screens.map((s) => (ids.includes(s.id) ? { ...s, state: "on" } : s));
const SETTINGS: LearnConfig = {
  ...DEFAULT_LEARN_CONFIG,
  screens: on(["potd", "practice", "plan", "sheet", "sql", "aptitude"]),
  levelNames: { easy: "Warm-up", medium: "Core", hard: "Stretch" },
  promos: [
    { id: "plan", enabled: true, screen: "plan", title: "Make a plan that fits your days", body: "Pick a deadline and your minutes a day.", cta: { label: "Build my plan", to: "plan" }, count: "plans" },
    { id: "off", enabled: false, screen: "plan", title: "Switched off", body: "", cta: null, count: null },
    { id: "hidden", enabled: true, screen: "jobs", title: "Jobs are off", body: "", cta: null, count: null },
  ],
};

const lesson = (slug: string, title: string, status: TrackItem["status"] = null): TrackItem => ({ kind: "lesson", slug, title, difficulty: null, estMinutes: 40, status, locked: false, languages: [] });
const TRACK: TrackView = {
  slug: "dsa-cp",
  title: "DSA + competitive programming",
  description: "",
  items: 2,
  done: 1,
  modules: [{ title: "How to learn", done: 1, items: [lesson("how-to-learn-coding", "How to learn coding", "done"), lesson("what-is-a-program", "What is a program")] }],
};
const POTD: PotdView = {
  today: { day: "2026-11-30", slug: "koko", title: "Koko eating bananas", difficulty: "medium", solved: false, solvedThatDay: false },
  calendar: [],
  date: "2026-11-30",
  daysOff: [],
};

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const serve = (config: LearnConfig) => {
  api.routes["GET /practice/demo/learn-config"] = () => ({ body: config });
};
const side = () => document.querySelector<HTMLElement>(".ld-today-side")!;

beforeEach(() => {
  localStorage.clear();
  at("");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
  api.routes["GET /practice/demo/potd"] = () => ({ body: POTD });
  api.routes["GET /practice/demo/counts"] = () => ({ body: COUNTS_ABOVE });
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 10, 30, 19, 0));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("the dashboard's rules", () => {
  it("counts the minutes to midnight in India, whatever the device's zone, and says them in hours and minutes", () => {
    // 18:30 UTC is midnight in India.
    expect(minutesToIstMidnight(Date.parse("2026-11-30T18:30:00Z"))).toBe(1440);
    expect(minutesToIstMidnight(Date.parse("2026-11-30T18:29:30Z"))).toBe(1);
    expect(minutesToIstMidnight(Date.parse("2026-11-30T18:31:00Z"))).toBe(1439);
    expect(minutesToIstMidnight(Date.parse("2026-11-30T13:30:00Z"))).toBe(300);
    expect(leftText(300)).toBe("5 h 0 m left");
    expect(leftText(59)).toBe("59 m left");
    expect(leftText(1439)).toBe("23 h 59 m left");
  });

  it("opens a card's address only while the screen behind it is on; a problem or lesson always", () => {
    expect(screenOfAddress("practice?topic=dp")).toBe("practice");
    expect(screenOfAddress("course/cpp")).toBe("courses");
    expect(screenOfAddress("plan")).toBe("plan");
    expect(addressOn(DEFAULT_LEARN_CONFIG, "practice?topic=dp")).toBe(false);
    expect(addressOn(SETTINGS, "practice?topic=dp")).toBe(true);
    expect(addressOn(DEFAULT_LEARN_CONFIG, "problems/koko")).toBe(true);
  });

  it("keeps pins on the device, each once and at most six, starting from the followed course, else staff's default", () => {
    expect(followedKey(SITE)).toBe(courseKey(SITE));
    const cards = pinnable(CATALOG, SETTINGS);
    // Not live (nothing published) is not pinnable; the sheet is while its screen is on.
    expect(cards.map((c) => `${c.kind}/${c.slug}`)).toEqual(["course/track-cpp", "course/cpp", "sheet/dsa-cp"]);
    expect(pinnable(CATALOG, DEFAULT_LEARN_CONFIG).map((c) => c.slug)).toEqual(["track-cpp", "cpp"]);
    expect(pinnable({ courses: [{ ...COURSE_CPP, pinnable: false }], sheets: [] }, SETTINGS)).toEqual([]);
    expect(startingPins(localStorage, SITE, CATALOG, cards)).toEqual(["course/track-cpp"]);
    localStorage.setItem(courseKey(SITE), "cpp");
    expect(startingPins(localStorage, SITE, CATALOG, cards)).toEqual(["course/cpp"]);
    localStorage.setItem(courseKey(SITE), "dsa-cpp");
    expect(startingPins(localStorage, SITE, { default: null }, cards)).toEqual([]);
    expect(readPins(localStorage, SITE)).toBeNull();
    writePins(localStorage, SITE, ["sheet/dsa-cp", "course/cpp", "course/cpp"]);
    expect(readPins(localStorage, SITE)).toEqual(["sheet/dsa-cp", "course/cpp"]);
    localStorage.setItem(pinsKey(SITE), JSON.stringify(["course/cpp", "../etc", 4, "course/track-cpp"]));
    expect(readPins(localStorage, SITE)).toEqual(["course/cpp", "course/track-cpp"]);
    localStorage.setItem(pinsKey(SITE), "not json");
    expect(readPins(localStorage, SITE)).toBeNull();
    expect(pinnedCards(["course/dsa-cpp", "sheet/dsa-cp", "course/cpp"], cards).map((c) => c.slug)).toEqual(["dsa-cp", "cpp"]);
    const six = Array.from({ length: MAX_PINS }, (_, i) => `course/c${i}`);
    expect(togglePin(six, "course/x")).toBe(six);
    expect(togglePin(six, "course/c0")).toHaveLength(5);
    expect(togglePin([], "course/x")).toEqual(["course/x"]);
  });

  it("shows a promo while it is on and its screens are, with its count only at or above the floor", () => {
    expect(shownPromos(SETTINGS).map((p) => p.id)).toEqual(["plan"]);
    expect(shownPromos({ ...SETTINGS, screens: DEFAULT_LEARN_CONFIG.screens })).toEqual([]);
    expect(promoCount(SETTINGS.promos[0]!, COUNTS_ABOVE)).toBe("310 plans made");
    expect(promoCount(SETTINGS.promos[0]!, COUNTS_BELOW)).toBeNull();
    expect(promoCount({ count: "problemsSolved" }, COUNTS_ABOVE)).toBe("8,800 problems solved");
    expect(promoCount({ count: null }, COUNTS_ABOVE)).toBeNull();
  });

  it("says a topic's problems, and its recent solvers only when the floor lets them show", () => {
    expect(topicMeta(TOPICS[0]!)).toBe("120 problems · 540 solved in 30 days");
    expect(topicMeta(TOPICS[1]!)).toBe("90 problems");
    expect(topicMeta({ problems: 1, solvedLast30d: null })).toBe("1 problem");
  });

  it("splits progress by subject, DSA first, leaving out a subject with no problems", () => {
    expect(subjectsOf(PROGRESS).map((s) => s.id)).toEqual(["dsa", "sql", "mcq"]);
    const noSql = { ...PROGRESS, bySubject: { ...PROGRESS.bySubject!, sql: { solved: PROGRESS.solved, available: { easy: 0, medium: 0, hard: 0, total: 0 } } } };
    expect(subjectsOf(noSql).map((s) => s.id)).toEqual(["dsa", "mcq"]);
    const before = { solved: PROGRESS.solved, available: PROGRESS.available };
    expect(subjectsOf(before)).toEqual([{ id: "dsa", split: before }]);
  });

  it("counts a subject only while the screen that opens it is on", () => {
    expect([...shownSubjects(DEFAULT_LEARN_CONFIG)]).toEqual([]);
    const sqlOnly = { ...DEFAULT_LEARN_CONFIG, screens: on(["sql"]) };
    expect([...shownSubjects(sqlOnly)]).toEqual(["sql"]);
    expect(subjectsOf(PROGRESS, shownSubjects(sqlOnly)).map((s) => s.id)).toEqual(["sql"]);
    const before = { solved: PROGRESS.solved, available: PROGRESS.available };
    expect(subjectsOf(before, shownSubjects(sqlOnly))).toEqual([]);
  });
});

describe("Aaj in launch mode, with the dashboard's cards", () => {
  it("greets late at night with one line more", async () => {
    vi.setSystemTime(new Date(2026, 10, 30, 1, 30));
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: /Up late, Aarav\?/ })).toBeInTheDocument();
    expect(screen.getByText(DB.lateNightSub)).toBeInTheDocument();
  });

  it("shows only the course's day and the pins under the default settings: no problem of the day, no topics, no promos", async () => {
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("heading", { level: 1, name: /Good evening, Aarav\./ })).toBeInTheDocument();
    const pins = await screen.findByRole("region", { name: DB.pinned });
    // Started from staff's default course, and written down.
    expect(within(pins).getByRole("link", { name: /C\+\+, DSA and CP/ })).toHaveAttribute("href", `/practice/${SITE}/course/track-cpp`);
    expect(readPins(localStorage, SITE)).toEqual(["course/track-cpp"]);
    // Practice, SQL and the quizzes are off: no levels (they would count problems no one can open), and no problem
    // of the day (its screen is off either).
    expect(screen.queryByRole("region", { name: DB.levelsShort })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: DB.potd })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: DB.topics })).not.toBeInTheDocument();
    expect(api.calls.some((c) => ["/practice/demo/potd", "/practice/demo/topics", "/practice/demo/counts", "/practice/demo/progress"].includes(c.path))).toBe(false);
  });

  it("with the site's settings on: the problem of the day with its time left, the levels in the site's words, a promo with a real count, the topics", async () => {
    serve(SETTINGS);
    const { container } = renderLearn(SITE, { launch: "switch" });
    // A skeleton first, then the card.
    await screen.findByText("Koko eating bananas");
    const potd = screen.getByRole("region", { name: DB.potd });
    expect(within(potd).getByText("Core")).toBeInTheDocument();
    expect(within(potd).getByText(leftText(minutesToIstMidnight(Date.now())))).toBeInTheDocument();
    expect(within(potd).getByRole("link", { name: "Solve now: Koko eating bananas" })).toHaveAttribute("href", `/practice/${SITE}/problems/koko`);

    const levels = await within(side()).findByRole("group", { name: `${DB.levels}, DSA` });
    expect(within(levels).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Warm-up 20/300", "Core 10/250", "Stretch 2/90"]);
    await userEvent.click(within(side()).getByRole("radio", { name: "SQL" }));
    expect(within(side()).getByRole("group", { name: `${DB.levels}, SQL` })).toHaveTextContent("Warm-up 5/50");

    const promo = await screen.findByRole("region", { name: "Make a plan that fits your days" });
    expect(await within(promo).findByText("310 plans made")).toBeInTheDocument();
    expect(within(promo).getByRole("link", { name: "Build my plan: Make a plan that fits your days" })).toHaveAttribute("href", `/practice/${SITE}/plan`);
    expect(screen.queryByText("Switched off")).not.toBeInTheDocument();
    expect(screen.queryByText("Jobs are off")).not.toBeInTheDocument();

    const topics = await screen.findByRole("region", { name: DB.topics });
    expect(within(topics).getByRole("link", { name: /Arrays/ })).toHaveAttribute("href", `/practice/${SITE}/practice?topic=arrays`);
    expect(within(topics).getByRole("link", { name: /Arrays/ })).toHaveTextContent("120 problems · 540 solved in 30 days");
    expect(within(topics).getByRole("link", { name: /Dynamic programming/ })).toHaveTextContent(/^Dynamic programming90 problems$/);
    expect(await violations(container)).toEqual([]);
  });

  it("says when the problem of the day or the levels fail to load, and tries again", async () => {
    serve(SETTINGS);
    let fail = true;
    const potdRoute = api.routes["GET /practice/demo/potd"]!;
    const progressRoute = api.routes["GET /practice/demo/progress"]!;
    api.routes["GET /practice/demo/potd"] = (...a) => (fail ? { status: 503, body: { error: "unavailable" } } : potdRoute(...a));
    api.routes["GET /practice/demo/progress"] = (...a) => (fail ? { status: 503, body: { error: "unavailable" } } : progressRoute(...a));
    const { container } = renderLearn(SITE, { launch: "switch" });
    const potd = await screen.findByRole("region", { name: DB.potd });
    const levels = await within(side()).findByRole("region", { name: DB.levelsShort });
    expect(await within(potd).findByText(DB.sectionFailed)).toBeInTheDocument();
    expect(await within(levels).findByText(DB.sectionFailed)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    fail = false;
    await userEvent.click(within(potd).getByRole("button", { name: DB.retry }));
    expect(within(await screen.findByRole("region", { name: DB.potd })).getByText("Koko eating bananas")).toBeInTheDocument();
    await userEvent.click(within(levels).getByRole("button", { name: DB.retry }));
    expect(await within(side()).findByRole("group", { name: `${DB.levels}, DSA` })).toBeInTheDocument();
  });

  it("hides a promo's count below the floor, never a number made up", async () => {
    serve(SETTINGS);
    api.routes["GET /practice/demo/counts"] = () => ({ body: COUNTS_BELOW });
    renderLearn(SITE, { launch: "switch" });
    const promo = await screen.findByRole("region", { name: "Make a plan that fits your days" });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/counts")).toBe(true));
    expect(within(promo).queryByText(/plans made/)).not.toBeInTheDocument();
  });

  it("pins and unpins from the list, starting from the course this device followed", async () => {
    serve(SETTINGS);
    localStorage.setItem(courseKey(SITE), "cpp");
    const { container } = renderLearn(SITE, { launch: "switch" });
    const pins = await screen.findByRole("region", { name: DB.pinned });
    await within(pins).findByRole("link", { name: /C\+\+ from zero/ });
    expect(within(pins).getByRole("progressbar", { name: "3 of 5 done" })).toBeInTheDocument();
    await userEvent.click(within(pins).getByRole("button", { name: DB.pinAdd }));
    const dialog = screen.getByRole("dialog", { name: DB.pinTitle });
    expect(within(dialog).getByRole("checkbox", { name: /C\+\+ from zero/ })).toBeChecked();
    expect(within(dialog).queryByRole("checkbox", { name: /DSA in C\+\+/ })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("checkbox", { name: /DSA and CP sheet/ }));
    await userEvent.click(within(dialog).getByRole("checkbox", { name: /C\+\+ from zero/ }));
    await userEvent.click(within(dialog).getByRole("button", { name: DB.pinDone }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(within(pins).getByRole("link", { name: /DSA and CP sheet/ })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa-cp`);
    expect(within(pins).queryByRole("link", { name: /C\+\+ from zero/ })).not.toBeInTheDocument();
    expect(readPins(localStorage, SITE)).toEqual(["sheet/dsa-cp"]);
  });

  it("folds the study plans away in the list to pin from, and pins one as any sheet", async () => {
    const plans = Array.from({ length: 40 }, (_, i) => ({ ...SHEET_CARD, slug: `plan-${i}`, title: `Plan number ${i}`, group: "plan-interview" }));
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, sheets: [...plans, ...CATALOG.sheets] } });
    const settings = { ...SETTINGS, screens: SETTINGS.screens.map((s) => (s.id === "study-plans" ? { ...s, state: "on" as const } : s)) };
    expect(pinnable({ courses: [], sheets: plans }, SETTINGS)).toEqual([]);
    serve(settings);
    const { container } = renderLearn(SITE, { launch: "switch" });
    const pins = await screen.findByRole("region", { name: DB.pinned });
    await userEvent.click(await within(pins).findByRole("button", { name: DB.pinAdd }));
    const dialog = screen.getByRole("dialog", { name: DB.pinTitle });
    const more = within(dialog).getByText("Study plans (40)").closest("details")!;
    expect(more.open).toBe(false);
    expect(within(dialog).getAllByRole("checkbox").filter((x) => !more.contains(x))).toHaveLength(3);
    await userEvent.click(within(more).getByText("Study plans (40)"));
    await userEvent.click(within(more).getByRole("checkbox", { name: /^Plan number 7Study/ }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: DB.pinDone }));
    const card = within(pins).getByRole("link", { name: /Plan number 7/ });
    expect(card).toHaveAttribute("href", `/practice/${SITE}/sheet/plan-7`);
    expect(card).toHaveTextContent(DB.pinPlan);
  });

  it("with nothing pinnable, has no pins; when the catalog fails, says so and tries again", async () => {
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, courses: [COURSE_DSA_CPP], sheets: [SHEET_CARD] } });
    const first = renderLearn(SITE, { launch: true });
    await screen.findByRole("heading", { level: 1 });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/catalog")).toBe(true));
    expect(screen.queryByRole("region", { name: DB.pinned })).not.toBeInTheDocument();
    first.unmount();

    let fail = true;
    api.routes["GET /practice/demo/catalog"] = () => (fail ? { status: 503, body: { error: "unavailable" } } : { body: { ...CATALOG, courses: [COURSE_TRACK_CPP] } });
    renderLearn(SITE, { launch: true });
    const pins = await screen.findByRole("region", { name: DB.pinned });
    expect(await within(pins).findByText(DB.sectionFailed)).toBeInTheDocument();
    fail = false;
    await userEvent.click(within(pins).getByRole("button", { name: DB.retry }));
    // Once the catalog comes, Aaj follows its course afresh (L2a), so the card is found again rather than kept.
    expect(await screen.findByRole("link", { name: /C\+\+, DSA and CP/ })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: DB.pinned })).toContainElement(screen.getByRole("link", { name: /C\+\+, DSA and CP/ }));
  });

  it("signed out: the problem of the day and the pins, without the levels", async () => {
    serve(SETTINGS);
    localStorage.removeItem(SESSION);
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByText("Koko eating bananas")).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: DB.pinned })).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: /Problems solved by level/ })).not.toBeInTheDocument();
    expect(api.calls.some((c) => c.path === "/practice/demo/progress")).toBe(false);
  });
});
