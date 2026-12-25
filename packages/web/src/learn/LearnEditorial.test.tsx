import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { loadCodeView } from "@parikshaa/brand/markdown";
import type { Problem, TrackView } from "../practice/client.ts";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { PREFERENCES } from "./fixtures-account.ts";
import { courseDetail } from "./fixtures-courses.ts";
import { bilingual, fakeApi, PLUS_SOON, renderLearn, SESSION, SITE, visualDoc, visualOf, type FakeApi } from "./fake-api.tsx";
import { forLanguage } from "./code-language.ts";
import { approachesOf, dryRunsOf, editorialDoc, LE, readMinutes, solutionCode, summaryOf } from "./LearnEditorial.tsx";
import { LW } from "./LearnWorkspace.tsx";
import { EDITORIAL_ROUTE, editorialPath, screenOfRoute } from "./screens.ts";
import { TEXT_KEY } from "./text-lang.ts";

/**
 * A problem's editorial on its own page (lane 2F, tracker row 142v; STAGING-FINISH §4 2F): how an editorial splits
 * into numbered steps and parts (checked on all 2,510 launch editorials, in English and Hinglish), the page against a
 * fake of the practice site's API (head, steps, "On this page" following the reading, folding a step, the approaches'
 * links, the rail from the launch track, the cheat sheet, the reading language, the locks, a missing problem), a
 * 10,000-word editorial on a 320 px phone, and the address in the shell (launch mode too); axe finding nothing.
 */

const ROOT = join(__dirname, "../../../..");
const en = (tri: readonly [string]) => tri[0];
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** An editorial shaped like the launch ones (EDITORIAL-STYLE §1), with the published code tabs. */
const EDITORIAL = [
  "## Problem",
  "**Find two positions whose values add up to `target`.**",
  "```text\n6\n1 3 4 6 8 11\n10\n```",
  "## Understand The Problem",
  "Let's not jump to code.",
  "### Questions about the input",
  "- Is the array sorted? **Yes.**",
  "### Questions about the output",
  "- Always an answer? **No**: print -1.",
  "## Coming Up With The Solution",
  "Three examples first.",
  "### Brute force",
  "Try every pair: O(n²).",
  "```python\n# not a heading\n## nor this\nfor i in range(n): pass\n```",
  "### Optimal",
  "Move the left pointer up when the sum is small, the right one down when it is big.",
  "#### Hand run",
  "Step by step on the example.",
  "## Writing The Solution",
  "A pseudocode sketch first:",
  "```text\nL = 0, R = n - 1\n```",
  "The final code:",
  "```cpp\nlong long sum = (long long)a[L] + a[R];\n```\n\n```java\nlong sum = (long) a[L] + a[R];\n```\n\n```python\ns = a[L] + a[R]\n```",
  "## Testing / Reflection",
  "> [!SUMMARY]\n> Sorted + pair → **two pointers**.\n> O(n) time, O(1) space.",
  "### What is the time complexity?",
  "O(n).",
].join("\n\n");

const HG_EDITORIAL = EDITORIAL.replace("## Problem", "## Samasya")
  .replace("## Understand The Problem", "## Samasya samjho")
  .replace("## Coming Up With The Solution", "## Hal tak pahuncho")
  .replace("## Writing The Solution", "## Code likho")
  .replace("## Testing / Reflection", "## Jaancho aur seekho")
  .replace("Let's not jump to code.", "Seedha code par mat koodo.");

const PAIR: Problem = {
  slug: "pair-sum",
  title: "Pair with target sum",
  difficulty: "easy",
  tags: ["two pointers", "arrays"],
  question: { id: "q1", kind: "code", stem: "Pair with target sum\n\nFind them.", maxScore: 1, translations: {}, images: [], passage: null, language: "python", languages: ["python", "cpp"], starter: "", starters: {}, function: null, inputFormat: null, outputFormat: null, constraints: null, aiAssist: false, samples: [] } as unknown as Problem["question"],
  editorial: EDITORIAL,
  editorialLocked: false,
  acceptance: 0.61,
  solvedBy: 42,
  status: "solved",
  contest: null,
};

const item = (kind: "lesson" | "problem", slug: string, title: string, status: "done" | "attempted" | null = null, locked = false) => ({
  kind,
  slug,
  title,
  difficulty: kind === "lesson" ? null : ("easy" as const),
  estMinutes: 20,
  status,
  locked,
});

const TRACK: TrackView = {
  slug: "dsa-cp",
  title: "DSA + CP",
  description: "",
  items: 9,
  done: 1,
  modules: [
    { title: "Prefix sums", done: 0, items: [item("lesson", "prefix-sums", "Prefix sums"), item("problem", "range-sum", "Range sum")] },
    {
      title: "Two pointers",
      done: 1,
      items: [
        item("lesson", "two-pointers", "Two pointers in 6 minutes"),
        item("problem", "closest-pair", "Closest pair to target", "done"),
        item("problem", "pair-sum", "Pair with target sum", "done"),
        item("problem", "three-sum", "Three numbers to zero"),
        item("problem", "locked-one", "A locked one", null, true),
        item("problem", "container", "Container with most water"),
        item("problem", "trapping", "Trapping rain water"),
      ],
    },
  ],
};

let api: FakeApi;
let scrolled: string[];
// The code view (tabs, numbered lines) is a chunk of its own: here before the pages draw.
beforeAll(() => loadCodeView());
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  scrolled = [];
  Element.prototype.scrollIntoView = vi.fn(function (this: Element) {
    scrolled.push(this.id);
  });
  // Soon, but after what asked for it, as a browser's: the code editor asks for one while it is still being made.
  vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => {
    queueMicrotask(() => run(0));
    return 1;
  });
  localStorage.setItem(SESSION, "pl_good");
  at("/problems/pair-sum/editorial");
  api = fakeApi();
  api.routes["GET /practice/demo/plus"] = () => ({ body: PLUS_SOON });
  api.routes["GET /practice/demo/problems/pair-sum"] = bilingual(PAIR, { title: "Target sum wala pair", editorial: HG_EDITORIAL });
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: TRACK });
});
afterEach(async () => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  cleanup();
  // React Query batches its last notifications on a timer: let it run while the page (jsdom's window) is still here,
  // or it fires after the file's environment is gone ("window is not defined", an unhandled error that fails the run).
  await new Promise((done) => setTimeout(done, 10));
});

const page = async () => {
  renderLearn();
  return screen.findByRole("article");
};

describe("an editorial's shape", () => {
  it("splits into numbered steps (##) and their parts (###), never at a heading inside code", () => {
    const doc = editorialDoc("A lead line.\n\n## One\n\nFirst.\n\n### A\n\nIn A.\n\n```py\n## code\n```\n\n## Two ##\n\n#### Deep\n\nDeeper.");
    expect(doc.lead).toBe("A lead line.");
    expect(doc.steps.map((s) => [s.id, s.n, s.title])).toEqual([
      ["e-1", 1, "One"],
      ["e-2", 2, "Two"],
    ]);
    expect(doc.steps[0]!.parts).toEqual([
      { id: "e-1-0", title: null, body: "First." },
      { id: "e-1-1", title: "A", body: "In A.\n\n```py\n## code\n```" },
    ]);
    expect(doc.steps[1]!.parts).toEqual([{ id: "e-2-0", title: null, body: "#### Deep\n\nDeeper." }]);
    // A fence of four backticks is closed only by four or more.
    expect(editorialDoc("## A\n\n````md\n```\n## not a step\n```\n````\n\n## B").steps.map((s) => s.title)).toEqual(["A", "B"]);
    expect(editorialDoc("No headings at all.")).toEqual({ lead: "No headings at all.", steps: [] });
  });

  it("finds the approaches to jump between, the solution's code and the cheat sheet", () => {
    const doc = editorialDoc(EDITORIAL);
    expect(approachesOf(doc)).toEqual({
      step: "e-3",
      links: [
        { id: "e-3-1", title: "Brute force" },
        { id: "e-3-2", title: "Optimal" },
      ],
    });
    // An older editorial whose approaches are its steps.
    expect(approachesOf(editorialDoc("Sort first.\n\n## Brute force\n\nx\n\n## Optimal\n\ny"))).toEqual({
      step: null,
      links: [
        { id: "e-1", title: "Brute force" },
        { id: "e-2", title: "Optimal" },
      ],
    });
    expect(approachesOf(editorialDoc("## Idea\n\nx\n\n## Code\n\ny"))).toBeNull();
    // The tabs in "Writing The Solution", not its sketch; in Hinglish "Code likho".
    expect(solutionCode(doc)).toBe("```cpp\nlong long sum = (long long)a[L] + a[R];\n```\n\n```java\nlong sum = (long) a[L] + a[R];\n```\n\n```python\ns = a[L] + a[R]\n```");
    expect(solutionCode(editorialDoc(HG_EDITORIAL))).toBe(solutionCode(doc));
    // A listing after the tabs (six launch editorials walk through the Java in full) is not the solution's code.
    expect(solutionCode(editorialDoc("## Writing The Solution\n\n```cpp\na\n```\n\n```java\nb\n```\n\nThe Java in full:\n\n```java\nc\n```"))).toBe("```cpp\na\n```\n\n```java\nb\n```");
    // Written another way: the last step with code.
    expect(solutionCode(editorialDoc("## Idea\n\n```cpp\nint a;\n```\n\n## Why\n\nBecause."))).toBe("```cpp\nint a;\n```");
    expect(solutionCode(editorialDoc("## Idea\n\nNo code."))).toBeNull();
    expect(summaryOf(EDITORIAL)).toBe("Sorted + pair → **two pointers**.\nO(n) time, O(1) space.");
    expect(summaryOf("> [!NOTE]\n> Not a summary.")).toBeNull();
    expect(summaryOf("```md\n> [!SUMMARY]\n> in code\n```")).toBeNull();
  });

  it("finds the dry runs its text names, each once, never one in code", () => {
    expect(dryRunsOf("a\n\n[[visual:one]]\n\nb [[visual:two]]\n\n[[visual:one]]\n\n`[[visual:three]]`\n\n```\n[[visual:four]]\n```")).toEqual(["one", "two"]);
    expect(dryRunsOf("no markers")).toEqual([]);
  });

  it("reads its prose at about 200 words a minute, the code left out", () => {
    expect(readMinutes("word ".repeat(2000))).toBe(10);
    expect(readMinutes(`${"word ".repeat(200)}\n\n\`\`\`cpp\n${"int x; ".repeat(5000)}\n\`\`\``)).toBe(1);
    expect(readMinutes("")).toBe(1);
  });

  it("on all 2,510 launch editorials: five steps with the style's names, the same anchors in English and Hinglish, and the code tabs found", () => {
    const EN = ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"];
    const HG = ["Samasya", "Samasya samjho", "Hal tak pahuncho", "Code likho", "Jaancho aur seekho"];
    // As publishing lays them out ([[code-tabs]] → each reference back to back, content-publish.ts `editorialText`).
    const REFS = ["c", "cpp", "java", "python", "javascript"];
    const published = (md: string) => md.replace(/\[\[code-tabs\]\]/g, REFS.map((l) => `\`\`\`${l}\n// reference ${l}\n\`\`\``).join("\n\n"));
    const anchors = (doc: ReturnType<typeof editorialDoc>) => doc.steps.flatMap((s) => s.parts.map((p) => p.id));
    // The workspace's "The solution's code": the references, found before a course keeps its language (EditorialBrief).
    const shown = (md: string, lang: "cpp" | "java" | null) => {
      const code = solutionCode(editorialDoc(md));
      return code === null ? null : forLanguage(code, lang);
    };
    // Each block as "language:first line".
    const fences = (md: string | null) => {
      const lines = (md ?? "").split("\n");
      const out: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        const open = /^```(\S*)$/.exec(lines[i]!);
        if (open === null) continue;
        out.push(`${open[1]}:${lines[i + 1] ?? ""}`);
        while (++i < lines.length && lines[i] !== "```");
      }
      return out;
    };
    let count = 0;
    let jumps = 0;
    for (const stage of readdirSync(join(ROOT, "content/launch")).filter((s) => /^S\d+$/.test(s))) {
      for (const chapter of readdirSync(join(ROOT, "content/launch", stage), { withFileTypes: true }).filter((d) => d.isDirectory())) {
        const dir = join(ROOT, "content/launch", stage, chapter.name, "problems");
        let problems: string[];
        try {
          problems = readdirSync(dir);
        } catch {
          continue;
        }
        for (const slug of problems) {
          const english = editorialDoc(published(readFileSync(join(dir, slug, "editorial.md"), "utf8")));
          const hinglish = editorialDoc(published(readFileSync(join(dir, slug, "editorial.hg.md"), "utf8")));
          expect(english.steps.map((s) => s.title), slug).toEqual(EN);
          expect(hinglish.steps.map((s) => s.title), slug).toEqual(HG);
          expect(anchors(hinglish), slug).toEqual(anchors(english));
          for (const file of ["editorial.md", "editorial.hg.md"]) {
            const md = published(readFileSync(join(dir, slug, file), "utf8"));
            // Exactly one block per reference: no snippet before the tabs, no table or sketch after them.
            expect(fences(shown(md, null)), `${slug} ${file}`).toEqual(REFS.map((l) => `${l}:// reference ${l}`));
            expect(fences(shown(md, "cpp")), `${slug} ${file} cpp`).toEqual(["cpp:// reference cpp"]);
            expect(fences(shown(md, "java")), `${slug} ${file} java`).toEqual(["java:// reference java"]);
          }
          if (approachesOf(english) !== null) jumps++;
          count++;
        }
      }
    }
    expect(count).toBe(2510);
    // Brute force → Optimal everywhere but an L0 written with one "Direct approach" (EDITORIAL-STYLE §2a): no links there.
    expect(jumps).toBeGreaterThanOrEqual(1670);
    // Thousands of files: more than the default 5 s on a busy machine.
  }, 60_000);
});

describe("the editorial's page", () => {
  it("shows the head, the numbered steps, the rail and the way back, with nothing for axe to find", async () => {
    at("/problems/pair-sum/editorial?course=cpp");
    const article = await page();
    expect(screen.getByRole("heading", { level: 1, name: PAIR.title })).toBeInTheDocument();
    expect(document.querySelector(".le-eyebrow .ln-eyebrow")).toHaveTextContent("Editorial · two pointers");
    expect(document.querySelector(".le-meta")).toHaveTextContent("Easy1 min read");
    expect(screen.getByRole("link", { name: en(LE.back) })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum?course=cpp`);
    // Five numbered steps as h2, their parts as h3; a heading in code stays code.
    const steps = within(article).getAllByRole("heading", { level: 2 });
    expect(steps.map((h) => [h.id, h.textContent])).toEqual([
      ["e-1", "1 Problem"],
      ["e-2", "2 Understand The Problem"],
      ["e-3", "3 Coming Up With The Solution"],
      ["e-4", "4 Writing The Solution"],
      ["e-5", "5 Testing / Reflection"],
    ]);
    expect(within(article).getByRole("heading", { level: 3, name: "Brute force" })).toHaveAttribute("id", "e-3-1");
    expect(within(article).getByRole("heading", { level: 4, name: "Hand run" })).toBeInTheDocument();
    expect(within(article).getByText(/## nor this/)).toBeInTheDocument();
    // Read in a C++ course: the final code in C++ only (in the tabs of every language without one: below).
    expect(article).toHaveTextContent("long long sum = (long long)a[L] + a[R];");
    expect(article).not.toHaveTextContent("long sum = (long) a[L] + a[R];");
    // The cheat sheet, as a callout and in the rail.
    const rail = screen.getByRole("complementary", { name: en(LE.more) });
    const remember = within(rail).getByRole("heading", { name: en(LE.remember) }).closest("section")!;
    expect(within(remember).getByText("two pointers").tagName).toBe("STRONG");
    // Practise the pattern: the module's other problems, not done first, the locked one left out; then its lesson.
    const practise = within(rail).getByRole("heading", { name: en(LE.practise) }).closest("section")!;
    expect(within(practise).getAllByRole("link").map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["Three numbers to zeroEasy", `/practice/${SITE}/problems/three-sum?course=cpp`],
      ["Container with most waterEasy", `/practice/${SITE}/problems/container?course=cpp`],
      ["Trapping rain waterEasy", `/practice/${SITE}/problems/trapping?course=cpp`],
    ]);
    expect(within(rail).getByRole("heading", { name: "Lesson: Two pointers in 6 minutes" })).toBeInTheDocument();
    expect(within(rail).getByRole("link", { name: "Read: Two pointers in 6 minutes" })).toHaveAttribute("href", `/practice/${SITE}/lessons/two-pointers?track=dsa-cp&course=cpp`);
    // Content is marked as content; the page's own words are not.
    expect(screen.getByRole("heading", { level: 1 })).toHaveAttribute("data-content");
    expect(screen.getByRole("heading", { level: 1 })).toHaveAttribute("lang", "en");
    expect(await violations(document.body)).toEqual([]);
  });

  it("plays the editorial's dry run in its step (P25a): the alt first, the line in the learner's draft's language, else the course's", async () => {
    const doc = DRY_RUN_FIXTURES.pair;
    const run = visualOf("pair-dry-run", doc);
    const withRun = EDITORIAL.replace("Three examples first.", "Three examples first.\n\n[[visual:pair-dry-run]]");
    api.routes["GET /practice/demo/problems/pair-sum"] = bilingual({ ...PAIR, editorial: withRun, visuals: [run] }, { editorial: HG_EDITORIAL });
    api.routes["GET /practice/demo/problems/pair-sum/visuals/pair-dry-run"] = visualDoc(run, doc);
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.pair-sum`, JSON.stringify({ language: "java", source: "class Main {}" }));
    let article = await page();
    expect(api.calls.find((c) => c.path === "/practice/demo/problems/pair-sum")).toBeDefined();
    const dry = await within(article).findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 });
    expect(dry.closest("section")).toHaveAttribute("aria-labelledby", "e-3");
    await userEvent.click(within(dry).getByRole("button", { name: /Code/ }));
    expect(within(dry).getByLabelText("Java code")).toBeInTheDocument();
    expect(await violations(article)).toEqual([]);
    cleanup();

    // In a C++ course, C++ whatever the draft.
    at("/problems/pair-sum/editorial?course=cpp");
    article = await page();
    const inCourse = await within(article).findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 });
    await userEvent.click(within(inCourse).getByRole("button", { name: /Code/ }));
    expect(within(inCourse).getByLabelText("C++ code")).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path.endsWith("/visuals/pair-dry-run"))).toHaveLength(2);
  });

  it("outside a course starts in the learner's own code language, with the way to every language", async () => {
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { ...PREFERENCES, preferences: { ...PREFERENCES.preferences, codeLang: "java" } } });
    const article = await page();
    expect(await screen.findByText("Code in Java, your language.")).toBeInTheDocument();
    expect(article).toHaveTextContent("long sum = (long) a[L] + a[R];");
    expect(article).not.toHaveTextContent("long long sum");
    // A Python sketch, the only code of its part, stays.
    expect(article).toHaveTextContent("for i in range(n): pass");
    expect(await violations(document.body)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Show every language" }));
    expect((await within(article).findAllByRole("tab")).map((t) => t.textContent)).toEqual(["C++", "Java", "Python"]);
  });

  it("'On this page' lists the steps and the parts of the one being read, and follows the reading", async () => {
    const article = await page();
    // The final code in tabs, one per language (the brand's code view).
    expect((await within(article).findAllByRole("tab")).map((t) => t.textContent)).toEqual(["C++", "Java", "Python"]);
    const toc = screen.getAllByRole("navigation", { name: en(LE.toc) });
    // The rail's list and the narrow page's bar (CSS shows one): the same links.
    expect(toc).toHaveLength(2);
    const wide = toc.find((n) => n.classList.contains("le-toc-wide"))!;
    const tops: Record<string, number> = { "e-1": -900, "e-2": -400, "e-2-1": -300, "e-2-2": -200, "e-3": 40, "e-3-1": 500, "e-3-2": 900, "e-4": 1400, "e-5": 2000 };
    for (const h of within(article).getAllByRole("heading")) {
      if (h.id === "") continue;
      h.getBoundingClientRect = () => ({ top: tops[h.id] ?? 3000 }) as DOMRect;
      h.getClientRects = () => [{}] as unknown as DOMRectList;
    }
    fireEvent.scroll(window);
    await waitFor(() => expect(within(wide).getByRole("link", { current: "location" })).toHaveTextContent("3 Coming Up With The Solution"));
    // The parts of the step being read, and only those.
    expect(within(wide).getByRole("link", { name: "Brute force" })).toHaveAttribute("href", "#e-3-1");
    expect(within(wide).queryByRole("link", { name: "Questions about the input" })).toBeNull();
    tops["e-3-1"] = 10;
    fireEvent.scroll(window);
    await waitFor(() => expect(within(wide).getByRole("link", { current: "location" })).toHaveTextContent("Brute force"));
    // A link goes to its heading and gives it the focus.
    await userEvent.click(within(wide).getByRole("link", { name: /Testing \/ Reflection/ }));
    expect(scrolled).toContain("e-5");
    expect(document.activeElement).toBe(document.getElementById("e-5"));
    expect(window.location.hash).toBe("#e-5");
  });

  it("folds a step away and opens it again, also from its link; the approaches link to their parts", async () => {
    const article = await page();
    const fold = within(article).getByRole("button", { name: "Hide step 3" });
    expect(fold).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(fold);
    expect(within(article).getByRole("button", { name: "Show step 3" })).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("e-3-body")).not.toBeVisible();
    expect(within(article).getByText("Step 3 is folded away.")).toBeInTheDocument();
    const wide = screen.getAllByRole("navigation", { name: en(LE.toc) }).find((n) => n.classList.contains("le-toc-wide"))!;
    await userEvent.click(within(wide).getByRole("link", { name: /Coming Up With The Solution/ }));
    await waitFor(() => expect(document.getElementById("e-3-body")).toBeVisible());
    await waitFor(() => expect(scrolled).toContain("e-3"));
    const jumps = within(article).getByRole("navigation", { name: en(LE.approaches) });
    expect(within(jumps).getAllByRole("link").map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["Brute force", "#e-3-1"],
      ["Optimal", "#e-3-2"],
    ]);
    await userEvent.click(within(jumps).getByRole("link", { name: "Optimal" }));
    expect(scrolled).toContain("e-3-2");
    expect(document.activeElement).toBe(document.getElementById("e-3-2"));
  });

  it("opens at the step its address names (the workspace's list of steps)", async () => {
    at("/problems/pair-sum/editorial#e-4");
    await page();
    await waitFor(() => expect(scrolled).toEqual(["e-4"]));
    expect(document.activeElement).toBe(document.getElementById("e-4"));
  });

  it("in Hinglish: the switch in the eyebrow, the content in Hinglish with its lang, the page's words in English", async () => {
    const article = await page();
    const switcher = screen.getByRole("radiogroup", { name: "Reading language" });
    await userEvent.click(within(switcher).getByRole("radio", { name: "Hinglish" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Target sum wala pair" })).toHaveAttribute("lang", "en-IN");
    await waitFor(() => expect(within(article).getByRole("heading", { level: 2, name: "2 Samasya samjho" })).toHaveAttribute("id", "e-2"));
    expect(within(article).getByText("Seedha code par mat koodo.").closest("[data-content]")).toHaveAttribute("lang", "en-IN");
    expect(within(article).getByRole("button", { name: "Hide step 2" })).toBeInTheDocument();
    expect(screen.getByText(en(LE.toc), { selector: "p" })).toBeInTheDocument();
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    expect(await violations(document.body)).toEqual([]);
  });

  it("asks Sahayak about this editorial, which says it is coming in the paid plan", async () => {
    const article = await page();
    const ask = within(article).getByRole("button", { name: /Ask about this editorial/ });
    expect(ask).toHaveTextContent("Soon");
    await userEvent.click(ask);
    expect(await screen.findByText(/Coming soon in paid plan/)).toBeInTheDocument();
    expect(api.calls.filter((c) => c.method === "POST")).toEqual([]);
  });

  it("stays shut until the API opens it: locked, closed for a contest, or none written", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, editorial: null, editorialLocked: true, status: "attempted" } });
    renderLearn();
    expect(await screen.findByText(en(LE.locked))).toBeInTheDocument();
    expect(screen.queryByRole("article")).toBeNull();
    expect(screen.getByRole("link", { name: en(LE.back) })).toBeInTheDocument();
    expect(await violations(document.body)).toEqual([]);
    cleanup();

    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, editorial: null, editorialLocked: true, contest: { slug: "weekly-14", title: "Weekly 14", endsAt: "2026-11-08T16:00:00Z" } } });
    renderLearn();
    expect(await screen.findByText(en(LE.contest))).toBeInTheDocument();
    cleanup();

    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, editorial: null, editorialLocked: false } });
    renderLearn();
    expect(await screen.findByRole("heading", { name: en(LE.none) })).toBeInTheDocument();
  });

  it("says when the problem is not there, and offers the courses", async () => {
    at("/problems/gone/editorial");
    api.routes["GET /practice/demo/problems/gone"] = () => ({ status: 404, body: { error: "not_found", message: "No such problem" } });
    api.routes["GET /practice/demo"] = () => ({ body: { slug: "demo", title: "Demo Practice", welcome: "" } });
    renderLearn();
    expect(await screen.findByRole("heading", { name: en(LE.notFound) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LE.toCourses) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
  });

  it("a problem of a chapter still to come: its chapter's page, said to be coming soon, never the lesson published before it", async () => {
    const [first, pointers] = TRACK.modules;
    const items = pointers!.items.map((i) => (i.slug === "pair-sum" || i.slug === "three-sum" ? { ...i, chapter: "sliding-window" } : i));
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: { ...TRACK, modules: [first!, { ...pointers!, items }] } });
    const outside = await page();
    expect(await screen.findByRole("heading", { name: en(LE.lessonSoon) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LE.seeChapter) })).toHaveAttribute("href", `/practice/${SITE}/lessons/sliding-window?track=dsa-cp`);
    expect(screen.queryByRole("heading", { name: /^Lesson:/ })).toBeNull();
    expect(outside).toBeInTheDocument();
    cleanup();

    // In a course, which knows the chapter's title.
    const detail = courseDetail("dsa-cpp", null);
    api.routes["GET /practice/demo/catalog/courses/dsa-cpp"] = () => ({
      body: { ...detail, sections: detail.sections.map((s, i) => (i === 0 ? { ...s, toCome: [{ slug: "m", title: "Two pointers", chapters: [{ slug: "sliding-window", title: "Sliding window" }] }] } : s)) },
    });
    at("/problems/pair-sum/editorial?course=dsa-cpp");
    await page();
    expect(await screen.findByRole("heading", { name: `${en(LE.lessonSoon)}: Sliding window` })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: `${en(LE.seeChapter)}: Sliding window` })).toHaveAttribute("href", `/practice/${SITE}/lessons/sliding-window?track=dsa-cp&course=dsa-cpp`);
    expect(await violations(document.body)).toEqual([]);
  });

  it("leaves the rail's way on out when the problem is not in the launch track", async () => {
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ status: 404, body: { error: "not_found" } });
    await page();
    expect(screen.queryByRole("heading", { name: en(LE.practise) })).toBeNull();
    expect(screen.queryByRole("heading", { name: /^Lesson:/ })).toBeNull();
    expect(screen.getByRole("heading", { name: en(LE.remember) })).toBeInTheDocument();
  });

  it("a 10,000-word editorial on a 320 px phone: every step drawn, the bar names the step and opens the list", async () => {
    const words = (n: number, seed: string) => Array.from({ length: n }, (_, i) => `${seed}${i % 97}`).join(" ");
    const long = ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"]
      .map((title, s) =>
        [
          `## ${title}`,
          words(300, "lead"),
          ...Array.from({ length: 6 }, (_, p) => [`### Part ${s + 1}.${p + 1}`, words(300, `w${s}${p}`), p === 2 ? "```cpp\nint main() {}\n```\n\n```java\nclass Main {}\n```" : ""].join("\n\n")),
        ].join("\n\n"),
      )
      .join("\n\n");
    expect(readMinutes(long)).toBeGreaterThanOrEqual(50);
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, editorial: long } });
    window.matchMedia = vi.fn((query: string) => ({ matches: /max-width: (860|1180)px/.test(query), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    window.innerWidth = 320;
    const article = await page();
    expect(within(article).getAllByRole("heading", { level: 2 })).toHaveLength(5);
    expect(within(article).getAllByRole("heading", { level: 3 })).toHaveLength(30);
    const bar = screen.getAllByRole("navigation", { name: en(LE.toc) }).find((n) => n.classList.contains("le-toc-bar"))!;
    const open = within(bar).getByRole("button", { name: /On this page/ });
    expect(open).toHaveTextContent("1. Problem");
    expect(open).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(open);
    expect(open).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(within(bar).getByRole("link", { name: /Writing The Solution/ }));
    // Choosing closes the list and goes there.
    expect(open).toHaveAttribute("aria-expanded", "false");
    expect(scrolled).toContain("e-4");
    expect(document.activeElement).toBe(document.getElementById("e-4"));
    expect(await violations(document.body)).toEqual([]);
  });
});

describe("its address", () => {
  it("is problems/<problem>/editorial, a page in the shell under Practice", async () => {
    expect(EDITORIAL_ROUTE.exec("problems/pair-sum/editorial")?.[1]).toBe("pair-sum");
    expect(EDITORIAL_ROUTE.test("problems/pair-sum")).toBe(false);
    expect(EDITORIAL_ROUTE.test("lessons/pair-sum/editorial")).toBe(false);
    expect(screenOfRoute("problems/pair-sum/editorial")?.id).toBe("editorial");
    expect(screenOfRoute("problems/pair-sum")?.id).toBe("problems");
    expect(editorialPath("pair-sum", "?course=cpp")).toBe("problems/pair-sum/editorial?course=cpp");
    await page();
    // The shell: its side bar and crumbs.
    expect(screen.getByRole("navigation", { name: "Learn menu" })).toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: "You are here" })).getByText("Editorial")).toHaveAttribute("aria-current", "page");
  });

  it("opens in launch mode too, and the workspace's way back skips it", async () => {
    at("/course/cpp");
    renderLearn(SITE, { launch: true });
    await act(async () => {
      window.history.pushState(null, "", `/practice/${SITE}/problems/pair-sum/editorial?course=cpp`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(await screen.findByRole("article")).toBeInTheDocument();
    // Back to the problem, and its "back" goes to where the learner came from before, not the editorial.
    api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({ body: { submissions: [] } });
    await userEvent.click(screen.getByRole("link", { name: en(LE.back) }));
    expect(await screen.findByRole("tab", { name: en(LW.tabEditorial) })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/pair-sum`);
    expect(screen.getByRole("link", { name: en(LW.back) }).getAttribute("href")).not.toContain("editorial");
  });
});
