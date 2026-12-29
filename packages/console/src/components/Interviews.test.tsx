import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient, type Interview, type InterviewProblem } from "../api.ts";
import { InterviewsPanel } from "./Interviews.tsx";

const base: Interview = {
  id: "i1",
  title: "Backend round 1",
  candidateRef: "J1",
  candidateName: "Ananya",
  candidateEmail: null,
  interviewer: "HR",
  scheduledAt: "2026-10-06T04:30:00.000Z",
  minutes: 45,
  meetingUrl: "https://meet.jit.si/parikshaa-x",
  problem: "Reverse a linked list",
  language: "python",
  code: "def rev(h):\n  pass",
  codeUpdatedAt: "2026-10-06T04:35:00.000Z",
  notes: "",
  scorecard: null,
  status: "scheduled",
  link: "https://exam.test/?interview=abc",
};

function mount(client: Partial<ConsoleClient>) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <InterviewsPanel client={client as ConsoleClient} />
      </ToastProvider>
    </QueryClientProvider>,
  );
}

describe("the interviews page", () => {
  it("lists interviews, opens the room with the candidate's code, and saves a scorecard", async () => {
    const scoreInterview = vi.fn(async () => ({ ...base, status: "done" as const, scorecard: { criteria: [{ name: "Problem solving", score: 4 }], recommendation: "yes" as const, summary: "" } }));
    mount({ interviews: async () => [base], interview: async () => base, scoreInterview });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    expect(await screen.findByLabelText("Candidate's code")).toHaveTextContent("def rev(h):");
    expect(screen.getByRole("link", { name: /Join the video call/ })).toHaveAttribute("href", base.meetingUrl);
    await userEvent.click(screen.getAllByRole("button", { name: "4" })[0]!);
    await userEvent.click(screen.getByRole("button", { name: "Yes" }));
    await userEvent.click(screen.getByRole("button", { name: "Save the scorecard and close" }));
    await waitFor(() => expect(scoreInterview).toHaveBeenCalledWith("i1", { criteria: [{ name: "Problem solving", score: 4 }], recommendation: "yes", summary: "" }));
    expect(await screen.findByRole("heading", { name: /Scorecard — Yes/ })).toBeInTheDocument();
  });

  it("puts others on the panel, and shows each member's scorecard beside the average", async () => {
    const scheduleInterview = vi.fn(async () => ({ ...base, id: "i2" }));
    const card = (score: number, recommendation: "yes" | "strong_yes") => ({ criteria: [{ name: "Code", score }], recommendation, summary: "" });
    const scored: Interview = {
      ...base,
      id: "i2",
      status: "done",
      scorecard: { criteria: [{ name: "Code", score: 4.5 }], recommendation: "strong_yes", summary: "" },
      panel: [
        { userId: "u1", name: "Priya", scored: true },
        { userId: "u2", name: "Arjun", scored: true },
      ],
      scores: [
        { userId: "u1", name: "Priya", scorecard: card(4, "yes"), scoredAt: "" },
        { userId: "u2", name: "Arjun", scorecard: card(5, "strong_yes"), scoredAt: "" },
      ],
    };
    mount({
      interviews: async () => [],
      interview: async () => scored,
      scheduleInterview,
      me: async () => ({ id: "u1" }) as never,
      listStaff: async () => [
        { id: "u1", name: "Priya", email: "p@x.in", role: "owner", disabled: false },
        { id: "u2", name: "Arjun", email: "a@x.in", role: "reviewer", disabled: false },
      ] as never,
    });
    await userEvent.click((await screen.findAllByRole("button", { name: /Schedule an interview/ }))[0]!);
    await userEvent.type(await screen.findByLabelText("Interview"), "Round 2");
    await userEvent.type(screen.getByLabelText("Candidate's name"), "Ananya");
    await userEvent.type(screen.getByLabelText("Date and time (India time)"), "2026-10-06T10:00");
    await userEvent.click(await screen.findByRole("checkbox", { name: "Arjun" }));
    expect(screen.queryByRole("checkbox", { name: "Priya" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Schedule and copy the link" }));
    await waitFor(() => expect(scheduleInterview).toHaveBeenCalledWith(expect.objectContaining({ panel: ["u2"] })));
    expect(await screen.findByRole("heading", { name: /Panel average \(2\) — Strong yes/ })).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Each member's scorecard" })).toHaveTextContent("ArjunCode 5Strong yes");
    expect(screen.getByLabelText("Panel")).toHaveTextContent("Priya ✓ · Arjun ✓");
  });

  it("scores what the job says, asks a final check who came, and has no link to send for an applicant", async () => {
    const check: Interview = { ...base, scheduledAt: "2026-01-01T04:30:00.000Z", criteria: ["Own code", "Clarity"], checkPerson: true, hireApplication: "a1" };
    const scoreInterview = vi.fn(async () => ({ ...check, status: "done" as const, scorecard: { criteria: [{ name: "Own code", score: 2 }], recommendation: "no" as const, summary: "", samePerson: "no" as const } }));
    const interviewNoShow = vi.fn(async () => ({ ...check, status: "no_show" as const }));
    mount({ interviews: async () => [check], interview: async () => check, scoreInterview, interviewNoShow });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    expect(await screen.findByText(/Opened from their application/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Copy the candidate's link/ })).toBeNull();
    expect(screen.getByRole("button", { name: "The candidate did not come" })).toBeEnabled();
    const save = screen.getByRole("button", { name: "Save the scorecard and close" });
    const [own, clarity] = [screen.getByRole("group", { name: "Own code" }), screen.getByRole("group", { name: "Clarity" })];
    await userEvent.click(within(own).getByRole("button", { name: "2" }));
    await userEvent.click(within(clarity).getByRole("button", { name: "3" }));
    await userEvent.click(within(screen.getByRole("group", { name: "Recommendation" })).getByRole("button", { name: "No" }));
    expect(save).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Someone else" }));
    await userEvent.click(save);
    await waitFor(() =>
      expect(scoreInterview).toHaveBeenCalledWith("i1", { criteria: [{ name: "Own code", score: 2 }, { name: "Clarity", score: 3 }], recommendation: "no", summary: "", samePerson: "no" }),
    );
    expect(await screen.findByText(/In the test's photos: Someone else/)).toBeInTheDocument();
  });

  it("marks one the candidate did not come to", async () => {
    const past: Interview = { ...base, scheduledAt: "2026-01-01T04:30:00.000Z" };
    const interviewNoShow = vi.fn(async () => ({ ...past, status: "no_show" as const }));
    mount({ interviews: async () => [past], interview: async () => past, interviewNoShow });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    await userEvent.click(await screen.findByRole("button", { name: "The candidate did not come" }));
    await waitFor(() => expect(interviewNoShow).toHaveBeenCalledWith("i1"));
    expect(await screen.findByText(/· Did not come/)).toBeInTheDocument();
  });

  it("says what to do when there are none", async () => {
    mount({ interviews: async () => [] });
    expect(await screen.findByText(/No interviews yet/)).toBeInTheDocument();
  });

  it("has an applicant's call in the room for its panel, and its link for anyone else", async () => {
    const theirs: Interview = { ...base, hireApplication: "a1", panel: [{ userId: "u1", name: "Ravi", scored: false }] };
    const interviewCall = vi.fn(() => ({
      view: async () => ({ provider: "livekit" as const, opensAt: "", closesAt: "", open: true, people: [], phone: { linked: false, label: null }, outside: { url: base.meetingUrl, since: null }, recording: { on: false, notice: null, answer: null } }),
      pass: async () => Promise.reject(new Error("not in this test")),
      outside: async () => Promise.reject(new Error("not in this test")),
    }));
    const interviewLog = async () => ({ runs: true, entries: [] });
    const first = mount({ interviews: async () => [theirs], interview: async () => theirs, me: async () => ({ id: "u1" }) as never, interviewCall, interviewLog, interviewProblems: async () => [] });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    expect(await screen.findByRole("button", { name: "Join the call" }, { timeout: 5000 })).toBeInTheDocument();
    expect(interviewCall).toHaveBeenCalledWith("i1");
    expect(screen.queryByRole("link", { name: /Join the video call/ })).toBeNull();
    // Beside it, as before: the code and the notes.
    expect(screen.getByLabelText("Candidate's code")).toHaveTextContent("def rev(h):");
    first.unmount();
    mount({ interviews: async () => [theirs], interview: async () => theirs, me: async () => ({ id: "someone" }) as never, interviewCall });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    expect(await screen.findByRole("link", { name: /Join the video call/ })).toBeInTheDocument();
  });

  it("shows the panel what was run and said, lets them add to it, and keeps it readable once it is over", async () => {
    const theirs: Interview = { ...base, hireApplication: "a1", panel: [{ userId: "u1", name: "Ravi", scored: false }] };
    const entry = { seq: 1, at: "2026-10-06T04:40:00.000Z", mine: false, name: "Ananya", run: { language: "python", input: "7", outcome: "failed" as const, output: "", errors: "ZeroDivisionError", timeMs: 12 }, text: null };
    const said = { ...entry, seq: 2, mine: true, name: "Ravi", run: null, text: "Look at the last line" };
    const ran = { ...entry, seq: 3, mine: true, name: "Ravi", run: { ...entry.run, outcome: "ran" as const, output: "42", errors: "" } };
    const writeInInterview = vi.fn(async () => said);
    const runInterviewCode = vi.fn().mockRejectedValueOnce(new ConsoleError(409, "conflict", [], "It is running already")).mockResolvedValue(ran);
    const interviewProblems = async () => [{ n: 1, problem: "", language: "python", code: "", codeUpdatedAt: null, tests: [] }];
    const client = {
      interviewProblems,
      interviews: async () => [theirs],
      me: async () => ({ id: "u1" }) as never,
      interviewCall: () => ({ view: () => new Promise<never>(() => {}), pass: async () => Promise.reject(new Error("no")), outside: async () => Promise.reject(new Error("no")) }),
      interviewLog: async (_: string, after: number) => ({ runs: true, entries: [entry].filter((e) => e.seq > after) }),
      writeInInterview,
      runInterviewCode,
    };
    const first = mount({ ...client, interview: async () => theirs });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    const log = within(await screen.findByRole("region", { name: "Runs and chat" }));
    expect(await log.findByText("ZeroDivisionError")).toBeInTheDocument();
    expect(log.getByText("It stopped with an error (12 ms)")).toBeInTheDocument();
    await userEvent.type(log.getByLabelText("Message to the candidate"), "Look at the last line{Enter}");
    expect(writeInInterview).toHaveBeenCalledWith("i1", "Look at the last line");
    expect(await log.findByText("Look at the last line")).toBeInTheDocument();
    expect(log.getByLabelText("Message to the candidate")).toHaveValue("");
    await userEvent.type(log.getByLabelText(/^Input for the candidate's code/), "9");
    await userEvent.click(log.getByRole("button", { name: "Run their code" }));
    expect(await log.findByRole("alert")).toHaveTextContent("It is running already");
    await userEvent.click(log.getByRole("button", { name: "Run their code" }));
    expect(runInterviewCode).toHaveBeenLastCalledWith("i1", "9", 1);
    expect(await log.findByText("42")).toBeInTheDocument();
    expect(log.queryByRole("alert")).toBeNull();
    first.unmount();

    mount({ ...client, interview: async () => ({ ...theirs, status: "done" }) });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    const kept = within(await screen.findByRole("region", { name: "Runs and chat" }));
    expect(await kept.findByText("ZeroDivisionError")).toBeInTheDocument();
    expect(kept.queryByRole("button")).toBeNull();
  });

  it("lets the panel add a problem with tests, run it, and take it back", async () => {
    const theirs: Interview = { ...base, hireApplication: "a1", panel: [{ userId: "u1", name: "Ravi", scored: false }] };
    const one = { n: 1, problem: "Reverse a linked list", language: "python", code: "", codeUpdatedAt: null, tests: [] };
    let now: InterviewProblem[] = [one];
    const putInterviewProblem = vi.fn(async (_: string, n: number, what: Pick<InterviewProblem, "problem" | "tests">) => (now = [one, { ...one, ...what, n }]));
    const dropInterviewProblem = vi.fn(async () => (now = [one]));
    const runInterviewCode = vi.fn(async () => ({ seq: 1, at: "2026-10-06T04:40:00.000Z", mine: true, name: "Ravi", text: null, run: { language: "python", input: "", outcome: "ran" as const, output: "", errors: "", timeMs: 5, problem: 2, tests: [{ input: "1 2", expected: "3", output: "4", passed: false, outcome: "ran" as const }] } }));
    mount({
      interviews: async () => [theirs],
      interview: async () => theirs,
      me: async () => ({ id: "u1" }) as never,
      interviewCall: () => ({ view: () => new Promise<never>(() => {}), pass: async () => Promise.reject(new Error("no")), outside: async () => Promise.reject(new Error("no")) }),
      interviewLog: async () => ({ runs: true, entries: [] }),
      interviewProblems: async () => now,
      putInterviewProblem,
      dropInterviewProblem,
      runInterviewCode,
    });
    await userEvent.click(await screen.findByRole("button", { name: "Open the room" }));
    const part = within(await screen.findByRole("region", { name: "Problems and tests" }));
    await userEvent.click(part.getByRole("button", { name: "Add a problem" }));
    expect(part.getByRole("button", { name: "Show the candidate this problem" })).toBeDisabled();
    await userEvent.type(part.getByLabelText("Problem 2"), "Add them");
    await userEvent.click(part.getByRole("button", { name: "Add a test" }));
    await userEvent.type(part.getByLabelText("Test 1: input"), "1 2");
    await userEvent.type(part.getByLabelText("Test 1: should print"), "3");
    await userEvent.click(part.getByRole("button", { name: "Show the candidate this problem" }));
    expect(putInterviewProblem).toHaveBeenCalledWith("i1", 2, { problem: "Add them", tests: [{ input: "1 2", expected: "3" }] });
    expect(await part.findByLabelText("Candidate's code, problem 2")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Run their code, problem 2" }));
    expect(runInterviewCode).toHaveBeenCalledWith("i1", "", 2);
    expect(await screen.findByText(/Problem 2: 0 of 1 test passes/)).toBeInTheDocument();
    expect(screen.getByText(/Got 4, should be 3/)).toBeInTheDocument();
    await userEvent.click(part.getByRole("button", { name: "Take problem 2 back" }));
    expect(dropInterviewProblem).toHaveBeenCalledWith("i1", 2);
    expect(await part.findByText(/No tests with problem 1/)).toBeInTheDocument();
  });
});
