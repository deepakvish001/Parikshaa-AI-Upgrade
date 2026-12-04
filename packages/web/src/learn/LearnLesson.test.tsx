import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lesson } from "../practice/client.ts";
import { DSA, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { answerText, LL, safeVideo } from "./LearnLesson.tsx";
import { fill } from "./text.ts";

/**
 * Learn's lesson reader (tracker row 140, K2-4) against a fake of the practice
 * site's API: the lesson's Markdown as elements (never HTML), a video link
 * only for http(s), done with its coins, the quiz checked with the right
 * answers and explanations, the learner's note written, where it sits in its
 * sheet; locked, signed out, missing, failed and offline; axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const en = (tri: readonly [string, string, string]) => tri[0];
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
  api.routes["POST /practice/demo/lessons/binary-search/quiz"] = () => ({
    body: {
      score: 1,
      total: 2,
      revise: 1,
      results: [
        { slug: "pair-sum", right: false, answer: "1", explanation: "Move the **left** one up." },
        { slug: "count", right: true, answer: "11", explanation: "" },
      ],
    },
  });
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
    const toc = screen.getByRole("navigation", { name: en(LL.inModule) });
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

  it("checks the quiz once every question is answered: right answers in words, explanations as Markdown, the score said", async () => {
    at("/lessons/binary-search");
    const { container } = renderLearn();
    const quiz = await screen.findByRole("region", { name: en(LL.quiz) });
    const check = within(quiz).getByRole("button", { name: en(LL.check) });
    expect(check).toBeDisabled();
    await userEvent.click(within(quiz).getByRole("radio", { name: "Left" }));
    await userEvent.type(within(quiz).getByRole("textbox", { name: en(LL.yourAnswer) }), "11");
    expect(check).toBeEnabled();
    await userEvent.click(check);
    const score = await within(quiz).findByRole("status");
    expect(score).toHaveTextContent("1 of 2 right");
    expect(score).toHaveTextContent("1 to revise today");
    expect(score).toHaveFocus();
    expect(within(quiz).getByText("Not quite. The answer: Right")).toBeInTheDocument();
    expect(within(quiz).getByText("left", { selector: "strong" })).toBeInTheDocument();
    expect(within(quiz).getByRole("radio", { name: "Left" })).toBeDisabled();
    expect(vi.mocked(fetch).mock.calls.find(([url]) => String(url).endsWith("/quiz"))?.[1]?.body).toBe(JSON.stringify({ answers: { "pair-sum": "0", count: "11" } }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(quiz).getByRole("button", { name: en(LL.again) }));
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
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=lessons%2Fbinary-search`);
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

  it("opens only http(s) videos, and names a choice answer by its options", () => {
    expect(safeVideo("javascript:alert(1)")).toBeNull();
    expect(safeVideo("data:text/html,hi")).toBeNull();
    expect(safeVideo("not a url")).toBeNull();
    expect(safeVideo("http://example.com/v")).toBe("http://example.com/v");
    const q = mcq("Pick", ["A", "B", "C"], true);
    expect(answerText(q, "0,2")).toBe("A, C");
    expect(answerText(q, "9")).toBe("9");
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
  const titles = (nav: HTMLElement) => within(nav).getAllByRole("link").map((l) => l.firstChild?.textContent);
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
    expect(await within(article).findByRole("link", { name: "C++ from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    // Its module as the course holds it: no Java hands-on; the neighbours keep the course.
    expect(await screen.findByText("Module 1 · item 1 of 3")).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: en(LL.inModule) });
    expect(titles(toc)).toEqual(["Hello world in the Studio", "Hello with braces (C++)", "Say hello to a name"]);
    expect(within(toc).getByRole("link", { name: "Hello with braces (C++)" })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-braces-cpp?course=cpp`);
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
    expect(await within(article).findByRole("link", { name: "Java from zero" })).toHaveAttribute("href", `/practice/${SITE}/course/java`);
    const toc = await screen.findByRole("navigation", { name: en(LL.inModule) });
    expect(titles(toc)).toEqual(["Hello world in the Studio", "Hello with braces (Java)", "Say hello to a name"]);
  });

  it("with no course: both languages, the whole module; in launch mode the way back is the Courses page", async () => {
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    renderLearn(SITE, { launch: true });
    const article = await screen.findByRole("article", { name: HELLO.title });
    expect(article.querySelectorAll('pre[data-language="cpp"]')).toHaveLength(2);
    expect(article.querySelectorAll('pre[data-language="java"]')).toHaveLength(2);
    expect(await within(article).findByRole("link", { name: "Courses" })).toHaveAttribute("href", `/practice/${SITE}/courses`);
    expect(await screen.findByText("Module 1 · item 1 of 4")).toBeInTheDocument();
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
    api.routes["POST /practice/demo/lessons/hello-world-in-studio/quiz"] = () => ({ body: { score: 3, total: 3, revise: 0, results: [] } });
    const asked = async () => {
      const quiz = await screen.findByRole("region", { name: en(LL.quiz) });
      return { quiz, stems: within(quiz).getAllByRole("group").map((g) => g.textContent ?? "") };
    };
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=cpp");
    const first = renderLearn(SITE, { launch: true });
    const { quiz, stems } = await asked();
    // The question about Java alone is not asked in C++; one naming both, or neither, is.
    expect(stems).toHaveLength(3);
    expect(stems.some((s) => s.includes("System.out"))).toBe(false);
    expect(within(quiz).getByText(fill(en(LL.quizHint), { n: 3 }))).toBeInTheDocument();
    for (const option of ["Runs main", "A and B on two lines", "It can pass 2^31"]) await userEvent.click(within(quiz).getByRole("radio", { name: option }));
    const check = within(quiz).getByRole("button", { name: en(LL.check) });
    expect(check).toBeEnabled();
    await userEvent.click(check);
    expect(await within(quiz).findByRole("status")).toBeInTheDocument();
    const sent = JSON.parse(String(vi.mocked(fetch).mock.calls.find(([url]) => String(url).endsWith("/quiz"))?.[1]?.body));
    expect(sent).toEqual({ answers: { "hello-q1": "0", "hello-q3": "1", "hello-q4": "0" }, questions: ["hello-q1", "hello-q3", "hello-q4"] });
    first.unmount();

    // In Java, the mirror: the cout question is not asked.
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    const second = renderLearn(SITE, { launch: true });
    expect((await asked()).stems.map((s) => s.includes("cout"))).toEqual([false, false, false]);
    second.unmount();

    // With no course, every question.
    at("/lessons/hello-world-in-studio?track=dsa-cp");
    renderLearn(SITE, { launch: true });
    expect((await asked()).stems).toHaveLength(4);
  });

  it("signed out in a course: signing in comes back to the lesson in its sheet and its course", async () => {
    localStorage.removeItem(SESSION);
    at("/lessons/hello-world-in-studio?track=dsa-cp&course=java");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/hello-world-in-studio?track=dsa-cp&course=java")}`);
  });

  it("a missing lesson in launch mode offers the courses", async () => {
    at("/lessons/gone?course=cpp");
    renderLearn(SITE, { launch: true });
    expect(await screen.findByRole("link", { name: en(LL.toCourses) })).toHaveAttribute("href", `/practice/${SITE}/courses`);
  });
});
