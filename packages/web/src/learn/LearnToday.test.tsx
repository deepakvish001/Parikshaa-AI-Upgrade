import { configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import type { PotdView, TrackItem, TrackView } from "../practice/client.ts";
import { courseKey } from "./courses.ts";
import { addressOn, minutesToIstMidnight, screenOfAddress } from "./dash.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, COUNTS_ABOVE, COUNTS_BELOW, COURSE_CPP, COURSE_DSA_CPP, COURSE_TRACK_CPP, SHEET_CARD, TOPICS } from "./fixtures-tp1.ts";
import { followedKey, MAX_PINS, pinnable, pinnedCards, pinsKey, readPins, startingPins, togglePin, writePins } from "./pins.ts";
import { topicMeta } from "./popular-topics.tsx";
import { leftText } from "./potd-card.tsx";
import { promoCount, shownPromos } from "./promo-card.tsx";
import { DB } from "./text.ts";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/**
 * What a learner or staff put on Today (TP1 L5a): pins (this device's, started from the course it followed), staff's
 * promos with a real count through the floor, and the topics staff chose; with the countdown to midnight in India, the
 * week and the problem of the day; in launch mode's Today (LearnToday.tsx), each shown only while the site's settings
 * allow it, and axe finding nothing.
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
  popularTopics: [{ tag: "arrays", label: "Arrays" }],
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
const beside = () => screen.getByRole("complementary", { name: "Beside your day" });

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
});

describe("Aaj in launch mode, with the dashboard's cards", () => {
  it("shows only the course's day, the week and the pins under the default settings: no problem of the day, no topics, no promos", async () => {
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("heading", { level: 1, name: "Tuesday, 27 October" })).toBeInTheDocument();
    const pins = await screen.findByRole("region", { name: DB.pinned });
    // Started from staff's default course, and written down.
    expect(within(pins).getByRole("link", { name: /C\+\+, DSA and CP/ })).toHaveAttribute("href", `/practice/${SITE}/course/track-cpp`);
    expect(readPins(localStorage, SITE)).toEqual(["course/track-cpp"]);
    expect(within(beside()).getByRole("region", { name: "This week" })).toBeInTheDocument();
    for (const name of ["A small extra", "See again before you forget", "To do today", DB.topics]) expect(screen.queryByRole("region", { name })).not.toBeInTheDocument();
    expect(api.calls.some((c) => ["/practice/demo/potd", "/practice/demo/topics", "/practice/demo/counts", "/practice/demo/revise"].includes(c.path))).toBe(false);
  });

  it("with the site's settings on: the learner's day and their prep, the problem of the day in the site's words, a promo with a real count, the topics staff chose", async () => {
    serve(SETTINGS);
    const { container } = renderLearn(SITE, { launch: "switch" });
    const extra = await within(await screen.findByRole("complementary", { name: "Beside your day" })).findByRole("region", { name: "A small extra" });
    expect(await within(extra).findByRole("link", { name: /Problem of the day Koko eating bananas, Core/ })).toHaveAttribute("href", `/practice/${SITE}/problems/koko`);
    expect(within(screen.getByRole("region", { name: "To do today" })).getByRole("checkbox", { name: "Done: Valid brackets" })).not.toBeChecked();
    expect(screen.getByText("4 left today, about 105 minutes.")).toBeInTheDocument();
    // The course is still what is at hand; its chapters give way to the learner's own list.
    expect(screen.getByRole("region", { name: "What is a program" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: /^Chapters in/ })).toBeNull();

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

  it("signed out: the course, the problem of the day and the pins, and nothing of a learner's", async () => {
    serve(SETTINGS);
    localStorage.removeItem(SESSION);
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByText("Koko eating bananas", { exact: false })).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: DB.pinned })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "This week" })).not.toBeInTheDocument();
    expect(api.calls.some((c) => /\/(progress|home|revise)$/.test(c.path))).toBe(false);
  });
});
