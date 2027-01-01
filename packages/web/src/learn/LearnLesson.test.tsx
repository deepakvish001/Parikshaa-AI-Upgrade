import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lesson } from "../practice/client.ts";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { DSA, fakeApi, inTextLang, renderLearn, SESSION, SITE, visualDoc, visualOf, type FakeApi } from "./fake-api.tsx";
import { LL, partsOf, rightOptions } from "./LearnLesson.tsx";
import { SAVED_LESSONS, savedLessons } from "./saved-lessons.ts";
import { safeVideo } from "./video-embed.tsx";
import { SHEET } from "./fixtures-tp1.ts";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { setReadingOn, TEXT_KEY } from "./text-lang.ts";
import { PREFERENCES } from "./fixtures-account.ts";
import { fill } from "./text.ts";

/**
 * Learn's lesson reader (tracker rows 140 + 142v, K2-4 + STAGING-FINISH 2E)
 * against a fake of the practice site's API: the lesson's Markdown as elements
 * (never HTML), a part at a time, a video link only for http(s), done with its
 * coins, the quick check one question at a time with the right answers and
 * explanations, the learner's note written, beside the folders of what it is
 * read in, the bookmark, the reading language; locked, signed out, missing,
 * failed and offline; axe finding nothing.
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
/** Where the lesson is: the line over it, each part a way back. */
const crumbs = () => screen.findByRole("navigation", { name: "You are here" });
/** What stands beside the lesson's name: its minutes, its languages, the bookmark, its parts. */
const side = () => document.querySelector<HTMLElement>(".ll-side")!;
/** The folders of what it is read in, in the side bar. */
const tree = () => screen.findByRole("navigation", { name: "Folders" });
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
    // Its place: the module's folder open beside it, itself marked; before and after.
    const folders = await tree();
    expect(within(folders).getByRole("link", { current: "page" })).toHaveTextContent(LESSON.title);
    expect(screen.getByRole("link", { name: "Before: Stable sorting" })).toHaveAttribute("href", `/practice/${SITE}/lessons/stable-sorting?track=dsa`);
    // The last lesson there is: what is left is its problem, behind Practise.
    expect(screen.queryByRole("link", { name: /^Next: / })).toBeNull();
    expect(screen.getByRole("button", { name: "Practise 1 problem" })).toBeInTheDocument();
    // The way back: its sheet, then its module there.
    const line = await crumbs();
    expect(line).toHaveTextContent("DSA for placementsSearching");
    expect(within(line).getByRole("link", { name: "DSA for placements" })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa`);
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
    expect(await tree()).toHaveTextContent("Searching");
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
  it("puts a Run beside the lesson's whole programs (lane 3D), not its fragments, in its place from the first paint", async () => {
    const program = '#include <iostream>\nint main() { int n; std::cin >> n; std::cout << n * 2 << "\\n"; }';
    const body = `${LESSON.body}\n\n\`\`\`cpp\n${program}\n\`\`\`\n\n*Doubles a number.*\n\nInput:\n\n\`\`\`text\n21\n\`\`\`\n\nOutput:\n\n\`\`\`text\n42\n\`\`\``;
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, body } });
    at("/lessons/binary-search");
    renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    expect(within(article).getAllByRole("button", { name: /Run this C\+\+ code/ })).toHaveLength(1);
    await waitFor(() => expect(within(article).getByRole("button", { name: /Run this C\+\+ code/ })).toBeEnabled());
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
  /** What is in the folder that is open, in order. */
  const titles = (nav: HTMLElement) => [...nav.querySelectorAll(".fo-file [data-content]")].map((x) => x.textContent);
  beforeEach(() => {
    api.routes["GET /practice/demo/lessons/hello-world-in-studio"] = () => ({ body: HELLO });
    api.routes["GET /practice/demo/lessons/ladder-800"] = () => ({ body: LADDER });
    api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({ body: LAUNCH });
    api.routes["GET /practice/demo/notes/lesson/hello-world-in-studio"] = () => ({ body: { kind: "lesson", ref: HELLO.slug, title: HELLO.title, body: "", updatedAt: null } });
    api.routes["GET /practice/demo/notes/lesson/ladder-800"] = () => ({ body: { kind: "lesson", ref: LADDER.slug, title: LADDER.title, body: "", updatedAt: null } });
  });

  /** The whole lesson, its parts one after another. */
  const allParts = async () => {
    const article = await screen.findByRole("article", { name: HELLO.title });
    const html: string[] = [];
    for (;;) {
      html.push(article.querySelector(".ll-body")!.innerHTML);
      const next = within(article).queryByRole("button", { name: en(LL.nextPart) });
      if (next === null) break;
      await userEvent.click(next);
    }
    const all = document.createElement("div");
    all.innerHTML = html.join("");
    return { article, all, headings: [...all.querySelectorAll("h2")].map((h) => h.textContent) };
  };

  it("in C++: only C++'s code and sections, the course's own contents, and the way back to the course", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp");
    const { container } = renderLearn(SITE, { launch: true });
    const { all, headings } = await allParts();
    expect(all.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(all.querySelector('pre[data-language="java"]')).toBeNull();
    expect(all).not.toHaveTextContent("Example 1 in Java.");
    expect(all).toHaveTextContent("Example 1 in C++.");
    expect(headings).toEqual(["The shape of a C++ program", "Worked examples (C++ and Java)"]);
    const line = within(await crumbs());
    expect(line.getByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(line.getByRole("link", { name: "C++ from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    // Its chapter as the course holds it: no Java hands-on; the neighbours keep the course.
    const toc = await tree();
    expect(titles(toc)).toEqual(["Hello world in the Studio"]);
    // Next is the next lesson; its problems are behind Practise, and named nowhere here.
    expect(screen.getByRole("link", { name: /^Next: / })).toHaveAttribute("href", expect.stringMatching(/\/lessons\/.*course=cpp$/));
    expect(screen.getByRole("button", { name: "Practise 2 problems" })).toBeInTheDocument();
    expect(screen.queryByText(/Hello with braces/)).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("its problems are on the course's sheet, and one opened there goes back to it, the staff flags left behind", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp&learn_full=1&learn_v2=1");
    renderLearn(SITE, { launch: true });
    await allParts();
    await userEvent.click(screen.getByRole("button", { name: "Practise 2 problems" }));
    await userEvent.click(await screen.findByRole("link", { name: "Hello with braces (C++)" }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
    expect(await screen.findByRole("link", { name: "Back" })).toHaveAttribute("href", expect.stringMatching(new RegExp(`^/practice/${SITE}/course/cpp\\?at=[a-z0-9-]+$`)));
  });

  it("in Java: the mirror", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    renderLearn(SITE, { launch: true });
    const { all, headings } = await allParts();
    expect(all.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(all.querySelector('pre[data-language="cpp"]')).toBeNull();
    expect(headings).toEqual(["The shape of a Java program", "Worked examples (C++ and Java)"]);
    expect(within(await crumbs()).getByRole("link", { name: "Java from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/java`);
    const toc = await tree();
    expect(titles(toc)).toEqual(["Hello world in the Studio"]);
  });

  it("with no course: both languages, among the folders of the course this device follows on the same track", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    renderLearn(SITE, { launch: true });
    const { all } = await allParts();
    expect(all.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(all.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(within(await crumbs()).getByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(await tree()).toHaveTextContent("C++, DSA and CP");
  });

  it("with no course: starts in the learner's own code language, says so, and shows every language when asked", async () => {
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { ...PREFERENCES, preferences: { ...PREFERENCES.preferences, codeLang: "java" } } });
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(await within(article).findByText("Code in Java, your language.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    const mine = (await allParts()).all;
    expect(mine.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(mine.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(0);
    const every = within(article).getByRole("button", { name: "Show every language" });
    expect(every).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(every);
    expect(every).toHaveAttribute("aria-pressed", "true");
    await userEvent.selectOptions(within(article).getByRole("combobox", { name: en(LL.part) }), "0");
    expect((await allParts()).all.querySelectorAll("pre[data-language]")).toHaveLength(4);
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
    await crumbs();
    await waitFor(() => expect(document.querySelectorAll('pre[data-language="java"]')).toHaveLength(0));
    const { all } = await allParts();
    expect(all.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(all.querySelectorAll('pre[data-language="java"]')).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Show every language" })).not.toBeInTheDocument();
  });

  it("stops at the course's last stage: no next item from a stage after it, which the whole track has", async () => {
    at("/lessons/ladder-800?track=dsa-cp&course=cpp");
    const first = renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: /^Before: / })).toHaveAttribute("href", expect.stringMatching(/\/lessons\/.*course=cpp$/));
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
      await allParts();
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
    const { article } = await allParts();
    expect(within(article).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/hello-world-in-studio?track=dsa-cp&course=java")}`);
  });

  it("opened from a sheet's Focus mode (`?seq=`): among that sheet's folders, back goes to it, and signing in keeps it", async () => {
    localStorage.removeItem(SESSION);
    const [first, ...rest] = SHEET.sections;
    const own = { ...first!.subsections[0]!.items[0]!, slug: HELLO.slug, title: HELLO.title };
    api.routes["GET /practice/demo/catalog/sheets/dsa-sheet"] = () => ({ body: { ...SHEET, slug: "dsa-sheet", title: "The sheet", sections: [{ ...first!, subsections: [{ ...first!.subsections[0]!, items: [own, ...first!.subsections[0]!.items.slice(1)] }] }, ...rest] } });
    at("/lessons/hello-world-in-studio?track=dsa-cp&seq=dsa-sheet");
    renderLearn(SITE, { launch: true });
    expect(await within(await crumbs()).findByRole("link", { name: "The sheet" })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa-sheet`);
    expect(titles(await tree())[0]).toBe(HELLO.title);
    const { article } = await allParts();
    expect(within(article).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/hello-world-in-studio?track=dsa-cp&seq=dsa-sheet")}`);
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

  it("reads a part at a time: named in a menu, in the address, how far through it is, the focus on the part, and done at the last", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: RICH });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    const article = await screen.findByRole("article", { name: LESSON.title });
    const part = within(article).getByRole("combobox", { name: en(LL.part) });
    expect([...(part as HTMLSelectElement).options].map((o) => o.textContent)).toEqual(["1. Why halve", "2. Questions and answers"]);
    expect(within(article).getByRole("heading", { level: 2, name: "Why halve" })).toBeInTheDocument();
    expect(within(article).getByText("Part 1 of 2")).toBeInTheDocument();
    expect(container.querySelector<HTMLElement>(".fo-read-p i")!.style.width).toBe("50%");
    const steps = within(article).getAllByRole("list").find((l) => l.classList.contains("md-steps"))!;
    expect(within(steps).getAllByRole("listitem")).toHaveLength(2);
    // Not on the last part: no quick check, no "done" yet.
    expect(screen.queryByRole("region", { name: en(LL.quiz) })).not.toBeInTheDocument();
    expect(within(article).queryByRole("button", { name: en(LL.done) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(within(article).getByRole("button", { name: en(LL.nextPart) }));
    expect(new URLSearchParams(window.location.search).get("part")).toBe("2");
    expect(article.closest(".ll")).toHaveFocus();
    expect(within(article).queryByRole("heading", { level: 2, name: "Why halve" })).not.toBeInTheDocument();
    expect(within(article).getByText("Cheat sheet")).toBeInTheDocument();
    expect(within(article).getAllByRole("note").map((n) => n.className)).toEqual(["md-callout md-interview", "md-callout md-summary"]);
    expect(screen.getByRole("region", { name: en(LL.quiz) })).toBeInTheDocument();
    // Done, its folder's problems to practise, and on to the next.
    expect(within(article).getByRole("button", { name: en(LL.done) })).toBeInTheDocument();
    expect(within(article).getByRole("button", { name: "Practise 1 problem" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    // The browser's Back: the part before.
    act(() => window.history.back());
    expect(await within(article).findByRole("heading", { level: 2, name: "Why halve" })).toBeInTheDocument();
    await userEvent.selectOptions(part, "1");
    await userEvent.click(within(article).getByRole("button", { name: en(LL.practiseOne) }));
    expect(`${window.location.pathname}${window.location.search}`).toMatch(/\/sheet\/dsa\?at=/);
    expect(await screen.findByRole("link", { name: "Pair with target sum" })).toBeInTheDocument();
  });

  it("parts a lesson at its `##` headings alone, what stands before the first with it", () => {
    expect(partsOf("No heading.")).toEqual([{ title: "", body: "No heading." }]);
    const parts = partsOf("Lead.\n\n## One **bold** `code`\n\n```md\n## In code\n```\n\n> ## In a callout\n\n### Under it\n\n## Two ##\nLast.");
    expect(parts.map((p) => p.title)).toEqual(["One bold code", "Two"]);
    expect(parts[0]!.body).toContain("Lead.");
    expect(parts[0]!.body).toContain("## In code");
    expect(parts.map((p) => p.body).join("\n")).toBe("Lead.\n\n## One **bold** `code`\n\n```md\n## In code\n```\n\n> ## In a callout\n\n### Under it\n\n## Two ##\nLast.");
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

  it("reads in Hinglish once chosen: the switch beside its name, lang on the content only, the quiz checked in it", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON, HG) });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search");
    const { container } = renderLearn();
    const title = await screen.findByRole("heading", { level: 1, name: "Sorted array me dhoondhna" });
    expect(title).toHaveAttribute("lang", "en-IN");
    expect(title).toHaveAttribute("data-content");
    expect(container.querySelector(".ll-body")).toHaveAttribute("lang", "en-IN");
    expect(screen.getByRole("heading", { level: 2, name: "Aadha kyun" })).toBeInTheDocument();
    const head = side();
    expect(within(head).getByRole("radio", { name: /^Hinglish/ })).toBeChecked();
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
    await userEvent.click(within(head).getByRole("radio", { name: /^English/ }));
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toHaveAttribute("lang", "en");
  });

  it("a lesson in one language shows its language, no switch", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON) });
    at("/lessons/binary-search");
    const { container } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: LESSON.title });
    const head = side();
    expect(within(head).queryByRole("radio")).not.toBeInTheDocument();
    expect(within(head).getByText("English")).toBeInTheDocument();
  });

  it("finds the right options by their words", () => {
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

describe("the lesson beside its folders, with its video and what stands under it (TP1 L3)", () => {
  const SECTIONS: Lesson = { ...LESSON, body: "## Why halve\n\nEach step throws away half.\n\n## The loop\n\nKeep lo and hi.\n\n> [!NOTE]\n> ## Not a section\n> Inside a callout.\n\n## What to remember\n\nHalve." };
  const config = (extra: Record<string, unknown>) => () => ({ body: { ...DEFAULT_LEARN_CONFIG, ...extra } });
  afterEach(() => setReadingOn(true));

  it("has the whole sheet as folders, this one's open: counted without quizzes, one open at a time, done and locked said", async () => {
    const quiz = { kind: "problem" as const, slug: "which-half", title: "Which half next?", difficulty: "easy" as const, estMinutes: 5, status: "done" as const, locked: false, languages: [] };
    const withQuiz = { ...DSA, modules: DSA.modules.map((m, i) => (i === 1 ? { ...m, items: [...m.items, quiz] } : m)).concat({ title: "Checks", done: 1, items: [{ ...quiz, slug: "big-o", title: "What does O(n) say?" }] }) };
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: withQuiz });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const folders = await tree();
    expect(folders).toHaveTextContent("2 of 5 done");
    const names = () => within(folders).getAllByRole("button").filter((b) => b.classList.contains("sf-row")).map((b) => [b.textContent?.replace(/,.*$/, ""), b.getAttribute("aria-expanded")]);
    // The lesson's own is open; a module of quizzes alone has nothing to count.
    expect(names()).toEqual([["Sorting1/1", "false"], ["Searching0/1", "true"], ["Graphs", "false"], ["Checks", "false"]]);
    expect(within(folders).getByRole("link", { current: "page" })).toHaveAccessibleName(`Lesson: ${LESSON.title}`);
    expect(within(folders).queryByRole("link", { name: /^(Problem|Quiz): / })).toBeNull();
    // The site's list of tracks is not read: the address said which track.
    expect(api.calls.some((c) => c.path === "/practice/demo/tracks")).toBe(false);
    // Another opens, this one shuts; the lesson stays.
    await userEvent.click(within(folders).getByRole("button", { name: /^Sorting/ }));
    expect(within(folders).getByRole("link", { name: /^Lesson: Stable sorting/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/stable-sorting?track=dsa`);
    expect(within(folders).queryByRole("link", { current: "page" })).toBeNull();
    expect(screen.getByRole("article", { name: LESSON.title })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    // The way back in the side bar: the sheet, on this lesson's folder.
    await userEvent.click(within(folders).getByRole("button", { name: "Back to the menu" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/sheet/dsa`);
    expect(await screen.findByRole("radio", { name: "Practise" })).toBeChecked();
  });

  it("on a phone the folders open from a button; a link in them closes the sheet and goes", async () => {
    window.matchMedia = vi.fn((query: string) => ({ matches: query === "(max-width: 860px)", media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    api.routes["GET /practice/demo/lessons/stable-sorting"] = () => ({ body: { ...LESSON, slug: "stable-sorting", title: "Stable sorting" } });
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    await userEvent.click(await screen.findByRole("button", { name: /^DSA for placements\s*2 of 5 done/ }));
    const sheet = await screen.findByRole("dialog", { name: "DSA for placements" });
    await userEvent.click(within(sheet).getByRole("button", { name: /^Sorting/ }));
    await userEvent.click(within(sheet).getByRole("link", { name: /Stable sorting/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/lessons/stable-sorting?track=dsa`);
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

  it("under it: like with its count, the note, no \"Report a mistake\" without the site's address", async () => {
    let sent: unknown = null;
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...LESSON, reactions: { up: 64, mine: 0 } } });
    api.routes["PUT /practice/demo/lessons/binary-search/reaction"] = () => {
      sent = api.calls.at(-1)?.body;
      return { body: { up: 65, mine: 1 } };
    };
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const like = screen.getByRole("button", { name: /^Like, 64 likes$/ });
    await userEvent.click(like);
    expect(sent).toEqual({ value: 1 });
    await waitFor(() => expect(screen.getByRole("button", { name: /^Like, 65 likes$/ })).toHaveAttribute("aria-pressed", "true"));
    expect(screen.queryByRole("link", { name: /Report a mistake/ })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: en(LL.note) })).toBeInTheDocument();
  });

  it("\"Report a mistake\" writes to the site's address, naming the lesson", async () => {
    api.routes["GET /practice/demo/learn-config"] = config({ supportEmail: "help@example.com" });
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    const report = await screen.findByRole("link", { name: /Report a mistake.*opens your email/ });
    const href = report.getAttribute("href")!;
    expect(href.startsWith("mailto:help@example.com?subject=")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Mistake in a lesson: binary-search");
    expect(decodeURIComponent(href)).toContain(`Lesson: ${LESSON.title}`);
  });

  it("before and next are the lessons beside it, never a problem", async () => {
    at("/lessons/binary-search?track=dsa");
    renderLearn();
    await screen.findByRole("article", { name: LESSON.title });
    expect(await screen.findByRole("link", { name: "Before: Stable sorting" })).toHaveAttribute("href", `/practice/${SITE}/lessons/stable-sorting?track=dsa`);
    for (const title of [/Sort colours/, /Pair with target sum/]) expect(screen.queryByText(title)).toBeNull();
  });

  it("English only when the site turns Hinglish off: no switch, English asked for whatever was chosen", async () => {
    api.routes["GET /practice/demo/learn-config"] = config({ reading: { hinglish: false } });
    api.routes["GET /practice/demo/lessons/binary-search"] = (url) => ({ body: inTextLang(url, LESSON, { title: "Sorted array me dhoondhna" }) });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/lessons/binary-search?track=dsa");
    // The site's own settings (no forced full app): its reading.hinglish holds.
    const { container } = renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("heading", { level: 1, name: LESSON.title })).toHaveAttribute("lang", "en");
    expect(within(side()).queryByRole("radiogroup")).not.toBeInTheDocument();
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
    expect(within(side()).getByRole("radiogroup")).toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter((u) => u.includes("/lessons/binary-search?")).every((u) => u.includes("textLang=hi-Latn"))).toBe(true);
  });

  it("shows no parts nor what stands under it while locked", async () => {
    api.routes["GET /practice/demo/lessons/binary-search"] = () => ({ body: { ...SECTIONS, body: "", locked: true, quiz: [] } });
    at("/lessons/binary-search?track=dsa");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(LL.lockedTitle) })).toBeInTheDocument();
    expect(screen.queryByRole("combobox", { name: en(LL.part) })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Was this useful?" })).not.toBeInTheDocument();
    for (const theme of ["dark", "light"]) {
      document.documentElement.setAttribute("data-theme", theme);
      expect(await violations(container)).toEqual([]);
    }
  });
});
