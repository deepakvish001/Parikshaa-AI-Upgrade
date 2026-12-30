import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App, AUTOSAVE_DELAY_MS } from "./App.tsx";
import { ApiError, type ParikshaaClient } from "./api.ts";

const exam = {
  id: "exam-1",
  title: "Algorithms",
  durationMs: 3_600_000,
  allowRevision: true,
  questions: [
    { id: "q-mcq", kind: "mcq", stem: "Which sort is stable?", maxScore: 4, options: ["quicksort", "mergesort"] },
    { id: "q-short", kind: "short", stem: "Why does it terminate?", maxScore: 10 },
  ],
};

/** A client stub; tests override the pieces they care about. */
function stubClient(overrides: Partial<Record<keyof ParikshaaClient, unknown>> = {}) {
  let state = {
    attemptId: "attempt-1",
    exam,
    state: "in_progress" as string,
    startedAt: 1,
    expiresAt: Date.now() + 45 * 60_000,
    voidReason: null as string | null,
    answers: [] as { questionId: string; answer: string; submittedAt: number }[],
    openProbe: null as { id: string; prompt: string } | null,
    answeredProbeCount: 0,
    drafts: [] as { questionId: string; answer: string; savedAt: number }[],
  };

  const client = {
    state: vi.fn(async () => state),
    ledger: vi.fn(async () => ({ head: "f".repeat(64), length: 3, sealed: true, entries: [] })),
    saveAnswer: vi.fn(async (questionId: string, answer: string) => {
      state = { ...state, answers: [...state.answers, { questionId, answer, submittedAt: 1 }] };
    }),
    submit: vi.fn(async () => {
      state = { ...state, state: "submitted" };
    }),
    feedbackGiven: vi.fn(async () => false),
    result: vi.fn(async () => ({ released: false })),
    giveFeedback: vi.fn(async () => undefined),
    replyToProbe: vi.fn(async () => {
      state = { ...state, openProbe: null };
    }),
    streamProbe: vi.fn(async (handlers: { onNone?: () => void }) => handlers.onNone?.()),
    saveDraft: vi.fn(async () => undefined),
    heartbeat: vi.fn(async () => ({ state: state.state, expiresAt: state.expiresAt, announcements: 0 })),
    announcements: vi.fn(async () => []),
    ...overrides,
  };
  return { client: client as unknown as ParikshaaClient, setState: (patch: object) => (state = { ...state, ...patch }) };
}

/** Open question `n` from the palette, as a candidate does. */
async function openQuestion(n: number) {
  const palette = screen.getByRole("navigation", { name: "Questions" });
  await userEvent.click(within(palette).getByRole("button", { name: new RegExp(`^Question ${n}:`) }));
}

function renderApp(element: ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}>{element}</QueryClientProvider>);
}

describe("App", () => {
  it("asks for an access code when the URL carries no token", async () => {
    renderApp(<App />);

    expect(screen.getByRole("heading", { name: "Start your test" })).toBeInTheDocument();
    const code = screen.getByLabelText("Access code");
    // Not yet, and why: the button says what it is waiting for.
    expect(screen.getByRole("button", { name: "Begin" })).toBeDisabled();
    expect(code).toHaveAccessibleDescription("Paste your code to continue");
    // The candidate is told what the exam does and does not do, up front.
    expect(screen.getByRole("list", { name: "What to expect" })).toHaveTextContent(/If a test uses your camera, it says so before it starts/);

    // A code pasted from an email comes with spaces and line breaks; they are not part of it.
    await userEvent.type(code, " eyJ.abc \n");
    await userEvent.tab();
    expect(code).toHaveValue("eyJ.abc");
  });

  it("says so when a code typed in opens nothing, and asks again", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ error: "invalid_attempt_token" }), { status: 401 })));
    renderApp(<App />);

    await userEvent.type(screen.getByLabelText("Access code"), "eyJ.expired");
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("This code has expired or does not work. Ask your institution for a new link.");
    expect(screen.getByLabelText("Access code")).toHaveAttribute("aria-invalid", "true");
    vi.unstubAllGlobals();
  });

  it("goes back to where the candidate was when the page is opened again, and says so", async () => {
    const { client, setState } = stubClient();
    setState({ answers: [{ questionId: "q-mcq", answer: "1", submittedAt: 1 }] });
    renderApp(<App client={client} />);

    expect(await screen.findByText("Welcome back. You were on question 2.")).toBeInTheDocument();
    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();
  });

  it("shows the paper one question at a time, as a computer-based test does", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);

    expect(await screen.findByRole("heading", { name: "Algorithms" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^1\. Which sort is stable\?/ })).toBeInTheDocument();
    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /^2\. Why does it terminate\?/ })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));
    expect(await screen.findByRole("heading", { name: /^2\. Why does it terminate\?/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^2\./ })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByRole("heading", { name: /^1\. Which sort is stable\?/ })).toBeInTheDocument();
  });

  it("tells a question never opened from one left unanswered", async () => {
    localStorage.clear();
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    const palette = screen.getByRole("navigation", { name: "Questions" });
    expect(within(palette).getByRole("button", { name: "Question 1: Not answered" })).toHaveAttribute("aria-current", "step");
    expect(within(palette).getByRole("button", { name: "Question 2: Not visited" })).toHaveClass("not-visited");
    await openQuestion(2);
    expect(within(palette).getByRole("button", { name: "Question 2: Not answered" })).toHaveClass("not-answered");
  });

  it("marks a question for review and moves on, and clears a response", async () => {
    localStorage.clear();
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Mark for review & next" }));
    await waitFor(() => expect(client.saveAnswer).toHaveBeenCalledWith("q-mcq", "1"));
    const palette = screen.getByRole("navigation", { name: "Questions" });
    expect(await within(palette).findByRole("button", { name: "Question 1: Answered, Marked for review" })).toHaveClass("answered-marked");
    expect(screen.getByRole("heading", { name: /^2\./ })).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText("Why does it terminate?"), "It halves");
    await userEvent.click(screen.getByRole("button", { name: "Clear response" }));
    expect(screen.getByLabelText("Why does it terminate?")).toHaveValue("");
  });

  it("saves an answer and then asks whether a probe is due", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));

    await waitFor(() => expect(client.saveAnswer).toHaveBeenCalledWith("q-mcq", "1"));
    await waitFor(() => expect(client.streamProbe).toHaveBeenCalled());
  });

  it("moves nothing on the page while the server is asked whether a probe is due", async () => {
    let handlers: { onToken: (chunk: string) => void; onNone: () => void } | undefined;
    const { client } = stubClient({
      streamProbe: vi.fn((given: typeof handlers) => {
        handlers = given;
        return new Promise(() => undefined);
      }),
    });
    renderApp(<App client={client} />);

    await userEvent.click(await screen.findByRole("radio", { name: "mergesort" }));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));
    await waitFor(() => expect(client.streamProbe).toHaveBeenCalled());
    expect(screen.queryByRole("region", { name: "Follow-up question" })).toBeNull();
    // One is: it shows from its first words.
    act(() => handlers!.onToken("Which"));
    expect(screen.getByRole("region", { name: "Follow-up question" })).toHaveTextContent("Which");
    act(() => handlers!.onNone());
    expect(screen.queryByRole("region", { name: "Follow-up question" })).toBeNull();
  });

  it("shows a probe and sends the reply to it", async () => {
    const { client } = stubClient({
      streamProbe: vi.fn(async (handlers: { onProbe: (p: { id: string; prompt: string }) => void }) => {
        handlers.onProbe({ id: "p1", prompt: "Which quantity decreases each round?" });
      }),
    });
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));

    const probe = await screen.findByRole("region", { name: "Follow-up question" });
    expect(probe).toHaveTextContent("Which quantity decreases each round?");
    // The candidate is taken to the reply box, and a screen reader is told once, not word by word.
    const box = screen.getByLabelText("Your reply to the follow-up");
    await waitFor(() => expect(box).toHaveFocus());
    expect(screen.getAllByRole("status").some((s) => s.textContent === "A follow-up on your answer: Which quantity decreases each round?")).toBe(true);

    await userEvent.type(box, "The potential.");
    await userEvent.click(screen.getByRole("button", { name: "Send reply" }));

    await waitFor(() => expect(client.replyToProbe).toHaveBeenCalledWith("p1", "The potential."));
    // The panel folds to one line: sent, and thanks.
    expect(await screen.findByText("Reply sent. Thank you.", { selector: ".probe-sent" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Follow-up question" })).not.toBeInTheDocument();
  });

  it("presents the probe as a follow-up, never as an accusation", async () => {
    const { client } = stubClient();
    client.state = vi.fn(async () => ({
      attemptId: "attempt-1",
      exam,
      state: "in_progress",
      startedAt: 1,
      expiresAt: Date.now() + 45 * 60_000,
    voidReason: null as string | null,
      answers: [],
      openProbe: { id: "p1", prompt: "What stops it going below zero?" },
      answeredProbeCount: 0,
    })) as never;

    renderApp(<App client={client} />);
    const probe = await screen.findByRole("region", { name: "Follow-up question" });

    // SPEC §4: never imply suspicion, never reveal correctness. A candidate who
    // feels accused answers differently, which corrupts the signal.
    for (const word of [/integrity/i, /suspic/i, /verif/i, /cheat/i, /flag/i, /correct/i, /score/i]) {
      expect(probe).not.toHaveTextContent(word);
    }
    // And no countdown: the server times this, the candidate is not raced.
    expect(probe).toHaveTextContent(/take the time you need/i);
  });

  it("reopens an unanswered probe after a reload", async () => {
    const { client } = stubClient();
    client.state = vi.fn(async () => ({
      attemptId: "attempt-1",
      exam,
      state: "in_progress",
      startedAt: 1,
      expiresAt: Date.now() + 45 * 60_000,
    voidReason: null as string | null,
      answers: [],
      openProbe: { id: "p9", prompt: "Reopened probe." },
      answeredProbeCount: 0,
    })) as never;

    renderApp(<App client={client} />);

    expect(await screen.findByText("Reopened probe.")).toBeInTheDocument();
  });

  it("shows the exam window, which is the candidate's to see", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    // Exam time, not a probe timer — SPEC §8 forbids the latter and the probe
    // panel shows none.
    expect(screen.getByRole("timer", { name: /4[45]m left/ })).toHaveTextContent(/00:4[45]:\d\d/);
  });

  it("shows the receipt with its head hash once the attempt is submitted", async () => {
    const { client } = stubClient();
    client.state = vi.fn(async () => ({
      attemptId: "attempt-1",
      exam,
      state: "submitted",
      startedAt: 1,
      expiresAt: Date.now() + 45 * 60_000,
    voidReason: null as string | null,
      answers: [{ questionId: "q-mcq", answer: "1", submittedAt: 1 }],
      openProbe: null,
      answeredProbeCount: 0,
    })) as never;

    renderApp(<App client={client} />);

    expect(await screen.findByTestId("head-hash")).toHaveTextContent("f".repeat(64));
    expect(screen.getByRole("button", { name: "Download receipt" })).toBeInTheDocument();
    // Said plainly first: submitted, and how the paper was left.
    const done = screen.getByRole("region", { name: "Submitted" });
    expect(within(done).getByText("Answered").nextSibling).toHaveTextContent("1");
    expect(within(done).getByText("Not answered").nextSibling).toHaveTextContent("1");
    const print = vi.spyOn(window, "print").mockImplementation(() => undefined);
    await userEvent.click(within(done).getByRole("button", { name: "Print or save as PDF" }));
    expect(print).toHaveBeenCalled();
    print.mockRestore();
    // Answers are locked once submitted.
    expect(screen.queryByRole("button", { name: "Save answer" })).not.toBeInTheDocument();
  });

  it("gives a page that opened a job's test its own ending: no mark, no record, nothing of a result", async () => {
    const { client, setState } = stubClient({ result: vi.fn(async () => ({ released: true, total: 1, maximum: 2 })) });
    setState({ state: "graded", answers: [{ questionId: "q-mcq", answer: "1", submittedAt: 1 }] });
    renderApp(<App client={client} sent={(sent) => <p>{JSON.stringify(sent)}</p>} />);
    await waitFor(() => expect(document.body.textContent).toBe(JSON.stringify({ at: null, answered: 1, total: 2, receipt: "f".repeat(64) })));
    expect(client.result).not.toHaveBeenCalled();
  });

  it("tells a candidate why their attempt was set aside, not only that it was", async () => {
    const { client } = stubClient();
    client.state = vi.fn(async () => ({
      attemptId: "attempt-1",
      exam,
      state: "void",
      startedAt: 1,
      expiresAt: Date.now() + 45 * 60_000,
      voidReason: "Could not establish that this work was your own.",
      answers: [{ questionId: "q-mcq", answer: "1", submittedAt: 1 }],
      openProbe: null,
      answeredProbeCount: 0,
    })) as never;

    renderApp(<App client={client} />);

    const notice = await screen.findByRole("region", { name: "This attempt was set aside" });
    expect(notice).toHaveTextContent("Could not establish that this work was your own.");
    // And their record is still theirs to check.
    expect(notice).toHaveTextContent(/still checks out/i);
    expect(await screen.findByTestId("head-hash")).toBeInTheDocument();
  });

  it("explains itself when the access code is rejected", async () => {
    const { client } = stubClient({
      state: vi.fn(async () => {
        throw new ApiError(401, "invalid_attempt_token");
      }),
    });

    renderApp(<App client={client} />);

    expect(await screen.findByText(/access code may have expired/i)).toBeInTheDocument();
  });
});

describe("nothing a candidate types is lost", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  const shortAnswer = () => screen.getByLabelText("Why does it terminate?");
  /** Loaded, and on the written question. */
  const onShortAnswer = async () => {
    await screen.findByRole("heading", { name: "Algorithms" });
    await openQuestion(2);
  };

  it("autosaves once typing pauses, not on every keystroke, and says so", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await onShortAnswer();

    await userEvent.type(shortAnswer(), "The measure decreases");

    await waitFor(() => expect(client.saveDraft).toHaveBeenCalledWith("q-short", "The measure decreases"), {
      timeout: AUTOSAVE_DELAY_MS + 1000,
    });
    expect(client.saveDraft).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("Draft saved")).toBeInTheDocument();
    // Autosave is not an answer: nothing was committed, and no probe was asked for.
    expect(client.saveAnswer).not.toHaveBeenCalled();
    expect(client.streamProbe).not.toHaveBeenCalled();
  });

  it("keeps the text on this device when the connection is down", async () => {
    const { client } = stubClient({
      saveDraft: vi.fn(async () => {
        throw new TypeError("Failed to fetch");
      }),
    });
    renderApp(<App client={client} />);
    await onShortAnswer();

    await userEvent.type(shortAnswer(), "Offline words");

    expect(
      await screen.findByText(/Kept on this device/, undefined, { timeout: AUTOSAVE_DELAY_MS + 1000 }),
    ).toBeInTheDocument();
    const stored = JSON.parse(localStorage.getItem("parikshaa.drafts.attempt-1") ?? "{}");
    expect(stored.drafts["q-short"]).toEqual({ answer: "Offline words", synced: false });
  });

  it.each([
    ["the server restarts (502)", new ApiError(502, "request_failed")],
    ["the server is too busy (503)", new ApiError(503, "request_failed")],
    ["the host asks to check the browser", new ApiError(403, "security_check")],
  ])("never says an answer is saved when %s, and keeps it to send again", async (_when, error) => {
    let down = true;
    const { client } = stubClient({
      saveDraft: vi.fn(async () => {
        if (down) throw error;
      }),
    });
    renderApp(<App client={client} />);
    await onShortAnswer();
    await userEvent.type(shortAnswer(), "Kept words");

    expect(await screen.findByText(/Kept on this device/, undefined, { timeout: AUTOSAVE_DELAY_MS + 1000 })).toBeInTheDocument();
    expect(screen.queryByText("Draft saved")).not.toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("parikshaa.drafts.attempt-1") ?? "{}").drafts["q-short"]).toEqual({ answer: "Kept words", synced: false });

    down = false;
    window.dispatchEvent(new Event("online"));
    expect(await screen.findByText("Draft saved")).toBeInTheDocument();
    expect(client.saveDraft).toHaveBeenLastCalledWith("q-short", "Kept words");
  });

  it("says to reload when the host checks the browser first, and no longer once it answers", async () => {
    const { client } = stubClient({
      saveDraft: vi.fn(async () => {
        throw new ApiError(403, "security_check");
      }),
    });
    renderApp(<App client={client} />);
    await onShortAnswer();
    await userEvent.type(shortAnswer(), "Words");

    const alert = await screen.findByText(/A quick security check is needed/, undefined, { timeout: AUTOSAVE_DELAY_MS + 1000 });
    expect(alert).toHaveTextContent("They are kept on this device.");
    expect(screen.getByRole("button", { name: "Reload the page" })).toBeInTheDocument();
    expect(shortAnswer()).toHaveValue("Words");
  });

  it("keeps the paper on screen when reading it again fails for the moment, and gives way only to a refusal", async () => {
    let failing: Error | null = null;
    const stub = stubClient();
    const read = vi.mocked(stub.client.state).getMockImplementation()!;
    vi.mocked(stub.client.state).mockImplementation(async () => {
      if (failing !== null) throw failing;
      return read();
    });
    renderApp(<App client={stub.client} />);
    await screen.findByRole("heading", { name: "Algorithms" });
    failing = new ApiError(502, "request_failed");
    const loads = vi.mocked(stub.client.state).mock.calls.length;
    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));
    await waitFor(() => expect(vi.mocked(stub.client.state).mock.calls.length).toBeGreaterThan(loads));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.getByRole("heading", { name: "Algorithms" })).toBeInTheDocument();
    expect(shortAnswer()).toBeInTheDocument();
  });

  it("does not submit over an answer that is still only on this device: says so, and submits once it is sent", async () => {
    let down = true;
    const { client } = stubClient({
      saveDraft: vi.fn(async () => {
        if (down) throw new ApiError(502, "request_failed");
      }),
      saveAnswer: vi.fn(async () => {
        throw new ApiError(502, "request_failed");
      }),
    });
    renderApp(<App client={client} />);
    await onShortAnswer();
    await userEvent.type(shortAnswer(), "Must not be lost");
    // Tried and failed already: no longer on the debounce, only waiting.
    await screen.findByText(/Kept on this device/, undefined, { timeout: AUTOSAVE_DELAY_MS + 1000 });
    const submit = async () => {
      await userEvent.click(screen.getByRole("button", { name: "Submit attempt" }));
      await userEvent.click(within(screen.getByRole("dialog", { name: "Submit your attempt?" })).getByRole("button", { name: "Yes, submit" }));
    };
    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent("Not sent yet, so nothing was submitted.");
    expect(client.submit).not.toHaveBeenCalled();
    expect(shortAnswer()).toHaveValue("Must not be lost");

    down = false;
    await submit();
    await waitFor(() => expect(client.submit).toHaveBeenCalled());
    expect(vi.mocked(client.saveDraft).mock.calls.at(-1)).toEqual(["q-short", "Must not be lost"]);
  });

  it("waits for an answer that is on its way before it submits, and does not submit when that send fails", async () => {
    const sends: { ok: () => void; fail: () => void }[] = [];
    const { client } = stubClient({
      saveDraft: vi.fn(() => new Promise<void>((resolve, reject) => sends.push({ ok: resolve, fail: () => reject(new ApiError(502, "request_failed")) }))),
      saveAnswer: vi.fn(async () => {
        throw new ApiError(502, "request_failed");
      }),
    });
    renderApp(<App client={client} />);
    await onShortAnswer();
    await userEvent.type(shortAnswer(), "On its way");
    await waitFor(() => expect(sends).toHaveLength(1), { timeout: AUTOSAVE_DELAY_MS + 1000 });
    await userEvent.click(screen.getByRole("button", { name: "Submit attempt" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Submit your attempt?" })).getByRole("button", { name: "Yes, submit" }));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(client.submit).not.toHaveBeenCalled();
    // One at a time: the next send of the same answer waits for this one.
    expect(sends).toHaveLength(1);
    sends[0]!.fail();
    await waitFor(() => expect(sends).toHaveLength(2));
    sends[1]!.fail();
    expect(await screen.findByRole("alert")).toHaveTextContent("Not sent yet, so nothing was submitted.");
    expect(client.submit).not.toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem("parikshaa.drafts.attempt-1") ?? "{}").drafts["q-short"]).toEqual({ answer: "On its way", synced: false });

    // Sent since: the notice goes by itself.
    window.dispatchEvent(new Event("online"));
    await waitFor(() => expect(sends).toHaveLength(3));
    sends[2]!.ok();
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
  });

  it("submitted, but the attempt cannot be read again: no open paper, and no word that nothing was submitted", async () => {
    let down = false;
    const stub = stubClient();
    const read = vi.mocked(stub.client.state).getMockImplementation()!;
    vi.mocked(stub.client.state).mockImplementation(async () => {
      if (down) throw new ApiError(502, "request_failed");
      return read();
    });
    const submit = vi.mocked(stub.client.submit).getMockImplementation()!;
    vi.mocked(stub.client.submit).mockImplementation(async () => {
      await submit();
      down = true;
    });
    renderApp(<App client={stub.client} />);
    await onShortAnswer();
    await userEvent.type(shortAnswer(), "Done");
    await userEvent.click(screen.getByRole("button", { name: "Submit attempt" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Submit your attempt?" })).getByRole("button", { name: "Yes, submit" }));
    expect(await screen.findByText("The server cannot be reached. Check your internet connection.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reload the page" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Submit attempt" })).not.toBeInTheDocument();
    expect(screen.queryByText(/nothing was submitted/)).not.toBeInTheDocument();
    // Read again by itself once it can be.
    down = false;
    await waitFor(() => expect(screen.queryByText(/The server cannot be reached/)).not.toBeInTheDocument(), { timeout: 7000 });
    expect(stub.client.submit).toHaveBeenCalledTimes(1);
  }, 20_000);

  it("restores the server's drafts when the exam is reopened", async () => {
    const { client, setState } = stubClient();
    setState({ drafts: [{ questionId: "q-short", answer: "Typed on the other laptop", savedAt: 5 }] });
    renderApp(<App client={client} />);
    await onShortAnswer();

    expect(await screen.findByDisplayValue("Typed on the other laptop")).toBeInTheDocument();
    expect(screen.getByText("Draft saved")).toBeInTheDocument();
  });

  it("prefers this device's unsent text, which the server never saw, and sends it", async () => {
    localStorage.setItem(
      "parikshaa.drafts.attempt-1",
      JSON.stringify({
        expiresAt: Date.now() + 60_000,
        drafts: { "q-short": { answer: "Written while offline", synced: false } },
      }),
    );
    const { client, setState } = stubClient();
    setState({ drafts: [{ questionId: "q-short", answer: "Older", savedAt: 5 }] });
    renderApp(<App client={client} />);
    await onShortAnswer();

    expect(await screen.findByDisplayValue("Written while offline")).toBeInTheDocument();
    window.dispatchEvent(new Event("online"));
    await waitFor(() => expect(client.saveDraft).toHaveBeenCalledWith("q-short", "Written while offline"));
  });

  it("commits an answer when the candidate moves on, and only then asks about a probe", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await onShortAnswer();

    await userEvent.type(shortAnswer(), "Because it halves");
    await userEvent.click(screen.getByRole("button", { name: "Previous" })); // on to another question

    await waitFor(() => expect(client.saveAnswer).toHaveBeenCalledWith("q-short", "Because it halves"));
    await waitFor(() => expect(client.streamProbe).toHaveBeenCalled());
  });

  it("does not commit on moving on when the exam forbids revision", async () => {
    const { client, setState } = stubClient();
    setState({ exam: { ...exam, allowRevision: false } });
    renderApp(<App client={client} />);
    await onShortAnswer();

    expect(screen.getByRole("button", { name: "Save final answer" })).toBeInTheDocument();
    await userEvent.type(shortAnswer(), "Still thinking");
    await userEvent.click(screen.getByRole("button", { name: "Previous" }));

    // Committing is final here, so it waits for the candidate to say so.
    expect(client.saveAnswer).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Save final answer & next" })).toBeInTheDocument();
  });

  it("sends what is still waiting to autosave before submitting", async () => {
    const { client } = stubClient();
    renderApp(<App client={client} />);
    await onShortAnswer();

    await userEvent.type(shortAnswer(), "Last words");
    await userEvent.click(screen.getByRole("button", { name: "Submit attempt" }));
    // The last look: what is answered, left and marked, before anything is final.
    const summary = screen.getByRole("dialog", { name: "Submit your attempt?" });
    expect(summary).toHaveTextContent("1 question has no answer yet.");
    // One row for the paper, each column headed by the palette's shape.
    const totals = within(summary).getByRole("row", { name: /^All questions/ });
    expect(within(totals).getAllByRole("cell").map((c) => c.textContent)).toEqual(["1", "1", "0", "0"]);
    expect(within(summary).getByRole("button", { name: "Keep working" })).toHaveFocus();
    expect(client.submit).not.toHaveBeenCalled();
    await userEvent.click(within(summary).getByRole("button", { name: "Yes, submit" }));

    await waitFor(() => expect(client.submit).toHaveBeenCalled());
    const draftOrder = (client.saveDraft as unknown as { mock: { invocationCallOrder: number[] } }).mock
      .invocationCallOrder[0]!;
    const submitOrder = (client.submit as unknown as { mock: { invocationCallOrder: number[] } }).mock
      .invocationCallOrder[0]!;
    expect(draftOrder).toBeLessThan(submitOrder);
  });

  it("recovers when the probe stream fails, instead of leaving a half-written probe", async () => {
    const { client } = stubClient({
      streamProbe: vi.fn(async () => {
        throw new TypeError("network lost");
      }),
    });
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });
    const loads = (client.state as unknown as { mock: { calls: unknown[] } }).mock.calls.length;

    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));

    await waitFor(() => expect(client.streamProbe).toHaveBeenCalled());
    await waitFor(() => expect(screen.queryByRole("region", { name: "Follow-up question" })).not.toBeInTheDocument());
    // Re-read, so a probe the server did record comes back through openProbe.
    expect((client.state as unknown as { mock: { calls: unknown[] } }).mock.calls.length).toBeGreaterThan(loads);
  });

  it("learns of extra time from its check-in, without a reload", async () => {
    const extended = Date.now() + 75 * 60_000;
    const { client, setState } = stubClient({
      // An invigilator granted 30 minutes after the page loaded; the check-in
      // is the first to hear of it.
      heartbeat: vi.fn(async () => {
        setState({ expiresAt: extended });
        return { state: "in_progress", expiresAt: extended };
      }),
    });
    renderApp(<App client={client} />);

    expect(await screen.findByRole("timer", { name: /1h 1[45]m left/ })).toBeInTheDocument();
  });
});

describe("the access code", () => {
  afterEach(() => sessionStorage.clear());

  it("is taken out of the address bar and kept for this tab only", () => {
    window.history.replaceState(null, "", "/?token=secret-code&lang=hi");

    renderApp(<App />);

    expect(window.location.search).toBe("?lang=hi");
    expect(sessionStorage.getItem("parikshaa.attempt-token")).toBe("secret-code");
    window.history.replaceState(null, "", "/");
  });
});

describe("announcements from the invigilators", () => {
  it("are shown as they arrive, announced to screen readers, and can be dismissed", async () => {
    const said = [{ id: "a1", message: "Question 2: assume the list is sorted.", at: "2026-10-01T05:00:00.000Z" }];
    const { client } = stubClient({ announcements: vi.fn(async () => said) });
    renderApp(<App client={client} />);

    const region = await screen.findByRole("region", { name: "Announcements" });
    expect(region).toHaveAttribute("aria-live", "assertive");
    expect(await within(region).findByText("Question 2: assume the list is sorted.")).toBeInTheDocument();

    await userEvent.click(within(region).getByRole("button", { name: "Got it" }));
    expect(within(region).queryByText(/assume the list is sorted/)).toBeNull();
  });

  it("are fetched again when a check-in says there are new ones", async () => {
    // Loaded before the announcement was made; the check-in then reports one.
    const announcements = vi
      .fn()
      .mockResolvedValueOnce([])
      .mockResolvedValue([{ id: "a1", message: "Ten minutes left.", at: "2026-10-01T05:00:00.000Z" }]);
    const heartbeat = vi.fn(async () => ({ state: "in_progress", expiresAt: Date.now() + 45 * 60_000, announcements: 1 }));
    const { client } = stubClient({ announcements, heartbeat });
    renderApp(<App client={client} />);

    expect(await screen.findByText("Ten minutes left.")).toBeInTheDocument();
    expect(announcements).toHaveBeenCalledTimes(2);
  });
});

describe("a test taken section by section", () => {
  const sectioned = (overrides: object = {}) => {
    const now = Date.now();
    const parts = (current: "fixed" | "apt" | "none", endsAt: number | null = null) => [
      { sectionId: null, title: "General", durationMs: null, questionIds: ["q-mcq"], state: current === "fixed" ? "current" : "done", endsAt: null },
      {
        sectionId: "apt",
        title: "Aptitude",
        durationMs: 600_000,
        questionIds: ["q-short"],
        state: current === "apt" ? "current" : current === "fixed" ? "upcoming" : "done",
        endsAt: current === "apt" ? endsAt : null,
      },
    ];
    const stub = stubClient({
      nextSection: vi.fn(async () => stub.setState({ parts: parts("apt", now + 600_000) })),
      ...overrides,
    });
    stub.setState({ parts: parts("fixed") });
    return { ...stub, parts, now };
  };

  it("never shows a part already left when the attempt cannot be read again: pressed twice, the next would close unseen", async () => {
    let down = false;
    const stub = sectioned();
    const read = vi.mocked(stub.client.state).getMockImplementation()!;
    vi.mocked(stub.client.state).mockImplementation(async () => {
      if (down) throw new ApiError(502, "request_failed");
      return read();
    });
    const next = vi.mocked(stub.client.nextSection).getMockImplementation()!;
    vi.mocked(stub.client.nextSection).mockImplementation(async () => {
      await next();
      down = true;
    });
    renderApp(<App client={stub.client} />);
    await screen.findByRole("heading", { name: "Algorithms" });
    await userEvent.click(screen.getByRole("button", { name: "Finish General and go on" }));
    await userEvent.click(screen.getByRole("button", { name: "Leave General" }));
    expect(await screen.findByText("The server cannot be reached. Check your internet connection.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Finish General and go on" })).not.toBeInTheDocument();
    down = false;
    expect(await screen.findByText(/Why does it terminate\?/, undefined, { timeout: 7000 })).toBeInTheDocument();
    expect(stub.client.nextSection).toHaveBeenCalledTimes(1);
  }, 20_000);

  it("shows only the current part, and warns before leaving it for good", async () => {
    const { client } = sectioned();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    const steps = screen.getByRole("navigation", { name: "Sections" });
    expect(within(steps).getByText("General").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText(/Which sort is stable\?/)).toBeInTheDocument();
    expect(screen.queryByText(/Why does it terminate\?/)).not.toBeInTheDocument();
    // Not the last part: no submitting yet, only moving on.
    expect(screen.queryByRole("button", { name: "Submit attempt" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Finish General and go on" }));
    // What leaving means, with the part's own counts.
    const leave = screen.getByRole("alertdialog", { name: "Leave General?" });
    expect(leave).toHaveAccessibleDescription("You cannot come back to General once you leave it.");
    expect(within(leave).getByText("Not answered").closest("div")).toHaveTextContent("Not answered1");
    await userEvent.click(screen.getByRole("button", { name: "Stay" }));
    expect(client.nextSection).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Finish General and go on" }));
    await userEvent.click(screen.getByRole("button", { name: "Leave General" }));
    await waitFor(() => expect(client.nextSection).toHaveBeenCalledTimes(1));

    expect(await screen.findByText(/Why does it terminate\?/)).toBeInTheDocument();
    expect(screen.queryByText(/Which sort is stable\?/)).not.toBeInTheDocument();
    // The section's own time is in the pill in the bar, under the section's name.
    expect(screen.getByRole("timer", { name: /(9:5\d|10:00) left in this section/ })).toHaveTextContent(/^Aptitude(9:5\d|10:00)$/);
    // The part left behind stays in sight, locked.
    const tabs = screen.getByRole("navigation", { name: "Sections" });
    expect(within(tabs).getByText("General").closest("li")).toHaveClass("done");
    // The last part: now it can be submitted.
    expect(screen.getByRole("button", { name: "Submit attempt" })).toBeInTheDocument();
  });

  it("sends what is still waiting to autosave before leaving a part", async () => {
    const { client } = sectioned();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    await userEvent.click(screen.getByLabelText("mergesort"));
    await userEvent.click(screen.getByRole("button", { name: "Finish General and go on" }));
    await userEvent.click(screen.getByRole("button", { name: "Leave General" }));

    await waitFor(() => expect(client.nextSection).toHaveBeenCalled());
    expect(client.saveDraft).toHaveBeenCalledWith("q-mcq", "1");
    expect(vi.mocked(client.saveDraft).mock.invocationCallOrder[0]!).toBeLessThan(vi.mocked(client.nextSection).mock.invocationCallOrder[0]!);
  });

  it("stops at a section's time, and lets the candidate start the next when ready", async () => {
    const { client, setState, parts, now } = sectioned();
    setState({
      parts: [
        { ...parts("apt", now - 1000)[0], state: "done" },
        { ...parts("apt", now - 1000)[1], state: "current", sectionId: "apt" },
        { sectionId: "code", title: "Coding", durationMs: null, questionIds: [], state: "upcoming", endsAt: null },
      ],
    });
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    expect(screen.getByText("The time for Aptitude is up. What you had saved is kept.")).toBeInTheDocument();
    expect(screen.queryByText(/Why does it terminate\?/)).not.toBeInTheDocument();
    const intro = screen.getByRole("region", { name: "Coding" });
    expect(within(intro).getByText("No time of its own: the test's time applies")).toBeInTheDocument();
    await userEvent.click(within(intro).getByRole("button", { name: "Start Coding" }));
    await waitFor(() => expect(client.nextSection).toHaveBeenCalled());
  });
});

describe("aptitude papers", () => {
  const paper = {
    ...exam,
    questions: [
      {
        id: "q-primes",
        kind: "mcq",
        stem: "Which of these are prime?",
        maxScore: 4,
        options: ["2", "4", "5", "9"],
        multiple: true,
        negativeMarks: 1,
        translations: {},
        images: [{ media: "a".repeat(64), alt: "A number line from 1 to 10" }],
        passage: null,
      },
      {
        id: "q-rain",
        kind: "mcq",
        stem: "When does the monsoon reach Kerala?",
        maxScore: 2,
        options: ["Early June", "Mid-July"],
        multiple: false,
        negativeMarks: 0,
        translations: {},
        images: [],
        passage: { id: "p1", title: "The monsoon", text: "The monsoon reaches Kerala in early June.", images: [] },
      },
      {
        id: "q-cover",
        kind: "short",
        stem: "By when does it cover the country?",
        maxScore: 2,
        translations: {},
        images: [],
        passage: { id: "p1", title: "The monsoon", text: "The monsoon reaches Kerala in early June.", images: [] },
      },
    ],
  };

  it("lets a candidate choose several options, and says what a wrong answer costs", async () => {
    const { client, setState } = stubClient();
    setState({ exam: paper });
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    const primes = screen.getByRole("group", { name: "Which of these are prime?" });
    expect(screen.getByText("Choose every option that is right.")).toBeInTheDocument();
    expect(screen.getByText("−1 if wrong")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "A number line from 1 to 10" })).toHaveAttribute("src", `/api/media/${"a".repeat(64)}`);

    await userEvent.click(within(primes).getByLabelText("5"));
    await userEvent.click(within(primes).getByLabelText("2"));
    await userEvent.click(screen.getByRole("button", { name: "Save & next" }));
    await waitFor(() => expect(client.saveAnswer).toHaveBeenCalledWith("q-primes", "0,2"));
  });

  it("shows a passage beside each question about it", async () => {
    const { client, setState } = stubClient();
    setState({ exam: paper });
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });
    expect(screen.queryByRole("region", { name: "The monsoon" })).not.toBeInTheDocument();
    await openQuestion(2);

    const passage = screen.getByRole("region", { name: "The monsoon" });
    expect(passage).toHaveTextContent("Passage · Questions 2–3");
    expect(screen.getAllByText("The monsoon reaches Kerala in early June.")).toHaveLength(1);
  });

  it("keeps a palette of every question, and remembers what is marked for review", async () => {
    localStorage.clear();
    const { client, setState } = stubClient();
    setState({ exam: paper, answers: [{ questionId: "q-rain", answer: "0", submittedAt: 1 }] });
    const { unmount } = renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });

    const palette = screen.getByRole("navigation", { name: "Questions" });
    expect(within(palette).getByRole("button", { name: "Question 1: Not answered" })).toBeInTheDocument();
    expect(within(palette).getByRole("button", { name: "Question 2: Answered" })).toHaveClass("answered");

    await openQuestion(3);
    const cover = screen.getByRole("region", { name: /By when does it cover the country\?/ });
    await userEvent.click(within(cover).getByRole("button", { name: "Mark for review" }));
    expect(within(cover).getByRole("button", { name: "Marked for review" })).toHaveAttribute("aria-pressed", "true");
    expect(within(palette).getByRole("button", { name: "Question 3: Not answered, Marked for review" })).toHaveClass("marked");
    expect(within(palette).getByText("Done 1/3 · For review 1", { selector: ".palette-head .palette-summary" })).toBeInTheDocument();

    // Back after a reload: the mark is still there, on this device.
    unmount();
    renderApp(<App client={client} />);
    await screen.findByRole("heading", { name: "Algorithms" });
    expect(screen.getByRole("button", { name: "Question 3: Not answered, Marked for review" })).toBeInTheDocument();
  });
});

describe("a coding question", () => {
  const codeExam = {
    ...exam,
    codeCompletion: false,
    testFeedback: "all",
    questions: [
      {
        id: "q-sum",
        kind: "code",
        stem: "Return the sum of `a` and `b`.\n\nBoth fit in 32 bits.",
        maxScore: 10,
        language: "python",
        languages: ["python"],
        starter: "class Solution:\n    def add(self, a, b):\n        pass\n",
        starters: { python: "class Solution:\n    def add(self, a, b):\n        pass\n" },
        function: {
          name: "add",
          params: [
            { name: "a", type: "int" },
            { name: "b", type: "int" },
          ],
          returns: "int",
        },
        inputFormat: null,
        outputFormat: null,
        constraints: null,
        samples: [{ input: "2\n3", output: "5", explanation: null }],
        translations: {},
      },
    ],
  };

  it("heads the card with the statement's first paragraph, and submits through the workspace instead of Save", async () => {
    let committed: { questionId: string; answer: string; submittedAt: number }[] = [];
    const { client, setState } = stubClient({
      submitCode: vi.fn(async (questionId: string, language: string, source: string) => {
        committed = [{ questionId, answer: JSON.stringify({ language, source }), submittedAt: 1 }];
        setState({ answers: committed });
        return {
          tested: true,
          compiled: true,
          passed: 2,
          total: 2,
          cases: [
            { number: 1, visible: true, status: "passed", timeMs: 5, memoryKb: 8000, input: "2\n3", expectedOutput: "5", stdout: "", result: "5", stderr: "" },
            { number: 2, visible: false, status: "passed", timeMs: 5, memoryKb: 8000, input: null, expectedOutput: null, stdout: null, result: null, stderr: null },
          ],
        };
      }),
    });
    setState({ exam: codeExam });
    renderApp(<App client={client} />);

    const heading = await screen.findByRole("heading", { name: /Return the sum of a\s*and\s*b/ });
    const card = heading.closest("section")!;
    expect(within(card).getByText("Both fit in 32 bits.")).toBeInTheDocument();
    expect(within(card).queryByRole("button", { name: "Save answer" })).toBeNull();

    await userEvent.click(within(card).getByRole("button", { name: "Submit" }));
    expect(client.submitCode).toHaveBeenCalledWith("q-sum", "python", codeExam.questions[0]!.starter);
    expect(await within(card).findByRole("region", { name: "Submission results" })).toHaveTextContent("2/2 tests passed");
    await waitFor(() => expect(screen.getByText("Saved", { selector: ".qfoot .saved" })).toBeInTheDocument());
  });
});

describe("the practice test", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("opens the real exam screen on a sample paper, answered in the browser alone", async () => {
    const fetch = vi.fn(async () => new Response("{}"));
    vi.stubGlobal("fetch", fetch);
    window.history.replaceState(null, "", "/?demo");
    renderApp(<App />);
    expect((await screen.findAllByText(/Practice test — nothing is recorded/)).length).toBeGreaterThan(0);
    await userEvent.click(await screen.findByRole("radio", { name: /60 km\/h/ }));
    await userEvent.click(screen.getByRole("button", { name: "Submit attempt" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Submit your attempt?" })).getByRole("button", { name: "Yes, submit" }));
    expect(await screen.findByRole("region", { name: "Submitted" })).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe("a scorecard's address", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
    vi.unstubAllGlobals();
  });

  it("opens the check of that scorecard", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ valid: false, reason: "withdrawn" }), { headers: { "content-type": "application/json" } })));
    window.history.replaceState(null, "", "/?scorecard=org-a.att.mac");
    renderApp(<App />);
    expect(await screen.findByRole("heading", { name: "This result has been withdrawn by the institution." })).toBeInTheDocument();
  });
});
