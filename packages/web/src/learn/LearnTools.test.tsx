import { act, configure, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { ID } from "./LearnIde.tsx";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SavedFile } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { CATALOG, HUB } from "./fixtures-tp1.ts";
import { attemptOf, doneAttempt, HUB_TOOLS, INTRO_TOOLS, TOPIC_TOOLS } from "./fixtures-tools.ts";
import { leaveDesks } from "./ide-desk.ts";
import { readDesk } from "./ide-tabs.ts";
import { MathText, splitMaths } from "./maths.tsx";
import { clock } from "./set-player.tsx";

// A screen is a chunk of its own: the first one is slow to load on a busy machine.
configure({ asyncUtilTimeout: 5000 });

/** TP7's screens (lane G): aptitude by topic, a set against the clock and its result, a lesson's quiz, core CS, the IDE and saved code. */

// jsdom has no layout for CodeMirror: a text box in the editor's place, as CodeRun.test.tsx has.
vi.mock("../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, onChange, onRunShortcut }: { value: string; label: string; onChange: (v: string) => void; onRunShortcut?: () => void }) => (
    <textarea aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && e.ctrlKey) onRunShortcut?.(); }} />
  ),
  reindent: () => false,
}));

/** Whether the learner reads or practises, kept on the device (folders.ts). */
const READ_MODE = "parikshaa.learn.read-mode";

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const R = (path: string) => `/practice/demo${path}`;

async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ").slice(0, 300)}`);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("maths", () => {
  it("is taken out of the text before Markdown reads it, and never out of code or an escaped dollar", () => {
    expect(splitMaths("a $x_1$ b `c$d$` \\$5\n\n$$y^2$$").maths).toEqual([{ tex: "x_1", block: false }, { tex: "y^2", block: true }]);
    const { container } = render(<MathText source={"Half is $\\frac{1}{2}$, and $x^{2} \\times \\sqrt{y}$; $\\what$ \\$5"} />);
    expect(container.querySelector("mfrac")?.textContent).toBe("12");
    expect(container.querySelector("msup")?.textContent).toBe("x2");
    expect(container.querySelector("msqrt")?.textContent).toBe("y");
    expect(container.textContent).toContain("×");
    // What it does not know is shown as written.
    expect(container.textContent).toContain("\\what");
    expect(container.textContent).toContain("$5");
  });
  it("tells time as a clock does", () => {
    expect([clock(59.2), clock(600), clock(3661), clock(-4)]).toEqual(["01:00", "10:00", "1:01:01", "00:00"]);
  });
});

describe("aptitude by topic", () => {
  beforeEach(() => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [] } });
    api.routes["GET /practice/demo/aptitude"] = () => ({ body: HUB_TOOLS });
    api.routes["GET /practice/demo/aptitude/topics/percentages"] = () => ({ body: TOPIC_TOOLS });
    api.routes["GET /practice/demo/sets/s-1"] = () => ({ body: INTRO_TOOLS });
  });

  it("has a topic's theory, cheat sheet, sets and mocks in its folder, and the first mock as the timed way in", async () => {
    localStorage.setItem(READ_MODE, "practise");
    at("/aptitude/quant?at=percentages");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Aptitude, topic by topic" })).toBeInTheDocument();
    const papers = await screen.findByRole("navigation", { name: "More on Percentages" });
    expect(within(papers).getByRole("link", { name: "Theory" })).toHaveAttribute("href", R("/aptitude/percentages"));
    expect(within(papers).getByRole("link", { name: "Cheat sheet" })).toHaveAttribute("href", R("/aptitude/percentages/cheat-sheet"));
    expect(within(papers).getByRole("link", { name: "Set 1 (done)" })).toHaveAttribute("href", R("/aptitude/percentages/set-1"));
    expect(within(papers).getByRole("link", { name: "Set 2" })).toBeInTheDocument();
    expect(within(papers).getByRole("link", { name: "Mock 1" })).toHaveAttribute("href", R("/aptitude/percentages/mock-1"));
    expect(screen.getByRole("link", { name: "Timed mock, 10 min" })).toHaveAttribute("href", R("/aptitude/percentages/mock-1"));
    expect(await serious(container)).toEqual([]);
  });

  it("reads a topic's theory where its questions are read, and keeps a topic with nothing yet in its place", async () => {
    at("/aptitude/quant?at=percentages");
    const { container, unmount } = renderLearn();
    await waitFor(() => expect(container.querySelectorAll("math")).toHaveLength(3));
    expect(screen.getByRole("heading", { name: "Two changes" })).toBeInTheDocument();
    unmount();
    localStorage.setItem(READ_MODE, "practise");
    at("/aptitude/reasoning?at=series");
    renderLearn();
    expect(await screen.findAllByText("Number series")).not.toHaveLength(0);
    expect(screen.queryByText("Percentages")).toBeNull();
  });

  it("shows a topic's theory with its maths, and its cheat sheet in folding parts", async () => {
    at("/aptitude/percentages");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Percentages" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Two changes" })).toBeInTheDocument();
    expect(container.querySelectorAll("math")).toHaveLength(3);
    // The topic's steps are in the side bar, in the menu's place.
    const steps = await screen.findByRole("navigation", { name: "Folders" });
    expect(within(steps).getByRole("button", { name: "Back to Quantitative" })).toBeInTheDocument();
    expect(within(steps).getByRole("link", { name: "Theory" })).toHaveAttribute("aria-current", "page");
    expect(steps).toHaveTextContent("1 of 3 handed in");
    expect(within(steps).getByRole("link", { name: /^Set 1 *done, best 80%$/ })).toHaveAttribute("href", R("/aptitude/percentages/set-1"));
    expect(screen.getByRole("link", { name: /Next: Set 2/ })).toHaveAttribute("href", R("/aptitude/percentages/set-2"));
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(steps).getByRole("link", { name: "Cheat sheet" }));
    expect(await screen.findByRole("columnheader", { name: "Situation" })).toBeInTheDocument();
    // On a phone a row is a block: the roles are said outright, and each cell carries its column's name to show.
    for (const cell of screen.getAllByRole("cell")) {
      expect(cell).toHaveAttribute("role", "cell");
      expect(screen.getAllByRole("columnheader").map((h) => h.textContent)).toContain(cell.dataset["label"]);
    }
    expect(screen.getByText("Why not zero?")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("asks a visitor to sign in before a set, and says when a page is not there", async () => {
    localStorage.clear();
    at("/aptitude/percentages/set-1");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("link", { name: "Sign in to start" })).toHaveAttribute("href", R(`/signin?next=${encodeURIComponent("aptitude/percentages/set-1")}`));
    unmount();
    at("/aptitude/percentages/set-9");
    renderLearn();
    expect(await screen.findByText("This page is not here")).toBeInTheDocument();
  });

  it("runs a set: what to know first, the paper with answers kept as they are given, then the result with solutions", async () => {
    let attempt = attemptOf();
    api.routes["POST /practice/demo/sets/s-1/attempts"] = () => ({ body: attempt });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: attempt });
    api.routes["PUT /practice/demo/set-attempts/a-1/answers"] = () => ({ status: 204, body: null });
    api.routes["POST /practice/demo/set-attempts/a-1/submit"] = () => {
      attempt = doneAttempt();
      return { body: attempt };
    };
    at("/aptitude/percentages/set-1");
    const { container } = renderLearn();
    const start = await screen.findByRole("button", { name: "Take it again" });
    expect(screen.getByText("2 questions")).toBeInTheDocument();
    expect(screen.getByText("10 minutes")).toBeInTheDocument();
    expect(screen.getByText("No notes, no AI help.")).toBeInTheDocument();
    expect(screen.getByText("50% passes.")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);

    await userEvent.click(start);
    expect(await screen.findByRole("timer", { name: "Time left" })).toHaveTextContent(/^(10:00|09:5\d)$/);
    // One thing to do: the topic's steps step back.
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "Folders" })).toBeNull());
    await userEvent.click(screen.getByRole("radio", { name: "No change" }));
    await waitFor(() => expect(api.calls.filter((c) => c.method === "PUT").at(-1)?.body).toEqual({ answers: { "0": "1" }, flags: [] }));
    await userEvent.click(screen.getByRole("button", { name: "Look at it again" }));
    await waitFor(() => expect(api.calls.filter((c) => c.method === "PUT").at(-1)?.body).toEqual({ answers: {}, flags: [0] }));
    expect(screen.getByRole("button", { name: "Question 1: answered, marked to look at again, on show" })).toHaveAttribute("aria-current", "step");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("heading", { name: "Question 2 of 2" })).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "Your answer" })).toHaveValue("");

    const ask = vi.spyOn(window, "confirm").mockReturnValue(true);
    await userEvent.click(screen.getByRole("button", { name: "Hand in" }));
    expect(ask).toHaveBeenCalledWith("1 not answered. Hand in anyway? You cannot change them after that.");
    expect(await screen.findByText("Not passed this time")).toBeInTheDocument();
    expect(screen.getByText("The right answer").closest("li")).toHaveTextContent("4% decrease");
    expect(screen.getByText("Your choice").closest("li")).toHaveTextContent("No change");
    expect(screen.getAllByText("Solution")).toHaveLength(1);
    await userEvent.click(screen.getByRole("radio", { name: "Not answered" }));
    expect(screen.queryByText("Your choice")).toBeNull();
    expect(await serious(container)).toEqual([]);
  });

  it("has no Sahayak anywhere in the shell while a paper is open, and has it back once the paper is left", async () => {
    const attempt = attemptOf();
    api.routes["POST /practice/demo/sets/s-1/attempts"] = () => ({ body: attempt });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: attempt });
    at("/aptitude/percentages/set-1");
    renderLearn();
    const ways = () => screen.queryAllByRole("button", { name: /Sahayak/ });
    await screen.findByRole("button", { name: "Take it again" });
    expect(ways()).toHaveLength(1);
    // Open when the paper starts: closed with it.
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    expect(screen.getByRole("complementary", { name: "Sahayak" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Take it again" }));
    await screen.findByRole("timer", { name: "Time left" });
    expect(ways()).toHaveLength(0);
    expect(screen.queryByRole("complementary", { name: "Sahayak" })).toBeNull();
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    expect(screen.queryByRole("complementary", { name: "Sahayak" })).toBeNull();
    await userEvent.click(within(await screen.findByRole("navigation", { name: "Learn menu" })).getByRole("link", { name: "Problems" }));
    await waitFor(() => expect(ways()).toHaveLength(1));
    expect(screen.queryByRole("complementary", { name: "Sahayak" })).toBeNull();
  });

  it("has no Sahayak in a phone's \"More\" while a paper is open", async () => {
    window.matchMedia = vi.fn((query: string) => ({ matches: true, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    const attempt = attemptOf();
    api.routes["POST /practice/demo/sets/s-1/attempts"] = () => ({ body: attempt });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: attempt });
    at("/aptitude/percentages/set-1");
    renderLearn();
    const start = await screen.findByRole("button", { name: "Take it again" });
    // On a phone it is in the "More" sheet.
    const inSheet = async () => {
      await userEvent.click(within(screen.getByRole("navigation", { name: "Main tabs" })).getByRole("button", { name: /^More/ }));
      const sheet = await screen.findByRole("dialog", { name: "More" });
      const found = within(sheet).queryByRole("button", { name: /Sahayak/ }) !== null;
      await userEvent.click(within(sheet).getByRole("button", { name: "Close" }));
      return found;
    };
    expect(await inSheet()).toBe(true);
    await userEvent.click(start);
    await screen.findByRole("timer", { name: "Time left" });
    expect(screen.queryByRole("button", { name: /Sahayak/ })).toBeNull();
    expect(await inSheet()).toBe(false);
  });

  it.each([["the button", 600], ["the end of the time", 1]] as const)("sends an answer whose save is still on its way with the hand-in: by %s", async (_, seconds) => {
    let attempt = attemptOf({}, seconds);
    api.routes["POST /practice/demo/sets/s-1/attempts"] = () => ({ body: attempt });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: attempt });
    api.routes["PUT /practice/demo/set-attempts/a-1/answers"] = () => new Promise<never>(() => undefined);
    api.routes["POST /practice/demo/set-attempts/a-1/submit"] = () => {
      attempt = doneAttempt();
      return { body: attempt };
    };
    vi.spyOn(window, "confirm").mockReturnValue(true);
    at("/aptitude/percentages/set-1");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Take it again" }));
    fireEvent.click(await screen.findByRole("radio", { name: "4% decrease" }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "PUT")).toBe(true));
    if (seconds === 600) fireEvent.click(screen.getByRole("button", { name: "Hand in" }));
    expect(await screen.findByText("Not passed this time", {}, { timeout: 4000 })).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answers: { "0": "0" } });
  });

  it("says a score waits while a contest asks one of its questions", async () => {
    const done = doneAttempt();
    const held = { ...done, result: { ...done.result!, held: true, score: null, percent: null, passed: null, right: null, wrong: null, items: [{ outcome: "held", awarded: null, key: null, solution: null, closed: true }, done.result!.items[1]!] } } as const;
    api.routes["GET /practice/demo/sets/s-1"] = () => ({ body: { ...INTRO_TOOLS, standing: { open: false, taken: 1, best: null }, attempts: [{ id: "a-1", score: null, maxScore: 4, submittedAt: "2026-12-20T10:00:00Z" }] } });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: held });
    at("/aptitude/percentages/set-1");
    const { container } = renderLearn();
    expect(within(await screen.findByRole("region", { name: "Your results" })).getByText("Waiting")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /^See / }));
    expect(await screen.findByText("Your score opens after the contest")).toBeInTheDocument();
    expect(screen.getByText("Its answer opens once the contest with this question ends.")).toBeInTheDocument();
    expect(screen.queryByText("0%")).toBeNull();
    expect(screen.queryByRole("radio", { name: "Wrong" })).toBeNull();
    expect(await serious(container)).toEqual([]);
  });

  it("hands in by itself when the time ends, with what was not kept yet", async () => {
    let attempt = attemptOf({}, 1);
    api.routes["POST /practice/demo/sets/s-1/attempts"] = () => ({ body: attempt });
    api.routes["GET /practice/demo/set-attempts/a-1"] = () => ({ body: attempt });
    // The network is gone for answers: they stay on the page, and the page says so.
    api.routes["PUT /practice/demo/set-attempts/a-1/answers"] = () => ({ status: 503, body: { error: "unavailable" } });
    api.routes["POST /practice/demo/set-attempts/a-1/submit"] = () => {
      attempt = doneAttempt();
      return { body: attempt };
    };
    at("/aptitude/percentages/set-1");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Take it again" }));
    fireEvent.click(await screen.findByRole("radio", { name: "4% decrease" }));
    expect(await screen.findByText(/Not kept yet/)).toBeInTheDocument();
    expect(await screen.findByText("Not passed this time", {}, { timeout: 4000 })).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answers: { "0": "0" } });
    expect(api.calls.filter((c) => c.path.endsWith("/submit"))).toHaveLength(1);
  });
});

describe("a lesson's quiz", () => {
  it("shows after the lesson only while the feature is on, in place", async () => {
    api.routes["GET /practice/demo/lessons/queues"] = () => ({ body: { slug: "queues", title: "Queues", body: "First in.", videoUrl: null, estMinutes: 5, done: false, locked: false, quiz: [], visuals: [], media: [], seo: null, reactions: { up: null, mine: 0 }, textLanguage: "en", textLanguages: ["en"] } });
    api.routes["GET /practice/demo/lessons/queues/quizzes"] = () => ({ body: { quizzes: [{ id: "q-1", kind: "module_quiz", number: null, title: "Queues quiz", questions: 2, minutes: null, standing: null }] } });
    api.routes["GET /practice/demo/sets/q-1"] = () => ({ body: { ...INTRO_TOOLS, id: "q-1", kind: "module_quiz", number: null, title: "Queues quiz", minutes: null, topic: null, attempts: [], standing: { open: false, taken: 0, best: null } } });
    at("/lessons/queues");
    const { unmount } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: "Queues" });
    expect(screen.queryByText("Queues quiz")).toBeNull();
    unmount();
    const { container } = renderLearn(undefined, { features: ["moduleQuizzes"] });
    const quiz = await screen.findByRole("region", { name: "Module quiz" });
    expect(await within(quiz).findByRole("heading", { level: 2, name: "Queues quiz" })).toBeInTheDocument();
    expect(within(quiz).getByText("No time limit")).toBeInTheDocument();
    expect(within(quiz).getByRole("button", { name: "Start the quiz" })).toBeEnabled();
    expect(await serious(container)).toEqual([]);
  });
});

describe("core CS", () => {
  const listed = () => {
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, hubs: [...CATALOG.hubs, { slug: "core-cs", title: "Core CS", subtitle: "", roadmaps: [] }] } });
  };
  const question = (slug: string, title: string, tags: string[], status: string | null = null) => ({ slug, title, difficulty: "easy", tags, patterns: [], companies: [], kind: "mcq", acceptance: null, solvedBy: 0, status });
  const QUESTIONS = [
    question("deadlock-1", "Four conditions", ["cs-os", "deadlocks"], "solved"),
    question("paging-1", "A page fault", ["cs-os", "paging-and-virtual-memory"]),
    question("join-1", "Rows of a left join", ["cs-dbms", "sql-and-joins"]),
    question("vtable-1", "Which function runs?", ["cs-oop", "polymorphism"]),
    question("bigo-1", "Two loops, one inside", ["dsa-concept", "complexity"]),
    question("ages-1", "A father's age", ["aptitude-quant", "ages"]),
  ];
  const asked = (problems: readonly object[]) => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems } });
  };

  it("shows DBMS, Computer Networks and Operating Systems, and names what else it has at the foot", async () => {
    localStorage.setItem(READ_MODE, "practise");
    asked(QUESTIONS);
    at("/core-cs");
    const { container } = renderLearn();
    const subjects = await screen.findByRole("navigation", { name: "Subjects" });
    expect(within(subjects).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([R("/core-cs/dbms"), R("/core-cs/cn"), R("/core-cs/os")]);
    expect(within(subjects).getByRole("link", { name: /^DBMS .*0 of 1 right/ })).toHaveAttribute("aria-current", "page");
    expect(within(subjects).getByRole("link", { name: /^Operating Systems .*1 of 2 right/ })).toBeInTheDocument();
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("link", { name: "Object-oriented programming" })).toHaveAttribute("href", R("/core-cs/oop"));
    expect(main.getByRole("link", { name: "Data structures and complexity" })).toHaveAttribute("href", R("/core-cs/dsa"));
    // Aptitude's are not core CS's.
    expect(main.queryByRole("link", { name: /Quantitative/ })).toBeNull();
    expect(await serious(container)).toEqual([]);
  });

  it("opens the other subjects by their own address, and a topic's questions one at a time", async () => {
    localStorage.setItem(READ_MODE, "practise");
    asked(QUESTIONS);
    at("/core-cs/oop");
    const { unmount } = renderLearn();
    expect((await screen.findAllByText("Polymorphism")).length).toBeGreaterThan(0);
    expect(within(screen.getByRole("navigation", { name: "Subjects" })).getAllByRole("link").every((a) => !a.hasAttribute("aria-current"))).toBe(true);
    unmount();
    at("/core-cs/cs-os-deadlocks");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Deadlocks" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Operating Systems" })).toHaveAttribute("href", R("/core-cs/os?at=deadlocks"));
  });

  it("has the catalog's hub below the subjects, its courses in order", async () => {
    asked(QUESTIONS);
    listed();
    api.routes["GET /practice/demo/catalog/hubs/core-cs"] = () => ({ body: { ...HUB, hub: { ...HUB.hub, slug: "core-cs", title: "Core CS, in depth" } } });
    at("/core-cs");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Core CS, in depth" })).toBeInTheDocument();
    const courses = await screen.findByRole("region", { name: "Lessons and courses, in order" });
    expect(within(within(courses).getByRole("list", { name: "Steps" })).getByRole("heading", { name: /Start with a language/ })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Subjects" }).compareDocumentPosition(courses) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(await serious(container)).toEqual([]);
  });

  it("says it is on its way while there is no hub and no question, and tries again when a read fails", async () => {
    asked([]);
    at("/core-cs");
    const { unmount } = renderLearn();
    expect(await screen.findByText("Core CS is on its way")).toBeInTheDocument();
    // The catalog says so: the hub that is not there is not asked for, a 404 in every visitor's console.
    expect(api.calls.some((c) => c.path.includes("/hubs/"))).toBe(false);
    unmount();
    listed();
    api.routes["GET /practice/demo/catalog/hubs/core-cs"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn();
    expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});

describe("the IDE", () => {
  const ran = (stdout: string) => ({ body: { compiled: true, results: [{ input: "", expectedOutput: null, status: "ran", stdout, result: null, stderr: "", timeMs: 4, memoryKb: 900, checkerMessage: null }] } });

  it("runs code in tabs with input of its own, and keeps them on the device", async () => {
    api.routes["POST /practice/demo/ide/run"] = () => ran("hello 5\n");
    at("/ide");
    const { container, unmount } = renderLearn();
    const editor = await screen.findByRole("textbox", { name: "Your code" });
    expect(editor).toHaveValue("int main() {}\n");
    expect(screen.getByText(ID.readyBody)).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "About this code" })).toHaveTextContent("2 lines");
    expect(await serious(container)).toEqual([]);

    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Language" }), "Python");
    await userEvent.type(screen.getByRole("textbox", { name: "Input" }), "5");
    await userEvent.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText(/hello 5/)).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/ide/run"))?.body).toEqual({ language: "python", source: "print('hello')\n", input: "5" });
    expect(screen.getByText(/Ran to the end · 4 ms/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "New tab" }));
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(["Code 1", "Code 2"]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    // Another tab has its own output.
    expect(screen.getByText(ID.readyBody)).toBeInTheDocument();
    tabs[1]!.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getAllByRole("tab")[0]).toHaveFocus();
    fireEvent.change(screen.getByRole("textbox", { name: "Your code" }), { target: { value: "print(1)" } });
    unmount();
    renderLearn();
    expect(await screen.findByRole("textbox", { name: "Your code" })).toHaveValue("print(1)");
    const ask = vi.spyOn(window, "confirm").mockReturnValue(false);
    await userEvent.click(screen.getByRole("button", { name: "Close Code 1" }));
    expect(ask).toHaveBeenCalled();
    expect(screen.getAllByRole("tab")).toHaveLength(2);
  });

  it("keeps a learner's tabs from the next one on the same device, and takes a visitor's along on signing in", async () => {
    const code = async () => (await screen.findByRole<HTMLTextAreaElement>("textbox", { name: "Your code" })).value;
    const write = async (value: string) => fireEvent.change(await screen.findByRole("textbox", { name: "Your code" }), { target: { value } });
    at("/ide");
    const asha = renderLearn();
    await write("// asha private code");
    asha.unmount();
    // Another account, then nobody, on the same browser.
    api.routes["GET /practice/demo/me"] = () => ({ body: { id: "l2", name: "Ravi", email: "ravi@example.com", emailVerified: true } });
    const ravi = renderLearn();
    expect(await code()).toBe("int main() {}\n");
    ravi.unmount();
    localStorage.removeItem(SESSION);
    const visitor = renderLearn();
    expect(await code()).toBe("int main() {}\n");
    await write("// before signing in");
    visitor.unmount();
    localStorage.setItem(SESSION, "learner-token");
    const back = renderLearn();
    expect(await code()).toBe("// before signing in");
    expect(screen.getAllByRole("tab")).toHaveLength(2);
    expect(localStorage.getItem("parikshaa.learn.demo.ide")).toBeNull();
    back.unmount();
  });

  it("takes the learner's code off the device on signing out; another's there loses only its copies of saved files", () => {
    const tab = (id: string, source: string, saved: string | null) => ({ id, name: id, language: "c", source, input: "", file: saved === null ? null : { id, version: 1, folderId: null, source: saved } });
    const key = "parikshaa.learn.demo.ide.l1";
    localStorage.setItem(key, JSON.stringify({ tabs: [tab("a", "x", "x"), tab("b", "x2", "x"), tab("c", "own", null)], active: "a" }));
    localStorage.setItem("parikshaa.learn.demo.ide.l2", JSON.stringify({ tabs: [tab("a", "x", "x")], active: "a" }));
    localStorage.setItem("parikshaa.learn.demo.ide.l3", JSON.stringify({ tabs: [tab("a", "mine", null)], active: "a" }));
    leaveDesks("demo", "l3");
    expect(readDesk(localStorage.getItem(key))).toMatchObject({ tabs: [{ id: "b" }, { id: "c" }], active: "b" });
    expect(localStorage.getItem("parikshaa.learn.demo.ide.l2")).toBeNull();
    expect(localStorage.getItem("parikshaa.learn.demo.ide.l3")).toBeNull();
  });

  it("asks before signing out with unsaved code: cancel, save it to the account, or drop it", async () => {
    const user = userEvent.setup();
    const leave = async () => {
      await user.click(screen.getByRole("button", { name: "More options" }));
      await user.click(screen.getByRole("menuitem", { name: "Sign out" }));
    };
    const key = "parikshaa.learn.demo.ide.l1";
    at("/ide");
    const { unmount } = renderLearn();
    fireEvent.change(await screen.findByRole("textbox", { name: "Your code" }), { target: { value: "// not saved" } });
    await leave();
    const dialog = await screen.findByRole("dialog", { name: "Save your code before you sign out?" });
    expect(dialog).toHaveTextContent("Code 1");
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(localStorage.getItem(SESSION)).toBe("learner-token");
    expect(localStorage.getItem(key)).toContain("// not saved");

    // A save that fails keeps the learner here, with the code.
    api.routes["POST /practice/demo/saved-code/files"] = () => ({ status: 500, body: { error: "internal" } });
    await leave();
    await user.click(await screen.findByRole("button", { name: "Save and sign out" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Not everything was saved");
    expect(localStorage.getItem(SESSION)).toBe("learner-token");
    api.routes["POST /practice/demo/saved-code/files"] = () => ({ status: 201, body: { id: "f-new", folderId: null, title: "Code 1", language: "cpp", version: 1, updatedAt: "2026-10-27T10:00:00Z" } });
    await user.click(screen.getByRole("button", { name: "Save and sign out" }));
    await waitFor(() => expect(localStorage.getItem(SESSION)).toBeNull());
    expect(api.calls.filter((c) => c.method === "POST" && c.path.endsWith("/saved-code/files")).at(-1)!.body).toMatchObject({ title: "Code 1", source: "// not saved" });
    expect(localStorage.getItem(key)).toBeNull();
    unmount();

    // Dropped: nothing of it stays, and nothing is sent.
    localStorage.setItem(SESSION, "learner-token");
    at("/ide");
    renderLearn();
    fireEvent.change(await screen.findByRole("textbox", { name: "Your code" }), { target: { value: "// drop me" } });
    const before = api.calls.filter((c) => c.path.endsWith("/saved-code/files")).length;
    await leave();
    await user.click(await screen.findByRole("button", { name: "Sign out without saving" }));
    await waitFor(() => expect(localStorage.getItem(SESSION)).toBeNull());
    expect(JSON.stringify(localStorage)).not.toContain("drop me");
    expect(api.calls.filter((c) => c.path.endsWith("/saved-code/files"))).toHaveLength(before);
  });

  it("asks about unsaved code when signing out from a problem's page, which never read who the learner is", async () => {
    localStorage.setItem("parikshaa.learn.demo.ide.l1", JSON.stringify({ tabs: [{ id: "a", name: "Code 1", language: "cpp", source: "// not saved", input: "", file: null }], active: "a" }));
    at("/problems/pair-sum");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    expect(await screen.findByRole("dialog", { name: "Save your code before you sign out?" })).toHaveTextContent("Code 1");
    expect(localStorage.getItem(SESSION)).toBe("learner-token");
  });

  it("has the colours and the code font the learner chose for problems", async () => {
    localStorage.setItem("parikshaa.learn.editor", JSON.stringify({ fontSize: 15, font: "system", colours: "dark" }));
    at("/ide");
    const { container } = renderLearn();
    await screen.findByRole("textbox", { name: "Your code" });
    const editor = container.querySelector(".lg-editor")!;
    expect(editor).toHaveAttribute("data-theme", "dark");
    expect(editor).toHaveClass("lg-own-font");
  });

  it("lets a visitor write but not run, and says why a run was turned away", async () => {
    localStorage.clear();
    at("/ide");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("button", { name: "Run" })).toBeDisabled();
    expect(screen.getByText("Sign in to run code")).toBeInTheDocument();
    unmount();
    localStorage.setItem(SESSION, "learner-token");
    api.routes["POST /practice/demo/ide/run"] = () => ({ status: 429, body: { error: "too_many_runs" } });
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Run" }));
    expect(await screen.findByText(/a lot of runs at once/)).toBeInTheDocument();
  });

  it("saves a tab once, and a file changed elsewhere under a name of its own", async () => {
    const saved: SavedFile = { id: "x", folderId: null, title: "Hello", language: "cpp", bytes: 3, version: 1, updatedAt: "2026-12-20T10:00:00Z" };
    api.routes["POST /practice/demo/saved-code/files"] = () => ({ status: 201, body: saved });
    at("/ide");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Save" }));
    const dialog = screen.getByRole("dialog", { name: "Save this code" });
    const name = within(dialog).getByRole("textbox", { name: "Name" });
    await userEvent.clear(name);
    await userEvent.type(name, "Hello");
    await userEvent.click(within(dialog).getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("tab", { name: "Hello" })).toBeInTheDocument();
    const sent = api.calls.find((c) => c.method === "POST" && c.path.endsWith("/files"))?.body as { id: string };
    expect(sent).toMatchObject({ title: "Hello", folderId: null, language: "cpp", source: "int main() {}\n" });
    expect(sent.id).toMatch(/^[0-9a-f-]{36}$/);

    api.routes["PATCH /practice/demo/saved-code/files/x"] = () => ({ status: 409, body: { error: "stale" } });
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Save" }));
    expect(await within(screen.getByRole("dialog")).findByRole("alert")).toHaveTextContent("saved from somewhere else");
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(api.calls.filter((c) => c.method === "POST" && c.path.endsWith("/files"))).toHaveLength(2));
  });

  it("opens a saved file from its address, and never over a tab's own changes", async () => {
    const file = { id: "f1", folderId: null, title: "BFS", language: "python", bytes: 8, version: 2, updatedAt: "2026-12-20T10:00:00Z", source: "print(2)", input: "7" };
    api.routes["GET /practice/demo/saved-code/files/f1"] = () => ({ body: file });
    at("/ide/f1");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("tab", { name: "BFS" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("textbox", { name: "Input" })).toHaveValue("7");
    fireEvent.change(await screen.findByRole("textbox", { name: "Your code" }), { target: { value: "print(3)" } });
    unmount();
    file.version = 3;
    renderLearn();
    await waitFor(() => expect(api.calls.filter((c) => c.path.endsWith("/files/f1"))).toHaveLength(2));
    await act(async () => undefined);
    expect(screen.getByRole("textbox", { name: "Your code" })).toHaveValue("print(3)");
  });

  it("reads back only tabs it can read", () => {
    expect(readDesk("{}")).toBeNull();
    expect(readDesk('{"tabs":[{"id":"a","name":"A","language":"cobol","source":""}],"active":"a"}')).toBeNull();
    expect(readDesk('{"tabs":[{"id":"a","name":"A","language":"c","source":"x"}],"active":"b"}')).toEqual({ tabs: [{ id: "a", name: "A", language: "c", source: "x", input: "", file: null }], active: "a" });
  });
});

describe("saved code", () => {
  const files: SavedFile[] = [
    { id: "f1", folderId: "d1", title: "BFS", language: "cpp", bytes: 10, version: 1, updatedAt: "2026-12-20T10:00:00Z" },
    { id: "f2", folderId: null, title: "Sums", language: "python", bytes: 10, version: 4, updatedAt: "2026-12-21T10:00:00Z" },
  ];

  it("invites to the editor while empty, and to sign in when signed out", async () => {
    at("/saved-code");
    const { container, unmount } = renderLearn();
    expect(await screen.findByText("No saved code yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open the editor" })).toHaveAttribute("href", R("/ide"));
    expect(await serious(container)).toEqual([]);
    unmount();
    localStorage.clear();
    renderLearn();
    expect(await within(screen.getByRole("main")).findByRole("link", { name: /Sign in/ })).toBeInTheDocument();
  });

  it("shows files by folder, moves, renames and deletes them", async () => {
    api.routes["GET /practice/demo/saved-code"] = () => ({ body: { folders: [{ id: "d1", name: "Graphs", files: 1 }], files } });
    api.routes["PATCH /practice/demo/saved-code/files/f2"] = () => ({ body: { ...files[1], version: 5 } });
    api.routes["DELETE /practice/demo/saved-code/files/f2"] = () => ({ status: 204, body: null });
    api.routes["POST /practice/demo/saved-code/folders"] = () => ({ status: 409, body: { error: "limit_reached", message: "You can keep 40 folders" } });
    at("/saved-code");
    const { container } = renderLearn();
    expect(await screen.findByRole("link", { name: "BFS" })).toHaveAttribute("href", R("/ide/f1"));
    expect(await serious(container)).toEqual([]);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Folder of Sums" }), "Graphs");
    await waitFor(() => expect(api.calls.find((c) => c.method === "PATCH")?.body).toEqual({ version: 4, folderId: "d1" }));
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await userEvent.click(screen.getByRole("button", { name: "Delete Sums" }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "DELETE" && c.path.endsWith("/f2"))).toBe(true));
    await userEvent.click(screen.getByRole("button", { name: "New folder" }));
    const dialog = screen.getByRole("dialog", { name: "New folder" });
    await userEvent.type(within(dialog).getByRole("textbox", { name: "Folder name" }), "Trees");
    await userEvent.click(within(dialog).getByRole("button", { name: "Save" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("You can keep 40 folders");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await userEvent.click(within(screen.getByRole("navigation", { name: "Folders" })).getByRole("link", { name: /Graphs/ }));
    expect(await screen.findByRole("heading", { level: 2, name: "Graphs" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Sums" })).toBeNull();
  });
});
