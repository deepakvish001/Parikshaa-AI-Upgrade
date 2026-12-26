import { onlineManager } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import { useRef } from "react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lesson } from "../practice/client.ts";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { DSA, fakeApi, inTextLang, renderLearn, SESSION, SITE, visualDoc, visualOf, type FakeApi } from "./fake-api.tsx";
import { ideaProblems, interviewLead, LL, rightOptions, safeVideo, SAVED_LESSONS, savedLessons, useSections } from "./LearnLesson.tsx";
import { LT } from "./lesson-tree.tsx";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { setReadingOn, TEXT_KEY } from "./text-lang.ts";
import { PREFERENCES } from "./fixtures-account.ts";
import { goTo, TOC } from "./toc.tsx";
import { fill } from "./text.ts";

/**
 * Learn's lesson reader (tracker rows 140 + 142v, K2-4 + STAGING-FINISH 2E)
 * against a fake of the practice site's API: the lesson's Markdown as elements
 * (never HTML) on the mock's paper, a video link only for http(s), done with
 * its coins, the quick check one question at a time with the right answers and
 * explanations, the learner's note written, where it sits in its sheet, the
 * rail's interview angle and the problems that use the idea, the bookmark, the
 * reading language; locked, signed out, missing, failed and offline; axe
 * finding nothing.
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
/** The row over the paper: the way back, the place, the bookmark. */
const top = () => document.querySelector<HTMLElement>(".ll-top")!;
const acts = () => document.querySelector<HTMLElement>(".ll-acts")!;
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const mcq = (stem: string, options: string[], multiple = false) => ({ id: "q", stem, maxScore: 1, translations: {}, images: [], passage: null, kind: "mcq", options, multiple, negativeMarks: 0 }) as unknown as Lesson["quiz"][number]["question"];

const LESSON: Lesson = {
  slug: "binary-search",
  title: "Searching a sorted array",
  body: "Halve the range at **every** step.\n\n```cpp\nint mid = lo + (hi - lo) / 2;\n```\n\n<img src=x onerror=alert(1)>",
  videoUrl: "https://video.example.com/binary-search",
  estMinutes: 20,
  done: false,
  locked: false,
  quiz: [
    { slug: "pair-sum", title: "Pair with target sum", question: mcq("Which pointer moves when the sum is too small?", ["Left", "Right"]) },
    { slug: "count", title: "Comparisons", question: { ...mcq("How many comparisons on 1,024 items, at most?", []), kind: "numeric" } as unknown as Lesson["quiz"][number]["question"] },
  ],
};

let api: FakeApi;
let saved: string;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  saved = "";
  api = fakeApi();
  api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: LESSON });
  api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: DSA });
  api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [{ slug: "dsa", title: DSA.title, description: "", modules: 3, items: 5, done: 2 }] } });
  api.routes["GET /practice/demo/plan"] = () => ({ body: { plan: null } });
  api.routes["POST /practice/demo/lessons/binary-search/done"] = () => ({ body: { coins: 5, reasons: ["lesson"] } });
  // Each question is checked on its own: the answer is the one asked about.
  const OUTCOMES: Record<string, { slug: string; right: boolean; answer: string; explanation: string }> = {
    "pair-sum": { slug: "pair-sum", right: false, answer: "Right", explanation: "Move the **left** one up." },
    count: { slug: "count", right: true, answer: "11", explanation: "" },
  };
  api.routes["POST /practice/demo/lessons/binary-search/quiz"] = () => {
    const asked = (api.calls.at(-1)?.body as { questions: string[] }).questions[0]!;
    const outcome = OUTCOMES[asked]!;
    return { body: { score: outcome.right ? 1 : 0, total: 1, revise: outcome.right ? 0 : 1, results: [outcome] } };
  };
  api.routes["GET /practice/demo/notes/lesson/binary-search"] = () => ({ body: { kind: "lesson", ref: "binary-search", title: LESSON.title, body: saved, updatedAt: null } });
  api.routes["PUT /practice/demo/notes/lesson/binary-search"] = () => {
    saved = "Mid without **overflow**.";
    return { body: { kind: "lesson", ref: "binary-search", title: LESSON.title, body: saved, updatedAt: "2026-10-27T10:00:00Z" } };
  };
});
afterEach(() => {
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

describe("the lesson reader", () => {
  it("reads the lesson as elements, in its sheet, with the video outside, and marks it done with its coins", async () => {
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toBeInTheDocument();
    const article = screen.getByRole("article", { name: LESSON.title });
    expect(within(article).getByText("every", { selector: "strong" })).toBeInTheDocument();
    expect(article.querySelector("pre")).toHaveTextContent("int mid");
    // The tag is text, not an image.
    expect(article.querySelector("img")).toBeNull();
    expect(article).toHaveTextContent("<img src=x onerror=alert(1)>");
    const video = screen.getByRole("link", { name: /Watch the video/ });
    expect(video).toHaveAttribute("href", "https://video.example.com/binary-search");
    expect(video).toHaveAttribute("rel", "noopener noreferrer");
    // Its place: module 2, item 1 of 2; the module beside it; before and after.
    expect(await screen.findByText("Module 2 · item 1 of 2")).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: en(LT.label) });
    expect(within(toc).getByRole("link", { current: "page" })).toHaveTextContent(LESSON.title);
    expect(screen.getByRole("link", { name: "Before: Sort colours" })).toHaveAttribute("href", `/practice/${SITE}/problems/sort-colours`);
    expect(screen.getByRole("link", { name: /Next: Pair with target sum/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    expect(screen.getByRole("link", { name: /DSA for placements/ })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa`);
    // The breadcrumb names it a lesson, under Seekho.
    expect(screen.getByRole("navigation", { name: "You are here" })).toHaveTextContent("Lesson");
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: en(LL.done) }));
    expect(await screen.findByText("Lesson done. +5 coins.")).toBeInTheDocument();
    expect(screen.getByText(en(LL.doneAlready))).toBeInTheDocument();
  });

  it("asks the quick check one question at a time: each checked on its own, its answer and explanation, then the score", async () => {
    at("/lessons/binary-search");
    const { container } = renderLearn();
    const quiz = await screen.findByRole("region", { name: en(LL.quiz) });
    expect(within(quiz).getByText("1 / 2")).toBeInTheDocument();
    const first = within(quiz).getByRole("group", { name: "Question 1 of 2" });
    const check = within(quiz).getByRole("button", { name: en(LL.check) });
    expect(check).toBeDisabled();
    expect(within(quiz).getByText(en(LL.answerFirst))).toBeInTheDocument();
    await userEvent.click(within(first).getByRole("radio", { name: "Left" }));
    expect(check).toBeEnabled();
    await userEvent.click(check);
    // The verdict, the right option marked, the explanation as Markdown; focus on the verdict.
    const verdict = await within(quiz).findByText("Not quite. The answer: Right");
    expect(verdict.closest(".ll-verdict")).toHaveFocus();
    expect(within(quiz).getByText("left", { selector: "strong" })).toBeInTheDocument();
    expect(within(quiz).getByRole("radio", { name: "Left" })).toBeDisabled();
    expect(within(quiz).getByText("Right", { selector: "span" }).closest("label")).toHaveClass("ll-right");
    expect(within(quiz).getByText("Left", { selector: "span" }).closest("label")).toHaveClass("ll-wrong");
    expect(await violations(container)).toEqual([]);

    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.nextQ) }));
    expect(within(quiz).getByText("2 / 2")).toBeInTheDocument();
    expect(within(quiz).getByRole("group", { name: "Question 2 of 2" })).toBeInTheDocument();
    expect(within(quiz).getByText("How many comparisons on 1,024 items, at most?").closest(".ll-stem")).toHaveFocus();
    await userEvent.type(within(quiz).getByRole("textbox", { name: en(LL.yourAnswer) }), "11");
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.check) }));
    expect(await within(quiz).findByText(en(LL.right))).toBeInTheDocument();
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.seeScore) }));
    const score = within(quiz).getByRole("status");
    expect(score).toHaveTextContent("1 of 2 right");
    expect(score).toHaveTextContent("1 to revise today");
    expect(score).toHaveFocus();
    const sent = vi.mocked(fetch).mock.calls.filter(([url]) => String(url).endsWith("/quiz")).map(([, init]) => init?.body);
    // The reading language goes along, so the explanation comes in it.
    expect(sent).toEqual([JSON.stringify({ answers: { "pair-sum": "0" }, questions: ["pair-sum"], textLang: "en" }), JSON.stringify({ answers: { count: "11" }, questions: ["count"], textLang: "en" })]);
    expect(await violations(container)).toEqual([]);

    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.again) }));
    expect(within(quiz).getByText("1 / 2")).toBeInTheDocument();
    expect(within(quiz).getByRole("radio", { name: "Left" })).not.toBeChecked();
  });

  it("writes the learner's note on the lesson and shows it as Markdown", async () => {
    at("/lessons/binary-search");
    renderLearn();
    const note = await screen.findByRole("region", { name: en(LL.note) });
    expect(await within(note).findByText(en(LL.noteNone))).toBeInTheDocument();
    await userEvent.click(within(note).getByRole("button", { name: en(LL.write) }));
    const box = within(note).getByRole("textbox", { name: en(LL.noteText) });
    expect(box).toHaveFocus();
    await userEvent.type(box, "Mid without **overflow**.");
    await userEvent.click(within(note).getByRole("button", { name: en(LL.save) }));
    expect(await within(note).findByText("overflow", { selector: "strong" })).toBeInTheDocument();
    expect(screen.getByText(en(LL.saved))).toBeInTheDocument();
  });

  it("locked behind Plus: no body, no quiz, a way to Plus; signed out: the lesson, and sign in for the rest", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, body: "", locked: true, quiz: [] } });
    at("/lessons/binary-search");
    const first = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(LL.lockedTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LL.seePlus) })).toHaveAttribute("href", `/practice/${SITE}/plus?learn_v2=0`);
    expect(screen.queryByRole("region", { name: en(LL.quiz) })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Watch the video/ })).not.toBeInTheDocument();
    expect(await violations(first.container)).toEqual([]);
    first.unmount();

    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: LESSON });
    localStorage.removeItem(SESSION);
    at("/lessons/binary-search");
    const second = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toBeInTheDocument();
    expect(screen.getByText(en(LL.signIn))).toBeInTheDocument();
    expect(within(screen.getByRole("main")).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=lessons%2Fbinary-search`);
    expect(screen.queryByRole("region", { name: en(LL.quiz) })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: en(LL.done) })).not.toBeInTheDocument();
    // The site's only track places it, signed out too.
    expect(await screen.findByText("Module 2 · item 1 of 2")).toBeInTheDocument();
    expect(await violations(second.container)).toEqual([]);
  });

  it("says when there is no such lesson, when it failed, and while offline", async () => {
    at("/lessons/gone");
    const first = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(LL.notFoundTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LL.toSheet) })).toHaveAttribute("href", `/practice/${SITE}/sheet`);
    first.unmount();

    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ status: 500, body: { error: "internal", message: "boom" } });
    at("/lessons/binary-search");
    const second = renderLearn();
    expect(await screen.findByRole("button", { name: /Try again/ })).toBeInTheDocument();
    expect(await violations(second.container)).toEqual([]);
    second.unmount();

    act(() => onlineManager.setOnline(false));
    at("/lessons/binary-search");
    renderLearn();
    await waitFor(() => expect(screen.getByText("This shows once the network is back.")).toBeInTheDocument());
  });

  it("draws its dry run in its section, read with its markers (embeds=1), and its quiz's pictures (P25a, P25b)", async () => {
    const doc = DRY_RUN_FIXTURES.pair;
    const run = visualOf("halving", doc);
    // As the lesson view lists them (prep.ts): the lesson's pictures beside it, each quiz question's with it, under the
    // question's own keys; a lesson picture may share a key with one of the quiz's and is never drawn in its place.
    const own = { key: "range", url: `/api/learn-media/s/${"d".repeat(64)}.webp?e=1&u=l1&s=y`, width: 400, height: 200, small: null, alt: "The lesson's own range", caption: null };
    const graph = { key: "range", url: `/api/learn-media/s/${"c".repeat(64)}.webp?e=1&u=l1&s=x`, width: 400, height: 200, small: null, alt: "A range halved", caption: null };
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({
      body: {
        ...LESSON,
        body: "## Halving\n\nWatch it.\n\n[[visual:halving]]\n\nThat is all.",
        visuals: [run],
        media: [own],
        quiz: [{ slug: "pair-sum", title: "Pair", question: mcq("Which picture shows the range?\n\n[[img:range]]", ["[[img:range]]", "None"]), media: [graph] }],
      },
    });
    api.routes["GET /practice/demo/lessons/binary-search/visuals/halving"] = visualDoc(run, doc);
    at("/lessons/binary-search");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(api.calls.find((c) => c.path === "/practice/demo/lessons/binary-search")).toBeDefined();
    const dry = await within(article).findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 });
    expect(dry).toBeInTheDocument();
    expect(article).toHaveTextContent("That is all.");
    expect(article.textContent).not.toContain("[[");
    expect(api.calls.filter((c) => c.path.includes("/visuals/")).map((c) => c.path)).toEqual(["/practice/demo/lessons/binary-search/visuals/halving"]);
    // The quiz: the stem's picture, and an option that is a picture, named by its alt.
    const quiz = screen.getByRole("region", { name: en(LL.quiz) });
    expect(within(quiz).getByRole("radio", { name: "A range halved" })).toBeInTheDocument();
    const stem = await within(quiz).findByRole("button", { name: /Enlarge picture/ });
    expect(within(stem).getByRole("img", { name: "A range halved" })).toHaveAttribute("src", graph.url);
    expect(within(quiz).queryByRole("img", { name: own.alt })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("draws a quiz question's figures under its stem (images[], no marker): its own listed one as a picture, one not listed as its alt", async () => {
    const [mine, hidden] = ["d", "e"].map((c) => c.repeat(64));
    // As the lesson view lists a quiz question's figure: with the question, its use `stem-1`, signed.
    const figure = { key: "stem-1", url: `/api/learn-media/s/${mine}.webp?e=1&u=l1&s=y`, width: 400, height: 200, small: null, alt: "Bars of heights 3, 1, 2", caption: null };
    const question = { ...mcq("Which bar is tallest?", ["The first", "The second"]), images: [{ media: mine, alt: "Bars of heights 3, 1, 2" }, { media: hidden, alt: "The same bars, sorted" }] } as unknown as Lesson["quiz"][number]["question"];
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({
      body: { ...LESSON, media: [], quiz: [{ slug: "bars", title: "Bars", question, media: [figure] }] },
    });
    at("/lessons/binary-search");
    const { container } = renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const quiz = screen.getByRole("region", { name: en(LL.quiz) });
    const enlarge = await within(quiz).findByRole("button", { name: /Enlarge picture/ });
    expect(within(enlarge).getByRole("img", { name: figure.alt })).toHaveAttribute("src", figure.url);
    const alt = within(quiz).getByRole("figure", { name: "Picture" });
    expect(alt).toHaveTextContent("The same bars, sorted");
    expect(alt.closest(".ll-stem")).not.toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("asks for the lesson with its markers kept (embeds=1) in the reading language", async () => {
    at("/lessons/binary-search");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const asked = (vi.mocked(fetch).mock.calls.map(([input]) => String(input)) as string[]).filter((u) => u.includes("/lessons/binary-search?"));
    expect(asked).toEqual([`/api/practice/demo/lessons/binary-search?textLang=en&embeds=1`]);
  });

  // Lane 3D's "Run" (CodeRun.tsx) beside the lesson's code, wired here: for a whole program, as publishing writes a
  // lesson's (its caption, the input it reads, its output), not for a fragment in the text.
  it("puts a Run beside the lesson's whole programs (lane 3D), not its fragments, the text drawn plain till it comes", async () => {
    const program = '#include <iostream>\nint main() { int n; std::cin >> n; std::cout << n * 2 << "\\n"; }';
    const body = `${LESSON.body}\n\n\`\`\`cpp\n${program}\n\`\`\`\n\n*Doubles a number.*\n\nInput:\n\n\`\`\`text\n21\n\`\`\`\n\nOutput:\n\n\`\`\`text\n42\n\`\`\``;
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, body } });
    at("/lessons/binary-search");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(await within(article).findAllByRole("button", { name: /Run this C\+\+ code/ })).toHaveLength(1);
    expect(article.querySelector("pre")).toHaveTextContent("int mid");
    expect(article).toHaveTextContent("int main()");
  });

  it("opens only http(s) videos", () => {
    expect(safeVideo("javascript:alert(1)")).toBeNull();
    expect(safeVideo("data:text/html,hi")).toBeNull();
    expect(safeVideo("not a url")).toBeNull();
    expect(safeVideo("http://example.com/v")).toBe("http://example.com/v");
  });

  it("marks a choice of numbers by the right option's words, as the quiz route says them, not by places", async () => {
    // The route answers in the option's words (`prep.ts`: options[correctIndex]); "11" is the option 11, not the twelfth.
    const NUMBERS: Lesson = { ...LESSON, quiz: [{ slug: "levels", title: "Levels", question: mcq("How many levels for 2,048 items?", ["10", "11", "512"]) }] };
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: NUMBERS });
    let picked = "";
    api.routes["POST /practice/demo/lessons/binary-search/quiz"] = () => {
      picked = (api.calls.at(-1)?.body as { answers: Record<string, string> }).answers["levels"]!;
      const right = picked === "1";
      return { body: { score: right ? 1 : 0, total: 1, revise: right ? 0 : 1, results: [{ slug: "levels", right, answer: "11", explanation: "" }] } };
    };
    at("/lessons/binary-search");
    renderLearn();
    const quiz = await screen.findByRole("region", { name: en(LL.quiz) });
    const option = (name: string) => within(quiz).getByText(name, { selector: "span" }).closest("label");
    await userEvent.click(within(quiz).getByRole("radio", { name: "11" }));
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.check) }));
    expect(await within(quiz).findByText(en(LL.right))).toBeInTheDocument();
    expect(picked).toBe("1");
    expect(option("11")).toHaveClass("ll-right");
    expect(option("11")).not.toHaveClass("ll-wrong");
    expect(option("10")).not.toHaveClass("ll-right");
    expect(option("512")).not.toHaveClass("ll-right");

    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.seeScore) }));
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.again) }));
    await userEvent.click(within(quiz).getByRole("radio", { name: "10" }));
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.check) }));
    expect(await within(quiz).findByText("Not quite. The answer: 11")).toBeInTheDocument();
    expect(option("11")).toHaveClass("ll-right");
    expect(option("10")).toHaveClass("ll-wrong");
  });
});

describe("a lesson read in a course (?course=)", () => {
  const block = (lang: string, src: string, caption: string) => `\`\`\`${lang}\n${src}\n\`\`\`\n\n*${caption}*`;
  const HELLO: Lesson = {
    ...LESSON,
    slug: "hello-world-in-studio",
    title: "Hello world in the Studio",
    videoUrl: null,
    quiz: [],
    body: [
      "## The shape of a C++ program",
      block("cpp", "int main() {}", "The C++ shape."),
      "## The shape of a Java program",
      block("java", "public class Main {}", "The Java shape."),
      "## Worked examples (C++ and Java)",
      block("cpp", 'cout << "Namaste";', "Example 1 in C++."),
      block("java", 'System.out.print("Namaste");', "Example 1 in Java."),
      "",
    ].join("\n\n"),
  };
  const LADDER: Lesson = { ...HELLO, slug: "ladder-800", title: "Ladder 800", body: "Solve ten problems at 800." };
  const item = (kind: "lesson" | "problem", slug: string, title: string, languages: readonly string[] = []) => ({ kind, slug, title, difficulty: kind === "lesson" ? null : ("easy" as const), estMinutes: 10, status: null, locked: false, languages });
  /** The launch track: S0's Hello chapter with a hands-on task in each language, S3's last chapter, and S4's first. */
  const LAUNCH = {
    slug: "dsa-cp",
    title: "DSA + competitive programming",
    description: "",
    items: 8,
    done: 0,
    modules: [
      {
        title: "First program and first mistakes",
        done: 0,
        items: [
          item("lesson", "hello-world-in-studio", "Hello world in the Studio"),
          item("problem", "hello-braces-cpp", "Hello with braces (C++)", ["cpp"]),
          item("problem", "hello-braces-java", "Hello with braces (Java)", ["java"]),
          item("problem", "hello-name", "Say hello to a name", ["python", "cpp", "java"]),
        ],
      },
      { title: "Your first contest", done: 0, items: [item("lesson", "ladder-800", "Ladder 800")] },
      { title: "Prefix sums", done: 0, items: [item("lesson", "prefix-sums", "Prefix sums"), item("problem", "range-totals", "Range totals", ["cpp", "java"])] },
    ],
  };
  const titles = (nav: HTMLElement) => within(nav).getAllByRole("link").map((l) => l.querySelector("[data-content]")?.textContent);
  beforeEach(() => {
    api.routes["GET /practice/demo/lessons/hello-world-in-studio"] = () => ({ body: HELLO });
    api.routes["GET /practice/demo/lessons/ladder-800"] = () => ({ body: LADDER });
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: LAUNCH });
    api.routes["GET /practice/demo/notes/lesson/hello-world-in-studio"] = () => ({ body: { kind: "lesson", ref: HELLO.slug, title: HELLO.title, body: "", updatedAt: null } });
    api.routes["GET /practice/demo/notes/lesson/ladder-800"] = () => ({ body: { kind: "lesson", ref: LADDER.slug, title: LADDER.title, body: "", updatedAt: null } });
  });

  it("in C++: only C++'s code and sections, the course's own contents, and the way back to the course", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(article.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(article.querySelector('pre[data-language="java"]')).toBeNull();
    expect(within(article).queryByText("Example 1 in Java.")).not.toBeInTheDocument();
    expect(within(article).getByText("Example 1 in C++.")).toBeInTheDocument();
    expect(within(article).queryByRole("heading", { name: "The shape of a Java program" })).not.toBeInTheDocument();
    expect(within(article).getByRole("heading", { name: "The shape of a C++ program" })).toBeInTheDocument();
    expect(await within(top()).findByRole("link", { name: "C++ from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    // Its module as the course holds it: no Java hands-on; the neighbours keep the course.
    expect(await screen.findByText("Module 1 · item 1 of 3")).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: en(LT.label) });
    expect(titles(toc)).toEqual(["Hello world in the Studio", "Hello with braces (C++)", "Say hello to a name"]);
    expect(within(toc).getByRole("link", { name: /Hello with braces \(C\+\+\)/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
    expect(screen.getByRole("link", { name: /Next: Hello with braces \(C\+\+\)/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
    expect(await violations(container)).toEqual([]);
  });

  it("a problem opened from it goes back to it in its sheet and course, the staff flags left behind", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp&learn_full=1&learn_v2=1");
    renderLearn(SITE, { launch: true });
    await screen.findByRole("article", { name: HELLO.title });
    await userEvent.click(await screen.findByRole("link", { name: /Next: Hello with braces \(C\+\+\)/ }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
    expect(await screen.findByRole("link", { name: "Back" })).toHaveAttribute("href", `/practice/${SITE}/lessons/hello-world-in-studio?track=dsa-cp&course=cpp`);
  });

  it("in Java: the mirror", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    renderLearn(SITE, { launch: true });
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(article.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(article.querySelector('pre[data-language="cpp"]')).toBeNull();
    expect(within(article).queryByText("Example 1 in C++.")).not.toBeInTheDocument();
    expect(within(article).queryByRole("heading", { name: "The shape of a C++ program" })).not.toBeInTheDocument();
    expect(await within(top()).findByRole("link", { name: "Java from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/java`);
    const toc = await screen.findByRole("navigation", { name: en(LT.label) });
    expect(titles(toc)).toEqual(["Hello world in the Studio", "Hello with braces (Java)", "Say hello to a name"]);
  });

  it("with no course: both languages, the whole module; in launch mode the way back is the Courses page", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    renderLearn(SITE, { launch: true });
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(article.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(article.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(await within(top()).findByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(await screen.findByText("Module 1 · item 1 of 4")).toBeInTheDocument();
  });

  it("with no course: starts in the learner's own code language, says so, and shows every language when asked", async () => {
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { ...PREFERENCES, preferences: { ...PREFERENCES.preferences, codeLang: "java" } } });
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(await within(article).findByText("Code in Java, your language.")).toBeInTheDocument();
    expect(article.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(article.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(0);
    expect(await violations(container)).toEqual([]);
    const every = within(article).getByRole("button", { name: "Show every language" });
    expect(every).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(every);
    expect(every).toHaveAttribute("aria-pressed", "true");
    expect(article.querySelectorAll("pre[data-language]")).toHaveLength(4);
  });

  it("with no course and no code in the learner's language: the languages the lesson has, and nothing to switch", async () => {
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { ...PREFERENCES, preferences: { ...PREFERENCES.preferences, codeLang: "java" } } });
    at("/lessons/binary-search");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(article.querySelector('pre[data-language="cpp"]')).toHaveTextContent("int mid");
    expect(screen.queryByRole("button", { name: "Show every language" })).not.toBeInTheDocument();
  });

  it("in a C++ course, C++ whatever the learner chose for themselves", async () => {
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { ...PREFERENCES, preferences: { ...PREFERENCES.preferences, codeLang: "java" } } });
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp");
    renderLearn();
    const article = await screen.findByRole("article", { name: HELLO.title });
    await waitFor(() => expect(article.querySelectorAll('pre[data-language="java"]')).toHaveLength(0));
    expect(article.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(screen.queryByRole("button", { name: "Show every language" })).not.toBeInTheDocument();
  });

  it("stops at the course's last stage: no next item from a stage after it, which the whole track has", async () => {
    at("/lessons/ladder-800?track=dsa-cp&course=cpp");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByText("Module 2 · item 1 of 1")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Before: Say hello to a name/ })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-name?course=cpp`);
    expect(screen.queryByRole("link", { name: /Next:/ })).not.toBeInTheDocument();
    first.unmount();

    at("/lessons/ladder-800?track=dsa-cp&course=track-cpp");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: /Next: Prefix sums/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/prefix-sums?track=dsa-cp&course=track-cpp`);
  });

  it("asks only the quiz questions of the course's language, checks only those, and asks every one with no course", async () => {
    const QUIZZED: Lesson = {
      ...HELLO,
      quiz: [
        { slug: "hello-q1", title: "Q1", question: mcq("What does a program do first?", ["Runs main", "Prints"]) },
        { slug: "hello-q2", title: "Q2", question: mcq('Java: `System.out.print("A"); System.out.println("B");` What is the output?', ["AB", "A B"]) },
        { slug: "hello-q3", title: "Q3", question: mcq('What does `cout << "A" << "\\n" << "B";` print?', ["AB", "A and B on two lines"]) },
        { slug: "hello-q4", title: "Q4", question: mcq("Why is the count a long long in C++ or a long in Java?", ["It can pass 2^31", "Speed"]) },
      ],
    };
    api.routes["GET /practice/demo/lessons/hello-world-in-studio"] = () => ({ body: QUIZZED });
    api.routes["POST /practice/demo/lessons/hello-world-in-studio/quiz"] = () => {
      const asked = (api.calls.at(-1)?.body as { questions: string[] }).questions[0]!;
      // As the route says it: the right option's words (the first option here).
      const first = QUIZZED.quiz.find((x) => x.slug === asked)!.question;
      return { body: { score: 1, total: 1, revise: 0, results: [{ slug: asked, right: true, answer: first.kind === "mcq" ? first.options[0]! : "", explanation: "" }] } };
    };
    /** Walks the quiz: the stems asked, each answered with its first option and checked, and the questions sent. */
    const walk = async () => {
      const quiz = await screen.findByRole("region", { name: en(LL.quiz) });
      const stems: string[] = [];
      for (;;) {
        const group = within(quiz).getByRole("group");
        stems.push(group.textContent ?? "");
        await userEvent.click(within(group).getAllByRole("radio")[0]!);
        await userEvent.click(within(quiz).getByRole("button", { name: en(LL.check) }));
        const next = await within(quiz).findByRole("button", { name: new RegExp(`^(${en(LL.nextQ)}|${en(LL.seeScore)})$`) });
        if (next.textContent === en(LL.seeScore)) break;
        await userEvent.click(next);
      }
      const sent = vi.mocked(fetch).mock.calls.filter(([url]) => String(url).endsWith("/quiz")).map(([, init]) => JSON.parse(String(init?.body)) as { questions: string[] });
      vi.mocked(fetch).mockClear();
      return { quiz, stems, asked: sent.map((b) => b.questions) };
    };
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp");
    const first = renderLearn(SITE, { launch: true });
    const cpp = await walk();
    // The question about Java alone is not asked in C++; one naming both, or neither, is: each checked on its own.
    expect(cpp.stems).toHaveLength(3);
    expect(cpp.stems.some((s) => s.includes("System.out"))).toBe(false);
    expect(within(cpp.quiz).getByText("3 / 3")).toBeInTheDocument();
    expect(cpp.asked).toEqual([["hello-q1"], ["hello-q3"], ["hello-q4"]]);
    first.unmount();

    // In Java, the mirror: the cout question is not asked.
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    const second = renderLearn(SITE, { launch: true });
    expect((await walk()).stems.map((s) => s.includes("cout"))).toEqual([false, false, false]);
    second.unmount();

    // With no course, every question.
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    renderLearn(SITE, { launch: true });
    expect((await walk()).stems).toHaveLength(4);
  });

  it("signed out in a course: signing in comes back to the lesson in its sheet and its course", async () => {
    localStorage.removeItem(SESSION);
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    renderLearn(SITE, { launch: true });
    expect(await within(await screen.findByRole("article")).findByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/hello-world-in-studio?track=dsa-cp&course=java")}`);
  });

  it("opened from a sheet's Focus mode (`?seq=`): \"Back to list\" goes to the sheet, and signing in keeps it", async () => {
    localStorage.removeItem(SESSION);
    at("/lessons/hello-world-in-studio?track=dsa-cp&seq=dsa-sheet");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: en(LL.backToList) })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa-sheet`);
    expect(await within(await screen.findByRole("article")).findByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/hello-world-in-studio?track=dsa-cp&seq=dsa-sheet")}`);
  });

  it("a missing lesson in launch mode offers the courses", async () => {
    at("/lessons/gone?course=cpp");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: en(LL.toCourses) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
  });
});

describe("the lesson as the mock lays it out (STAGING-FINISH 2E)", () => {
  const ANGLE = "Usually asked as: **how** would you find `mid` without overflow? Answer with `lo + (hi - lo) / 2`.";
  const RICH: Lesson = {
    ...LESSON,
    body: [
      "## Why halve",
      "Each step throws away half of what is left.",
      "> [!STEPS]\n> 1. **Sorted**: the array is in order.\n> 2. **Range**: keep lo and hi.",
      "## Questions and answers",
      `> [!INTERVIEW]\n> ${ANGLE}\n>\n> **Q:** Why not (lo + hi) / 2?\n>\n> **A:** It can overflow.`,
      "> [!SUMMARY]\n> Halve, and keep lo and hi honest.",
      "",
    ].join("\n\n"),
  };
  const HG: Partial<Lesson> = { title: "Sorted array me dhoondhna", body: "## Aadha kyun\n\nHar kadam par bacha hua aadha phenko.\n" };

  it("draws the paper: progress bar, sections as h2, the lead, the steps and callouts, and the rail's interview angle and problems", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: RICH });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(article).toHaveClass("ll-paper");
    expect(container.querySelector(".ll-prog[aria-hidden='true'] i")).not.toBeNull();
    expect(within(article).getByRole("heading", { level: 2, name: "Why halve" })).toBeInTheDocument();
    expect(article.querySelector(".ll-body > .markdown > h2:first-child + p")).toHaveTextContent("Each step throws away half");
    const steps = within(article).getAllByRole("list").find((l) => l.classList.contains("md-steps"))!;
    expect(within(steps).getAllByRole("listitem")).toHaveLength(2);
    expect(within(article).getByText("Cheat sheet")).toBeInTheDocument();
    expect(within(article).getAllByRole("note").map((n) => n.className)).toEqual(["md-callout md-interview", "md-callout md-summary"]);

    // The rail: the interview angle (its callout's lead, no bold marks), and a way to it.
    const angle = await screen.findByRole("region", { name: en(LL.interview) });
    expect(angle).toHaveTextContent("Usually asked as: how would you find mid without overflow?");
    expect(within(angle).getByText("lo + (hi - lo) / 2", { selector: "code" })).toBeInTheDocument();
    await userEvent.click(within(angle).getByRole("button", { name: en(LL.interviewGo) }));
    expect(article.querySelector(".md-interview")).toHaveFocus();
    // The problems after the lesson in its module, up to the next lesson; the first not done to practise.
    expect(await screen.findByText(en(LL.ideaOne))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Practise: Pair with target sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    expect(await violations(container)).toEqual([]);
  });

  it("keeps a bookmark on this device, said on the button and in a notice", async () => {
    at("/lessons/binary-search");
    renderLearn();
    const save = await screen.findByRole("button", { name: en(LL.bookmark) });
    expect(save).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(save);
    expect(save).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(en(LL.bookmarked))).toBeInTheDocument();
    expect(savedLessons()).toEqual([{ slug: "binary-search", title: LESSON.title }]);
    await userEvent.click(save);
    expect(save).toHaveAttribute("aria-pressed", "false");
    expect(savedLessons()).toEqual([]);
    // Something else in its place reads as none.
    localStorage.setItem(SAVED_LESSONS, "{not json");
    expect(savedLessons()).toEqual([]);
    localStorage.setItem(SAVED_LESSONS, JSON.stringify([{ slug: 1 }, { slug: "a", title: "A" }]));
    expect(savedLessons()).toEqual([{ slug: "a", title: "A" }]);
  });

  it("reads in Hinglish once chosen: the switch in the eyebrow, lang on the content only, the quiz checked in it", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON, HG) });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search");
    const { container } = renderLearn();
    const title = await screen.findByRole("heading", { level: 1, name: "Sorted array me dhoondhna" });
    expect(title).toHaveAttribute("lang", "en-IN");
    expect(title).toHaveAttribute("data-content");
    expect(container.querySelector(".ll-body")).toHaveAttribute("lang", "en-IN");
    expect(screen.getByRole("heading", { level: 2, name: "Aadha kyun" })).toBeInTheDocument();
    const head = container.querySelector(".ll-head")!;
    expect(within(head as HTMLElement).getByRole("radio", { name: "Hinglish" })).toBeChecked();
    // Learn's own words stay outside the content's lang.
    expect(screen.getByText(fill(en(LL.minutes), { n: 20 })).closest("[lang]")?.getAttribute("lang")).not.toBe("en-IN");
    const quiz = screen.getByRole("region", { name: en(LL.quiz) });
    await userEvent.click(within(quiz).getByRole("radio", { name: "Left" }));
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.check) }));
    await within(quiz).findByText("Not quite. The answer: Right");
    const sent = vi.mocked(fetch).mock.calls.find(([url]) => String(url).endsWith("/quiz"))?.[1]?.body;
    expect(JSON.parse(String(sent))).toEqual({ answers: { "pair-sum": "0" }, questions: ["pair-sum"], textLang: "hi-Latn" });
    expect(await violations(container)).toEqual([]);

    // Back to English from the switch: the page follows.
    await userEvent.click(within(head as HTMLElement).getByRole("radio", { name: "English" }));
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toHaveAttribute("lang", "en");
  });

  it("a lesson in one language shows its language, no switch", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON) });
    at("/lessons/binary-search");
    const { container } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: LESSON.title });
    const head = container.querySelector(".ll-head") as HTMLElement;
    expect(within(head).queryByRole("radio")).not.toBeInTheDocument();
    expect(within(head).getByText("English")).toBeInTheDocument();
  });

  it("finds the interview angle's lead, the problems that use the idea and the right options", () => {
    expect(interviewLead("## A\n\nNo callout here.")).toBeNull();
    expect(interviewLead("> [!INTERVIEW] Said on its line.\n> And the next.\n>\n> Not this.")).toBe("Said on its line. And the next.");
    expect(interviewLead("> [!interview]\n>\n> - a list first\n>\n> The lead after it.")).toBe("The lead after it.");
    expect(interviewLead("> [!INTERVIEW]\n> - only a list")).toBeNull();
    const long = interviewLead(`> [!INTERVIEW]\n> ${"word ".repeat(80)}\`code that runs past the cut\` end`)!;
    expect(long.length).toBeLessThanOrEqual(281);
    expect(long.endsWith("…")).toBe(true);
    expect((long.match(/`/g) ?? []).length % 2).toBe(0);

    const item = (kind: "lesson" | "problem", slug: string) => ({ kind, slug, title: slug, difficulty: null, estMinutes: 5, status: null, locked: false });
    const items = [item("problem", "p0"), item("lesson", "a"), item("problem", "p1"), item("problem", "p2"), item("lesson", "b"), item("problem", "p3")];
    expect(ideaProblems(items, "a").map((x) => x.slug)).toEqual(["p1", "p2"]);
    expect(ideaProblems(items, "b").map((x) => x.slug)).toEqual(["p3"]);
    expect(ideaProblems(items, "gone")).toEqual([]);
    // A module with only its first chapter's lesson published: the other chapters' problems are not this lesson's.
    const some = [item("lesson", "trees"), item("problem", "own"), { ...item("problem", "heap"), chapter: "heap-internals" }, { ...item("problem", "lca"), chapter: "lca" }];
    expect(ideaProblems(some, "trees").map((x) => x.slug)).toEqual(["own"]);

    // The route names right options by their words, joined by ", "; an option may hold ", " itself.
    const q = mcq("Pick", ["A", "B, too", "C"], true);
    expect([...rightOptions(q, "B, too")]).toEqual([1]);
    expect([...rightOptions(q, "A, C")]).toEqual([0, 2]);
    expect([...rightOptions(q, "B, too, C")]).toEqual([1, 2]);
    expect([...rightOptions(q, "0,2")]).toEqual([]);
    expect([...rightOptions(q, "")]).toEqual([]);
    expect([...rightOptions({ ...q, kind: "numeric" } as unknown as typeof q, "3")]).toEqual([]);
    // Options that are numbers are words too, never places.
    expect([...rightOptions(mcq("Spaces?", ["4", "3", "5", "0"]), "3")]).toEqual([1]);
    expect([...rightOptions(mcq("Last?", ["4", "5", "8", "9"]), "9")]).toEqual([3]);
    expect([...rightOptions(mcq("Count?", ["1", "2", "3", "4"]), "2")]).toEqual([1]);
    expect([...rightOptions(mcq("Pairs?", ["0", "1", "3", "5"], true), "3, 5")]).toEqual([2, 3]);
  });
});

describe("three panes: the contents, the lesson with its video and foot, and \"On this page\" (TP1 L3)", () => {
  const SECTIONS: Lesson = { ...LESSON, body: "## Why halve\n\nEach step throws away half.\n\n## The loop\n\nKeep lo and hi.\n\n> [!NOTE]\n> ## Not a section\n> Inside a callout.\n\n## What to remember\n\nHalve." };
  const config = (extra: Record<string, unknown>) => () => ({ body: { ...DEFAULT_LEARN_CONFIG, ...extra } });
  const contents = () => screen.getByRole("navigation", { name: en(LT.label) });
  afterEach(() => setReadingOn(true));

  it("counts lessons and code problems in the contents, never an MCQ item (it shows, as a quiz), as the course's ring counts", async () => {
    const quiz = { kind: "problem" as const, slug: "which-half", title: "Which half next?", difficulty: "easy" as const, estMinutes: 5, status: "done" as const, locked: false, languages: [] };
    const withQuiz = { ...DSA, modules: DSA.modules.map((m, i) => (i === 1 ? { ...m, items: [...m.items, quiz] } : m)).concat({ title: "Checks", done: 1, items: [{ ...quiz, slug: "big-o", title: "What does O(n) say?" }] }) };
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: withQuiz });
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const tree = await waitFor(contents);
    expect(tree).toHaveTextContent("2 of 5 done · quizzes not counted");
    expect(within(tree).getByRole("button", { name: /^Searching/ })).toHaveTextContent("0/2");
    // A module of quizzes alone has nothing to count.
    expect(within(tree).getByRole("button", { name: /^Checks/ })).toHaveAccessibleName("Checks");
    // The module on show is open: the MCQ is listed there.
    expect(within(tree).getByRole("link", { name: /^Quiz:\s*Which half next\?/ })).toBeInTheDocument();
  });

  it("lists the whole sheet in its order: a search, each module a fold, minutes, done ticks, the lesson on show marked", async () => {
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const tree = await waitFor(contents);
    expect(within(tree).getByRole("heading", { level: 2, name: "DSA for placements" })).toBeInTheDocument();
    expect(tree).toHaveTextContent("2 of 5 done");
    // The module on show is open, the others folded.
    const folds = within(tree).getAllByRole("button");
    expect(folds.map((b) => [b.textContent?.replace(/,.*$/, ""), b.getAttribute("aria-expanded")])).toEqual([
      ["Sorting2/2", "false"],
      ["Searching0/2", "true"],
      ["Graphs0/1", "false"],
    ]);
    const here = within(tree).getByRole("link", { current: "page" });
    expect(here).toHaveTextContent(`${LESSON.title} 20 min`);
    expect(here).toHaveAccessibleName(/^Lesson:\s*Searching a sorted array\s*20 min\s*\(you are here\)$/);
    expect(within(tree).getByRole("link", { name: /^Problem:\s*Pair with target sum\s*30 min$/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    // A folded module draws none of its items (a course has near two thousand) till it opens; `aria-controls` still has its list.
    expect(tree.querySelectorAll("a")).toHaveLength(2);
    expect(document.getElementById(folds[0]!.getAttribute("aria-controls")!)).not.toBeNull();
    // The site's list of tracks is not read: the address said which track.
    expect(api.calls.some((c) => c.path === "/practice/demo/tracks")).toBe(false);
    // A fold opens: a done item says so.
    await userEvent.click(folds[0]!);
    expect(within(tree).getByRole("link", { name: /Sort colours\s*20 min\s*\(done\)/ })).toBeInTheDocument();
    await userEvent.click(folds[2]!);
    expect(within(tree).getByRole("link", { name: /Shortest paths\s*40 min\s*\(needs Plus\)/ })).toBeInTheDocument();
    // The search: only the matches, every module with one open; nothing found says so.
    const search = within(tree).getByRole("searchbox", { name: en(LT.search) });
    await userEvent.type(search, "SORT");
    expect(within(tree).getAllByRole("link").map((l) => l.querySelector("[data-content]")?.textContent)).toEqual(["Stable sorting", "Sort colours", "Searching a sorted array"]);
    await userEvent.clear(search);
    await userEvent.type(search, "zebra");
    expect(within(tree).queryAllByRole("link")).toHaveLength(0);
    expect(within(tree).getByText(en(LT.none))).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("opens the contents in a drawer where three panes do not fit; a link in it closes it and goes", async () => {
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    await userEvent.click(await within(acts()).findByRole("button", { name: en(LL.contents) }));
    const drawer = await screen.findByRole("dialog", { name: en(LL.contents) });
    const inside = within(drawer).getByRole("navigation", { name: en(LT.label) });
    await userEvent.click(within(inside).getByRole("link", { name: /Pair with target sum/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/pair-sum`);
  });

  it("lists the lesson's sections on this page, with how much is read, and goes to one", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: SECTIONS });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    // The rail's card and the narrow page's bar (CSS shows one).
    const navs = await screen.findAllByRole("navigation", { name: en(TOC.label) });
    expect(navs).toHaveLength(2);
    const wide = navs.find((n) => n.classList.contains("ll-toc-wide"))!;
    // The text's own sections only, not a heading inside a callout; each heading given its anchor.
    expect(within(wide).getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual(["#ll-s-1", "#ll-s-2", "#ll-s-3"]);
    expect(within(wide).getAllByRole("link").map((l) => l.textContent)).toEqual(["1 Why halve", "2 The loop", "3 What to remember"]);
    expect(within(article).getByRole("heading", { level: 2, name: "The loop" })).toHaveAttribute("id", "ll-s-2");
    expect(wide).toHaveTextContent(fill(en(TOC.read), { n: 0 }));
    expect(wide.querySelector(".ll-read")).toHaveAttribute("aria-live", "off");
    // Read down the paper: the share in steps of 5.
    const paper = article as HTMLElement;
    paper.getBoundingClientRect = () => ({ top: -333, bottom: 1667, height: 2000 }) as DOMRect;
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    act(() => {
      document.dispatchEvent(new Event("scroll"));
    });
    await waitFor(() => expect(wide).toHaveTextContent("35% read"));
    await userEvent.click(within(wide).getByRole("link", { name: /What to remember/ }));
    expect(document.activeElement).toBe(within(article).getByRole("heading", { level: 2, name: "What to remember" }));
    expect(window.location.hash).toBe("#ll-s-3");
    expect(await violations(container)).toEqual([]);
  });

  it("plays a video from an allowed player inside the lesson, and opens any other as a link", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" } });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(within(article).queryByRole("link", { name: /Watch the video/ })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(article).getByRole("button", { name: /Play the video/ }));
    expect(within(article).getByTitle(`Video: ${LESSON.title}`)).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1");
  });

  it("follows the admin's video hosts: YouTube taken off, it opens as a link", async () => {
    api.routes["GET /practice/demo/learn-config"] = config({ video: { hosts: ["player.vimeo.com"] } });
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, videoUrl: "https://youtu.be/dQw4w9WgXcQ" } });
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(await within(article).findByRole("link", { name: /Watch the video/ })).toHaveAttribute("href", "https://youtu.be/dQw4w9WgXcQ");
    expect(within(article).queryByRole("button", { name: /Play the video/ })).not.toBeInTheDocument();
  });

  it("the foot: like with its count, a way to the note, no \"Report a mistake\" without the site's address", async () => {
    let sent: unknown = null;
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, reactions: { up: 64, mine: 0 } } });
    api.routes["PUT /practice/demo/lessons/binary-search/reaction"] = () => {
      sent = api.calls.at(-1)?.body;
      return { body: { up: 65, mine: 1 } };
    };
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    const like = within(article).getByRole("button", { name: /^Like, 64 likes$/ });
    await userEvent.click(like);
    expect(sent).toEqual({ value: 1 });
    await waitFor(() => expect(within(article).getByRole("button", { name: /^Like, 65 likes$/ })).toHaveAttribute("aria-pressed", "true"));
    expect(within(article).queryByRole("link", { name: /Report a mistake/ })).not.toBeInTheDocument();
    await userEvent.click(within(article).getByRole("button", { name: en(LL.toNote) }));
    expect(document.activeElement).toBe(document.getElementById("ll-note"));
  });

  it("\"Report a mistake\" writes to the site's address, naming the lesson", async () => {
    api.routes["GET /practice/demo/learn-config"] = config({ supportEmail: "help@example.com" });
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    const report = await within(article).findByRole("link", { name: /Report a mistake.*opens your email/ });
    const href = report.getAttribute("href")!;
    expect(href.startsWith("mailto:help@example.com?subject=")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Mistake in a lesson: binary-search");
    expect(decodeURIComponent(href)).toContain(`Lesson: ${LESSON.title}`);
  });

  it("before and next in the course's order, the contents the course's own", async () => {
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    expect(await screen.findByRole("link", { name: "Before: Sort colours" })).toHaveAttribute("href", `/practice/${SITE}/problems/sort-colours`);
    expect(screen.getByRole("link", { name: /Next: Pair with target sum/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
  });

  it("English only when the site turns Hinglish off: no switch, English asked for whatever was chosen", async () => {
    api.routes["GET /practice/demo/learn-config"] = config({ reading: { hinglish: false } });
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON, { title: "Sorted array me dhoondhna" }) });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search?track=dsa");
    // The site's own settings (no forced full app): its reading.hinglish holds.
    const { container } = renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toHaveAttribute("lang", "en");
    expect(within(container.querySelector(".ll-head") as HTMLElement).queryByRole("radiogroup")).not.toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter((u) => u.includes("/lessons/binary-search?")).at(-1)).toContain("textLang=en");
  });

  it("with Hinglish off kept from the last visit, asks for the lesson in English the first time", async () => {
    const off = { ...DEFAULT_LEARN_CONFIG, reading: { hinglish: false } };
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: off });
    localStorage.setItem("parikshaa.learn.config.demo", JSON.stringify(off));
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search?track=dsa");
    renderLearn(SITE, { launch: "switch" });
    await screen.findByRole("heading", { level: 1, name: LESSON.title });
    const asked = vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter((u) => u.includes("/lessons/binary-search?"));
    expect(asked.length).toBeGreaterThan(0);
    expect(asked.filter((u) => u.includes("textLang=hi-Latn"))).toEqual([]);
  });

  it("with the full app forced (?learn_full=1), the forced settings are the one reading gate: the shell and the lesson agree", async () => {
    // The site has Hinglish off, but the forced full app has it on: every gate on the page says on, the switch
    // shows (so the learner can leave Hinglish), and the lesson is asked for in the learner's choice.
    api.routes["GET /practice/demo/learn-config"] = config({ reading: { hinglish: false } });
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON, { title: "Sorted array me dhoondhna" }) });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Sorted array me dhoondhna" })).toBeInTheDocument();
    // Let the site's answer (read by the lesson for its other settings) come: it does not turn the gate off.
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/learn-config")).toBe(true));
    await act(async () => undefined);
    expect(within(container.querySelector(".ll-head") as HTMLElement).getByRole("radiogroup")).toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter((u) => u.includes("/lessons/binary-search?")).every((u) => u.includes("textLang=hi-Latn"))).toBe(true);
  });

  it("shows no contents, sections or foot of its own while locked", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...SECTIONS, body: "", locked: true, quiz: [] } });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(LL.lockedTitle) })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: en(TOC.label) })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Was this useful?" })).not.toBeInTheDocument();
    for (const theme of ["dark", "light"]) {
      document.documentElement.setAttribute("data-theme", theme);
      expect(await violations(container)).toEqual([]);
    }
  });
});

describe("the lesson's sections (useSections)", () => {
  function Paper() {
    const box = useRef<HTMLDivElement>(null);
    const sections = useSections(box);
    return (
      <div ref={box}>
        <div className="ll-body" />
        <p>{sections.map((x) => x.title).join(", ")}</p>
      </div>
    );
  }
  const draw = (body: Element) => {
    const text = document.createElement("div");
    text.className = "markdown";
    text.innerHTML = "<p>Intro</p><h2>The loop</h2><p>One</p><h2>Why it stops</h2><p>Two</p>";
    body.replaceChildren(text);
  };

  it("keeps the focus on its heading when the text is drawn again (Run's chunk arriving swaps it)", async () => {
    const { container } = render(<Paper />);
    const body = container.querySelector(".ll-body")!;
    act(() => draw(body));
    await screen.findByText("The loop, Why it stops");
    act(() => goTo("ll-s-2"));
    expect(document.activeElement).toHaveTextContent("Why it stops");
    // The same text, new elements: the focus goes to the new heading, not the page's body.
    act(() => draw(body));
    await waitFor(() => expect(document.activeElement?.id).toBe("ll-s-2"));
    expect(document.activeElement).toHaveTextContent("Why it stops");
    expect(document.activeElement!.isConnected).toBe(true);
    // Focus elsewhere: a text drawn again leaves it there.
    const other = document.createElement("button");
    document.body.append(other);
    act(() => other.focus());
    act(() => draw(body));
    await waitFor(() => expect(document.getElementById("ll-s-2")?.isConnected).toBe(true));
    expect(document.activeElement).toBe(other);
    other.remove();
  });
});
