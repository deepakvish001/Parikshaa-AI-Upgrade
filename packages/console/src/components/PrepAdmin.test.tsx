import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { ConsoleClient, PrepLesson, PrepTrack } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { Lessons, ProblemOfTheDay, Tracks, TutorEvals } from "./PrepAdmin.tsx";

/** An owner with two-step sign-in; a content editor; a content reviewer without it yet (P06). */
const OWNER: ContentCan = { read: true, edit: "yes", publish: "yes" };
const EDITOR: ContentCan = { read: true, edit: "yes", publish: "no" };
const REVIEWER_NO_2FA: ContentCan = { read: true, edit: "no", publish: "two-step" };

/** Prep content in the console (ROADMAP §16), against a stub of its client. */

function stub() {
  const tracks: PrepTrack[] = [];
  const lessons: PrepLesson[] = [
    { id: "l1", slug: "what-an-array-is", title: "What an array is", body: "# Arrays", videoUrl: "", estMinutes: 15, published: true, updatedAt: "2026-10-01T00:00:00Z" },
  ];
  const days: { day: string; problemId: string }[] = [{ day: "2026-10-05", problemId: "p1" }];
  const client = {
    prepTracks: vi.fn(async () => [...tracks]),
    prepLessons: vi.fn(async () => [...lessons]),
    practiceProblems: vi.fn(async () => [
      { id: "p1", title: "Two sum", published: true, tags: ["arrays"] },
      { id: "p2", title: "Hidden one", published: false, tags: [] },
      { id: "p3", title: "Valid brackets", published: true, tags: ["stack"] },
      { id: "p4", title: "Min stack", published: true, tags: ["stack", "design"] },
    ]),
    saveTrack: vi.fn(async (id: string | null, draft: { title: string }) => {
      const saved = { id: id ?? "t1", slug: "dsa", title: draft.title, description: "", position: 0, published: true, updatedAt: "", modules: [] };
      tracks.push(saved);
      return saved;
    }),
    saveLesson: vi.fn(async (id: string | null, draft: Omit<PrepLesson, "id" | "slug" | "updatedAt">) => ({ ...draft, id: id ?? "l2", slug: "x", updatedAt: "" })),
    potdSchedule: vi.fn(async () => ({ today: "2026-10-05", days: [...days] })),
    setPotd: vi.fn(async () => undefined),
    // LearnAdminApi's calls (the bulk fill) go through the client's own request.
    request: vi.fn(async (path: string, init?: { body?: string }) => {
      if (path !== "/practice-admin/potd/fill") throw new Error(`unexpected ${path}`);
      const body = JSON.parse(init?.body ?? "{}") as { from: string; problemIds: string[] };
      return { set: body.problemIds.map((problemId, i) => ({ day: new Date(Date.parse(`${body.from}T00:00:00Z`) + i * 86_400_000).toISOString().slice(0, 10), problemId })), skipped: ["2026-10-07"] };
    }),
  };
  return client;
}

function show(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("tracks", () => {
  it("builds a track of modules from lessons and problems", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(<Tracks client={client as unknown as ConsoleClient} can={OWNER} />);
    await user.click(await screen.findByRole("button", { name: "New track" }));
    const form = screen.getByRole("form", { name: "New track" });
    await user.type(within(form).getByLabelText("Title", { selector: "input:not([required][value^='Module'])" }), "DSA Basics");
    const add = await within(form).findByLabelText("Add to module 1");
    await waitFor(() => expect(within(add).getByRole("option", { name: "What an array is" })).toBeTruthy());
    await user.selectOptions(add, "l:l1");
    await user.selectOptions(add, "p:p1");
    expect(within(form).getByText("Hidden one (hidden)", { exact: false })).toBeTruthy();
    await user.click(within(form).getByRole("button", { name: /Add a module/ }));
    await user.click(within(form).getByRole("button", { name: "Save track" }));
    await waitFor(() => expect(client.saveTrack).toHaveBeenCalled());
    expect(client.saveTrack.mock.calls[0]).toEqual([
      null,
      {
        title: "DSA Basics",
        description: "",
        published: true,
        modules: [
          { title: "Module 1", items: [{ lessonId: "l1" }, { problemId: "p1" }] },
          { title: "Module 2", items: [] },
        ],
      },
    ]);
  });

  it("leaves a track's order and places to a reviewer: a content editor sees who may (P06)", async () => {
    show(<Tracks client={stub() as unknown as ConsoleClient} can={EDITOR} />);
    expect(await screen.findByText("No tracks yet.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "New track" })).toBeNull();
    expect(screen.getByRole("button", { name: "New track. Needs: Content reviewer or Owner" })).toBeDisabled();
  });

  it("names two-step sign-in to a reviewer who has not turned it on (D32)", async () => {
    show(<Tracks client={stub() as unknown as ConsoleClient} can={REVIEWER_NO_2FA} />);
    const waiting = await screen.findByRole("button", { name: "New track. Needs two-step sign-in" });
    expect(waiting).toBeDisabled();
    expect(waiting).toHaveClass("gated", "two-step");
  });
});

describe("lessons", () => {
  it("lists lessons and writes a new one", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(<Lessons client={client as unknown as ConsoleClient} can={OWNER} />);
    expect(await screen.findByText("What an array is")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Write a lesson" }));
    const form = screen.getByRole("form", { name: "New lesson" });
    await user.type(within(form).getByLabelText("Title"), "Binary search");
    await user.type(within(form).getByLabelText("Lesson (Markdown)"), "Halve the range.");
    await user.type(within(form).getByLabelText("Video link (https://…)"), "https://videos.example/bs");
    await user.click(within(form).getByRole("button", { name: "Save lesson" }));
    await waitFor(() =>
      expect(client.saveLesson).toHaveBeenCalledWith(null, { title: "Binary search", body: "Halve the range.", videoUrl: "https://videos.example/bs", estMinutes: 15, published: true }),
    );
  });

  it("sets a lesson's quiz from the problems checked at once", async () => {
    const client = {
      ...stub(),
      practiceProblems: vi.fn(async () => [
        { id: "p1", title: "Stable sort", published: true, question: { kind: "mcq" } },
        { id: "p2", title: "Bits in a byte", published: false, question: { kind: "numeric" } },
        { id: "p3", title: "Sum of two", published: true, question: { kind: "code" } },
      ]),
      lessonQuiz: vi.fn(async () => ["p2"]),
      setLessonQuiz: vi.fn(async (_id: string, ids: readonly string[]) => ids),
    };
    const user = userEvent.setup();
    show(<Lessons client={client as unknown as ConsoleClient} can={OWNER} />);
    await user.click(await screen.findByRole("button", { name: "Quiz for What an array is" }));
    const form = screen.getByRole("form", { name: "Quiz for What an array is" });
    await waitFor(() => expect(within(form).getByRole("checkbox", { name: /Bits in a byte/ })).toBeChecked());
    // A code problem cannot be checked at once, so it is not offered.
    expect(within(form).queryByText("Sum of two")).toBeNull();
    await user.click(within(form).getByRole("checkbox", { name: /Stable sort/ }));
    await user.click(within(form).getByRole("button", { name: "Save quiz" }));
    await waitFor(() => expect(client.setLessonQuiz).toHaveBeenCalledWith("l1", ["p2", "p1"]));
    await waitFor(() => expect(screen.queryByRole("form", { name: "Quiz for What an array is" })).toBeNull());
  });

  it("tells an editor, before the save, that a lesson learners see is a publisher's to change, and its quiz", async () => {
    const client = { ...stub(), practiceProblems: vi.fn(async () => []), lessonQuiz: vi.fn(async () => []), setLessonQuiz: vi.fn() };
    const user = userEvent.setup();
    const { unmount } = show(<Lessons client={client as unknown as ConsoleClient} can={EDITOR} />);
    await user.click(await screen.findByRole("button", { name: "Edit" }));
    const form = screen.getByRole("form", { name: "Edit What an array is" });
    expect(within(form).getByText("Learners see this lesson now. Changing it needs: Content reviewer or Owner.")).toBeInTheDocument();
    expect(within(form).getByRole("button", { name: /^Save lesson/ })).toBeDisabled();
    await user.click(within(form).getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Quiz for What an array is" }));
    const quiz = screen.getByRole("form", { name: "Quiz for What an array is" });
    expect(within(quiz).getByText(/Changing it needs: Content reviewer or Owner/)).toBeInTheDocument();
    expect(within(quiz).getByRole("button", { name: /^Save quiz/ })).toBeDisabled();
    unmount();
    // An owner without the second factor is told to turn it on.
    show(<Lessons client={client as unknown as ConsoleClient} can={{ ...OWNER, publish: "two-step" }} />);
    await user.click(await screen.findByRole("button", { name: "Edit" }));
    expect(screen.getByText(/^Learners see this lesson now\. .*two-step sign-in.* to change it\.$/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Save lesson/ })).toBeDisabled();
  });

  it("lets a content editor write a draft, hidden until a reviewer shows it (P06)", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(<Lessons client={client as unknown as ConsoleClient} can={EDITOR} />);
    await user.click(await screen.findByRole("button", { name: "Write a lesson" }));
    const form = screen.getByRole("form", { name: "New lesson" });
    const shown = within(form).getByRole("checkbox", { name: "Shown to learners" });
    expect(shown).not.toBeChecked();
    expect(shown).toBeDisabled();
    expect(shown).toHaveAccessibleDescription("Showing or hiding it needs: Content reviewer or Owner.");
    await user.type(within(form).getByLabelText("Title"), "Binary search");
    await user.click(within(form).getByRole("button", { name: "Save lesson" }));
    await waitFor(() => expect(client.saveLesson).toHaveBeenCalledWith(null, expect.objectContaining({ title: "Binary search", published: false })));
  });

  it("locks writing for a reviewer, who publishes and does not write", async () => {
    show(<Lessons client={stub() as unknown as ConsoleClient} can={REVIEWER_NO_2FA} />);
    expect(await screen.findByText("What an array is")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Write a lesson. Needs: Content editor or Owner" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Quiz for What an array is. Needs: Content editor or Owner" })).toBeDisabled();
  });
});

describe("the problem of the day", () => {
  it("shows three weeks from today and sets a day's problem from the published ones", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(<ProblemOfTheDay client={client as unknown as ConsoleClient} can={OWNER} />);
    const today = await screen.findByLabelText("Problem for 2026-10-05");
    expect((today as HTMLSelectElement).value).toBe("p1");
    const tomorrow = screen.getByLabelText("Problem for 2026-10-06");
    expect(within(tomorrow).queryByRole("option", { name: "Hidden one" })).toBeNull();
    await user.selectOptions(tomorrow, "p1");
    await waitFor(() => expect(client.setPotd).toHaveBeenCalledWith("2026-10-06", "p1"));
    expect(screen.getAllByRole("row")).toHaveLength(22);
  });

  it("fills empty days in bulk from the published problems a word finds, and warns of empty days ahead", async () => {
    const client = stub();
    const user = userEvent.setup();
    const { container } = show(<ProblemOfTheDay client={client as unknown as ConsoleClient} can={OWNER} />);
    const form = await screen.findByRole("form", { name: "Fill empty days" });
    expect(within(form).getByText(/29 of the next 30 days have no problem of the day/)).toBeTruthy();
    // Two Sum is today's already; Hidden one is a draft: two problems are left, both with "stack".
    expect(within(form).getByText(/2 published problems match/)).toBeTruthy();
    await user.type(within(form).getByLabelText("Problems with"), "design");
    expect(within(form).getByText(/1 published problem matches/)).toBeTruthy();
    await user.clear(within(form).getByLabelText("Problems with"));
    await user.clear(within(form).getByLabelText("Days"));
    await user.type(within(form).getByLabelText("Days"), "5");
    await user.click(within(form).getByRole("button", { name: "Fill empty days" }));
    await waitFor(() => expect(client.request).toHaveBeenCalledWith("/practice-admin/potd/fill", expect.objectContaining({ method: "POST" })));
    expect(JSON.parse((client.request.mock.calls[0]![1] as { body: string }).body)).toEqual({ from: "2026-10-06", days: 5, problemIds: ["p3", "p4"] });
    expect(await within(form).findByRole("status")).toHaveTextContent("Set 2 days; 1 already had a problem.");
    await waitFor(() => expect(client.potdSchedule).toHaveBeenCalledTimes(2));
    const result = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it("keeps the bulk fill shut without two-step sign-in", async () => {
    show(<ProblemOfTheDay client={stub() as unknown as ConsoleClient} can={REVIEWER_NO_2FA} />);
    const form = await screen.findByRole("form", { name: "Fill empty days" });
    const button = within(form).getByRole("button", { name: "Fill empty days" });
    expect(button).toBeDisabled();
    expect(button).toHaveAccessibleDescription("Needs two-step sign-in to set a day's problem.");
  });

  it("is set only with two-step sign-in, and says so (P06, D32)", async () => {
    show(<ProblemOfTheDay client={stub() as unknown as ConsoleClient} can={REVIEWER_NO_2FA} />);
    const today = await screen.findByLabelText("Problem for 2026-10-05");
    expect(today).toBeDisabled();
    expect(today).toHaveAccessibleDescription("Needs two-step sign-in to set a day's problem.");
  });
});

describe("Plus", () => {
  it("turns Plus on, adds a plan and gives a learner Plus", async () => {
    const saved: object[] = [];
    const client = {
      plusAdmin: vi.fn(async () => ({ settings: { plusEnabled: false, freeModules: 1, monthlyCredits: 100, tutorEnabled: true }, products: [] })),
      savePlusSettings: vi.fn(async (patch: object) => ({ plusEnabled: true, freeModules: 1, monthlyCredits: 100, tutorEnabled: true, ...patch })),
      savePlusProduct: vi.fn(async (_id: string | null, draft: object) => {
        saved.push(draft);
        return { ...draft, id: "p1", position: 0 };
      }),
      plusOrders: vi.fn(async () => []),
      practiceLearners: vi.fn(async () => [{ id: "l1", name: "Asha", email: "asha@example.com", joinedAt: "", solved: 0, submissions: 0, lastActiveAt: null }]),
      grantPlus: vi.fn(async () => ({ until: "2027-04-03T00:00:00Z" })),
    };
    const user = userEvent.setup();
    const { PlusAdmin } = await import("./PrepAdmin.tsx");
    show(<PlusAdmin client={client as unknown as ConsoleClient} canManage />);
    await user.click(await screen.findByLabelText(/Sell Plus on this site/));
    await waitFor(() => expect(client.savePlusSettings).toHaveBeenCalledWith({ plusEnabled: true }));

    const form = screen.getByRole("form", { name: "New plan" });
    await user.type(within(form).getByLabelText("Plan name"), "Plus, 3 months");
    await user.clear(within(form).getByLabelText("Price, ₹"));
    await user.type(within(form).getByLabelText("Price, ₹"), "499");
    await user.click(within(form).getByRole("button", { name: "Add plan" }));
    await waitFor(() => expect(saved).toEqual([{ title: "Plus, 3 months", kind: "plus", days: 90, credits: 1000, pricePaise: 49_900, active: true }]));
    // A Company Pass opens the company lists alone, for its days.
    await user.clear(within(form).getByLabelText("Plan name"));
    await user.type(within(form).getByLabelText("Plan name"), "Company Pass, a month");
    await user.selectOptions(within(form).getByLabelText("Kind"), "company");
    await user.clear(within(form).getByLabelText("Days"));
    await user.type(within(form).getByLabelText("Days"), "30");
    await user.clear(within(form).getByLabelText("Credits"));
    await user.type(within(form).getByLabelText("Credits"), "0");
    await user.click(within(form).getByRole("button", { name: "Add plan" }));
    await waitFor(() => expect(saved[1]).toMatchObject({ title: "Company Pass, a month", kind: "company", days: 30, credits: 0 }));

    await user.selectOptions(await screen.findByLabelText("Learner"), "l1");
    await user.click(screen.getByRole("button", { name: "Give Plus" }));
    await waitFor(() => expect(client.grantPlus).toHaveBeenCalledWith("l1", 180));
    expect(await screen.findByText(/Given, until/)).toBeTruthy();
  });
});

describe("the tutor's monthly ceiling", () => {
  it("comes before the tutor is turned on, says what is spent, and warns when it leaves exams nothing", async () => {
    let admin = { settings: { plusEnabled: false, freeModules: 1, monthlyCredits: 100, trialDays: 0, tutorEnabled: false, tutorCeilingUsd: null as number | null }, products: [], tutorMonth: { spentUsd: 0, budgetUsd: 20 as number | null, stop: "unset" as "unset" | "ceiling" | null } };
    const client = {
      plusAdmin: vi.fn(async () => admin),
      savePlusSettings: vi.fn(async (patch: object) => {
        admin = { ...admin, settings: { ...admin.settings, ...patch }, tutorMonth: { spentUsd: 3.2, budgetUsd: 20, stop: null } };
        return admin.settings;
      }),
      plusOrders: vi.fn(async () => []),
      practiceLearners: vi.fn(async () => []),
    };
    const user = userEvent.setup();
    const { PlusAdmin } = await import("./PrepAdmin.tsx");
    show(<PlusAdmin client={client as unknown as ConsoleClient} canManage />);
    const tutor = await screen.findByLabelText(/The tutor \(Sahayak\) answers learners/);
    expect(tutor).toBeDisabled();
    expect(tutor).toHaveAccessibleDescription(/^None is set, so the tutor and its helper in projects answer nobody/);
    const ceiling = screen.getByLabelText("Most the tutor may spend in a month, US$");
    await user.type(ceiling, "25");
    await user.click(screen.getByRole("button", { name: "Save ceiling" }));
    await waitFor(() => expect(client.savePlusSettings).toHaveBeenCalledWith({ tutorCeilingUsd: 25 }));
    expect(await screen.findByText("$3.20 of $25.00 spent this month.")).toBeInTheDocument();
    expect(screen.getByText(/no less than the organisation's whole budget of \$20\.00/)).toBeInTheDocument();
    expect(screen.getByLabelText(/The tutor \(Sahayak\) answers learners/)).toBeEnabled();
  });

  it("says when it is spent, and is read only to those who do not manage the site", async () => {
    const client = {
      plusAdmin: vi.fn(async () => ({ settings: { plusEnabled: false, freeModules: 1, monthlyCredits: 100, trialDays: 0, tutorEnabled: true, tutorCeilingUsd: 5 }, products: [], tutorMonth: { spentUsd: 5.01, budgetUsd: null, stop: "ceiling" as const } })),
      plusOrders: vi.fn(async () => []),
      practiceLearners: vi.fn(async () => []),
    };
    const { PlusAdmin } = await import("./PrepAdmin.tsx");
    show(<PlusAdmin client={client as unknown as ConsoleClient} canManage={false} />);
    expect(await screen.findByText(/^\$5\.01 of \$5\.00 spent this month\. That is all of it/)).toBeInTheDocument();
    expect(screen.getByLabelText("Most the tutor may spend in a month, US$")).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Save ceiling" })).toBeNull();
  });
});

describe("Sahayak evals", () => {
  it("shows each check beside its target, and says when no run has been made", async () => {
    const metric = (id: string, label: string, target: number | null, percent: number | null) => ({ id, label, target, percent, met: percent === null || target === null ? null : percent >= target });
    const client = {
      tutorEvals: vi
        .fn()
        .mockResolvedValueOnce({
          recordedAt: null,
          model: null,
          flows: [{ flow: "review", version: null, cases: 0, metrics: [metric("bug_found", "Bug found", 90, null)] }],
        })
        .mockResolvedValueOnce({
          recordedAt: "2026-10-02T00:00:00Z",
          model: "claude-opus-5-5",
          flows: [{ flow: "review", version: "v2", cases: 120, metrics: [metric("bug_found", "Bug found", 90, 92.5), metric("complexity_right", "Complexity right", 95, 80)] }],
        }),
    };
    const first = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <TutorEvals client={client as unknown as ConsoleClient} />
      </QueryClientProvider>,
    );
    const section = await screen.findByRole("region", { name: "Sahayak evals" });
    expect(section.textContent).toContain("No eval run yet");
    expect(within(section).getByText("Not run")).toBeTruthy();
    expect(section.textContent).toContain("≥ 90%");
    first.unmount();

    render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <TutorEvals client={client as unknown as ConsoleClient} />
      </QueryClientProvider>,
    );
    const run = await screen.findByRole("region", { name: "Sahayak evals" });
    expect(run.textContent).toContain("model claude-opus-5-5");
    expect(within(run).getByText("92.5%").className).toContain("ok");
    expect(within(run).getByText("80%").className).toContain("warn");
    expect(run.textContent).toContain("Reviews (120 cases)");
  });
});
