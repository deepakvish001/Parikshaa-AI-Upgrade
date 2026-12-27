import { onlineManager } from "@tanstack/react-query";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CourseCard, HubView, SheetCard, StepView } from "@parikshaa/core/browser";
import { CC } from "./catalog-cards.tsx";
import { C } from "./course-parts.tsx";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import type { TrackView } from "../practice/client.ts";
import { courseCard, launchHub, serveLaunchCatalog } from "./fixtures-courses.ts";
import { CATALOG, COURSE_CPP, HUB, SHEET_CARD } from "./fixtures-tp1.ts";
import { HB, stepStates } from "./LearnHub.tsx";
import { RR, roadCourse } from "./roadmap-road.tsx";
import { D } from "./text.ts";

/**
 * Roadmaps (LearnHub.tsx, TP1 L2a) against the fake API's catalog: a hub's headline with its real counts only, its
 * roadmaps as tabs (arrow keys, the address keeping the tab), each roadmap's timeline (where the learner is, in words
 * as well as colour), its cards (courses and sheets as on the Courses page, "Coming soon" ones, topic, company and
 * link widgets), every state (first visit, empty, loading, failed, offline, no such hub, no site), signed out, and a
 * phone; axe finding nothing.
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

const done = <T extends CourseCard | SheetCard>(card: T): T => ({ ...card, progress: { done: card.stats.lessons + card.stats.problems, total: card.stats.lessons + card.stats.problems } });
const fresh = <T extends CourseCard | SheetCard>(card: T): T => ({ ...card, progress: { done: 0, total: 10 } });
const step = (id: string, cards: StepView["cards"], extra: Partial<StepView> = {}): StepView => ({ id, title: `Step ${id}`, subtitle: "", optional: false, badge: null, cards, ...extra });

/** A hub with two roadmaps; the route answers the one asked (`?roadmap=`), else the first, and 404 for another. */
function twoRoadmaps(api: FakeApi): void {
  const roadmaps = [
    { slug: "dsa", title: "DSA" },
    { slug: "core-cs", title: "Core CS" },
  ];
  const timelines: Record<string, NonNullable<HubView["roadmap"]>> = {
    dsa: { slug: "dsa", title: "DSA", subtitle: "From arrays to graphs.", steps: [step("a", [COURSE_CPP])] },
    "core-cs": { slug: "core-cs", title: "Core CS", subtitle: "Operating systems, databases, networks.", steps: [step("os", [SHEET_CARD], { title: "Start with operating systems" })] },
  };
  api.routes["GET /practice/demo/catalog/hubs/learn"] = (url) => {
    const asked = url.searchParams.get("roadmap") ?? "dsa";
    const roadmap = timelines[asked];
    return roadmap === undefined ? { status: 404, body: { error: "not_found" } } : { body: { ...HUB, roadmaps, roadmap } };
  };
}

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  at("/roadmap/learn");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  media(() => false);
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  // @ts-expect-error jsdom has none; each test sets its own.
  delete window.matchMedia;
});

const steps = () => within(screen.getByRole("list", { name: en(HB.steps) })).getAllByRole("listitem").filter((li) => li.classList.contains("lh-step"));

describe("where the learner is on a roadmap", () => {
  it("is done where every live course and sheet of a step is, here at the first other step with something to open, next after", () => {
    const soon = { ...COURSE_CPP, live: false };
    expect(stepStates([step("a", [done(COURSE_CPP)]), step("b", [COURSE_CPP]), step("c", [SHEET_CARD])])).toEqual(["done", "now", "next"]);
    // A step with nothing to open (only "soon" cards or widgets) or an optional one is never "here".
    expect(stepStates([step("a", [soon]), step("b", [{ kind: "widget", widget: { type: "companies" } }]), step("c", [SHEET_CARD], { optional: true }), step("d", [COURSE_CPP])])).toEqual(["next", "next", "next", "now"]);
    // Signed out (no progress): nothing is done.
    expect(stepStates([step("a", [{ ...COURSE_CPP, progress: null }])])).toEqual(["now"]);
    expect(stepStates([])).toEqual([]);
  });
});

describe("a hub", () => {
  it("shows its headline, its timeline, where the learner is, and its cards and widgets", async () => {
    const { container } = renderLearn(SITE);
    const h1 = await screen.findByRole("heading", { level: 1, name: HUB.hub.title });
    expect(h1).toHaveAttribute("data-content");
    expect(h1).toHaveAttribute("lang", "en");
    expect(screen.getByText(HUB.hub.subtitle)).toBeInTheDocument();
    // One roadmap: no tabs.
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    const list = steps();
    expect(list).toHaveLength(3);
    // The first step is where the learner is, in words; the others are next.
    expect(list[0]).toHaveAttribute("aria-current", "step");
    expect(within(list[0]!).getByText(en(HB.here))).toBeInTheDocument();
    expect(within(list[0]!).getByRole("heading", { level: 3 })).toHaveTextContent("Step 1: Start with a language");
    expect(list[1]).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("list", { name: en(HB.legend) })).toHaveTextContent("DoneYou are hereNextOptional");
    // A course with something published is a link to it, with its size and the learner's progress.
    const cpp = within(list[0]!).getByRole("link", { name: /^C\+\+ from zero/ });
    expect(cpp).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    expect(cpp).toHaveTextContent("3 of 5 done");
    // One with nothing yet: "Coming soon", and no link.
    expect(within(list[1]!).queryByRole("link", { name: /DSA in C\+\+/ })).not.toBeInTheDocument();
    expect(within(list[1]!).getByRole("heading", { level: 4, name: "DSA in C++" }).closest(".cat-card")).toHaveTextContent(en(CC.soon));
    // The sheet opens the sheet; the topics open the practice list on each.
    expect(within(list[1]!).getByRole("link", { name: /^DSA and CP sheet/ })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa-cp`);
    const topics = within(list[1]!).getByRole("region", { name: en(HB.topics) });
    expect(within(topics).getByRole("link", { name: "dp" })).toHaveAttribute("href", `/practice/${SITE}/practice?topic=dp`);
    // The last step: optional and Plus, said in words; its link widget opens a Learn address.
    expect(within(list[2]!).getAllByText(en(HB.optional)).length).toBeGreaterThan(0);
    expect(within(list[2]!).getByText(en(HB.plus))).toBeInTheDocument();
    expect(within(list[2]!).getByRole("link", { name: /See contests/ })).toHaveAttribute("href", `/practice/${SITE}/contests`);
    // Started already: no first-visit card.
    expect(screen.queryByRole("region", { name: en(HB.firstLabel) })).not.toBeInTheDocument();
    expect(document.title).toBe(`${HUB.hub.title} · Parikshaa Learn`);
    expect(await violations(container)).toEqual([]);
  });

  it("is the launch hub on a site with no catalog of its own: four steps of the launch courses", async () => {
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: launchHub(null, true, { learners: 1240, problems: null, lessons: 284 }) });
    renderLearn(SITE);
    await screen.findByRole("heading", { level: 1, name: "Courses" });
    expect(steps().map((li) => li.querySelector("h3")?.textContent)).toEqual(["Step 1: Start with a language", "Step 2: Learn DSA", "Step 3: Compete", "Step 4: Everything in one"]);
    // Nothing published on the track: every card is coming soon, the first visit is explained.
    expect(screen.queryAllByRole("link", { name: /from zero|DSA in|CP in/ })).toEqual([]);
    expect(screen.getByRole("region", { name: en(HB.firstLabel) })).toHaveTextContent(en(HB.firstTitle));
  });

  it("marks a step whose courses are all done, and the next one as where the learner is", async () => {
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: { ...HUB, roadmap: { ...HUB.roadmap!, steps: [step("a", [done(COURSE_CPP)]), step("b", [fresh(SHEET_CARD)])] } } });
    renderLearn(SITE);
    await screen.findByRole("heading", { level: 1, name: HUB.hub.title });
    const [first, second] = steps();
    expect(first).toHaveClass("lh-is-done");
    expect(within(first!).getByText(en(HB.done), { selector: ".lh-state" })).toBeInTheDocument();
    expect(second).toHaveAttribute("aria-current", "step");
    expect(within(second!).getByRole("link", { name: /^DSA and CP sheet/ })).not.toHaveTextContent(" done");
  });

  it("switches its roadmaps as tabs with the arrow keys, keeping the tab in the address", async () => {
    twoRoadmaps(api);
    const { container } = renderLearn(SITE);
    await screen.findByRole("heading", { level: 1, name: HUB.hub.title });
    const tabs = within(screen.getByRole("tablist", { name: en(HB.tabs) })).getAllByRole("tab");
    expect(tabs.map((tab) => [tab.textContent, tab.getAttribute("aria-selected"), tab.tabIndex])).toEqual([
      ["DSA", "true", 0],
      ["Core CS", "false", -1],
    ]);
    expect(screen.getByRole("tabpanel", { name: "DSA" })).toBeInTheDocument();
    tabs[0]!.focus();
    fireEvent.keyDown(tabs[0]!, { key: "ArrowRight" });
    expect(await screen.findByRole("heading", { level: 3, name: /Start with operating systems/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Core CS" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Core CS" })).toHaveFocus();
    expect(window.location.search).toBe("?roadmap=core-cs");
    expect(screen.getByRole("tabpanel", { name: "Core CS" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    fireEvent.keyDown(screen.getByRole("tab", { name: "Core CS" }), { key: "Home" });
    await waitFor(() => expect(screen.getByRole("tab", { name: "DSA" })).toHaveAttribute("aria-selected", "true"));
    await userEvent.click(screen.getByRole("tab", { name: "Core CS" }));
    await waitFor(() => expect(window.location.search).toBe("?roadmap=core-cs"));
  });

  it("opens the tab its address names, and the first for a roadmap the hub does not have", async () => {
    twoRoadmaps(api);
    at("/roadmap/learn?roadmap=core-cs");
    const first = renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 3, name: /Start with operating systems/ })).toBeInTheDocument();
    first.unmount();
    at("/roadmap/learn?roadmap=gone");
    renderLearn(SITE);
    await waitFor(() => expect(screen.getByRole("tab", { name: "DSA" })).toHaveAttribute("aria-selected", "true"));
    expect(window.location.search).toBe("");
  });

  it("signed out: the hub without progress or where the learner is, and the way to sign in that comes back here", async () => {
    localStorage.removeItem(SESSION);
    renderLearn(SITE);
    await screen.findByRole("heading", { level: 1, name: HUB.hub.title });
    expect(screen.getByText(en(HB.signedOut))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(C.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=roadmap`);
    expect(screen.queryByText(en(HB.here))).not.toBeInTheDocument();
    expect(screen.queryByRole("list", { name: en(HB.legend) })).not.toBeInTheDocument();
    expect(steps()[0]).not.toHaveAttribute("aria-current");
  });

  it("on a phone: the same timeline, its cards one under another", async () => {
    media(phone);
    twoRoadmaps(api);
    const { container } = renderLearn(SITE);
    await screen.findByRole("heading", { level: 1, name: HUB.hub.title });
    expect(screen.getByRole("tablist", { name: en(HB.tabs) })).toBeInTheDocument();
    expect(steps()).toHaveLength(1);
    expect(await violations(container)).toEqual([]);
  });
});

describe("the road of a course of every stage", () => {
  const lesson = (slug: string, title: string, done = false) => ({ kind: "lesson" as const, slug, title, difficulty: null, estMinutes: 20, status: done ? ("done" as const) : null, locked: false });
  const problem = (slug: string, title: string, done = false) => ({ kind: "problem" as const, slug, title, difficulty: "easy" as const, estMinutes: 20, status: done ? ("done" as const) : null, locked: false, languages: ["cpp", "java"] });
  /** S0's first module done, S1's begun; nothing else published. */
  const TRACK: TrackView = {
    slug: "dsa-cp",
    title: "DSA and CP",
    description: "",
    items: 4,
    done: 3,
    modules: [
      { title: "How to learn", done: 1, items: [lesson("how-to-learn-coding", "How to learn coding", true)] },
      { title: "Storing data", done: 1, items: [lesson("variables-and-data-types", "Variables", true), problem("marks", "Total of three marks", true), problem("swap", "Swap two cups")] },
    ],
  };
  const serve = () => {
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
    serveLaunchCatalog(api, () => localStorage.getItem(SESSION) !== null);
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: launchHub(TRACK, localStorage.getItem(SESSION) !== null) });
    at("/roadmap");
  };

  it("shows its stages in a row, where the learner is, one stage's own numbers, and a module's chapters; another at a press, kept in the address", async () => {
    serve();
    const { container } = renderLearn(SITE);
    const road = await screen.findByRole("list", { name: en(RR.label) });
    const pins = within(road).getAllByRole("button");
    expect(pins).toHaveLength(14);
    expect(pins[0]).toHaveAccessibleName(/^Stage 0: Getting started, /);
    expect(pins[1]).toHaveAccessibleName("Stage 1: Foundations 1, 2 problems, you are here");
    // A name of two ends is said by its start under its number, whole in its name.
    expect(pins[9]).toHaveAccessibleName(/^Stage 9: Pupil to Specialist/);
    expect(pins[9]).toHaveTextContent(/Pupil$/);
    expect(pins.map((b) => b.getAttribute("aria-pressed")).indexOf("true")).toBe(1);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 2, name: "Foundations 1" })).toBeInTheDocument();
    expect(main.getByText("Variables, input, decisions and loops")).toBeInTheDocument();
    expect(main.getByText("2 of 3 done")).toBeInTheDocument();
    // The module with the next thing to do: its chapters as cards, each opening its lesson in the course.
    const module = main.getByRole("region", { name: "Storing data" });
    expect(within(module).getByRole("link", { name: /^Variables/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/variables-and-data-types?track=dsa-cp&course=track-cpp`);
    // The same stages and modules as folders in the side bar.
    const side = within(screen.getByRole("navigation", { name: "Folders" }));
    expect(side.getByRole("button", { name: /^1\. Foundations 1/ })).toHaveAttribute("aria-expanded", "true");
    expect(side.getByRole("button", { name: /^Storing data/ })).toHaveAttribute("aria-current", "true");
    expect(await violations(container)).toEqual([]);
    // A stage with nothing published says so, and has no way in.
    await userEvent.click(pins[4]!);
    expect(window.location.search).toBe("?stage=4");
    expect(main.getByRole("heading", { level: 2, name: "DSA 1" })).toBeInTheDocument();
    expect(main.getByText(en(C.soon), { selector: ".rr-size b" })).toBeInTheDocument();
    expect(main.queryByRole("button", { name: en(RR.open) })).not.toBeInTheDocument();
    // One done and past, from the side bar: its sheet opens on its module.
    await userEvent.click(side.getByRole("button", { name: /^0\. Getting started/ }));
    await userEvent.click(main.getByRole("button", { name: en(RR.open) }));
    expect(await screen.findByRole("button", { name: "How to learn" })).toHaveAttribute("aria-expanded", "true");
    expect(window.location.pathname).toBe(`/practice/${SITE}/course/track-cpp`);
  });

  it("signed out it has no place on it; a roadmap with no such course has no road and asks for none", async () => {
    localStorage.removeItem(SESSION);
    serve();
    const first = renderLearn(SITE);
    const road = await screen.findByRole("list", { name: en(RR.label) });
    expect(within(road).queryByRole("button", { name: /you are here/ })).not.toBeInTheDocument();
    expect(within(road).getAllByRole("button")[0]).toHaveAttribute("aria-pressed", "true");
    first.unmount();
    api.calls.length = 0;
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: HUB });
    renderLearn(SITE);
    await screen.findByText(HUB.hub.subtitle);
    expect(screen.queryByRole("list", { name: en(RR.label) })).not.toBeInTheDocument();
    expect(api.calls.some((c) => c.path.includes("/tracks/"))).toBe(false);
  });

  it("is of the course in the code language the learner follows, else the first", () => {
    const hub = launchHub(TRACK);
    expect(roadCourse(hub, courseCard("java"))?.slug).toBe("track-java");
    expect(roadCourse(hub, null)?.slug).toBe("track-cpp");
    expect(roadCourse(launchHub(null), null)).toBeNull();
  });
});

describe("a hub's states", () => {
  it("a roadmap with no steps yet says it is on its way", async () => {
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: { ...HUB, roadmap: { ...HUB.roadmap!, steps: [] } } });
    const { container } = renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 2, name: en(HB.emptyTitle) })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("the bare address opens the catalog's first hub under the screen's own name; a catalog with none says roadmaps are on their way", async () => {
    at("/roadmap");
    const first = renderLearn(SITE);
    // Not the hub's ("Courses"), which is another page of the side bar.
    expect(await screen.findByRole("heading", { level: 1, name: "Roadmap" })).toBeInTheDocument();
    expect(screen.queryByText("Roadmap", { selector: ".ph-eyebrow" })).toBeNull();
    expect(document.title).toBe("Roadmap · Parikshaa Learn");
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/catalog/hubs/learn")).toBe(true));
    expect(await screen.findByText(HUB.hub.subtitle)).toBeInTheDocument();
    first.unmount();
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, hubs: [] } });
    localStorage.removeItem(`parikshaa.learn.catalog.${SITE}`);
    renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 2, name: en(HB.noneTitle) })).toBeInTheDocument();
  });

  it("an address that is no hub says so and links to the roadmaps", async () => {
    at("/roadmap/nope");
    renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 2, name: en(HB.noHubTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(HB.toRoadmaps) })).toHaveAttribute("href", `/practice/${SITE}/roadmap`);
  });

  it("on a site that is closed or not there: says so", async () => {
    at("/roadmap/learn");
    delete api.routes["GET /practice/demo/catalog/hubs/learn"];
    delete api.routes["GET /practice/demo"];
    renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 2, name: en(D.siteMissingTitle) })).toBeInTheDocument();
  });

  it("while loading, when it fails, and offline with nothing yet", async () => {
    at("/roadmap/learn");
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => new Promise(() => undefined);
    const loading = renderLearn(SITE);
    expect(await screen.findByRole("heading", { level: 1, name: "Roadmap" })).toBeInTheDocument();
    expect(screen.getByText(en(D.loading))).toBeInTheDocument();
    loading.unmount();

    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ status: 500, body: { error: "internal" } });
    const failed = renderLearn(SITE);
    expect(await screen.findByText(en(D.failedTitle))).toBeInTheDocument();
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({ body: HUB });
    await userEvent.click(screen.getByRole("button", { name: en(D.retry) }));
    expect(await screen.findByRole("heading", { level: 1, name: HUB.hub.title })).toBeInTheDocument();
    failed.unmount();

    onlineManager.setOnline(false);
    renderLearn(SITE);
    expect(await screen.findByText(en(D.offlineWait))).toBeInTheDocument();
  });
});
