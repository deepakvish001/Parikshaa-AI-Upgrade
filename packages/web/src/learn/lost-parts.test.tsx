import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { D } from "./text.ts";

/**
 * Learn's parts whose own files never come (staging, 24 Dec 2026): each takes only its own place, never the shell or the
 * lesson around it, and a dialog that did not open says so.
 */

const gone = vi.hoisted(() => () => {
  throw new Error("403");
});
vi.mock("./Aaj.tsx", gone);
vi.mock("./LearnSahayak.tsx", gone);
vi.mock("./search.tsx", gone);
vi.mock("./streak-pop.tsx", gone);
vi.mock("./leave-dialog.tsx", gone);
vi.mock("./discussion.tsx", gone);
vi.mock("./module-quiz.tsx", gone);
vi.mock("./report-problem.tsx", gone);

const wait = { timeout: 8000 };
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const shell = () => screen.getByRole("navigation", { name: "Learn menu" });
let api: FakeApi;

beforeEach(() => {
  localStorage.clear();
  // The sheet practised, not read: the menu stands in the side bar, not its folders.
  localStorage.setItem("parikshaa.learn.read-mode", "practise");
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a part that never comes", () => {
  it("home: the page says so, the rail beside it is empty, and the shell stays", async () => {
    at("");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "This page did not load" }, wait)).toBeInTheDocument();
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(shell()).toBeInTheDocument();
  }, 20_000);

  it("Sahayak: said in its pane, beside the page", async () => {
    at("/sheet");
    renderLearn();
    await screen.findByRole("heading", { level: 1 }, wait);
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    const pane = await screen.findByRole("complementary", { name: "Sahayak" });
    await waitFor(() => expect(pane).toHaveTextContent("This page did not load"), wait);
    expect(shell()).toBeInTheDocument();
    expect(document.querySelector("#ln-main h1")).toBeInTheDocument();
  }, 20_000);

  it("Sahayak beside a problem: the statement and the editor stay", async () => {
    at("/problems/two-sum");
    renderLearn();
    await waitFor(() => expect(document.querySelector(".lw-editor")).toBeInTheDocument(), wait);
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    expect(await screen.findByRole("heading", { name: "This page did not load" }, wait)).toBeInTheDocument();
    expect(document.querySelector(".lw-editor")).toBeInTheDocument();
  }, 20_000);

  it("search, the streak's panel and the question before signing out: closed again, and said above the page", async () => {
    localStorage.setItem("parikshaa.learn.demo.ide.l1", JSON.stringify({ tabs: [{ id: "a", name: "Code 1", language: "cpp", source: "// not saved", input: "", file: null }], active: "a" }));
    at("/sheet");
    renderLearn(undefined, { features: ["streakPanel"] });
    await screen.findByRole("heading", { level: 1 }, wait);
    const said = async () => {
      expect(await screen.findByText(D.lostPart[0], {}, wait)).toBeInTheDocument();
      expect(shell()).toBeInTheDocument();
      await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
      expect(screen.queryByText(D.lostPart[0])).toBeNull();
    };
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await said();
    const streak = await screen.findByRole("button", { name: /^Streak/ });
    await userEvent.click(streak);
    await said();
    expect(streak).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    await said();
    // Not asked, so not signed out: the code on this device is safe.
    expect(localStorage.getItem(SESSION)).toBe("learner-token");
  }, 40_000);

  it("a lesson's quiz, discussion and report: the lesson stays, with nothing in their place", async () => {
    api.routes["GET /practice/demo/lessons/queues"] = () => ({ body: { slug: "queues", title: "Queues", body: "First in.", videoUrl: null, estMinutes: 5, done: false, locked: false, quiz: [], visuals: [], media: [], seo: null, reactions: { up: null, mine: 0 }, textLanguage: "en", textLanguages: ["en"] } });
    at("/lessons/queues");
    renderLearn(undefined, { features: ["moduleQuizzes", "discussion", "reportProblem"] });
    await screen.findByRole("heading", { level: 1, name: "Queues" }, wait);
    await new Promise((done) => setTimeout(done, 3500));
    expect(screen.getByRole("heading", { level: 1, name: "Queues" })).toBeInTheDocument();
    expect(screen.queryByText("This page did not load")).toBeNull();
  }, 20_000);

  it("a problem's discussion: said in its tab, beside the statement's other tabs", async () => {
    at("/problems/two-sum?tab=discussion");
    renderLearn(undefined, { features: ["discussion"] });
    expect(await screen.findByRole("heading", { name: "This page did not load" }, wait)).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Discussion" })).toBeInTheDocument();
  }, 20_000);
});
