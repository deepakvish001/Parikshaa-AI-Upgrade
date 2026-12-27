import { focusManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ChapterView, CourseDetail } from "@parikshaa/core/browser";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { courseCard, courseDetail, launchHub, serveLaunchCatalog } from "./fixtures-courses.ts";
import { CC } from "./catalog-cards.tsx";
import { SOON } from "./course-folders.ts";
import { C } from "./course-parts.tsx";
import { fakeApi, renderLearn, SITE, type FakeApi } from "./fake-api.tsx";
import { CH } from "./LearnChapter.tsx";
import { LL } from "./LearnLesson.tsx";

/**
 * The chapters whose lesson is not written yet: on the course's page (their folders, "Lesson coming soon", their
 * problems), on the roadmap (a course of nothing but them opens), and on their own page at their lesson's address,
 * which is never drawn as a lesson; axe finding nothing.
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
const problem = (slug: string, title: string, status: TrackItem["status"] = null): TrackItem => ({ kind: "problem", slug, title, difficulty: "easy", estMinutes: 20, status, locked: false, languages: ["cpp", "java"], chapter: "tree-basics-traversals" });
const PROBLEMS = [problem("mirror", "Mirror a family chart", "done"), problem("leaves", "Count the leaf rooms")];
const TRACK: TrackView = { slug: "dsa-cp", title: "DSA", description: "", items: 2, done: 1, modules: [{ title: "Binary trees", slug: "s6-binary-trees", done: 1, items: PROBLEMS }] };
const TO_COME = [
  { slug: "s6-binary-trees", title: "Binary trees", chapters: [{ slug: "tree-basics-traversals", title: "Binary trees: basics" }, { slug: "heap-internals", title: "Inside a binary heap" }] },
  { slug: "s6-graph-basics", title: "Graph basics", chapters: [{ slug: "graph-representation", title: "Graphs: how to store them" }] },
];
const detail = (slug: string, track: TrackView | null): CourseDetail => {
  const d = courseDetail(slug, track);
  return { ...d, outlined: true, sections: d.sections.map((s) => (s.stage === "S6" ? { ...s, toCome: TO_COME } : s)) };
};
const CHAPTER: ChapterView = {
  slug: "tree-basics-traversals",
  title: "Binary trees: basics",
  track: "dsa-cp",
  course: "dsa-cpp",
  stage: "S6",
  module: "Binary trees",
  about: "What a binary tree is, in `O(n)`.",
  outcomes: ["Define root and leaf"],
  sections: [{ title: "What a tree is", detail: "A tree with `n` nodes has `n-1` edges.", points: ["Root, leaf, parent"] }],
  examples: [{ title: "Mirror a family chart", idea: "Swap children at every node." }],
  mistakes: ["Forgetting the null check"],
  problems: PROBLEMS.map(({ kind, slug, title, difficulty, estMinutes, status, locked, languages }) => ({ kind, slug, title, difficulty, estMinutes, status, locked, languages: languages! })),
  progress: { done: 1, total: 2 },
  prev: { slug: "ladder-1200-1400", title: "The S5 ladder", written: true },
  next: { slug: "heap-internals", title: "Inside a binary heap", written: false },
};

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
  serveLaunchCatalog(api, () => true);
  api.routes["GET /practice/demo/catalog/courses/dsa-cpp"] = () => ({ body: detail("dsa-cpp", TRACK) });
  api.routes["GET /practice/demo/lessons/tree-basics-traversals"] = () => ({ status: 404, body: { error: "not_found" } });
  api.routes["GET /practice/demo/catalog/chapters/tree-basics-traversals"] = () => ({ body: CHAPTER });
});

afterEach(() => {
  focusManager.setFocused(undefined);
  vi.useRealTimers();
});

describe("a stage whose lessons are not written yet, on the course's page", () => {
  it("has its modules and chapters as folders like any other, each lesson coming soon, their problems to practise", async () => {
    at("/course/dsa-cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const side = await screen.findByRole("navigation", { name: "Folders" });
    expect(within(side).getAllByRole("button", { expanded: false }).map((b) => b.textContent)).toEqual(["Binary trees1/2, 1 of 2 done", "Graph basics"]);
    // Read: a module's chapters, each opening on what its lesson will teach.
    await userEvent.click(within(side).getByRole("button", { name: /^Binary trees/ }));
    const main = within(screen.getByRole("main"));
    const heap = main.getByRole("link", { name: /^Inside a binary heap/ });
    expect(heap).toHaveTextContent(SOON);
    expect(heap).toHaveAttribute("href", `/practice/${SITE}/lessons/heap-internals?track=dsa-cp&course=dsa-cpp`);
    expect(main.getByRole("link", { name: /^Binary trees/ })).toHaveTextContent(`2 problems · ${SOON}`);
    expect(await violations(container)).toEqual([]);
    // Practised: the chapter's problems in its folder.
    await userEvent.click(main.getByRole("radio", { name: "Practise" }));
    await userEvent.click(main.getAllByRole("button", { name: /^Binary trees/ })[1]!);
    expect(main.getByRole("link", { name: "Count the leaf rooms" })).toHaveAttribute("href", `/practice/${SITE}/problems/leaves?course=dsa-cpp`);
    expect(await violations(container)).toEqual([]);
  });

  it("with nothing published in the course: says so, and shows the chapters; the roadmap's card opens it", async () => {
    const empty: TrackView = { ...TRACK, modules: [] };
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: empty });
    api.routes["GET /practice/demo/catalog/courses/dsa-cpp"] = () => ({ body: detail("dsa-cpp", empty) });
    at("/course/dsa-cpp");
    const page = renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(C.outlinedBody))).toBeInTheDocument();
    expect(within(screen.getByRole("main")).getByRole("button", { name: /^Binary trees/ })).toHaveTextContent("Binary trees 2 chapters");
    expect(within(screen.getByRole("main")).getByRole("button", { name: /^Graph basics/ })).toHaveTextContent("Graph basics 1 chapter");
    page.unmount();

    const hub = launchHub(empty);
    api.routes["GET /practice/demo/catalog/hubs/learn"] = () => ({
      body: { ...hub, roadmap: { ...hub.roadmap!, steps: hub.roadmap!.steps.map((s) => ({ ...s, cards: s.cards.map((c) => (c.kind === "course" && c.slug === "dsa-cpp" ? { ...courseCard("dsa-cpp", empty), outlined: true } : c)) })) } },
    });
    at("/roadmap");
    renderLearn();
    const card = await screen.findByRole("link", { name: /^DSA in C\+\+/ });
    expect(card).toHaveAttribute("href", `/practice/${SITE}/course/dsa-cpp`);
    expect(card).toHaveTextContent(en(CC.outlined));
    expect(screen.queryByRole("link", { name: /^CP in C\+\+/ })).not.toBeInTheDocument();
  });
});

describe("a chapter's page while its lesson is not written", () => {
  it("says so, then what the lesson will teach, beside the course's folders, with the ways to its problems and the chapters around it; nothing of a lesson", async () => {
    const asked: (string | null)[] = [];
    api.routes["GET /practice/demo/catalog/chapters/tree-basics-traversals"] = (url) => {
      asked.push(url.searchParams.get("course"));
      return { body: CHAPTER };
    };
    at("/lessons/tree-basics-traversals?track=dsa-cp&course=dsa-cpp");
    const { container } = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "Binary trees: basics" })).toBeInTheDocument();
    expect(screen.getByText(en(CH.soon))).toBeInTheDocument();
    expect(screen.getByText(en(CH.soonPractice))).toBeInTheDocument();
    expect(screen.getByText("1 of 2 problems solved")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Solve the next one ?: Count the leaf rooms$/ })).toHaveAttribute("href", `/practice/${SITE}/problems/leaves?course=dsa-cpp`);
    // Its folder open in the side bar, its problems in it; the module's other chapters beside it.
    const side = await screen.findByRole("navigation", { name: "Folders" });
    expect(within(side).getAllByRole("button", { expanded: true }).map((b) => b.textContent)).toEqual(["Binary trees1/2, 1 of 2 done", "Binary trees1/2, 1 of 2 done"]);
    expect(within(side).getByRole("link", { name: "Problem: Mirror a family chart (done)" })).toHaveAttribute("href", `/practice/${SITE}/course/dsa-cpp?read=mirror`);
    expect(within(side).getByRole("link", { name: /^Inside a binary heap/ })).toBeInTheDocument();
    for (const h of [CH.learn, CH.outline, CH.examples, CH.mistakes]) expect(screen.getByRole("heading", { level: 2, name: en(h) })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "What a tree is" }).closest("li")).toHaveTextContent("A tree with n nodes has n-1 edges.Root, leaf, parent");
    expect(screen.getByRole("link", { name: /^Previous chapter/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/ladder-1200-1400?track=dsa-cp&course=dsa-cpp`);
    expect(screen.getByRole("link", { name: /^Next chapter/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/heap-internals?track=dsa-cp&course=dsa-cpp`);
    expect(document.title).toBe("Binary trees: basics · Parikshaa Learn");
    // The course it was asked in; and never a lesson: no "done", no bookmark, no note, and nothing written.
    expect(asked).toEqual(["dsa-cpp"]);
    for (const word of [LL.done, LL.bookmark, LL.write, LL.askSahayak]) expect(screen.queryByRole("button", { name: en(word) })).not.toBeInTheDocument();
    expect(api.calls.filter((c) => c.method !== "GET")).toEqual([]);
    expect(await violations(container)).toEqual([]);
    // Its problems, on the course's sheet with this chapter's folder open.
    await userEvent.click(screen.getByRole("button", { name: "Practise 2 problems" }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/course/dsa-cpp?at=tree-basics-traversals`);
    expect(await screen.findByRole("link", { name: "Count the leaf rooms" })).toBeInTheDocument();
  });

  it("with no problems yet: the outline alone; every one solved: says so", async () => {
    api.routes["GET /practice/demo/catalog/chapters/tree-basics-traversals"] = () => ({ body: { ...CHAPTER, course: null, problems: [], progress: { done: 0, total: 0 }, prev: null } });
    at("/lessons/tree-basics-traversals");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByText(en(CH.soonBody))).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Practise \d/ })).not.toBeInTheDocument();
    // In no course: the way back is every course, and the next chapter opens in none.
    expect(screen.getByRole("link", { name: /^Next chapter/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/heap-internals?track=dsa-cp`);
    first.unmount();
    api.routes["GET /practice/demo/catalog/chapters/tree-basics-traversals"] = () => ({ body: { ...CHAPTER, problems: [CHAPTER.problems[0]!], progress: { done: 1, total: 1 } } });
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("button", { name: en(CH.practiseOne) })).toBeInTheDocument();
    expect(screen.getByText(en(CH.all))).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Solve the/ })).not.toBeInTheDocument();
  });

  it("stays as it is while a return to the tab asks for the lesson again, and when that fails; the lesson takes its place once published", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const route = "GET /practice/demo/lessons/tree-basics-traversals";
    const asked = () => api.calls.filter((c) => c.path.endsWith("/lessons/tree-basics-traversals")).length;
    /** Away long enough for what is held to be old, and back; the lesson's answer waits for `give`. */
    const comeBack = async (answer: { readonly status?: number; readonly body: unknown }) => {
      let give!: () => void;
      const held = new Promise<void>((resolve) => (give = resolve));
      api.routes[route] = async () => {
        await held;
        return answer;
      };
      const before = asked();
      vi.setSystemTime(Date.now() + 10 * 60_000);
      act(() => focusManager.setFocused(false));
      act(() => focusManager.setFocused(true));
      await waitFor(() => expect(asked()).toBe(before + 1));
      return async () => {
        await act(async () => {
          give();
          await new Promise((resolve) => setTimeout(resolve, 20));
        });
      };
    };
    at("/lessons/tree-basics-traversals?track=dsa-cp&course=dsa-cpp");
    renderLearn(SITE, { launch: true });
    const h1 = await screen.findByRole("heading", { level: 1, name: "Binary trees: basics" });
    const same = () => {
      expect(h1).toBeInTheDocument();
      expect(screen.getByText(en(CH.soon))).toBeInTheDocument();
    };
    for (const answer of [{ status: 404, body: { error: "not_found" } }, { status: 503, body: { error: "unavailable" } }]) {
      const give = await comeBack(answer);
      same();
      await give();
      same();
    }
    const give = await comeBack({ body: { slug: "tree-basics-traversals", title: "Binary trees, the lesson", body: "Trees.", videoUrl: null, estMinutes: 10, done: false, locked: false, quiz: [], visuals: [], media: [] } });
    same();
    await give();
    expect(await screen.findByRole("article", { name: "Binary trees, the lesson" })).toBeInTheDocument();
    expect(h1).not.toBeInTheDocument();
  });

  it("gives way to the lesson once it is there, and an address with neither says there is none", async () => {
    api.routes["GET /practice/demo/lessons/tree-basics-traversals"] = () => ({ body: { slug: "tree-basics-traversals", title: "Binary trees, the lesson", body: "Trees.", videoUrl: null, estMinutes: 10, done: false, locked: false, quiz: [], visuals: [], media: [] } });
    at("/lessons/tree-basics-traversals?track=dsa-cp&course=dsa-cpp");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("article", { name: "Binary trees, the lesson" })).toBeInTheDocument();
    expect(api.calls.some((c) => c.path.includes("/catalog/chapters/"))).toBe(false);
    first.unmount();
    at("/lessons/gone");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("heading", { level: 2, name: en(LL.notFoundTitle) })).toBeInTheDocument();
  });
});
