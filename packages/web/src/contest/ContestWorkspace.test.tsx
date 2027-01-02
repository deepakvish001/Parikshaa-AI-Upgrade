import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS, type ProctoringPolicy } from "@parikshaa/core/browser";
import { ContestClient, type ContestAttempt, type ContestVerdict } from "./client.ts";
import { ContestProvider } from "./context.tsx";
import { ContestWorkspace, verdictLine } from "./ContestWorkspace.tsx";
import type { ProctorView } from "./proctor-seam.ts";
import { attempt as attemptOf, board, fakeApi, setWidth, SITE, SLUG, violations, wrap, type FakeApi } from "./testing.tsx";

/**
 * L9, the live workspace (CONTEST.md §3.1, §5.5, §6.3): the problems, the statement in English or Hinglish with the
 * time limit for the language chosen, Run on the examples, Submit one at a time ("Judging…", also while it waits in
 * line), a verdict that tells only what the feedback allows, the submissions, board and messages under the code, a
 * question to the staff; Finish after asking; and what covers it: full screen left (counted, the last chance said),
 * the share stopped, a pause, a warning to acknowledge, time up. The automatic submit at the limit. Below 1024 px,
 * a computer only. axe finding nothing serious.
 */

// The editor as a plain text area: what reaches the workspace is the same (the text, on each change), and a test can
// type and paste into it.
vi.mock("../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, disabled, onChange }: { value: string; label: string; disabled: boolean; onChange: (v: string) => void }) => (
    <textarea aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />
  ),
}));

const VERDICT: ContestVerdict = {
  submissionId: "s1",
  letter: "A",
  at: new Date().toISOString(),
  verdict: "wrong_answer",
  queued: false,
  passed: 22,
  total: 40,
  firstFailed: 23,
  maxTimeBucket: 300,
  maxMemoryBucket: 8,
  penaltyMinutes: null,
  samples: [{ number: 1, status: "passed", timeMs: 12, memoryKb: 900, input: "6\n", expectedOutput: "2 3\n", stdout: "2 3\n" }],
  submitsLeft: 49,
};

function proctorOf(extra: Partial<ProctorView> = {}): ProctorView {
  return {
    fullscreen: true,
    exits: 0,
    screenShare: "on",
    camera: "on",
    secondScreen: false,
    online: true,
    beat: null,
    enterFullscreen: vi.fn(async () => true),
    reshare: vi.fn(async () => true),
    restartCamera: vi.fn(async () => true),
    expectExit: vi.fn(),
    allowPaste: vi.fn(),
    report: vi.fn(async () => undefined),
    flush: vi.fn(async () => true),
    leave: vi.fn(async () => 1),
    closed: vi.fn(),
    ...extra,
  };
}

let api: FakeApi;
const ATTEMPT = "/attempts/me/contest";

function routes(extra: Parameters<typeof fakeApi>[0] = {}) {
  api = fakeApi({
    [`GET ${ATTEMPT}/submissions`]: () => ({ body: { submissions: [] } }),
    [`GET ${ATTEMPT}/board`]: () => ({ body: board() }),
    [`GET ${ATTEMPT}/clarifications`]: () => ({ body: { clarifications: [] } }),
    "GET /attempts/me/announcements": () => ({ body: { announcements: [{ id: "n1", message: "Problem C's limit is now 2 s.", at: new Date().toISOString() }] } }),
    "PUT /attempts/me/drafts/q_AAAAAAAAAAAAAAAAAAAAAA": () => ({ status: 202, body: { ok: true } }),
    "POST /attempts/me/code/q_AAAAAAAAAAAAAAAAAAAAAA/timeline": () => ({ status: 202, body: { ok: true } }),
    ...extra,
  });
}

interface Shown {
  readonly attempt?: ContestAttempt;
  readonly proctor?: ProctorView;
  readonly policy?: ProctoringPolicy;
  readonly autoSubmit?: "no" | "busy" | "waiting";
}

function show({ attempt = attemptOf(), proctor = proctorOf(), policy = PROCTORING_PRESETS.strict, autoSubmit }: Shown = {}) {
  const client = new ContestClient(SITE, { attempt: () => "attempt-token", device: () => "tab-1234abcd" });
  const done = { finished: vi.fn(), left: vi.fn(), errors: [] as unknown[] };
  const tree = (proctor: ProctorView) =>
    wrap(
      <ContestProvider site={SITE}>
        <ContestWorkspace
          slug={SLUG}
          client={client}
          attempt={attempt}
          policy={policy}
          proctor={proctor}
          blocked={false}
          onRefresh={() => undefined}
          onAttemptError={(e) => done.errors.push(e)}
          onLetter={() => undefined}
          onLeave={done.left}
          onFinished={done.finished}
          {...(autoSubmit === undefined ? {} : { autoSubmit })}
        />
      </ContestProvider>,
    );
  const view = render(tree(proctor));
  return { ...view, ...done, again: (next: ProctorView) => view.rerender(tree(next)) };
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("parikshaa.contest.workspace-seen", "1");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  window.history.replaceState(null, "", `/practice/${SITE}/contest/${SLUG}/live`);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("the live workspace", () => {
  it("opens the problems, the statement with its examples and the time limit for the language, and the code", async () => {
    routes();
    show();
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly Round 13" })).toBeInTheDocument();
    const list = screen.getByRole("list", { name: "Problems" });
    expect(within(list).getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "A. Pair with target sum A" })).toBeInTheDocument();
    expect(screen.getByText(/time 1 s \(Python 3\) · memory 256 MB/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Example 1" })).toBeInTheDocument();
    expect(screen.getByText("A.py")).toBeInTheDocument();
    // The rank, from the board's own row.
    expect(await screen.findByText(/Rank 640 \/ 3,980 · 1 solved/)).toBeInTheDocument();
    // Sahayak is there, locked.
    expect(screen.getByText(/Off in a contest/)).toBeInTheDocument();
  });

  it("starts a device that took the contest over from the code the attempt holds", async () => {
    routes({ "GET /attempts/me": () => ({ body: { drafts: [{ questionId: "q_AAAAAAAAAAAAAAAAAAAAAA", answer: JSON.stringify({ language: "cpp", source: "int main() { return 0; }" }), savedAt: 5 }], answers: [] } }) });
    show();
    expect(await screen.findByText("A.cpp")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Language" })).toHaveValue("cpp");
  });

  it("says so when the network is gone: the code stays, Run and Submit wait", async () => {
    routes();
    show({ proctor: proctorOf({ online: false }) });
    expect(await screen.findByText("No network.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Run" })).toBeDisabled();
  });

  it("shows the first visit's three steps once", async () => {
    localStorage.removeItem("parikshaa.contest.workspace-seen");
    routes();
    show();
    const card = await screen.findByRole("region", { name: "First visit" });
    await userEvent.click(within(card).getByRole("button", { name: "Got it" }));
    expect(screen.queryByRole("region", { name: "First visit" })).not.toBeInTheDocument();
    expect(localStorage.getItem("parikshaa.contest.workspace-seen")).toBe("1");
  });

  it("reads the statement in Hinglish when asked", async () => {
    routes();
    show();
    await userEvent.click(await screen.findByRole("radio", { name: "Hinglish" }));
    expect(screen.getByText(/Do positions batao/)).toBeInTheDocument();
    expect(screen.getByText(/Pehli line me/)).toBeInTheDocument();
  });

  it("puts what a sample's Copy button copies on the page's own list, so pasting it is not from outside", async () => {
    routes();
    const proctor = proctorOf();
    show({ proctor });
    await userEvent.click(await screen.findByRole("button", { name: "Copy example 1's input" }));
    expect(proctor.allowPaste).toHaveBeenCalledWith("6\n1 3 4 6 8 11\n10\n");
  });

  it("runs on the examples and shows the output beside what was expected", async () => {
    routes({
      [`POST ${ATTEMPT}/run`]: () => ({ body: { compiled: true, results: [{ input: "6\n", expectedOutput: "2 3\n", status: "passed", stdout: "2 3\n", stderr: "", timeMs: 14 }] } }),
    });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Run" }));
    const run = await screen.findByRole("region", { name: "Run" });
    expect(within(run).getByText(/passed · 14 ms/)).toBeInTheDocument();
    expect(within(run).getByText("Expected")).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/run"))).toMatchObject({ body: { letter: "A", language: "python", source: "# read input\n" }, device: "tab-1234abcd" });
  });

  it("judges one submission at a time, and tells of a hidden test only its number", async () => {
    let answer: () => void = () => undefined;
    routes({
      [`POST ${ATTEMPT}/submit`]: () => new Promise((resolve) => (answer = () => resolve({ body: VERDICT }))),
    });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Submit" }));
    expect(screen.getByRole("button", { name: "Judging…" })).toBeDisabled();
    await act(async () => answer());
    const result = await screen.findByRole("region", { name: "Last submission" });
    expect(within(result).getByText("Wrong answer on test 23")).toBeInTheDocument();
    expect(within(result).getByText(/22 of 40 tests passed/)).toBeInTheDocument();
    expect(within(result).getByText(/Slowest test about 300–399 ms/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeEnabled();
  });

  it("waits for a submission the busy judge put in line, then shows its verdict", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let judged = false;
    routes({
      [`POST ${ATTEMPT}/submit`]: () => ({ body: { ...VERDICT, verdict: "pending", queued: true, firstFailed: null } }),
      [`GET ${ATTEMPT}/submissions`]: () => ({ body: { submissions: [{ ...VERDICT, verdict: judged ? "accepted" : "pending", firstFailed: null, language: "python", afterEnd: false, voided: false }] } }),
    });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Submit" }));
    expect(await screen.findByText(/The judge is busy: your submission waits in line/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Judging…" })).toBeDisabled();
    judged = true;
    await act(async () => vi.advanceTimersByTime(4100));
    await waitFor(() => expect(screen.getByRole("button", { name: "Submit" })).toBeEnabled());
    expect(screen.getAllByText("Accepted").length).toBeGreaterThan(0);
  });

  it("says why a submit was refused: one already judging, the judge time spent", async () => {
    routes({ [`POST ${ATTEMPT}/submit`]: () => ({ status: 429, body: { error: "judge_budget_spent" } }) });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Submit" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/judge time for you is used up/);
  });

  it("asks the staff a question, and shows announcements under Messages", async () => {
    routes({ [`POST ${ATTEMPT}/clarifications`]: () => ({ status: 201, body: { id: "c1", letter: "A", question: "Can n be 1?", askedAt: new Date().toISOString(), answer: null, answeredAt: null, toAll: false, mine: true } }) });
    show();
    await userEvent.click(await screen.findByRole("tab", { name: /Messages/ }));
    expect(await screen.findByText("Problem C's limit is now 2 s.")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Your question"), "Can n be 1?");
    await userEvent.click(screen.getByRole("button", { name: "Send the question" }));
    expect(await screen.findByText("Sent. The answer shows here.")).toBeInTheDocument();
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/clarifications"))?.body).toEqual({ letter: "A", question: "Can n be 1?" });
  });

  it("finishes only after asking", async () => {
    routes({ "POST /attempts/me/submit": () => ({ body: { ok: true } }) });
    const view = show();
    await userEvent.click(await screen.findByRole("button", { name: "Finish" }));
    const dialog = screen.getByRole("dialog", { name: "Finish the contest?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Keep going" }));
    expect(view.finished).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Finish" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Finish the contest?" })).getByRole("button", { name: "Finish now" }));
    await waitFor(() => expect(view.finished).toHaveBeenCalled());
  });

  it("asks before leaving, says the clock keeps running and that leaving counts, and never marks it expected", async () => {
    routes();
    const proctor = proctorOf();
    const view = show({ proctor, policy: PROCTORING_PRESETS.standard });
    await userEvent.click(await screen.findByRole("link", { name: "Leave the contest" }));
    const dialog = screen.getByRole("dialog", { name: "Leave the contest?" });
    expect(within(dialog).getByText(/The clock keeps running/)).toBeInTheDocument();
    expect(within(dialog).getByText(/Leaving counts as an exit from full screen, and is recorded/)).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Leave" }));
    await waitFor(() => expect(view.left).toHaveBeenCalled());
    expect(proctor.expectExit).not.toHaveBeenCalled();
  });

  it("says when leaving would submit the contest", async () => {
    routes();
    show({ proctor: proctorOf({ exits: 4 }), policy: PROCTORING_PRESETS.maximum });
    await userEvent.click(await screen.findByRole("link", { name: "Leave the contest" }));
    expect(within(screen.getByRole("dialog", { name: "Leave the contest?" })).getByText(/Leaving now submits your contest/)).toBeInTheDocument();
  });

  it("asks before Back takes the learner out of the contest, and stays on the page", async () => {
    routes();
    const view = show();
    await screen.findByText("A.py");
    await act(async () => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(await screen.findByRole("dialog", { name: "Leave the contest?" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/contest/${SLUG}/live`);
    await userEvent.click(within(screen.getByRole("dialog", { name: "Leave the contest?" })).getByRole("button", { name: "Stay" }));
    expect(view.left).not.toHaveBeenCalled();
  });

  it("marks a paste in the editor as a paste, so the server never reads it as typing", async () => {
    let sent: { ops: { ins: string; paste?: boolean; reset?: boolean }[] } | null = null;
    routes({
      "POST /attempts/me/code/q_AAAAAAAAAAAAAAAAAAAAAA/timeline": (_u, body) => {
        sent = body as typeof sent;
        return { status: 202, body: { ok: true } };
      },
    });
    const view = show();
    const editor = await screen.findByRole("textbox", { name: "Code for problem A" });
    await userEvent.click(editor);
    await userEvent.paste("x".repeat(200));
    // Typing after the paste's moment is typing again.
    await new Promise((resolve) => setTimeout(resolve, 350));
    await userEvent.type(editor, "y");
    view.unmount();
    await waitFor(() => expect(sent).not.toBeNull());
    const ops = sent!.ops;
    expect(ops.find((o) => o.ins.length === 200)).toMatchObject({ paste: true });
    expect(ops.find((o) => o.ins === "y")?.paste).toBeUndefined();
  });

  it("keeps the learner's code when the language changes, and changes only an untouched starter", async () => {
    routes();
    show();
    const editor = await screen.findByRole("textbox", { name: "Code for problem A" });
    const language = screen.getByRole("combobox", { name: "Language" });
    // Untouched: the starter follows the language.
    await userEvent.selectOptions(language, "cpp");
    expect(screen.getByRole("textbox", { name: "Code for problem A" })).toHaveValue("int main() {}\n");
    await userEvent.clear(editor);
    await userEvent.type(editor, "print(42)");
    await userEvent.selectOptions(language, "python");
    expect(screen.getByRole("textbox", { name: "Code for problem A" })).toHaveValue("print(42)");
    expect(screen.getByText("A.py")).toBeInTheDocument();
  });
});

describe("what covers the workspace", () => {
  it("out of full screen: the count, the statement taken away, the page inert, and the way back", async () => {
    routes();
    const proctor = proctorOf({ fullscreen: false, exits: 2 });
    show({ proctor, policy: PROCTORING_PRESETS.maximum });
    const overlay = await screen.findByRole("alertdialog", { name: "Full screen left (2/5)" });
    expect(screen.queryByRole("heading", { name: "Example 1" })).not.toBeInTheDocument();
    expect(screen.getByText(/statement is hidden while you are out of full screen/)).toBeInTheDocument();
    expect(document.querySelector(".ct-ws")).toHaveAttribute("inert");
    await userEvent.click(within(overlay).getByRole("button", { name: "Back to full screen" }));
    expect(proctor.enterFullscreen).toHaveBeenCalled();
  });

  it("says when the next exit submits", async () => {
    routes();
    show({ proctor: proctorOf({ fullscreen: false, exits: 4 }), policy: PROCTORING_PRESETS.maximum });
    expect(await screen.findByText("The next exit submits your contest.")).toBeInTheDocument();
  });

  it("after each tab left in a classroom, says which switch it was and how many more submit the contest", async () => {
    routes();
    const { again } = show({ proctor: proctorOf({ tabSwitches: 0 }), policy: PROCTORING_PRESETS.classroom });
    await screen.findByRole("heading", { level: 1, name: "Weekly Round 13" });
    expect(screen.queryByRole("dialog", { name: "You left the contest tab" })).not.toBeInTheDocument();
    again(proctorOf({ tabSwitches: 1 }));
    const first = await screen.findByRole("dialog", { name: "You left the contest tab" });
    expect(within(first).getByText("Tab switch 1 of 3. It was recorded.")).toBeInTheDocument();
    expect(within(first).getByText("2 more switches submit your contest.")).toBeInTheDocument();
    await userEvent.click(within(first).getByRole("button", { name: "Back to the contest" }));
    expect(screen.queryByRole("dialog", { name: "You left the contest tab" })).not.toBeInTheDocument();
    again(proctorOf({ tabSwitches: 2 }));
    expect(await screen.findByText("The next switch submits your contest.")).toBeInTheDocument();
  });

  it("says the tabs left submitted it, when they did", async () => {
    routes();
    show({ proctor: proctorOf({ tabSwitches: 3 }), policy: PROCTORING_PRESETS.classroom, autoSubmit: "busy" });
    const overlay = await screen.findByRole("alertdialog", { name: "Your contest is being submitted" });
    expect(within(overlay).getByText(/You left the contest tab as many times/)).toBeInTheDocument();
  });

  it("is covered while the contest submits itself at the limit, and says when it waits for the network", async () => {
    routes();
    show({ proctor: proctorOf({ fullscreen: false, exits: 5 }), policy: PROCTORING_PRESETS.maximum, autoSubmit: "waiting" });
    const overlay = await screen.findByRole("alertdialog", { name: "Your contest is being submitted" });
    expect(within(overlay).getByText(/tries again by itself/)).toBeInTheDocument();
    expect(document.querySelector(".ct-ws")).toHaveAttribute("inert");
  });

  it("sends the events that wait before it finishes", async () => {
    const order: string[] = [];
    routes({
      "POST /attempts/me/submit": () => {
        order.push("submit");
        return { body: { ok: true } };
      },
    });
    const proctor = proctorOf({
      flush: vi.fn(async () => {
        order.push("flush");
        return true;
      }),
    });
    const view = show({ proctor });
    await userEvent.click(await screen.findByRole("button", { name: "Finish" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Finish the contest?" })).getByRole("button", { name: "Finish now" }));
    await waitFor(() => expect(view.finished).toHaveBeenCalled());
    expect(order).toEqual(["flush", "submit"]);
  });

  it("asks to share the screen again when it stopped", async () => {
    routes();
    const proctor = proctorOf({ screenShare: "off" });
    show({ proctor });
    await userEvent.click(await screen.findByRole("button", { name: "Share again" }));
    expect(proctor.reshare).toHaveBeenCalled();
  });

  it("pauses: nothing runs, and the time is given back", async () => {
    routes();
    show({ attempt: attemptOf({ paused: true }) });
    expect(await screen.findByRole("alertdialog", { name: "The contest is paused" })).toBeInTheDocument();
  });

  it("shows an invigilator's warning until it is acknowledged", async () => {
    routes({ [`POST ${ATTEMPT}/warnings/w1/ack`]: () => ({ status: 204 }) });
    show({ attempt: attemptOf({ warnings: [{ id: "w1", message: "Face the camera, please.", sentAt: new Date().toISOString(), ackedAt: null }] }) });
    const dialog = await screen.findByRole("alertdialog", { name: "A message from the invigilator" });
    expect(within(dialog).getByText("Face the camera, please.")).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Understood" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    expect(api.calls.some((c) => c.path.endsWith("/warnings/w1/ack"))).toBe(true);
  });

  it("says the time is up, and goes to the result", async () => {
    routes();
    const view = show({ attempt: attemptOf({ endsAt: new Date(Date.now() - 1000).toISOString() }) });
    const dialog = await screen.findByRole("dialog", { name: "Time is up" });
    await userEvent.click(within(dialog).getByRole("button", { name: "See your result" }));
    expect(view.finished).toHaveBeenCalled();
  });

  it("is for a computer only", async () => {
    setWidth(800);
    routes();
    const { container } = show();
    expect(await screen.findByRole("heading", { name: "This contest is taken on a computer" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});

describe("a verdict's words", () => {
  it("says the first failed test's number only, and nothing of a test for a compile error", () => {
    expect(verdictLine({ verdict: "wrong_answer", firstFailed: 23, score: null })).toBe("Wrong answer on test 23");
    expect(verdictLine({ verdict: "compile_error", firstFailed: 1, score: null })).toBe("Compile error");
    expect(verdictLine({ verdict: "partial", firstFailed: null, score: 40 })).toBe("Partly correct · 40 points");
    expect(verdictLine({ verdict: "pending", firstFailed: null, score: null })).toBe("Judging…");
    expect(verdictLine({ verdict: "samples_passed", firstFailed: null, score: null })).toBe("Passes the examples; the rest shows with the results");
  });
});

describe("the workspace's accessibility", () => {
  it.each(["dark", "light"])("has nothing axe finds serious in the %s theme", async (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    routes();
    const { container } = show();
    await screen.findByText("A.py");
    await screen.findByText(/Rank 640/);
    expect(await violations(container)).toEqual([]);
    document.documentElement.removeAttribute("data-theme");
  });
});
