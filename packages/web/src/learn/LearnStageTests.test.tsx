import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leftWords, minutesWords, standingOf } from "./api-stage-tests.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { safeNext } from "./data.tsx";
import { serveLaunchCatalog, STAGES } from "./fixtures-courses.ts";
import { ATTEMPT, CONTEST_ROW, MISSED, NEXT_ATTEMPT, PASSED, stageTests, TEST_ROW, type StageTestServer } from "./fixtures-stage-tests.ts";
import { leaveDevice } from "./ide-desk.ts";
import { howItStands, leftOnClock } from "./LearnStageTests.tsx";
import { keepTest, keptTest } from "./test-work.ts";

/**
 * Stage tests (P44, P45) against a fake of the practice site's API: the list and its ways in (a course's stage, Practice),
 * the start and what it says, the attempt with the server's clock, a problem in the workspace read and submitted through
 * the attempt with everything a test closes left out, finishing, time running out, the result with its editorials and what
 * to go over again, the retake; refusals, off, offline, signed out, another's attempt; and axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const path = () => window.location.pathname.replace(`/practice/${SITE}`, "");
const heading = (name: string | RegExp) => screen.findByRole("heading", { level: 1, name });
const ASKED = (api: FakeApi, method = "GET") => api.calls.filter((c) => c.method === method).map((c) => c.path.replace("/practice/demo", ""));

/** The main course with one chapter of S0 published. */
const course = () => {
  const chapter = STAGES[0]!.chapters[0]!;
  api.routes["GET /practice/demo/tracks/dsa-cp"] = () => ({
    body: { slug: "dsa-cp", title: "DSA", description: "", items: 1, done: 0, modules: [{ title: "Getting started", done: 0, items: [{ kind: "lesson", slug: chapter, title: "Begin", difficulty: null, estMinutes: 10, status: null, locked: false, languages: [] }] }] },
  });
  serveLaunchCatalog(api, () => true);
  at("/course/track-cpp");
};

let api: FakeApi;
let server: StageTestServer;
const start = async () => {
  await userEvent.click(await screen.findByRole("button", { name: "Start the test: 45 min" }));
  await screen.findByRole("heading", { level: 2, name: "3 problems" });
};

/** Started, with its first problem open. */
const openSum = async () => {
  await start();
  await userEvent.click(screen.getByRole("link", { name: /Sum of the kept marks/ }));
  await screen.findByRole("button", { name: "Submit" });
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  server = stageTests(api);
  at("/stage-tests/s0-first");
});
afterEach(() => {
  act(() => onlineManager.setOnline(true));
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the words", () => {
  it("says times, standings and verdicts as a person would", () => {
    expect([45, 60, 90].map(minutesWords)).toEqual(["45 min", "1 h", "1 h 30 min"]);
    expect([34 * 60, 33 * 60 + 1, 59].map(leftWords)).toEqual(["34 min left", "34 min left", "under a minute left"]);
    expect([0, 1, 2, 119, 120].map(leftOnClock)).toEqual(["Time is up; your result is on its way.", "There is 1 second left on the clock.", "There are 2 seconds left on the clock.", "There is 1 minute left on the clock.", "There are 2 minutes left on the clock."]);
    expect(standingOf(TEST_ROW).text).toBe("Not tried");
    const best = { attemptId: "a", solved: 5, total: 6, passed: true, finishedAt: "" };
    expect(standingOf({ attempts: 1, best }).text).toBe("Passed 5 of 6");
    expect(standingOf({ attempts: 2, best: { ...best, solved: 2, passed: false } }).text).toBe("Try again · best 2 of 6");
    expect(howItStands({ status: "solved", tries: 2, verdict: "passed", solvedAfter: 540, checking: false })).toBe("Solved after 9 min · 2 tries");
    expect(howItStands({ status: "attempted", tries: 1, verdict: "time_limit", solvedAfter: null, checking: false })).toBe("Time limit exceeded · 1 try");
    expect(howItStands({ status: "attempted", tries: 1, verdict: "constructor", solvedAfter: null, checking: false })).toBe("Not accepted · 1 try");
    expect(howItStands({ status: null, tries: 0, verdict: null, solvedAfter: null, checking: false })).toBe("Not tried");
  });

  it("keeps the running test on this device, and forgets it a day after its end or when the learner leaves", () => {
    keepTest("demo", { id: "a", kind: "test", title: "T", endsAt: Date.now() });
    expect(keptTest("demo")?.id).toBe("a");
    expect(keptTest("demo", Date.now() + 25 * 60 * 60_000)).toBeNull();
    leaveDevice("demo", "l1");
    expect(keptTest("demo")).toBeNull();
    localStorage.setItem("parikshaa.learn.demo.stage-test", "{broken");
    expect(keptTest("demo")).toBeNull();
  });
});

describe("the ways in", () => {
  it("lists every test by stage with how long, how many and to pass, and passes axe", async () => {
    at("/stage-tests");
    const { container } = renderLearn();
    await heading("Stage tests");
    const row = screen.getByRole("link", { name: /First programs, on the clock/ });
    expect(row).toHaveTextContent("45 min · 3 problems · 2 to pass");
    expect(row).toHaveTextContent("Not tried");
    expect(row).toHaveAttribute("href", "/practice/demo/stage-tests/s0-first");
    expect(screen.getByRole("heading", { level: 2, name: "S0 Getting started" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("stands at the end of its stage on a course's page, in launch mode too", async () => {
    course();
    renderLearn(SITE, { launch: true, features: ["stageTests"] });
    const row = await screen.findByRole("link", { name: /First programs, on the clock/ });
    expect(row.closest(".lcp-view")).toHaveTextContent(/Module \d+ of \d+ · S0/);
    await userEvent.click(row);
    await heading("First programs, on the clock");
    expect(path()).toBe("/stage-tests/s0-first");
  });

  it.each([
    ["track-cpp", "cpp"],
    ["track-java", "java"],
  ])("opens its problems in the language of the course it was opened from: %s", async (id, lang) => {
    course();
    at(`/course/${id}`);
    renderLearn(SITE, { launch: true, features: ["stageTests"] });
    const row = await screen.findByRole("link", { name: /First programs, on the clock/ });
    expect(row).toHaveAttribute("href", `/practice/demo/stage-tests/s0-first?course=${id}`);
    await userEvent.click(row);
    await openSum();
    expect(screen.getByRole("combobox", { name: "Language" })).toHaveValue(lang);
    expect(safeNext(`stage-tests/s0-first?course=${id}`)).toBe(`stage-tests/s0-first?course=${id}`);
  });

  it("is linked from Practice on a site that has tests, and only there", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [] } });
    api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
    at("/practice");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("link", { name: "Stage tests" })).toHaveAttribute("href", "/practice/demo/stage-tests");
    unmount();
    api.routes["GET /practice/demo/stage-tests"] = () => ({ body: { stages: [], contests: [], running: null } });
    renderLearn();
    await screen.findByRole("heading", { level: 1 });
    await waitFor(() => expect(ASKED(api).filter((p) => p === "/stage-tests").length).toBe(2));
    expect(screen.queryByRole("link", { name: "Stage tests" })).toBeNull();
  });

  it("asks for nothing on a course's page while the site has them off", async () => {
    course();
    renderLearn(SITE, { launch: true, features: ["courseOrder"] });
    await screen.findAllByRole("heading", { level: 2 });
    expect(ASKED(api)).not.toContain("/stage-tests");
    expect(screen.queryByText("Stage test")).toBeNull();
  });
});

describe("before the clock starts", () => {
  it("says how long, how many, the pass mark, that it cannot be paused, what is closed and that a retake is new; axe", async () => {
    const { container } = renderLearn();
    await heading("First programs, on the clock");
    const main = screen.getByRole("main");
    for (const words of ["45 min", "2 of 3", "cannot be paused", "Only what you submit counts", "Hints, editorials, notes, discussion and Sahayak are closed", "the retake has other problems"]) expect(main).toHaveTextContent(words);
    await waitFor(() => expect(document.title).toBe("First programs, on the clock · Parikshaa Learn"));
    expect(ASKED(api, "POST")).toEqual([]);
    expect(await violations(container)).toEqual([]);
  });

  it("asks a visitor to sign in and comes back here", async () => {
    localStorage.removeItem(SESSION);
    renderLearn();
    expect(await screen.findByRole("link", { name: "Sign in to take the test" })).toHaveAttribute("href", "/practice/demo/signin?next=stage-tests%2Fs0-first");
    expect(screen.queryByRole("button", { name: /Start the test/ })).toBeNull();
  });

  it.each([
    [{ status: 403, body: { error: "email_not_verified" } }, "Confirm your email address first"],
    [{ status: 429, body: { error: "rate_limited" } }, "Wait ten minutes"],
  ])("says in words why a start was refused (%#)", async (answer, words) => {
    api.routes["POST /practice/demo/stage-tests/s0-first/start"] = () => answer;
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: /Start the test/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent(words);
    expect(path()).toBe("/stage-tests/s0-first");
  });

  it("does not start offline", async () => {
    renderLearn();
    const button = await screen.findByRole("button", { name: /Start the test/ });
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(button).toBeDisabled();
    expect(screen.getByText("You are offline.")).toBeInTheDocument();
  });

  it("leads to the test under way when another one runs, and when a start answers it", async () => {
    const { unmount } = renderLearn();
    await start();
    server.attempts[ATTEMPT] = { ...server.attempts[ATTEMPT]!, testId: "s1-other", title: "Another test" };
    unmount();
    at("/stage-tests/s0-first");
    const again = renderLearn();
    const now = await screen.findByRole("region", { name: "Your test under way" });
    expect(now).toHaveTextContent("Another test is running. Finish it before you start this one.");
    expect(within(now).getByRole("link", { name: "Go to that test" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}`);
    expect(screen.queryByRole("button", { name: /Start the test/ })).toBeNull();
    again.unmount();
    // Started in another tab since this page was read.
    const list = await api.routes["GET /practice/demo/stage-tests"]!(new URL("http://localhost"));
    api.routes["GET /practice/demo/stage-tests"] = () => ({ body: { ...(list.body as object), running: null } });
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: /Start the test/ }));
    await heading("Another test");
    expect(screen.getByText(/You already have a test running/)).toBeInTheDocument();
  });

  it("says so at an address with no test, and where the site has them off", async () => {
    at("/stage-tests/nothing-here");
    const { unmount } = renderLearn();
    expect(await screen.findByText("No stage test at this address")).toBeInTheDocument();
    unmount();
    api.routes["GET /practice/demo/stage-tests"] = () => ({ status: 404, body: { error: "off" } });
    renderLearn();
    expect(await screen.findByText("Stage tests and practice contests are not on here")).toBeInTheDocument();
  });
});

describe("a test under way", () => {
  it("shows its problems and the clock by the server's time, not the device's; axe", async () => {
    server.ahead = 3 * 60 * 60_000;
    const { container } = renderLearn();
    await start();
    expect(path()).toBe(`/stage-tests/attempts/${ATTEMPT}`);
    expect(screen.getByRole("timer", { name: "Time left" }).textContent).toMatch(/^4(5:00|4:5\d)$/);
    const list = within(screen.getByRole("main")).getAllByRole("list").find((l) => within(l).queryByText("Sum of the kept marks") !== null)!;
    expect(within(list).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["1. Sum of the kept marks Easy · Not tried", "2. Which gate opens Easy · Not tried", "3. The last bus Medium · Not tried"]);
    // Sahayak answers nobody while their test runs: no way in on this page.
    expect(screen.queryByRole("button", { name: /Sahayak/ })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("is still there, with its clock, after a reload; and every other page says so", async () => {
    const { unmount } = renderLearn();
    await start();
    unmount();
    at("/stage-tests");
    const again = renderLearn();
    const now = await screen.findByRole("region", { name: "Your test under way" });
    expect(within(now).getByRole("link", { name: "Go on" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}`);
    expect(screen.getByRole("link", { name: /First programs/ })).toHaveTextContent("Running, 45 min left");
    // The tests' own pages have their clock already.
    expect(screen.queryByRole("region", { name: "Your stage test" })).toBeNull();
    again.unmount();
    at("/revision");
    renderLearn();
    const line = await screen.findByRole("region", { name: "Your stage test" });
    expect(line).toHaveTextContent(/Test running: First programs, on the clock, 4[45]:\d\d left/);
    expect(within(line).getByRole("link", { name: "Back to the test" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}`);
  });

  it("opens a problem in the workspace through the attempt, with all that a test closes left out, and submits there", async () => {
    const { container } = renderLearn();
    await start();
    await userEvent.click(screen.getByRole("link", { name: /Sum of the kept marks/ }));
    const bar = await screen.findByRole("region", { name: "Your stage test" });
    expect(path()).toBe(`/stage-tests/attempts/${ATTEMPT}/kept-sum`);
    expect(bar).toHaveTextContent("Problem 1 of 3");
    expect(within(bar).getByRole("timer")).toBeInTheDocument();
    expect(within(bar).getByRole("link", { name: "Next problem: Which gate opens" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}/kept-gate`);
    const tabs = within(screen.getByRole("tablist", { name: "Problem" })).getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Problem", "Submissions"]);
    for (const gone of [/Sahayak/, /Guide me/, /hint/i]) expect(screen.queryByRole("button", { name: gone })).toBeNull();
    expect(container.textContent).not.toMatch(/Solved by|Hints|Similar problems|Report a mistake|Predict/);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Accepted")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Read the editorial|Why does it fail/ })).toBeNull();
    expect(ASKED(api, "POST")).toEqual(["/stage-tests/s0-first/start", `/stage-tests/attempts/${ATTEMPT}/problems/kept-sum/submit`]);
    expect(ASKED(api).filter((p) => p.startsWith("/problems/") || p.startsWith("/notes/problem"))).toEqual([]);
    await userEvent.click(within(bar).getByRole("link", { name: "All problems" }));
    await waitFor(() => expect(screen.getByRole("link", { name: /Sum of the kept marks/ })).toHaveTextContent("Solved after 5 min · 1 try"));
  });

  it("keeps the draft for this attempt alone", async () => {
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.kept-sum`, JSON.stringify({ language: "cpp", source: "the last try's answer" }));
    renderLearn();
    await start();
    await userEvent.click(screen.getByRole("link", { name: /Sum of the kept marks/ }));
    await screen.findByRole("region", { name: "Your stage test" });
    expect(document.body.textContent).not.toContain("the last try's answer");
  });

  it("goes to the result when the test was ended in another window, and says the answer was not taken", async () => {
    renderLearn();
    await openSum();
    await api.routes[`POST /practice/demo/stage-tests/attempts/${ATTEMPT}/finish`]!(new URL("http://localhost"));
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    await heading("Not passed yet");
    expect(path()).toBe(`/stage-tests/attempts/${ATTEMPT}`);
    expect(screen.getByText(/Your last answer to/)).toHaveTextContent("Your last answer to Sum of the kept marks came after the test had ended, so it was not taken.");
  });

  it.each([
    ["the attempt", "", ""],
    ["a problem of it", "/kept-sum", "%2Fkept-sum"],
    ["an editorial", "/kept-sum/editorial", "%2Fkept-sum%2Feditorial"],
  ])("asks a signed-out learner to sign in and to come back: %s", async (_name, below, next) => {
    localStorage.removeItem(SESSION);
    at(`/stage-tests/attempts/${ATTEMPT}${below}`);
    renderLearn();
    expect(await screen.findByText("Sign in to go on with your test")).toBeInTheDocument();
    const main = screen.getByText("Sign in to go on with your test").closest(".ln-stack") as HTMLElement;
    expect(within(main).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/demo/signin?next=stage-tests%2Fattempts%2F${ATTEMPT}${next}`);
    expect(safeNext(`stage-tests/attempts/${ATTEMPT}${below}`)).toBe(`stage-tests/attempts/${ATTEMPT}${below}`);
  });

  it("asks to sign in again when the session ends in the middle of a test, and keeps the draft", async () => {
    renderLearn();
    await openSum();
    const draft = `parikshaa.practice.${SITE}.draft.test-${ATTEMPT}.kept-sum`;
    localStorage.setItem(draft, JSON.stringify({ language: "cpp", source: "half of it" }));
    const gone = () => ({ status: 401, body: { error: "unauthorized" } });
    api.routes[`POST /practice/demo/stage-tests/attempts/${ATTEMPT}/problems/kept-sum/submit`] = gone;
    api.routes[`GET /practice/demo/stage-tests/attempts/${ATTEMPT}`] = gone;
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Sign in to go on with your test")).toBeInTheDocument();
    expect(localStorage.getItem(draft)).toContain("half of it");
  });

  it("tells a learner that only submitted code counts: which is not yet, and in the last minute", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { unmount } = renderLearn();
    await user.click(await screen.findByRole("button", { name: /Start the test/ }));
    await screen.findByRole("heading", { level: 2, name: "3 problems" });
    expect(screen.queryByText(/Typed but not submitted/)).toBeNull();
    unmount();
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.test-${ATTEMPT}.kept-sum`, JSON.stringify({ language: "cpp", source: "int main() {}" }));
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.test-${ATTEMPT}.kept-gate`, "  ");
    renderLearn();
    expect(await screen.findByText(/Typed but not submitted/)).toHaveTextContent("Typed but not submitted, so not counted: Sum of the kept marks.");
    await user.click(screen.getByRole("button", { name: "Finish test" }));
    const dialog = screen.getByRole("dialog", { name: "Finish the test?" });
    expect(dialog).toHaveTextContent("Typed but not submitted, so not counted: Sum of the kept marks.");
    act(() => vi.advanceTimersByTime(44 * 60_000 + 40_000));
    expect(dialog).toHaveTextContent(/There are \d+ seconds left on the clock\./);
    await user.click(within(dialog).getByRole("button", { name: "Keep working" }));
    await user.click(screen.getByRole("link", { name: /Sum of the kept marks/ }));
    expect(await screen.findByRole("region", { name: "Your stage test" })).toHaveTextContent("Submit now: only submitted code counts.");
  });

  it("goes to the result after a sleep past the end, when no timer fired meanwhile", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderLearn();
    await user.click(await screen.findByRole("button", { name: /Start the test/ }));
    await user.click(await screen.findByRole("link", { name: /Sum of the kept marks/ }));
    await screen.findByRole("button", { name: "Submit" });
    vi.setSystemTime(Date.now() + 60 * 60_000);
    await act(() => vi.advanceTimersByTimeAsync(3_000));
    await heading("Not passed yet");
  });

  it("says that an answer sent before the end is still being checked, then what came of it", async () => {
    renderLearn();
    await openSum();
    let judged = () => undefined as void;
    api.routes[`POST /practice/demo/stage-tests/attempts/${ATTEMPT}/problems/kept-sum/submit`] = () =>
      new Promise((done) => {
        judged = () => {
          const over = server.attempts[ATTEMPT]!;
          server.attempts[ATTEMPT] = { ...over, result: { ...over.result!, solved: 2, passed: true, repair: [] }, problems: over.problems.map((p) => (p.slug === "kept-sum" ? { ...p, status: "solved" as const, tries: 1, verdict: "passed", solvedAfter: 2690 } : p)) };
          done({ body: { status: "passed", passed: 2, total: 2, compileOutput: null, timeMs: 5, memoryKb: 100, cases: [], submissionId: "t1", firstSolve: true } });
        };
      }) as never;
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    await api.routes[`POST /practice/demo/stage-tests/attempts/${ATTEMPT}/finish`]!(new URL("http://localhost"));
    act(() => void window.dispatchEvent(new Event("focus")));
    await heading("Not passed yet");
    expect(screen.getByText(/is still being checked/)).toHaveTextContent("Your last answer to Sum of the kept marks is still being checked; this result may change.");
    judged();
    await heading("You passed");
    expect(await screen.findByText(/Your last answer is checked/)).toHaveTextContent("you solved 2 of 3, and you passed.");
  });

  it("reads on while the server still checks an answer, also after a reload", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderLearn();
    await user.click(await screen.findByRole("button", { name: /Start the test/ }));
    await screen.findByRole("heading", { level: 2, name: "3 problems" });
    const put = (checking: boolean) => {
      const a = server.attempts[ATTEMPT]!;
      server.attempts[ATTEMPT] = { ...a, problems: a.problems.map((p) => (p.slug === "kept-sum" ? { ...p, status: "attempted" as const, tries: 1, verdict: checking ? null : "wrong_answer", checking } : p)) };
    };
    put(true);
    await user.click(screen.getByRole("button", { name: "Finish test" }));
    await user.click(screen.getByRole("button", { name: "Finish now" }));
    expect(await screen.findByText(/is still being checked/)).toBeInTheDocument();
    expect(screen.getByText(/Being checked · 1 try/)).toBeInTheDocument();
    put(false);
    await act(() => vi.advanceTimersByTimeAsync(6_000));
    expect(await screen.findByText(/Your last answer is checked/)).toHaveTextContent("you solved 1 of 3, not enough to pass yet.");
  });

  it("says that an answer the judge turned away is kept", async () => {
    renderLearn();
    await openSum();
    api.routes[`POST /practice/demo/stage-tests/attempts/${ATTEMPT}/problems/kept-sum/submit`] = () => ({ status: 503, body: { error: "judge_busy" } });
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText(/is kept: it is checked again on its own/)).toBeInTheDocument();
  });

  it("asks before it finishes, then shows the result", async () => {
    const { container } = renderLearn();
    await start();
    await userEvent.click(screen.getByRole("button", { name: "Finish test" }));
    const dialog = screen.getByRole("dialog", { name: "Finish the test?" });
    expect(dialog).toHaveTextContent(/3 problems are not solved yet. There are 4[45] minutes left on the clock./);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: "Keep working" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(ASKED(api, "POST")).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Finish test" }));
    await userEvent.click(screen.getByRole("button", { name: "Finish now" }));
    expect(await heading("Not passed yet")).toHaveFocus();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("goes to the result by itself when the time is up, and says so, from a problem too", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderLearn();
    await user.click(await screen.findByRole("button", { name: /Start the test/ }));
    await user.click(await screen.findByRole("link", { name: /Sum of the kept marks/ }));
    const bar = await screen.findByRole("region", { name: "Your stage test" });
    const status = () => within(bar).getByRole("status").textContent;
    act(() => vi.advanceTimersByTime(35 * 60_000 + 1000));
    expect(status()).toBe("10 minutes left in the test");
    expect(bar).toHaveTextContent("under 10 min left");
    act(() => vi.advanceTimersByTime(9 * 60_000));
    expect(status()).toBe("1 minute left in the test");
    await act(() => vi.advanceTimersByTimeAsync(61_000));
    await heading("Not passed yet");
    expect(path()).toBe(`/stage-tests/attempts/${ATTEMPT}`);
    expect(screen.getByText(/Time is up, so the test ended by itself/)).toBeInTheDocument();
    expect(screen.getByText(/The test ended when its time was up/)).toBeInTheDocument();
    expect(keptTest(SITE)).toBeNull();
  });

  it("says offline that the clock goes on", async () => {
    renderLearn();
    await start();
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(screen.getByText(/The clock goes on, on the server/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Finish test" }));
    expect(screen.getByRole("button", { name: "Finish now" })).toBeDisabled();
  });

  it("does not open a problem that is not in its set, an editorial, or another learner's attempt", async () => {
    const first = renderLearn();
    await start();
    first.unmount();
    at(`/stage-tests/attempts/${ATTEMPT}/again-sum`);
    const second = renderLearn();
    expect(await screen.findByText("That problem is not in this test")).toBeInTheDocument();
    second.unmount();
    at(`/stage-tests/attempts/${ATTEMPT}/kept-sum/editorial`);
    const third = renderLearn();
    expect(await screen.findByText("Editorials open when the test is over")).toBeInTheDocument();
    third.unmount();
    at(`/stage-tests/attempts/${NEXT_ATTEMPT}`);
    renderLearn();
    expect(await screen.findByText("No stage test at this address")).toBeInTheDocument();
  });
});

describe("the result", () => {
  const finish = async () => {
    await start();
    await userEvent.click(screen.getByRole("button", { name: "Finish test" }));
    await userEvent.click(screen.getByRole("button", { name: "Finish now" }));
    await screen.findByRole("heading", { level: 2, name: "Problem by problem" });
  };

  it("says the score, the time and every problem, what to go over again, and leads to the retake; axe", async () => {
    const { container } = renderLearn();
    await finish();
    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("You solved 1 of 3; 2 were needed. Nothing is locked");
    expect(main).toHaveTextContent("Time used: 20 min of 45 min");
    const repair = screen.getByRole("region", { name: "Go over these first" });
    expect(within(repair).getByRole("link", { name: "Read the lesson: Loops that stop" })).toHaveAttribute("href", "/practice/demo/lessons/loops?track=dsa-cp");
    expect(within(within(repair).getByRole("list", { name: "Not solved yet: Loops that stop" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Two sumTried, not solved", "Count down"]);
    expect(repair).toHaveTextContent("You have solved all of its problems");
    expect(within(repair).getByRole("link", { name: "Two sum" })).toHaveAttribute("href", "/practice/demo/problems/two-sum");
    expect(screen.getByRole("link", { name: "Editorial: The last bus" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}/kept-last/editorial`);
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("link", { name: "Retake with new problems" }));
    await heading("First programs, on the clock");
    const start2 = screen.getByRole("main");
    await waitFor(() => expect(start2).toHaveTextContent("You have not passed this test yet: your best is 1 of 3, in 1 try."));
    expect(start2).toHaveTextContent("This try has other problems than your last one.");
    await userEvent.click(screen.getByRole("button", { name: /Start the test/ }));
    expect(await screen.findByRole("link", { name: /Sum of the kept marks, again/ })).toBeInTheDocument();
    expect(path()).toBe(`/stage-tests/attempts/${NEXT_ATTEMPT}`);
  });

  it("opens a problem with its editorial, takes nothing more, and leads back", async () => {
    const { container } = renderLearn();
    await finish();
    await userEvent.click(screen.getByRole("link", { name: "Problem and your code: Sum of the kept marks" }));
    const bar = await screen.findByRole("region", { name: "Your stage test" });
    expect(bar).toHaveTextContent("Test over");
    expect(screen.queryByRole("button", { name: "Submit" })).toBeNull();
    expect(screen.getByText(/Run and Submit are closed/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: "Editorial" }));
    await userEvent.click(await screen.findByRole("link", { name: "Read the editorial" }));
    await heading("Sum of the kept marks");
    expect(path()).toBe(`/stage-tests/attempts/${ATTEMPT}/kept-sum/editorial`);
    expect(screen.getByRole("link", { name: "Back to the problem" })).toHaveAttribute("href", `/practice/demo/stage-tests/attempts/${ATTEMPT}/kept-sum`);
    expect(screen.queryByRole("button", { name: /Ask about this editorial/ })).toBeNull();
    expect(await violations(container)).toEqual([]);
    expect(ASKED(api).filter((p) => p.startsWith("/problems/"))).toEqual([]);
  });

  it("says that a stage is theirs only once every test of it is passed", async () => {
    server = stageTests(api, { result: PASSED });
    const more = { ...TEST_ROW, id: "s0-second", title: "The second one" };
    const list = api.routes["GET /practice/demo/stage-tests"]!;
    let second = more;
    api.routes["GET /practice/demo/stage-tests"] = async (url) => {
      const body = (await list(url)).body as { stages: { stageTests: object[] }[] };
      return { body: { ...body, stages: [{ ...body.stages[0]!, stageTests: [...body.stages[0]!.stageTests, second] }] } };
    };
    const { unmount } = renderLearn();
    await finish();
    expect(await screen.findByText(/1 more test in this stage to pass before it is yours\./)).toBeInTheDocument();
    expect(screen.queryByText(/This stage is yours/)).toBeNull();
    expect(screen.getByRole("link", { name: "Next: The second one" })).toHaveAttribute("href", "/practice/demo/stage-tests/s0-second");
    unmount();
    second = { ...more, passed: true };
    renderLearn();
    expect(await screen.findByText(/This stage is yours\./)).toBeInTheDocument();
  });

  it("points to nothing below that is not there, and to no retake of a test taken down", async () => {
    server = stageTests(api, { result: { ...MISSED, repair: [] } });
    const { unmount } = renderLearn();
    await finish();
    expect(screen.getByRole("main")).toHaveTextContent("Nothing is locked: read the editorials below, then try again.");
    expect(screen.getByRole("heading", { level: 2, name: "Before you try again" })).toBeInTheDocument();
    unmount();
    api.routes["GET /practice/demo/stage-tests"] = () => ({ body: { stages: [], contests: [], running: null } });
    renderLearn();
    await heading("Not passed yet");
    await waitFor(() => expect(screen.queryByRole("link", { name: /Retake|Take it again/ })).toBeNull());
  });

  it("does not call a set new that comes round again", async () => {
    server.row = { ...TEST_ROW, attempts: 3, best: { attemptId: "a", solved: 1, total: 3, passed: false, finishedAt: "" }, last: { attemptId: "a", solved: 1, total: 3, passed: false, finishedAt: "" } };
    renderLearn();
    await heading("First programs, on the clock");
    const main = screen.getByRole("main");
    expect(within(main).getByText("problems")).toBeInTheDocument();
    expect(main).toHaveTextContent("this try has problems you have met before");
    expect(main).not.toHaveTextContent(/new problems|from the first/);
  });

  it("says a pass, with nothing to repair", async () => {
    server = stageTests(api, { result: PASSED });
    const { container } = renderLearn();
    await finish();
    expect(await heading("You passed")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Go over these first" })).toBeNull();
    expect(screen.getByRole("link", { name: "See every stage test" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});

describe("one set of problems", () => {
  it("says of a test, before it, after it and on its result, that a new try has the same problems", async () => {
    server = stageTests(api, { row: { ...TEST_ROW, sets: 1 } });
    renderLearn();
    await heading("First programs, on the clock");
    expect(screen.getByRole("main")).toHaveTextContent("You may take it again after it ends, with the same problems.");
    await start();
    await userEvent.click(screen.getByRole("button", { name: "Finish test" }));
    await userEvent.click(screen.getByRole("button", { name: "Finish now" }));
    await userEvent.click(await screen.findByRole("link", { name: "Try the same set again" }));
    await heading("First programs, on the clock");
    const main = screen.getByRole("main");
    await waitFor(() => expect(main).toHaveTextContent("This try has the same problems as the one before."));
    expect(main).not.toHaveTextContent(/new problems|other problems/);
    await userEvent.click(screen.getByRole("button", { name: /Start the test/ }));
    expect(await screen.findByRole("link", { name: /Sum of the kept marks/ })).toBeInTheDocument();
  });
});

describe("a practice contest", () => {
  const crumbs = () => within(screen.getByRole("navigation", { name: "You are here" })).getAllByRole("listitem").map((li) => li.textContent);
  beforeEach(() => {
    server = stageTests(api, { row: CONTEST_ROW });
    at("/stage-tests/contest-s3-1");
  });

  it("is started, taken and read in a contest's words, under Contests, with its problems the same again; axe", async () => {
    const { container } = renderLearn();
    await heading("Practice contest S3, round 1");
    const main = () => screen.getByRole("main");
    for (const words of ["Practice contest · Stage S0", "1 h 30 min", "to aim for2 of 3", "Sahayak are closed until the contest is over", "You may take it again after it ends, with the same problems.", "There is no scoreboard and no rating."]) expect(main()).toHaveTextContent(words);
    expect(main()).not.toHaveTextContent(/\btests?\b|team of three/i);
    await waitFor(() => expect(crumbs().slice(-2)).toEqual(["Contests", "Practice contest S3, round 1"]));
    expect(screen.getByRole("link", { name: "See every contest" })).toHaveAttribute("href", "/practice/demo/contests");
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Start the contest: 1 h 30 min" }));
    await screen.findByRole("heading", { level: 2, name: "3 problems" });
    expect(main()).toHaveTextContent("0 solved · 2 to aim for");
    expect(main()).not.toHaveTextContent(/\btests?\b/i);
    await userEvent.click(screen.getByRole("link", { name: /Sum of the kept marks/ }));
    expect(await screen.findByRole("region", { name: "Your contest" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to the contest" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("link", { name: "All problems" }));

    await userEvent.click(await screen.findByRole("button", { name: "Finish contest" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Finish the contest?" })).getByRole("button", { name: "Finish now" }));
    await heading("You solved 1 of 3");
    expect(main()).toHaveTextContent("The mark to aim for is 2. Go over the chapters below, then try again.");
    expect(screen.getByRole("region", { name: "Go over these first" })).toHaveTextContent("Loops that stop");
    expect(main()).not.toHaveTextContent(/\btests?\b|passed|stage is yours/i);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("link", { name: "Try the same set again" }));
    await waitFor(() => expect(main()).toHaveTextContent("Your best is 1 of 3, in 1 try."));
    expect(main()).toHaveTextContent("This try has the same problems as the one before.");
    expect(main()).not.toHaveTextContent(/new problems/);
  });

  it("still names what to go over when its mark was reached, and nothing once every problem is solved", async () => {
    server = stageTests(api, { row: CONTEST_ROW, result: { ...PASSED, repair: MISSED.repair } });
    const { unmount } = renderLearn();
    const finish = async () => {
      await userEvent.click(await screen.findByRole("button", { name: /Start the contest/ }));
      await userEvent.click(await screen.findByRole("button", { name: "Finish contest" }));
      await userEvent.click(screen.getByRole("button", { name: "Finish now" }));
    };
    await finish();
    await heading("You solved 2 of 3");
    expect(screen.getByRole("main")).toHaveTextContent("The mark to aim for was 2, and you reached it. Go over the chapters below");
    expect(screen.getByRole("region", { name: "Go over these first" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Try the same set again" })).toHaveLength(1);
    unmount();
    server = stageTests(api, { row: CONTEST_ROW, result: { ...PASSED, solved: 3 } });
    at("/stage-tests/contest-s3-1");
    renderLearn();
    await finish();
    await heading("You solved 3 of 3");
    expect(screen.queryByRole("region", { name: /Go over|Before you/ })).toBeNull();
    expect(screen.getAllByRole("link", { name: "Try the same set again" })).toHaveLength(1);
  });

  it("made for a team says so, and that one may take it alone", async () => {
    server = stageTests(api, { row: { ...CONTEST_ROW, id: "contest-team-s10-1", title: "Team practice contest S10, round 1", minutes: 300 } });
    at("/stage-tests/contest-team-s10-1");
    renderLearn();
    await heading("Team practice contest S10, round 1");
    expect(screen.getByText("Made for a team of three on one computer. You can also take it alone.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start the contest: 5 h" })).toBeInTheDocument();
  });

  it("is on no page of the stage tests: not their list, a course's stage or Practice's link", async () => {
    at("/stage-tests");
    const { unmount } = renderLearn();
    expect(await screen.findByText("No stage tests yet")).toBeInTheDocument();
    unmount();
    course();
    renderLearn(SITE, { launch: true, features: ["stageTests"] });
    await waitFor(() => expect(ASKED(api).filter((p) => p === "/stage-tests").length).toBe(2));
    await screen.findAllByRole("heading", { level: 2 });
    expect(screen.queryByText("Practice contest S3, round 1")).toBeNull();
    expect(screen.queryByText("Stage test")).toBeNull();
  });
});
