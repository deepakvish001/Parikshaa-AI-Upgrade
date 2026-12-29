import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type BankEntry, type ConsoleClient, type DraftAsk, type JobDraft, type JobRole, type QuestionDraft } from "../api.ts";
import { BankPanel } from "./Bank.tsx";
import { JobTestDrawer } from "./JobTest.tsx";
import { PageFrame } from "./kit.tsx";

/** Questions the AI drafts (H6): asked for, listed with their badge, read whole, changed, approved, discarded; and the offers in a job's test. */

const question = { id: "d1", kind: "mcq", stem: "A worker dies after paying. What stops a second payment?", maxScore: 1, rubric: [], options: ["A timeout", "A unique key", "A log line", "A server"], correctIndex: 1 } as unknown as QuestionDraft["question"];
const draft: QuestionDraft = { id: "d1", askId: "a1", question, topic: "Queues", difficulty: "medium", tags: [], explanation: "Only the database sees both.", reference: null, status: "waiting", revision: 3, at: "2026-12-29T06:00:00Z", editedAt: null };
const code: QuestionDraft = {
  ...draft,
  id: "d2",
  question: { id: "d2", kind: "code", stem: "Count the shops that owe.", maxScore: 10, rubric: [], language: "python", tests: [{ id: "t1", input: "[1,-2]", expected: "1", hidden: false, weight: 1 }, { id: "t2", input: "[-9]", expected: "7", hidden: true, weight: 1 }] } as unknown as QuestionDraft["question"],
  reference: { language: "python", source: "def f(b): return 1" },
};
const ask = (over: Partial<DraftAsk>): DraftAsk => ({ id: "a1", asked: { topic: "Queues", skills: [], about: "", kind: "mcq", difficulty: "medium", count: 5, marks: 1 }, askedBy: "u1", at: new Date().toISOString(), status: "done", reason: null, written: 5, dropped: { invalid: 0, alike: 0, reference: 0 }, ...over });
const entry = (id: string, stem: string, seen: number): BankEntry => ({ id, question: { ...question, id, stem } as BankEntry["question"], topic: "Queues", difficulty: "easy", tags: [], updatedAt: "2026-12-01T00:00:00Z", archived: false, source: "manual", uses: 1, seen, lastUsedAt: "2026-12-20T00:00:00Z" });

function client(overrides: Record<string, unknown> = {}) {
  return {
    listBank: vi.fn(async () => ({ questions: [entry("q1", "Known by many", 58), entry("q2", "Known by few", 7)], total: 2, topics: ["Queues", "Indexes"] })),
    questionDrafts: vi.fn(async () => ({ drafts: [draft, code], asks: [] })),
    askForDrafts: vi.fn(async () => ask({ status: "waiting" })),
    approveDraft: vi.fn(async () => entry("q3", "x", 0)),
    editDraft: vi.fn(async () => draft),
    discardDraft: vi.fn(async () => undefined),
    ...overrides,
  } as unknown as ConsoleClient & Record<string, ReturnType<typeof vi.fn>>;
}
const show = (node: React.ReactNode) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>{node}</ToastProvider>
    </QueryClientProvider>,
  );
const user = userEvent.setup();
const read = async (stem: string) => {
  await user.click(await screen.findByRole("button", { name: `Read: ${stem}` }));
  return screen.findByRole("dialog", { name: "Draft by AI" });
};

describe("the Bank, with the AI's drafts", () => {
  it("lists what waits with its badge, apart from the bank, and no way to approve it unread", async () => {
    show(<BankPanel client={client()} canWrite />);
    const drafts = await screen.findByRole("region", { name: "Drafts by AI" });
    expect(within(drafts).getAllByText("AI draft")).toHaveLength(2);
    expect(within(drafts).queryByRole("button", { name: /Approve/ })).toBeNull();
    const bank = screen.getByRole("region", { name: "Question bank" });
    await within(bank).findByText("Known by many");
    expect(within(bank).queryByText(/A worker dies/)).toBeNull();
    // Seen by, and whether it should rest (the mock's State).
    expect(within(within(bank).getByText("Known by many").closest("tr")!).getByText("58")).toBeInTheDocument();
    expect(within(within(bank).getByText("Known by many").closest("tr")!).getByText("Rest soon")).toBeInTheDocument();
    expect(within(within(bank).getByText("Known by few").closest("tr")!).getByText("Fresh")).toBeInTheDocument();
  });

  it("asks for the company's own questions, or those from Parikshaa, a page at a time", async () => {
    const listBank = vi.fn(async (_filter: object, page: { offset: number }) => ({ questions: [entry(`q${page.offset}`, `Question from ${page.offset}`, 0)], total: 1234, topics: [] }));
    show(<BankPanel client={client({ listBank })} canWrite />);
    await screen.findByText("Question from 0");
    const pages = screen.getByRole("navigation", { name: "Pages of the bank" });
    expect(pages).toHaveTextContent("1 to 100 of 1234");
    expect(within(pages).getByRole("button", { name: "Previous" })).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: "Choose “Question from 0”" }));
    await user.click(within(pages).getByRole("button", { name: "Next" }));
    expect(await screen.findByText("Question from 100")).toBeInTheDocument();
    // What was chosen on a page no longer on screen is not acted on.
    expect(screen.queryByText("1 chosen")).toBeNull();
    await user.selectOptions(screen.getByLabelText("Whose"), "From Parikshaa");
    await waitFor(() => expect(listBank).toHaveBeenLastCalledWith({ whose: "library" }, { limit: 100, offset: 0 }));
  });

  it("goes back a page when the last one has emptied", async () => {
    let total = 101;
    const listBank = vi.fn(async (_filter: object, page: { offset: number }) => ({ questions: page.offset < total ? [entry(`q${page.offset}`, `Question from ${page.offset}`, 0)] : [], total, topics: [] }));
    show(<BankPanel client={client({ listBank, archiveQuestion: vi.fn(async () => void (total = 100)) })} canWrite />);
    await user.click(await screen.findByRole("button", { name: "Next" }));
    await user.click(await screen.findByRole("checkbox", { name: "Choose “Question from 100”" }));
    await user.click(screen.getByRole("button", { name: "Archive" }));
    expect(await screen.findByText("Question from 0")).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Pages of the bank" })).toBeNull();
  });

  it("shows a draft whole and approves the revision on screen", async () => {
    const c = client();
    show(<BankPanel client={c} canWrite />);
    const page = await read("A worker dies after paying. What stops a second payment?");
    expect(within(within(page).getByText("A unique key").closest("li")!).getByText("Right answer")).toBeInTheDocument();
    expect(within(page).getByText("Only the database sees both.")).toBeInTheDocument();
    await user.click(within(page).getByRole("button", { name: "Approve" }));
    expect(c.approveDraft).toHaveBeenCalledWith("d1", 3);
    expect(await screen.findByText("Approved. It is in your bank.")).toBeInTheDocument();
    expect(c.listBank).toHaveBeenCalledTimes(2);
  });

  it("says which test a code draft's program does not pass, and keeps the draft", async () => {
    const c = client({
      approveDraft: vi.fn(async () => {
        throw new ConsoleError(422, "invalid", [{ path: "question.tests.1", message: "Test 2: the reference program gives 1, not the expected output." }], "The reference program does not pass the question's tests");
      }),
    });
    show(<BankPanel client={c} canWrite />);
    const page = await read("Count the shops that owe.");
    expect(within(page).getByRole("row", { name: "[-9] 7 No" })).toBeInTheDocument();
    await user.click(within(page).getByRole("button", { name: "Approve" }));
    expect(await within(page).findByText("Test 2: the reference program gives 1, not the expected output.")).toBeInTheDocument();
    expect(within(page).getByRole("button", { name: "Approve" })).toBeEnabled();
  });

  it("changes a draft, which stays a draft, and discards one", async () => {
    const c = client();
    show(<BankPanel client={c} canWrite />);
    await user.click(within(await read("A worker dies after paying. What stops a second payment?")).getByRole("button", { name: "Edit" }));
    const form = await screen.findByRole("form", { name: "Edit the AI's draft" });
    await user.selectOptions(within(form).getByLabelText("Difficulty"), "hard");
    await user.type(within(form).getByLabelText("Why the answer is right"), " Always.");
    await user.click(within(form).getByRole("button", { name: "Save the draft" }));
    expect(c.editDraft).toHaveBeenCalledWith("d1", expect.objectContaining({ revision: 3, difficulty: "hard", explanation: "Only the database sees both. Always.", reference: null }));
    expect(await screen.findByText("Saved. It is still a draft: approve it when it is right.")).toBeInTheDocument();
    await user.click(within(await read("Count the shops that owe.")).getByRole("button", { name: "Discard" }));
    expect(c.discardDraft).toHaveBeenCalledWith("d2");
    expect(c.approveDraft).not.toHaveBeenCalled();
  });

  it("asks for a few, at most five of code, and says when the month's cap is reached", async () => {
    const c = client({ questionDrafts: vi.fn(async () => ({ drafts: [], asks: [] })) });
    show(
      <PageFrame title="Question bank" note="">
        <BankPanel client={c} canWrite />
      </PageFrame>,
    );
    await user.click(await screen.findByRole("button", { name: "Draft with AI" }));
    const dialog = await screen.findByRole("dialog", { name: "Draft with AI" });
    expect(within(dialog).getByText(/A draft enters a test only after one of you approves it/)).toBeInTheDocument();
    await user.type(within(dialog).getByLabelText("Skill"), "Queues");
    await user.selectOptions(within(dialog).getByLabelText("Kind"), "code");
    await user.clear(within(dialog).getByLabelText("How many"));
    await user.type(within(dialog).getByLabelText("How many"), "9");
    vi.mocked(c.askForDrafts).mockRejectedValueOnce(new ConsoleError(402, "spend_cap_reached"));
    await user.click(within(dialog).getByRole("button", { name: "Draft 5" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("This month's AI spend cap is reached");
    await user.click(within(dialog).getByRole("button", { name: "Draft 5" }));
    expect(c.askForDrafts).toHaveBeenLastCalledWith({ topic: "Queues", skills: [], about: "", kind: "code", difficulty: "medium", count: 5 });
    expect(await screen.findByText("5 drafts will wait in the question bank for your yes.")).toBeInTheDocument();
  });

  it("says what is being written, what was dropped and why, and what failed", async () => {
    show(
      <BankPanel
        client={client({
          questionDrafts: vi.fn(async () => ({
            drafts: [],
            asks: [ask({ id: "a", status: "writing" }), ask({ id: "b", written: 2, dropped: { alike: 2, reference: 0, invalid: 1 } }), ask({ id: "c", status: "failed", reason: "spend_cap" }), ask({ id: "d" }), ask({ id: "e", status: "failed", reason: "refused", at: "2026-01-01T00:00:00Z" })],
          })),
        })}
        canWrite
      />,
    );
    const drafts = await screen.findByRole("region", { name: "Drafts by AI" });
    expect(within(drafts).getAllByRole("listitem").map((l) => l.textContent)).toEqual([
      "Writing 5 questions on Queues…",
      "2 of 5 questions on Queues written. Dropped: 2 too close to a question there is already, 1 not sound.",
      "Nothing written on Queues: this month's AI spend cap is reached.",
    ]);
  });

  it("is not there for someone who may only read", async () => {
    const c = client();
    show(
      <PageFrame title="Question bank" note="">
        <BankPanel client={c} canWrite={false} />
      </PageFrame>,
    );
    await screen.findByText("Known by many");
    expect(screen.queryByRole("button", { name: "Draft with AI" })).toBeNull();
    expect(c.questionDrafts).not.toHaveBeenCalled();
  });
});

describe("a job's test the bank is short for", () => {
  const section = { id: "cs", title: "CS fundamentals", keywords: ["os", "networks"], kinds: ["mcq"] as const, wanted: 10, pick: 1, pool: [{ id: "q1", stem: "What is a process?", kind: "mcq", topic: "OS", difficulty: "easy", maxScore: 2 }] };
  const short: JobDraft = { title: "Java test", roleId: "java", seniority: "junior", source: "model", skills: ["Kafka"], sections: [{ ...section, short: { missing: 9, library: ["cs-1", "cs-2"], marks: 2 } }, { ...section, id: "job", title: "Skills from the job", keywords: ["kafka"], short: null }], durationMinutes: 30, cutoffPercent: 50, restAfter: null, notes: ["CS fundamentals: 1 of the 10"] };
  const roles: readonly JobRole[] = [{ id: "java", family: "Backend", title: "Java developer", summary: "", minutes: 60, cutoffPercent: 50, sections: [] }];
  const reach = async (c: ConsoleClient) => {
    show(<JobTestDrawer client={c} onClose={() => undefined} onCreated={() => undefined} />);
    await user.click(await screen.findByRole("radio", { name: /Java developer/ }));
    await user.click(screen.getByRole("button", { name: "Draft the test" }));
    return screen.findByRole("list", { name: "Fill what is missing" });
  };

  it("offers the Library first, and drafts the test again without reading the job twice", async () => {
    const filled: JobDraft = { ...short, durationMinutes: 45, notes: [], sections: short.sections.map((s) => ({ ...s, short: null, pick: 3, pool: [1, 2, 3].map((n) => ({ ...section.pool[0]!, id: `q${n}` })) })) };
    const c = { jobRoles: vi.fn(async () => roles), jobDraft: vi.fn().mockResolvedValueOnce(short).mockResolvedValueOnce(filled), takeFromLibrary: vi.fn(async () => ({ added: 2, already: 0, bankQuestionIds: [] })) };
    const fill = await reach(c as unknown as ConsoleClient);
    expect(within(fill).getAllByRole("button").map((b) => b.textContent)).toEqual(["Take 2 from the Parikshaa Library", "Draft 7 with AI"]);
    await user.click(within(fill).getByRole("button", { name: "Take 2 from the Parikshaa Library" }));
    expect(c.takeFromLibrary).toHaveBeenCalledWith(["cs-1", "cs-2"]);
    await waitFor(() => expect(c.jobDraft).toHaveBeenLastCalledWith({ roleId: "java", seniority: "junior", restAfter: null, read: { title: "Java test", skills: ["Kafka"], keywords: ["kafka"] } }));
    expect(await screen.findByLabelText("Questions from CS fundamentals")).toHaveValue(3);
    expect(screen.getByLabelText("Time (minutes)")).toHaveValue(45);
    expect(screen.queryByRole("list", { name: "Fill what is missing" })).toBeNull();
  });

  it("asks the AI for the rest with the section's own marks, without making the test", async () => {
    const c = { jobRoles: vi.fn(async () => roles), jobDraft: vi.fn(async () => short), askForDrafts: vi.fn(async () => ask({ status: "waiting" })), createJobTest: vi.fn() };
    const fill = await reach(c as unknown as ConsoleClient);
    await user.click(within(fill).getByRole("button", { name: "Draft 7 with AI" }));
    const dialog = await screen.findByRole("dialog", { name: "Draft with AI" });
    expect(within(dialog).getByLabelText("Skill")).toHaveValue("CS fundamentals");
    await user.click(within(dialog).getByRole("button", { name: "Draft 7" }));
    expect(c.askForDrafts).toHaveBeenCalledWith({ topic: "CS fundamentals", skills: ["os", "networks"], about: "", kind: "mcq", difficulty: "medium", count: 7, marks: 2 });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Draft with AI" })).toBeNull());
    expect(c.createJobTest).not.toHaveBeenCalled();
  });
});
