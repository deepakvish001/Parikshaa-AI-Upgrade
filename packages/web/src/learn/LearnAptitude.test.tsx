import { onlineManager } from "@tanstack/react-query";
import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Problem, ProblemSummary, Submission } from "../practice/client.ts";
import { CHOICE } from "./choice.tsx";
import { fakeApi, inTextLang, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { AT } from "./LearnAptitudeTopics.tsx";
import { QA } from "./question-area.tsx";
import { AP, pickQuick } from "./LearnAptitude.tsx";
import { aptitudeOf } from "./questions.ts";
import { tagWords } from "./tag-words.ts";
import { chooseTextLang, TEXT_KEY, TEXT_MISSED } from "./text-lang.ts";
import { TL } from "./TextLang.tsx";
import { D } from "./text.ts";
import { LV } from "./visuals.tsx";

// A screen is a chunk of its own: the first one is slow to load on a busy machine.
configure({ asyncUtilTimeout: 5000 });

/**
 * Aptitude in Learn (tracker row 140, K2-8) against a fake of the practice
 * site's API: its sections as folders, a topic's set (palette, a
 * question, Check, the explanation only by the API's rules, earlier answers),
 * the result, the misses, ten at random, signed out, the states, and axe finding nothing.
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
const summary = (slug: string, title: string, tags: string[], extra: Partial<ProblemSummary> = {}): ProblemSummary => ({
  slug,
  title,
  difficulty: "easy",
  tags,
  patterns: [],
  companies: [],
  kind: "mcq",
  acceptance: 0.5,
  solvedBy: 4,
  status: null,
  ...extra,
});
const PROBLEMS: readonly ProblemSummary[] = [
  summary("chai-price", "A price that rises, then falls", ["aptitude-quant", "percentages"], { status: "attempted" }),
  summary("discount", "Two discounts", ["aptitude-quant", "percentages"], { status: "solved" }),
  summary("interest", "Simple and compound interest", ["aptitude-quant", "interest"], { kind: "numeric", difficulty: "medium" }),
  summary("rc-mess", "Reading: the mess committee", ["aptitude-verbal", "reading-comprehension"], { difficulty: "medium" }),
  summary("process", "What is a process?", ["Operating Systems", "Process Management"]),
  summary("pair-sum", "Pair with target sum", ["arrays"], { kind: "code" }),
  summary("loops-q1", "Loops: question 1", ["dsa", "loops"], { status: "attempted" }), // a lesson's quiz: never here, not among the misses either
];
const chai = (over: Partial<Problem> = {}): Problem => ({
  slug: "chai-price",
  title: "A price that rises, then falls",
  difficulty: "easy",
  tags: ["aptitude-quant", "percentages"],
  question: {
    id: "q1",
    kind: "mcq",
    stem: "A tea stall raises the price of a chai by **20%**, then cuts it by 20%. The change?",
    maxScore: 1,
    translations: {},
    images: [],
    passage: null,
    options: ["4% decrease", "No change", "4% increase", "5% decrease"],
    multiple: false,
    negativeMarks: 0,
  } as unknown as Problem["question"],
  editorial: null,
  editorialLocked: true,
  acceptance: 0.5,
  solvedBy: 4,
  status: "attempted",
  contest: null,
  ...over,
});
const WRONG_B: Submission = { id: "s1", language: null, answer: "1", status: "wrong_answer", passed: 0, total: 1, timeMs: null, memoryKb: null, createdAt: "2026-11-17T10:00:00Z", inContest: false };
const EXPLAINED = "### Understand\nThe second change is on the new price.\n\n> **Shortcut:** 20 − 20 − 4 = −4.";

let api: FakeApi;
let problem: Problem;
let submissions: Submission[];
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  problem = chai();
  submissions = [WRONG_B];
  api = fakeApi();
  api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS } });
  api.routes["GET /practice/demo/problems/chai-price"] = () => ({ body: problem });
  api.routes["GET /practice/demo/problems/chai-price/submissions"] = () => ({ body: { submissions } });
  api.routes["GET /practice/demo/problems/discount"] = () => ({ body: chai({ slug: "discount", title: "Two discounts", status: "solved", editorial: EXPLAINED, editorialLocked: false }) });
  api.routes["GET /practice/demo/problems/discount/submissions"] = () => ({ body: { submissions: [] } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

describe("aptitude's sections and topics", () => {
  it("are the choice and number problems by their first two tags, aptitude's sections first", () => {
    const sections = aptitudeOf(PROBLEMS);
    expect(sections.map((s) => [s.id, s.topics.map((t) => [t.slug, t.name, t.problems.length])])).toEqual([
      ["aptitude-quant", [["aptitude-quant-percentages", "Percentages", 2], ["aptitude-quant-interest", "Interest", 1]]],
      ["aptitude-verbal", [["aptitude-verbal-reading-comprehension", "Reading comprehension", 1]]],
      ["Operating Systems", [["operating-systems-process-management", "Process Management", 1]]],
    ]);
    expect(tagWords("time-and-work")).toBe("Time and work");
    expect([tagWords("dsa"), tagWords("sql"), tagWords("dp-on-trees")]).toEqual(["DSA", "SQL", "DP on trees"]);
    expect(tagWords("Process Management")).toBe("Process Management");
  });
});

describe("the aptitude page", () => {
  beforeEach(() => localStorage.setItem("parikshaa.learn.read-mode", "practise"));

  it("has a card for each section with something in it, the ways in, and its topics as folders of questions", async () => {
    at("/aptitude");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Aptitude" })).toBeInTheDocument();
    const cards = await screen.findByRole("navigation", { name: QA.sections });
    expect(within(cards).getByRole("link", { name: /^Quantitative .*1 of 3 right/ })).toHaveAttribute("aria-current", "page");
    expect(within(cards).getByRole("link", { name: /^Verbal .*0 of 1 right/ })).toHaveAttribute("href", `/practice/${SITE}/aptitude/verbal`);
    // Nothing on reasoning here: no card for it.
    expect(within(cards).queryByRole("link", { name: /^Reasoning/ })).toBeNull();
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("link", { name: QA.mistake })).toHaveAttribute("href", `/practice/${SITE}/aptitude/misses`);
    expect(main.getByRole("link", { name: QA.quick })).toHaveAttribute("href", `/practice/${SITE}/aptitude/quick`);
    // No mock made here: no timed way in.
    expect(main.queryByRole("link", { name: /Timed mock/ })).toBeNull();
    expect(main.getAllByText("Percent and money").length).toBeGreaterThan(0);
    // A code problem and a lesson's own question are not here.
    expect(screen.queryByText("Pair with target sum")).toBeNull();
    expect(screen.queryByText("Loops: question 1")).toBeNull();
    // Core CS has a page of its own, off here: its questions are by their own address, named at the foot.
    expect(main.getByRole("link", { name: "Operating Systems" })).toHaveAttribute("href", expect.stringMatching(new RegExp(`^/practice/${SITE}/aptitude/`)));
    expect(await violations(container)).toEqual([]);
  });

  it("opens a section on its own address", async () => {
    at("/aptitude/verbal");
    renderLearn();
    const cards = await screen.findByRole("navigation", { name: QA.sections });
    expect(within(cards).getByRole("link", { name: /^Verbal/ })).toHaveAttribute("aria-current", "page");
    expect(within(cards).getByRole("link", { name: /^Quantitative/ })).not.toHaveAttribute("aria-current");
  });

  it("reads a topic: each question with its choices, and how it is worked out only where the site has opened it", async () => {
    localStorage.setItem("parikshaa.learn.read-mode", "read");
    at("/aptitude/quant?at=percentages");
    const { container } = renderLearn();
    const shut = (await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" })).closest("section")!;
    const open = screen.getByRole("heading", { level: 2, name: "Two discounts" }).closest("section")!;
    expect(await within(shut).findByText("4% decrease")).toBeInTheDocument();
    expect(within(shut).getByText(QA.closed)).toBeInTheDocument();
    expect(within(shut).queryByRole("heading", { name: QA.worked })).toBeNull();
    expect(within(shut).getByRole("link", { name: `${QA.answer}: A price that rises, then falls` })).toHaveAttribute("href", `/practice/${SITE}/aptitude/aptitude-quant-percentages?q=chai-price`);
    expect(await within(open).findByRole("heading", { name: QA.worked })).toBeInTheDocument();
    expect(within(open).getByText("The second change is on the new price.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("signed out: the topics without standing, and a way to sign in", async () => {
    localStorage.removeItem(SESSION);
    at("/aptitude");
    renderLearn();
    expect(await screen.findByText(en(AT.signedOut))).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /mistake/ })).toBeNull();
    expect(within(screen.getByRole("main")).getByRole("link", { name: /Sign in/ })).toHaveAttribute("href", `/practice/${SITE}/signin?next=aptitude`);
  });

  it("with no choice questions: says so, and points to Problems", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [PROBLEMS[5]] } });
    at("/aptitude");
    renderLearn();
    expect(await screen.findByRole("heading", { name: AT.noneTitle })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: AT.toPractice })).toHaveAttribute("href", `/practice/${SITE}/practice`);
  });

  it("loading, failed with a retry, and offline", async () => {
    let fail = true;
    api.routes["GET /practice/demo/problems"] = () => (fail ? { status: 500, body: { error: "internal" } } : { body: { problems: PROBLEMS } });
    at("/aptitude");
    const first = renderLearn();
    expect(screen.getAllByText(/loading/i).length).toBeGreaterThan(0);
    const retry = await screen.findByRole("button", { name: /Try again/i });
    fail = false;
    await userEvent.click(retry);
    expect(await screen.findByRole("navigation", { name: QA.sections })).toBeInTheDocument();
    first.unmount();
    act(() => onlineManager.setOnline(false));
    renderLearn();
    await waitFor(() => expect(screen.getByText("This shows once the network is back.")).toBeInTheDocument());
    expect(within(screen.getByRole("main")).getByRole("heading", { level: 1 })).toHaveTextContent("Aptitude");
  });
});

describe("a topic's set", () => {
  it("answers wrong: marks only the chosen option, keeps the explanation shut with the tries, and never names the right one", async () => {
    api.routes["POST /practice/demo/problems/chai-price/submit"] = () => {
      submissions = [{ ...WRONG_B, id: "s2", answer: "2" }, ...submissions];
      return { body: { status: "wrong_answer", passed: 0, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], submissionId: "s2", firstSolve: false } };
    };
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Percentages" })).toBeInTheDocument();
    const palette = screen.getByRole("navigation", { name: en(AP.palette) });
    expect(within(palette).getByRole("button", { name: "Question 1: tried, not right yet, on show" })).toHaveAttribute("aria-current", "step");
    expect(within(palette).getByRole("button", { name: "Question 2: right" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" })).toBeInTheDocument();
    expect(screen.getByText("20%")).toBeInTheDocument();
    expect(await screen.findByText("The explanation opens once you get it right, or after 3 wrong tries (1/3).")).toBeInTheDocument();
    // The earlier answer, by its letter.
    const earlier = screen.getByRole("region", { name: en(AP.earlier) });
    expect(earlier).toHaveTextContent("B");
    expect(earlier).toHaveTextContent(en(AP.wrong));

    const check = screen.getByRole("button", { name: en(AP.check) });
    expect(check).toBeDisabled();
    await userEvent.click(screen.getByRole("radio", { name: "4% increase" }));
    await userEvent.click(check);
    await waitFor(() => expect(container.querySelector(".la-v-title")).toHaveTextContent(en(AP.wrong)));
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answer: "2" });
    expect(screen.getByRole("radio", { name: "4% increase" })).toHaveAccessibleDescription(en(CHOICE.wrong));
    // The right option is not marked.
    expect(screen.getByRole("radio", { name: "4% decrease" })).not.toHaveAccessibleDescription(en(CHOICE.right));
    expect(container.querySelectorAll(".ln-right")).toHaveLength(0);
    expect(await screen.findByText("The explanation opens once you get it right, or after 3 wrong tries (2/3).")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: en(AP.askWhy) })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("answers right: the option marked right, the explanation and its shortcut open, coins shown", async () => {
    api.routes["POST /practice/demo/problems/chai-price/submit"] = () => {
      problem = chai({ status: "solved", editorial: EXPLAINED, editorialLocked: false });
      return { body: { status: "passed", passed: 1, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], submissionId: "s3", firstSolve: true, reward: { coins: 5, reasons: ["solve"] } } };
    };
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("radio", { name: "4% decrease" }));
    await userEvent.click(screen.getByRole("button", { name: en(AP.check) }));
    await waitFor(() => expect(api.calls.some((c) => c.path.endsWith("/submit"))).toBe(true));
    expect(await screen.findByText("+5 coins")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "4% decrease" })).toHaveAccessibleDescription(en(CHOICE.right));
    const explanation = await screen.findByRole("region", { name: en(AP.explanation) });
    expect(explanation).toHaveTextContent("The second change is on the new price.");
    expect(explanation).toHaveTextContent("Shortcut: 20 − 20 − 4 = −4.");
    expect(await violations(container)).toEqual([]);
  });

  it("draws its pictures (P25b): the stem's figure with its 800 and 1600 px renditions, a picture option named by its alt, the explanation's", async () => {
    const big = {
      key: "bill",
      url: `/api/learn-media/${"d".repeat(64)}.webp`,
      width: 1200,
      height: 600,
      small: { url: `/api/learn-media/${"d".repeat(64)}-800.webp`, width: 800, height: 400 },
      alt: "A chai stall's bill: 12 rupees",
      caption: "The bill before the rise",
    };
    const tag = { key: "tag", url: `/api/learn-media/${"e".repeat(64)}.webp`, width: 300, height: 120, small: null, alt: "A price tag of 4% off", caption: null };
    const shown = chai({
      status: "solved",
      editorial: "The bill again:\n\n[[img:bill]]",
      editorialLocked: false,
      question: { ...chai().question, stem: "Look at the bill.\n\n[[img:bill]]\n\nThe change?", options: ["[[img:tag]]", "No change"] } as unknown as Problem["question"],
    });
    api.routes["GET /practice/demo/problems/chai-price"] = () => ({ body: { ...shown, media: [big, tag] } });
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    expect(await screen.findByRole("radio", { name: tag.alt })).toBeInTheDocument();
    const figures = await screen.findAllByRole("button", { name: /Enlarge picture/ });
    // The stem's and the explanation's.
    expect(figures).toHaveLength(2);
    expect(within(figures[0]!).getByRole("img", { name: big.alt })).toHaveAttribute("srcset", `/api/learn-media/${"d".repeat(64)}-800.webp 800w, ${big.url} 1200w`);
    expect(screen.getAllByText(big.caption)[0]).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("[[img:");
    expect(await violations(container)).toEqual([]);
  });

  it("draws an MCQ's figures under its stem and passage (images[], no marker): a listed one as a picture, one not listed as its alt", async () => {
    const [shown, hidden, passed] = ["a", "b", "c"].map((c) => c.repeat(64));
    // As the API lists a figure: its use `stem-<n>`, its hash in the address. The second figure is hidden by staff
    // (not listed); the passage's has no use of its own (only its alt).
    const figure = { key: "stem-1", url: `/api/learn-media/${shown}.webp`, width: 1200, height: 600, small: { url: `/api/learn-media/${shown}-800.webp`, width: 800, height: 400 }, alt: "Four shapes, each with one more side", caption: null };
    const question = {
      ...chai().question,
      stem: "Which shape comes next?",
      images: [
        { media: shown, alt: "Four shapes, each with one more side" },
        { media: hidden, alt: "The same four shapes, turned" },
      ],
      passage: { id: "p1", text: "The shapes below follow one rule.", images: [{ media: passed, alt: "A rule card: add one side" }] },
    } as unknown as Problem["question"];
    api.routes["GET /practice/demo/problems/chai-price"] = () => ({ body: { ...chai({ question }), media: [figure] } });
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    const enlarge = await screen.findByRole("button", { name: /Enlarge picture/ });
    expect(within(enlarge).getByRole("img", { name: figure.alt })).toHaveAttribute("srcset", `${figure.small.url} 800w, ${figure.url} 1200w`);
    // Only the listed one is a picture; the hidden one and the passage's are their alt, in the stem's and passage's blocks.
    expect(screen.getAllByRole("button", { name: /Enlarge picture/ })).toHaveLength(1);
    const alts = screen.getAllByRole("figure", { name: en(LV.picture) });
    expect(alts.map((f) => f.textContent)).toEqual(["A rule card: add one side", "The same four shapes, turned"]);
    expect(screen.queryByRole("img", { name: "The same four shapes, turned" })).toBeNull();
    expect(alts[1]!.closest(".qz-s")).not.toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("keeps the explanation shut while a contest with the question runs", async () => {
    problem = chai({ contest: { slug: "weekly", title: "Weekly round", endsAt: "2026-11-18T20:00:00Z" } });
    at("/aptitude/aptitude-quant-percentages");
    renderLearn();
    expect(await screen.findByText(en(AP.lockedContest))).toBeInTheDocument();
    expect(screen.queryByText(/3 wrong tries/)).toBeNull();
  });

  it("moves through the palette and with Next, the question's heading taking the focus", async () => {
    at("/aptitude/aptitude-quant-percentages");
    renderLearn();
    await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" });
    await userEvent.click(await screen.findByRole("button", { name: en(AP.skip) }));
    const second = await screen.findByRole("heading", { level: 2, name: "Two discounts" });
    await waitFor(() => expect(second).toHaveFocus());
    expect(await screen.findByRole("region", { name: en(AP.explanation) })).toHaveTextContent("The second change");
    // Back to the topic's own folder.
    expect(screen.getByRole("link", { name: "Back to Quantitative" })).toHaveAttribute("href", `/practice/${SITE}/aptitude/quant?at=percentages`);
    await userEvent.click(screen.getByRole("button", { name: /^Question 1:/ }));
    expect(await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" })).toBeInTheDocument();
  });

  it("opens on the question the address asks for, and answers by its keys: a letter chooses, Enter checks, then goes on", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS.map((p) => (p.slug === "discount" ? { ...p, status: null } : p)) } });
    api.routes["GET /practice/demo/problems/discount"] = () => ({ body: chai({ slug: "discount", title: "Two discounts", status: null }) });
    api.routes["POST /practice/demo/problems/chai-price/submit"] = () => ({ body: { status: "passed", passed: 1, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], submissionId: "s3", firstSolve: false } });
    at("/aptitude/aptitude-quant-percentages?q=discount");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "Two discounts" })).toBeInTheDocument();
    unmount();
    at("/aptitude/aptitude-quant-percentages");
    renderLearn();
    await screen.findByRole("radio", { name: "4% decrease" });
    await userEvent.keyboard("b");
    expect(screen.getByRole("radio", { name: "No change" })).toBeChecked();
    await userEvent.keyboard("a");
    expect(screen.getByRole("radio", { name: "4% decrease" })).toBeChecked();
    // No fifth choice.
    await userEvent.keyboard("e");
    expect(screen.getByRole("radio", { name: "4% decrease" })).toBeChecked();
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("status")).toHaveTextContent(en(AP.right));
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answer: "0" });
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("heading", { level: 2, name: "Two discounts" })).toBeInTheDocument();
  });

  it("marks a question, asks before finishing with some not answered, and sums up what was answered", async () => {
    api.routes["POST /practice/demo/problems/chai-price/submit"] = () => ({ body: { status: "wrong_answer", passed: 0, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], submissionId: "s2", firstSolve: false } });
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("radio", { name: "No change" }));
    await userEvent.click(screen.getByRole("button", { name: en(AP.mark) }));
    expect(screen.getByRole("button", { name: en(AP.marked) })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Question 1: tried, not right yet, marked, on show" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: en(AP.check) }));
    await waitFor(() => expect(container.querySelector(".la-v-title")).toHaveTextContent(en(AP.wrong)));
    expect(screen.getByText(/^1 of 2 answered\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: en(AP.finish) }));
    const ask = screen.getByRole("dialog", { name: en(AP.finishNow) });
    expect(ask).toHaveTextContent(en(AP.notAnsweredOne));
    await userEvent.click(within(ask).getByRole("button", { name: en(AP.keepOn) }));
    expect(screen.queryByRole("dialog")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: en(AP.finish) }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: en(AP.finish) }));
    expect(await screen.findByRole("heading", { level: 1, name: "Percentages" })).toHaveFocus();
    expect(screen.getByText("0/2")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "2 questions to look at again" })).toBeInTheDocument();
    const rows = within(screen.getByRole("region", { name: en(AP.yours) })).getAllByRole("listitem");
    expect(rows[0]).toHaveTextContent("You chose B");
    expect(rows[1]).toHaveTextContent(en(AP.blank));
    expect(screen.getByRole("link", { name: en(AP.doneHere) })).toHaveAttribute("href", `/practice/${SITE}/aptitude/quant?at=percentages`);
    expect(await violations(container)).toEqual([]);
    // Back to one of them, its last check as it was; and again from the start, nothing chosen.
    await userEvent.click(within(rows[0]!).getByRole("button", { name: /Look at it/ }));
    expect(await screen.findByRole("radio", { name: "No change" })).toBeChecked();
    await userEvent.click(screen.getByRole("button", { name: en(AP.finish) }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: en(AP.finish) }));
    await userEvent.click(await screen.findByRole("button", { name: en(AP.again) }));
    expect(await screen.findByRole("radio", { name: "No change" })).not.toBeChecked();
  });

  it("signed out: reads the question, and Check asks to sign in and come back", async () => {
    localStorage.removeItem(SESSION);
    at("/aptitude/aptitude-quant-percentages");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(AP.signInToCheck) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("aptitude/aptitude-quant-percentages")}`);
    expect(screen.queryByRole("button", { name: en(AP.check) })).toBeNull();
  });

  it("a topic that is not there says so", async () => {
    at("/aptitude/aptitude-quant-geometry");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(AP.missingTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Aptitude" })).toHaveAttribute("href", `/practice/${SITE}/aptitude`);
  });
});

describe("the misses", () => {
  it("are every question tried and not right yet", async () => {
    at("/aptitude/misses");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(AP.missesTitle) })).toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: en(AP.palette) })).getAllByRole("button")).toHaveLength(1);
    expect(await screen.findByRole("heading", { level: 2, name: "A price that rises, then falls" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("none left: says so", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS.map((p) => ({ ...p, status: p.status === "attempted" ? "solved" : p.status })) } });
    at("/aptitude/misses");
    renderLearn();
    expect(await screen.findByRole("heading", { name: en(AP.missesNone) })).toBeInTheDocument();
  });
});

describe("ten at random", () => {
  it("are aptitude's own, those not yet right first; any of the site's where it has none", () => {
    const many = Array.from({ length: 14 }, (_, i) => summary(`q-${i}`, `Question ${i}`, ["aptitude-quant", "ages"], { status: i < 6 ? "solved" : null }));
    const ten = pickQuick([...many, ...PROBLEMS.slice(4)], () => 0.5);
    expect(ten).toHaveLength(10);
    expect(ten.filter((slug) => Number(slug.slice(2)) >= 6)).toHaveLength(8);
    expect(pickQuick([PROBLEMS[4]!, PROBLEMS[5]!, PROBLEMS[6]!])).toEqual(["process"]);
  });

  it("stay the same ten while they are answered, on their own page", async () => {
    at("/aptitude/quick");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(AP.quickTitle) })).toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: en(AP.palette) })).getAllByRole("button")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Back to Aptitude" })).toHaveAttribute("href", `/practice/${SITE}/aptitude`);
  });
});

describe("a question in the reading language (tracker row 142q, H5/H6)", () => {
  const HG = {
    title: "Daam jo badhta hai, phir girta hai",
    question: {
      ...chai().question,
      stem: "Ek chai ki tapri chai ka daam **20%** badhati hai, phir 20% ghatati hai. Badlav kitna?",
      options: ["4% kam", "Koi badlav nahi", "4% zyada", "5% kam"],
    },
    editorial: "### Samjho\nDoosra badlav naye daam par hai.",
  } as Partial<Problem>;
  beforeEach(() => {
    api.routes["GET /practice/demo/problems"] = (url) => ({
      body: {
        problems: PROBLEMS.map((p) =>
          url.searchParams.get("textLang") === null ? p
          : p.slug !== "chai-price" ? { ...p, textLanguages: ["en"] }
          : url.searchParams.get("textLang") === "hi-Latn" ? { ...p, title: HG.title!, textLanguages: ["en", "hi-Latn"] }
          : { ...p, textLanguages: ["en", "hi-Latn"] },
        ),
      },
    });
    api.routes["GET /practice/demo/problems/chai-price"] = (url) => ({ body: inTextLang(url, problem, HG) });
    api.routes["GET /practice/demo/problems/discount"] = (url) => ({ body: inTextLang(url, chai({ slug: "discount", title: "Two discounts", status: "solved", editorial: EXPLAINED, editorialLocked: false })) });
  });
  afterEach(() => chooseTextLang("en"));

  it("has the switch in the card's head, EN | HG, and turns the question to Hinglish keeping the chosen option", async () => {
    // A site with no written topics (its screen off): that read fails in each language, and takes nothing off the page.
    api.routes["GET /practice/demo/aptitude"] = () => ({ status: 403, body: { error: "feature_off" } });
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    const reading = await screen.findByRole("radiogroup", { name: en(TL.label) });
    expect(container.querySelector(".qz-q .vk-bh")).toContainElement(reading);
    expect(within(reading).getByRole("radio", { name: "English (EN)" })).toBeChecked();
    expect(container.querySelector(".qz-s")).toHaveAttribute("lang", "en");
    await userEvent.click(screen.getByRole("radio", { name: "4% increase" }));
    await userEvent.click(within(reading).getByRole("radio", { name: "Hinglish (HG)" }));
    expect(await screen.findByRole("heading", { level: 2, name: HG.title! })).toHaveAttribute("lang", "en-IN");
    await waitFor(() => expect(container.querySelector(".qz-s")).toHaveTextContent("Ek chai ki tapri"));
    expect(container.querySelector(".qz-s")).toHaveAttribute("lang", "en-IN");
    // The same option, by its place, now in Hinglish; the switch keeps the focus.
    expect(screen.getByRole("radio", { name: "4% zyada" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Hinglish (HG)" })).toHaveFocus();
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    expect(api.calls.filter((c) => c.path === "/practice/demo/problems/chai-price")).toHaveLength(2);
    expect(await violations(container)).toEqual([]);
    // What is checked is the option's place, whatever the language.
    api.routes["POST /practice/demo/problems/chai-price/submit"] = () => ({ body: { status: "wrong_answer", passed: 0, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], submissionId: "s2", firstSolve: false } });
    await userEvent.click(screen.getByRole("button", { name: en(AP.check) }));
    await waitFor(() => expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answer: "2" }));
  });

  it("turns the heading with the stem, from the question's own read, its lang the language on show", async () => {
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    const reading = await screen.findByRole("radiogroup", { name: en(TL.label) });
    await screen.findByRole("radio", { name: "4% increase" });
    // The question and the list in Hinglish held back; then the question comes and the list (over a megabyte) does not.
    const list = api.routes["GET /practice/demo/problems"]!;
    const question = api.routes["GET /practice/demo/problems/chai-price"]!;
    let release: (() => void) | null = null;
    api.routes["GET /practice/demo/problems"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? new Promise(() => undefined) : list(url));
    api.routes["GET /practice/demo/problems/chai-price"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? new Promise((resolve) => (release = () => resolve(question(url)))) : question(url));
    await userEvent.click(within(reading).getByRole("radio", { name: "Hinglish (HG)" }));
    await waitFor(() => expect(release).not.toBeNull());
    // While both wait, the English on show is marked English.
    expect(screen.getByRole("heading", { level: 2, name: "A price that rises, then falls" })).toHaveAttribute("lang", "en");
    expect(container.querySelector(".qz-s")).toHaveAttribute("lang", "en");
    await act(async () => release?.());
    expect(await screen.findByRole("heading", { level: 2, name: HG.title! })).toHaveAttribute("lang", "en-IN");
    expect(container.querySelector(".qz-s")).toHaveTextContent("Ek chai ki tapri");
  });

  it("keeps the question, the option picked and the switch when the Hinglish read fails, back in English, and says so", async () => {
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    const reading = await screen.findByRole("radiogroup", { name: en(TL.label) });
    await userEvent.click(await screen.findByRole("radio", { name: "4% increase" }));
    // The network fails while the browser says it is online (a timeout, lie-fi).
    const list = api.routes["GET /practice/demo/problems"]!;
    const question = api.routes["GET /practice/demo/problems/chai-price"]!;
    const down = () => Promise.reject(new TypeError("Failed to fetch"));
    api.routes["GET /practice/demo/problems"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? down() : list(url));
    api.routes["GET /practice/demo/problems/chai-price"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? down() : question(url));
    await userEvent.click(within(reading).getByRole("radio", { name: "Hinglish (HG)" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(TEXT_MISSED["hi-Latn"]));
    expect(within(reading).getByRole("radio", { name: "English (EN)" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "4% increase" })).toBeChecked();
    expect(screen.getByRole("heading", { level: 2, name: "A price that rises, then falls" })).toHaveAttribute("lang", "en");
    expect(container.querySelector(".qz-s")).toHaveAttribute("lang", "en");
    expect(screen.queryByRole("heading", { name: en(D.failedTitle) })).not.toBeInTheDocument();
    expect(localStorage.getItem(TEXT_KEY)).toBe("en");
    expect(await violations(container)).toEqual([]);
  });

  it("opens in Hinglish after a reload, and an English-only question says so", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    at("/aptitude/aptitude-quant-percentages");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: HG.title! })).toBeInTheDocument();
    expect(await screen.findByRole("radio", { name: "Koi badlav nahi" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Question 2: right" }));
    expect(await screen.findByRole("heading", { level: 2, name: "Two discounts" })).toHaveAttribute("lang", "en");
    expect(await screen.findByText(en(TL.onlyEn))).toBeInTheDocument();
    expect(screen.queryByRole("radiogroup", { name: en(TL.label) })).not.toBeInTheDocument();
    expect(container.querySelector(".qz-q .vk-bh .tl-only")).toHaveTextContent("English");
    expect(await violations(container)).toEqual([]);
  });
});
