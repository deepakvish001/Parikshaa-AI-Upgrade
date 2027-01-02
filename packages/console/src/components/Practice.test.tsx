import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import type { ConsoleClient, PracticeContest, PracticeProblem, PracticeSiteSettings } from "../api.ts";
import { PracticePanel, practiceSiteAddress, type PracticeCan } from "./Practice.tsx";

/** Running a practice site from the console (ROADMAP §15), against a stub of its client. */

const problem = (id: string, title: string, patch: Partial<PracticeProblem> = {}): PracticeProblem => ({
  id,
  slug: title.toLowerCase().replace(/\s+/g, "-"),
  title,
  question: { id: id as never, kind: "mcq", stem: title, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 },
  difficulty: "easy",
  tags: [],
  editorial: "",
  hint: "",
  fromBank: `bank-${id}`,
  position: 0,
  published: true,
  updatedAt: "2026-09-24T10:00:00.000Z",
  submissions: 4,
  solvedBy: 2,
  ...patch,
});

function stub() {
  let site: PracticeSiteSettings | null = null;
  const problems: PracticeProblem[] = [
    problem("p1", "Stable sort"),
    problem("p3", "Sum of a list", {
      question: { id: "p3" as never, kind: "code", stem: "Sum", maxScore: 1, rubric: [], language: "python", tests: [] } as unknown as PracticeProblem["question"],
    }),
  ];
  const contests: PracticeContest[] = [];
  const client = {
    practiceSite: vi.fn(async () => site),
    savePracticeSite: vi.fn(async (next: PracticeSiteSettings) => (site = next)),
    practiceProblems: vi.fn(async () => [...problems]),
    listBank: vi.fn(async () => ({
      topics: [],
      questions: [
        { id: "b-mcq", question: { kind: "mcq", stem: "Which is a heap?", options: ["x"], correctIndex: 0 }, topic: "", difficulty: "easy", tags: [], updatedAt: "", archived: false },
        { id: "b-short", question: { kind: "short", stem: "Explain recursion", rubric: [] }, topic: "", difficulty: "hard", tags: [], updatedAt: "", archived: false },
        { id: "b-code", question: { kind: "code", stem: "Sum of two", tests: [{ id: "t" }] }, topic: "", difficulty: "medium", tags: [], updatedAt: "", archived: false },
      ],
    })),
    publishProblem: vi.fn(async (input: { bankQuestionId: string }) => {
      const p = problem("p2", "Which is a heap?", { fromBank: input.bankQuestionId });
      problems.push(p);
      return p;
    }),
    updateProblem: vi.fn(async (id: string, patch: Partial<PracticeProblem>) => {
      const i = problems.findIndex((p) => p.id === id);
      problems[i] = { ...problems[i]!, ...patch };
      return problems[i]!;
    }),
    practiceContests: vi.fn(async () => [...contests]),
    saveContest: vi.fn(async (_id: string | null, draft: Omit<PracticeContest, "id" | "slug" | "state">) => {
      const c = { ...draft, id: "k1", slug: "weekly-1", state: "upcoming" as const };
      contests.push(c);
      return c;
    }),
    practiceLearners: vi.fn(async () => [
      { id: "l1", name: "Asha", email: "asha@example.com", joinedAt: "2026-09-01T10:00:00.000Z", solved: 3, submissions: 7, lastActiveAt: null },
    ]),
    practiceSignIn: vi.fn(async () => ({
      requireVerified: false,
      google: { enabled: false, clientId: null, secretSet: false },
      redirectUri: "https://exam.test/api/practice/nit-practice/auth/google/callback",
      mail: true as boolean,
    })),
    savePracticeSignIn: vi.fn(async () => ({
      requireVerified: true,
      google: { enabled: true, clientId: "id.apps.googleusercontent.com", secretSet: true },
      redirectUri: "https://exam.test/api/practice/nit-practice/auth/google/callback",
    })),
    contentUploads: vi.fn(async () => []),
    practiceSimilarity: vi.fn(async () => ({
      problem: { id: "p3", title: "Sum of a list" },
      compared: 3,
      pairs: [
        {
          a: { learnerId: "l1", name: "Asha", language: "python", source: "total = 0", status: "passed", submittedAt: "2026-09-24T10:00:00.000Z" },
          b: { learnerId: "l2", name: "Bilal", language: "python", source: "acc = 0", status: "passed", submittedAt: "2026-09-24T11:00:00.000Z" },
          similarity: 0.93,
          shared: 20,
        },
      ],
    })),
  };
  return client;
}

/** An owner with two-step sign-in. */
const all: PracticeCan = { manage: true, write: true, read: true, readLearners: true, bank: true, content: { read: true, edit: "yes", publish: "yes", review: "yes" } };
/** A content editor (P06): Learn content's drafts, nothing of the exams. */
const editor: PracticeCan = { manage: false, write: false, read: false, readLearners: false, bank: false, content: { read: true, edit: "yes", publish: "no" } };

function show(client: ReturnType<typeof stub>, can: PracticeCan = all) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <PracticePanel client={client as unknown as ConsoleClient} can={can} />
    </QueryClientProvider>,
  );
}

describe("the practice site's address", () => {
  it("sends the slug as one encoded path segment on this origin", () => {
    expect(practiceSiteAddress("https://parikshaa.test", "nit")).toBe("https://parikshaa.test/practice/nit");
    expect(practiceSiteAddress("https://parikshaa.test", "../admin?x=<b>")).toBe("https://parikshaa.test/practice/..%2Fadmin%3Fx%3D%3Cb%3E");
    expect(practiceSiteAddress("https://parikshaa.test", "javascript:alert(1)")).toBe("https://parikshaa.test/practice/javascript%3Aalert(1)");
  });
});

describe("the practice panel", () => {
  it("sets up the site, and links to it once it is open", async () => {
    const client = stub();
    show(client);
    expect(await screen.findByText("Not set up")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Address"), "nit-practice");
    await userEvent.type(screen.getByLabelText("Title"), "NIT Practice");
    await userEvent.click(screen.getByLabelText("Open to learners"));
    await userEvent.click(screen.getByRole("button", { name: "Save site" }));
    await waitFor(() => expect(client.savePracticeSite).toHaveBeenCalledWith({ slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }));
    expect(await screen.findByRole("link", { name: /\/practice\/nit-practice/ })).toBeInTheDocument();
  });

  it("leaves the site's settings to an owner", async () => {
    show(stub(), { ...all, manage: false, readLearners: false });
    expect(await screen.findByText("Only an owner can change the site.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save site" })).toBeDisabled();
    expect(screen.queryByRole("tab", { name: "Learners" })).not.toBeInTheDocument();
  });

  it("publishes a bank question, offering only what can be checked by machine", async () => {
    const client = stub();
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    const select = await screen.findByLabelText("Question");
    await waitFor(() => expect(within(select).getAllByRole("option")).toHaveLength(3));
    expect(within(select).queryByText(/Explain recursion/)).not.toBeInTheDocument();

    await userEvent.selectOptions(select, "b-mcq");
    await userEvent.type(screen.getByLabelText("Editorial (Markdown)"), "A heap keeps its **smallest** on top.");
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    await waitFor(() => expect(client.publishProblem).toHaveBeenCalledWith({ bankQuestionId: "b-mcq", editorial: "A heap keeps its **smallest** on top." }));
    const table = await screen.findByRole("region", { name: "Published problems" });
    expect(await within(table).findByText("Which is a heap?")).toBeInTheDocument();
  });

  it("edits a problem: hidden from learners, with tags", async () => {
    const client = stub();
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    await userEvent.click(await screen.findByRole("button", { name: "Edit Stable sort" }));
    const form = screen.getByRole("form", { name: "Edit Stable sort" });
    await userEvent.clear(within(form).getByLabelText("Tags, comma-separated"));
    await userEvent.type(within(form).getByLabelText("Tags, comma-separated"), "sorting, basics");
    await userEvent.click(within(form).getByRole("checkbox"));
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(client.updateProblem).toHaveBeenCalledWith("p1", expect.objectContaining({ tags: ["sorting", "basics"], published: false })));
    expect(await screen.findByText("Hidden")).toBeInTheDocument();
  });

  it("marks a stage test's problem Reserved, and does not offer to show it", async () => {
    const client = stub();
    client.practiceProblems = vi.fn(async () => [problem("p1", "Stable sort"), problem("p9", "Kept back", { published: false, reserved: true })]);
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    expect(await screen.findByText("Reserved")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Edit Kept back" }));
    const shown = within(screen.getByRole("form", { name: "Edit Kept back" })).getByRole("checkbox");
    expect(shown).toBeDisabled();
    expect(shown).toHaveAccessibleDescription(/Reserved for a stage test/);
  });

  it("gives a problem a first hint, which the tutor hands out free", async () => {
    const client = stub();
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    await userEvent.click(await screen.findByRole("button", { name: "Edit Stable sort" }));
    const form = screen.getByRole("form", { name: "Edit Stable sort" });
    const hint = within(form).getByLabelText("First hint");
    expect(hint).toHaveAccessibleDescription(/free as the tutor's first hint/);
    await userEvent.type(hint, "What happens to two equal keys?");
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(client.updateProblem).toHaveBeenCalledWith("p1", expect.objectContaining({ hint: "What happens to two equal keys?" })));
  });

  it("schedules a contest with its problems in the order chosen", async () => {
    const client = stub();
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Contests" }));
    await userEvent.click(await screen.findByRole("button", { name: "Schedule a contest" }));
    await userEvent.type(screen.getByLabelText("Title"), "Weekly 1");
    await userEvent.clear(screen.getByLabelText("Length (minutes)"));
    await userEvent.type(screen.getByLabelText("Length (minutes)"), "60");
    await userEvent.click(screen.getByRole("checkbox", { name: /Stable sort/ }));
    await userEvent.click(screen.getByRole("button", { name: "Schedule" }));
    await waitFor(() => expect(client.saveContest).toHaveBeenCalled());
    const [id, draft] = client.saveContest.mock.calls[0]!;
    expect(id).toBeNull();
    expect(draft.problemIds).toEqual(["p1"]);
    expect(Date.parse(draft.endsAt) - Date.parse(draft.startsAt)).toBe(3_600_000);
    expect(await screen.findByText("A. Stable sort")).toBeInTheDocument();
  });

  it("leaves scheduling and changing a contest to someone who may publish (P06)", async () => {
    const client = stub();
    await client.saveContest(null, { title: "Weekly 1", description: "", startsAt: new Date(Date.now() + 3_600_000).toISOString(), endsAt: new Date(Date.now() + 7_200_000).toISOString(), problemIds: ["p1"] });
    const { unmount } = show(client, editor);
    await userEvent.click(screen.getByRole("tab", { name: "Contests" }));
    expect(await screen.findByRole("button", { name: "Schedule a contest. Needs: Content reviewer or Owner" })).toBeDisabled();
    expect(await screen.findByRole("button", { name: "Change Weekly 1. Needs: Content reviewer or Owner" })).toBeDisabled();
    unmount();

    // A reviewer whose second factor is not on yet: the key, and the page says why.
    show(client, { ...editor, content: { read: true, edit: "no", publish: "two-step" } });
    await userEvent.click(screen.getByRole("tab", { name: "Contests" }));
    expect(screen.getByRole("status")).toHaveTextContent("Publishing needs two-step sign-in");
    expect(await screen.findByRole("button", { name: "Schedule a contest. Needs two-step sign-in" })).toBeDisabled();
  });

  it("opens the bulk upload, where a writer may upload and anyone may read the reports", async () => {
    const client = stub();
    const { unmount } = show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Bulk upload" }));
    expect(await screen.findByLabelText("Content bundle (JSON or ZIP)")).toBeInTheDocument();
    expect(await screen.findByText(/No bundles uploaded yet/)).toBeInTheDocument();
    unmount();

    // An exam reviewer reads Learn content and changes none of it (F4 §3.8).
    show(stub(), { ...all, manage: false, write: false, readLearners: false, content: { read: true, edit: "no", publish: "no" } });
    await userEvent.click(screen.getByRole("tab", { name: "Bulk upload" }));
    expect(await screen.findByRole("region", { name: "Uploads" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Content bundle (JSON or ZIP)")).not.toBeInTheDocument();
  });

  it("shows a content editor Learn content's pages only, and leaves showing it to learners to a reviewer (P06)", async () => {
    const client = stub();
    client.practiceProblems = vi.fn(async () => [problem("p1", "Stable sort"), problem("p9", "A draft", { published: false })]);
    show(client, editor);
    const tabs = screen.getAllByRole("tab").map((t) => t.textContent);
    expect(tabs).toEqual(["Problems", "Tracks", "Lessons", "Bulk upload", "Problem of the day", "Content", "Catalog", "Contests", "Plan templates", "Rating and practice", "Aptitude and quizzes", "Landing and blog", "Projects", "Labs", "Takedowns"]);
    expect(screen.getByRole("tab", { name: "Problems" })).toHaveAttribute("aria-selected", "true");
    // No bank to copy from, and no site settings asked for.
    expect(await screen.findByText("Stable sort")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Publish from the bank" })).toBeNull();
    expect(client.listBank).not.toHaveBeenCalled();
    expect(client.practiceSite).not.toHaveBeenCalled();
    // What learners see now is a reviewer's to change, and the form says so before the save.
    await userEvent.click(screen.getByRole("button", { name: "Edit Stable sort" }));
    const live = screen.getByRole("form", { name: "Edit Stable sort" });
    expect(within(live).getByText("Learners see this problem now. Changing it needs: Content reviewer or Owner.")).toBeInTheDocument();
    expect(within(live).getByRole("button", { name: /^Save/ })).toBeDisabled();
    await userEvent.click(within(live).getByRole("button", { name: "Cancel" }));
    // A draft's words are theirs; whether learners see it is not.
    await userEvent.click(screen.getByRole("button", { name: "Edit A draft" }));
    const form = screen.getByRole("form", { name: "Edit A draft" });
    expect(within(form).queryByText(/Learners see this problem now/)).toBeNull();
    const shown = within(form).getByRole("checkbox", { name: /Shown to learners/ });
    expect(shown).toBeDisabled();
    expect(shown).toHaveAccessibleDescription("Showing or hiding it needs: Content reviewer or Owner.");
    await userEvent.type(within(form).getByLabelText("First hint"), "Equal keys?");
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(client.updateProblem).toHaveBeenCalledWith("p9", expect.objectContaining({ hint: "Equal keys?", published: false })));
  });

  it("names two-step sign-in where an owner without it would publish (D32)", async () => {
    const client = stub();
    show(client, { ...all, content: { read: true, edit: "yes", publish: "two-step" } });
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    expect(screen.getByRole("status")).toHaveTextContent("Publishing needs two-step sign-in");
    const publish = await screen.findByRole("button", { name: "Publish. Needs two-step sign-in" });
    expect(publish).toBeDisabled();
    // Elsewhere on the site nothing waits on it.
    await userEvent.click(screen.getByRole("tab", { name: "Companies" }));
    expect(screen.queryByText("Publishing needs two-step sign-in")).toBeNull();
  });

  it("asks someone with two-step sign-in on, signed in without its code, to sign in again with it (D32)", async () => {
    const client = stub();
    show(client, { ...all, content: { read: true, edit: "yes", publish: "sign-in-again" } });
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    expect(screen.getByRole("status")).toHaveTextContent("Publishing needs a sign-in with your code");
    expect(screen.getByRole("status")).toHaveTextContent("Sign out and sign in again with a code");
    const publish = await screen.findByRole("button", { name: "Publish. Needs two-step sign-in" });
    expect(publish).toBeDisabled();
    expect(publish).toHaveAttribute("title", "Needs two-step sign-in: sign in again with a code from your authenticator app");
  });

  it("names the unconfirmed address, not a role, to an owner who has not confirmed it", async () => {
    const client = stub();
    show(client, { ...all, content: { read: true, edit: "yes", publish: "email" } });
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    const publish = await screen.findByRole("button", { name: "Publish. Needs a confirmed email address" });
    expect(publish).toBeDisabled();
    expect(screen.queryByText(/Content reviewer or Owner/)).toBeNull();
    // Not a second-factor matter yet: the address comes first.
    expect(screen.queryByText("Publishing needs two-step sign-in")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Edit Stable sort" }));
    const shown = within(screen.getByRole("form", { name: "Edit Stable sort" })).getByRole("checkbox", { name: /Shown to learners/ });
    expect(shown).toHaveAccessibleDescription("Needs a confirmed email address to change what learners see.");
  });

  it("lists learners", async () => {
    const client = stub();
    show(client);
    await userEvent.click(screen.getByRole("tab", { name: "Learners" }));
    expect(await screen.findByText("asha@example.com")).toBeInTheDocument();
    // What they write is moderated on a page of its own (Moderation.tsx, social-admin.test.tsx).
    expect(screen.queryByRole("tab", { name: "Discussion" })).toBeNull();
    // A learner's streak and badges, from their row, and back.
    await userEvent.click(screen.getByRole("button", { name: "Open Asha's streak and badges, asha@example.com" }));
    expect(await screen.findByRole("region", { name: "Asha: streak and badges" })).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: /All learners|Back/ }));
    expect(await screen.findByText("asha@example.com")).toBeInTheDocument();
  });
});

describe("finishing the site (ROADMAP §15)", () => {
  it("lets an owner require confirmed addresses and offer Google sign-in", async () => {
    const client = stub();
    show(client);
    await userEvent.click(await screen.findByLabelText(/Only confirmed/));
    await userEvent.click(screen.getByLabelText(/Only for adults/));
    await userEvent.click(screen.getByLabelText(/Continue with/));
    expect(screen.getByText("https://exam.test/api/practice/nit-practice/auth/google/callback")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Google OAuth client ID"), "id.apps.googleusercontent.com");
    await userEvent.type(screen.getByLabelText("Client secret"), "shh");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(client.savePracticeSignIn).toHaveBeenCalledWith({
        requireVerified: true,
        adultsOnly: true,
        google: { enabled: true, clientId: "id.apps.googleusercontent.com", clientSecret: "shh" },
      }),
    );
  });

  it("tells an owner whether learners can reset a forgotten password", async () => {
    show(stub());
    expect(await screen.findByText(/Nobody on your team can see or set a learner's password/)).toBeInTheDocument();
    expect(screen.queryByText("Learners cannot reset a forgotten password")).toBeNull();
    cleanup();
    const client = stub();
    vi.mocked(client.practiceSignIn).mockResolvedValue({ requireVerified: false, google: { enabled: false, clientId: null, secretSet: false }, redirectUri: "https://exam.test/cb", mail: false });
    show(client);
    expect(await screen.findByText("Learners cannot reset a forgotten password")).toBeInTheDocument();
    expect(screen.getByText(/not set up to send email yet/)).toBeInTheDocument();
    expect(screen.queryByText(/is emailed a link to set a new one/)).toBeNull();
  });

  it("shows a reviewer learners whose code is alike, side by side", async () => {
    const client = stub();
    show(client, { ...all, review: true });
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    // Only code is compared.
    await screen.findByText("Stable sort");
    expect(screen.queryByRole("button", { name: "Similar code for Stable sort" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Similar code for Sum of a list" }));
    expect(await screen.findByText("93%")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Compare" }));
    expect(screen.getByRole("group", { name: "Asha and Bilal, side by side" })).toHaveTextContent("acc = 0");
  });

  it("does not offer the comparison without the right to review", async () => {
    show(stub());
    await userEvent.click(screen.getByRole("tab", { name: "Problems" }));
    await screen.findByText("Sum of a list");
    expect(screen.queryByRole("button", { name: /Similar code/ })).toBeNull();
  });
});

describe("TP1's content pages (S0c stubs)", () => {
  const withSettings = (peerSolutions: "on" | "off") =>
    Object.assign(stub(), { learnSettings: vi.fn(async () => ({ config: { ...DEFAULT_LEARN_CONFIG, peerSolutions }, version: 1, updatedAt: null, updatedBy: null })) });
  const showGroup = (client: ReturnType<typeof stub>, can: PracticeCan = all) =>
    render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <PracticePanel client={client as unknown as ConsoleClient} can={can} group="content" />
      </QueryClientProvider>,
    );

  it("adds Content and Catalog to the content group, each opening its own page; peer solutions only while learners may list them", async () => {
    const client = withSettings("off");
    showGroup(client);
    const tabs = screen.getByRole("tablist", { name: "Content" });
    await waitFor(() => expect(client.learnSettings).toHaveBeenCalled());
    expect(within(tabs).getAllByRole("tab").map((t) => t.textContent)).toEqual(["Problems", "Tracks", "Lessons", "Bulk upload", "Problem of the day", "Content", "Catalog", "Projects", "Labs", "Takedowns", "Plan templates", "Aptitude and quizzes", "Landing and blog"]);
    await userEvent.click(within(tabs).getByRole("tab", { name: "Content" }));
    // Built by lane L6 (content-manager.test.tsx): its own page, whatever the stub client answers.
    expect(await screen.findByRole("region", { name: "Content" })).toBeInTheDocument();
    await userEvent.click(within(tabs).getByRole("tab", { name: "Catalog" }));
    expect(await screen.findByRole("region", { name: "Catalog" })).toBeInTheDocument();
  });

  it("shows Peer solutions once Learn's settings have them on, and never the picture library before it is set up", async () => {
    showGroup(withSettings("on"));
    const tab = await screen.findByRole("tab", { name: "Peer solutions" });
    expect(screen.queryByRole("tab", { name: "Pictures" })).toBeNull();
    await userEvent.click(tab);
    expect(await screen.findByRole("heading", { name: "Peer solutions" })).toBeInTheDocument();
  });

  it("leaves Peer solutions out for a content role that may not moderate, and does not ask for Learn's settings for it", async () => {
    const client = withSettings("on");
    showGroup(client, editor);
    expect(await screen.findByRole("tab", { name: "Catalog" })).toBeInTheDocument();
    expect(client.learnSettings).not.toHaveBeenCalled();
    expect(screen.queryByRole("tab", { name: "Peer solutions" })).toBeNull();
    // Nor for one who reads the site's pages too, with listing on.
    const reader = withSettings("on");
    showGroup(reader, { ...all, content: { read: true, edit: "yes", publish: "yes" } });
    await screen.findAllByRole("tab", { name: "Catalog" });
    expect(screen.queryByRole("tab", { name: "Peer solutions" })).toBeNull();
  });

  it("shows Peer solutions to a moderator who cannot read Learn's settings, without asking for them", async () => {
    const client = withSettings("off");
    showGroup(client, { ...editor, content: { ...editor.content, review: "two-step" } });
    expect(await screen.findByRole("tab", { name: "Peer solutions" })).toBeInTheDocument();
    expect(client.learnSettings).not.toHaveBeenCalled();
  });
});
