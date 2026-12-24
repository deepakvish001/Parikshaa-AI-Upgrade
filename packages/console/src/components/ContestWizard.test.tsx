import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import type { PracticeContest, PracticeProblem } from "../api.ts";
import { canFor, contest, fakeApi, fakeClient, renderWith, violations } from "./contest-fixtures.tsx";
import { RULES } from "./ContestKit.tsx";
import { AUTOMATIC_HEADING, automatic, ContestWizard, fromIstInput, noticeLines, toIstInput } from "./ContestWizard.tsx";

/**
 * Setting a contest up (CONTEST.md §2.2, §3.3 A2): each step checked as it is filled, times in IST, a draft saved with
 * only what changed, the proctoring level and every field of it, what the candidate is told and what happens by itself,
 * the private pool of problems, and scheduling behind two-step sign-in.
 */

const step = (name: string) => screen.findByRole("heading", { level: 2, name });

describe("times and words", () => {
  it("reads and writes times in IST, with the offset the API asks for", () => {
    expect(toIstInput("2027-01-10T04:30:00.000Z")).toBe("2027-01-10T10:00");
    expect(fromIstInput("2027-01-10T10:00")).toBe("2027-01-10T10:00:00+05:30");
    expect(Date.parse(fromIstInput(toIstInput("2027-03-01T18:45:00.000Z")))).toBe(Date.parse("2027-03-01T18:45:00.000Z"));
  });

  it("previews exactly the lines the candidate agrees to (§7.3), and no others", () => {
    const network =
      "Your network address and your browser's name, kept locked with your other data and shown only to the reviewers, so the contest runs on one device at a time and a reviewer can see where it was taken from.";
    const typed = "How your code was typed: a very large amount appearing at once is shown to a reviewer.";
    const keys = "Which keys and menus were blocked (copy, paste from outside, right-click, print, developer tools), and when.";
    const sound =
      "Your microphone: how loud it is around you is measured on your own device. No sound is recorded or sent; only that speech or noise was heard, and when, is kept for a reviewer.";
    const record =
      "If reviewers confirm that a rule was broken, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published.";
    const kept = (n: number) =>
      `Photos and screen pictures are deleted ${n} days after the results are published. Those a reviewer is still looking at are kept until the review ends, and never more than 180 days after the contest. Your scores and confirmed findings stay.`;
    const erased =
      "If you delete your account, your name goes at once. What this contest recorded of you is kept until its review ends (its results published and every finding about you decided), and never more than 180 days after the contest; then it is deleted.";
    expect(noticeLines(PROCTORING_PRESETS.strict, { rated: true, mediaKeepDays: 90 })).toEqual({
      lines: [
        "Your whole screen, shared for the whole contest. A picture of it is taken every few minutes and when you leave this page. Close anything personal before you start.",
        "Your camera's picture is checked on your own device for no face, more than one face, or a face turned away. When it finds one, a camera photo is taken and kept for a reviewer, with what it found and when.",
        sound,
        keys,
        network,
        typed,
        record,
        kept(90),
        erased,
      ],
      automatic: [],
    });
    // Standard takes no photo and hears nothing: no word of deleting photos it never took, and an unrated contest says nothing of a finding.
    expect(noticeLines(PROCTORING_PRESETS.standard, { rated: false, mediaKeepDays: 30 })).toEqual({ lines: [keys, network, typed, erased], automatic: [] });
    const maximum = noticeLines(PROCTORING_PRESETS.maximum, { rated: true, mediaKeepDays: 60 });
    expect(maximum.lines).toContain("A second camera: your phone, placed to see your desk, screen and hands. It takes a photo every half minute, and four photos of the room before you start.");
    expect(maximum.automatic).toEqual([
      "Automatic: if you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.",
      "Automatic: the contest does not start while a second screen or a virtual camera is connected.",
    ]);
    expect(noticeLines({ ...PROCTORING_PRESETS.maximum, thirdEye: { everySeconds: 20 } }, { rated: false, mediaKeepDays: 30 }).lines).toContain(
      "A second camera: your phone, placed to see your desk, screen and hands. It takes a photo every 20 seconds, and four photos of the room before you start.",
    );
  });

  it("says who checks a finding as the organisation's number of reviewers makes it true (§12.1)", () => {
    const recordOf = (minReviewers: number) => noticeLines(PROCTORING_PRESETS.standard, { rated: true, mediaKeepDays: 30, minReviewers }).lines.find((l) => l.includes("The finding is kept"));
    expect(recordOf(1)).toMatch(/^If the organisation's reviewer confirms that a rule was broken \(it has one reviewer, who decides and checks a finding alone/);
    expect(recordOf(1)).toContain("heard no sooner than a day after you make it");
    expect(recordOf(2)).toMatch(/^If a reviewer confirms that a rule was broken and a second reviewer agrees/);
    expect(recordOf(3)).toBe(recordOf(2));
  });

  it("says what happens by itself", () => {
    expect(automatic(PROCTORING_PRESETS.maximum)).toContain("If you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.");
    expect(automatic(PROCTORING_PRESETS.maximum)).toContain("The contest does not start while a second screen or a virtual camera is connected.");
  });

  it("promises shuffled questions only to a contest that has multiple-choice ones", () => {
    const line = "Each candidate gets the multiple-choice questions in an order of their own.";
    expect(automatic(PROCTORING_PRESETS.classroom)).not.toContain(line);
    expect(automatic(PROCTORING_PRESETS.classroom, { mcq: true })).toContain(line);
  });
});

describe("a new contest", () => {
  it("checks the basics before going on, then saves a draft in IST", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("content_editor")} contestId={null} onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: /Next: Problems/ }));
    expect(screen.getByText("A title of 1 to 160 characters.")).toBeInTheDocument();
    expect(screen.getByText("When it starts, in IST.")).toBeInTheDocument();
    expect(api.create).not.toHaveBeenCalled();

    await userEvent.type(screen.getByLabelText("Title"), "Weekly Round 1");
    expect(screen.getByLabelText("Link name")).toHaveValue("weekly-round-1");
    fireEvent.change(screen.getByLabelText("Starts (IST)"), { target: { value: "2027-01-10T10:00" } });
    await userEvent.click(screen.getByRole("button", { name: /Next: Problems/ }));
    await waitFor(() => expect(api.create).toHaveBeenCalledTimes(1));
    const draft = api.create.mock.calls[0]![0] as Record<string, unknown>;
    expect(draft).toMatchObject({ slug: "weekly-round-1", title: "Weekly Round 1", startsAt: "2027-01-10T10:00:00+05:30", preset: "strict", rated: false, lobbyMinutes: 30 });
    expect(Date.parse(draft["endsAt"] as string)).toBe(Date.parse("2027-01-10T12:00:00+05:30"));
    expect(await step("Problems")).toBeInTheDocument();
  });

  it("is four steps: basics, problems, rules and proctoring, review", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner")} contestId={null} onClose={vi.fn()} />);
    await step("Basics");
    const rail = screen.getByRole("navigation", { name: "Setup steps" });
    expect(within(rail).getAllByRole("button").map((b) => b.textContent?.replace(/^\d/, ""))).toEqual(["Basics", "Problems", "Rules & proctoring", "Review & schedule"]);
  });

  it("does not skip past a step with something to fix", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId={null} onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Review & schedule" }));
    expect(await step("Basics")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/things? to fix on this step/);
    expect(api.create).not.toHaveBeenCalled();
  });
});

describe("a draft", () => {
  it("saves only what changed, with when it was read", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.clear(screen.getByLabelText("Title"));
    await userEvent.type(screen.getByLabelText("Title"), "Weekly Round 1 (Div 2)");
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(api.update).toHaveBeenCalledWith("c1", { seen: "2026-12-08T10:00:00.000Z", title: "Weekly Round 1 (Div 2)" }));
  });

  it("keeps every-verdict feedback for unrated contests", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    await step("Rules & proctoring");
    expect(screen.getByRole("option", { name: /Every test's verdict letter \(unrated contests only\)/ })).toBeDisabled();
    expect(screen.getByLabelText("Minutes for each wrong try")).toHaveValue("20");
  });

  it("sets proctoring from a level, field by field, and shows what the candidate is told", async () => {
    const api = fakeApi();
    const { container } = renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    await step("Rules & proctoring");
    const levels = screen.getByRole("radiogroup", { name: "Level" });
    expect(within(levels).getByRole("radio", { name: /^Strict/ })).toBeChecked();
    // The phone camera ships (lane C7): Maximum may be chosen.
    expect(within(levels).getByRole("radio", { name: /Maximum/ })).toBeEnabled();
    const told = screen.getByRole("region", { name: "What the candidate is told" });
    expect(within(told).getByText(/Your whole screen, shared for the whole contest/)).toBeInTheDocument();

    expect(within(told).queryByText(AUTOMATIC_HEADING)).toBeNull();
    // The saved draft knows the organisation's reviewers (three): a second one agrees before anything is published.
    expect(within(told).getByText(/^If a reviewer confirms that a rule was broken and a second reviewer agrees/)).toBeInTheDocument();
    expect(within(told).getByText(/^If you delete your account, your name goes at once/)).toBeInTheDocument();

    await userEvent.click(within(levels).getByRole("radio", { name: /Standard/ }));
    expect(within(told).queryByText(/Your whole screen/)).toBeNull();
    expect(within(told).queryByText(/Photos and screen pictures are deleted/)).toBeNull();

    await userEvent.click(within(levels).getByRole("radio", { name: /^Strict/ }));
    await userEvent.selectOptions(screen.getByLabelText("Submit at exits from full screen"), "5");
    expect(screen.getByText("Custom: changed from a level, field by field.")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "What happens by itself" })).getByText(/If you leave full screen 5 times/)).toBeInTheDocument();
    // The candidate reads the server's automatic lines under its heading; the admin's own box says more (one device).
    expect(within(told).getByRole("heading", { name: AUTOMATIC_HEADING })).toBeInTheDocument();
    expect(within(told).getByRole("list", { name: "Automatic, as the candidate reads it" })).toHaveTextContent(
      "Automatic: if you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.",
    );
    expect(within(told).queryByText(/one device at a time; opening it on another/)).toBeNull();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(api.update).toHaveBeenCalled());
    expect(api.update.mock.calls[0]![1]).toMatchObject({ preset: "custom", proctoring: { fullscreen: { enforce: true, autoSubmitAfter: 5 } } });
  });

  it("offers Custom as a level of its own: start from a level or from none, then choose each check", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    const levels = await screen.findByRole("radiogroup", { name: "Level" });
    expect(within(levels).getAllByRole("radio")).toHaveLength(5);
    await userEvent.click(within(levels).getByRole("radio", { name: /^Custom/ }));
    expect(within(levels).getByRole("radio", { name: /^Custom/ })).toBeChecked();
    // The shuffle note says what the server does: MCQs trade places; options follow each question's own setting.
    expect(
      screen.getByText("Neighbours see them in different orders. Only multiple-choice questions are reordered, not code problems; each question's options follow that question's own \"Shuffle the options for each candidate\" setting."),
    ).toBeInTheDocument();
    const start = screen.getByRole("group", { name: "Start custom from" });
    await userEvent.click(within(start).getByRole("button", { name: "No checks" }));
    // Still Custom, and every check reads Off.
    expect(within(levels).getByRole("radio", { name: /^Custom/ })).toBeChecked();
    expect(within(screen.getByRole("list", { name: "Checks chosen" })).queryByText("Required")).toBeNull();
    await userEvent.click(screen.getByLabelText("Ask for full screen"));
    await userEvent.selectOptions(screen.getByLabelText("Submit at exits from full screen"), "2");
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(api.update).toHaveBeenCalled());
    expect(api.update.mock.calls[0]![1]).toMatchObject({ preset: "custom", proctoring: { identity: false, browserEvents: false, fullscreen: { enforce: true, autoSubmitAfter: 2 } } });
  });

  it("says the multiple-choice questions are shuffled only once the contest has some", async () => {
    const line = "Each candidate gets the multiple-choice questions in an order of their own.";
    const none = fakeApi();
    const first = renderWith(<ContestWizard rules={RULES} api={none} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    await userEvent.click(within(await screen.findByRole("radiogroup", { name: "Level" })).getByRole("radio", { name: /^Classroom/ }));
    await waitFor(() => expect(none.mcqs).toHaveBeenCalled());
    expect(screen.queryByText(line)).toBeNull();
    first.unmount();

    const some = fakeApi({ mcqs: async () => ({ mcqs: [{ id: "q_1", stem: "Which?", options: ["a", "b"], correct: [0], marks: 1 }], locked: false }) });
    renderWith(<ContestWizard rules={RULES} api={some} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    await userEvent.click(within(await screen.findByRole("radiogroup", { name: "Level" })).getByRole("radio", { name: /^Classroom/ }));
    expect(await screen.findByText(line)).toBeInTheDocument();
  });

  it("offers a Classroom level: no camera, a start PIN, tab switches that submit, and the room's network in one click", async () => {
    const api = fakeApi();
    const client = fakeClient();
    (client as unknown as { lab: unknown }).lab = vi.fn(async () => ({ networks: [], startTogether: false, startedAt: null, yourAddress: "198.51.100.7" }));
    renderWith(<ContestWizard rules={RULES} api={api} client={client} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    const levels = await screen.findByRole("radiogroup", { name: "Level" });
    await userEvent.click(within(levels).getByRole("radio", { name: /^Classroom/ }));
    expect(screen.getByRole("region", { name: "Classroom" })).toBeInTheDocument();
    expect(screen.getByText("If you switch to another tab or window 3 times, your contest is submitted. An invigilator can reopen it.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add this room's network" }));
    await waitFor(() => expect(screen.getByLabelText("Lab networks")).toHaveValue("198.51.100.7"));
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(api.update).toHaveBeenCalled());
    expect(api.update.mock.calls[0]![1]).toMatchObject({
      preset: "classroom",
      labNetworks: ["198.51.100.7"],
      proctoring: { identity: false, snapshotEverySeconds: null, startPin: true, shuffle: true, tabSwitchAutoSubmitAfter: 3 },
    });
  });

  it("checks the lab networks and does not go on with one that is not an address", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    await userEvent.type(await screen.findByLabelText("Lab networks"), "the lab");
    await userEvent.click(screen.getByRole("button", { name: /Next: Review/ }));
    expect(screen.getByText("Not an address or range: the lab.")).toBeInTheDocument();
    // Back is allowed, without saving what is still wrong.
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await step("Problems")).toBeInTheDocument();
    expect(api.update).not.toHaveBeenCalled();
  });

  it("asks for the domains when only some domains may take it", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    // Who may enter sits in Basics, folded under its default (anyone signed in).
    expect(screen.getByText("Who can enter: Anyone signed in")).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("radio", { name: "Addresses at some domains" }));
    await userEvent.click(screen.getByRole("button", { name: /Next: Problems/ }));
    expect(screen.getByText("At least one domain, such as college.edu.in.")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "18 and over only" })).not.toBeChecked();
  });

  it("adds coding problems from the private pool; a published one only to an unrated contest", async () => {
    const problem = (id: string, title: string, published: boolean, extra: Partial<PracticeProblem> = {}) =>
      ({
        id,
        slug: id,
        title,
        published,
        difficulty: "medium",
        tags: ["arrays"],
        submissions: 4,
        solvedBy: 2,
        question: { kind: "code", language: "python", languages: ["python", "cpp"], tests: [{}, {}, {}], limits: { timeMs: 2000, memoryMb: 256 } },
        ...extra,
      }) as unknown as PracticeProblem;
    const client = fakeClient({
      practiceProblems: async () => [
        problem("p1", "Two Sum", false),
        problem("p3", "Hidden Gem", false, { difficulty: "hard", tags: ["graphs"] }),
        problem("p4", "Famous One", true),
        problem("p5", "Weekly One", false),
        problem("p6", "What is a process", true, { question: { kind: "mcq" } as never }),
      ],
      practiceContests: async () => [{ id: "pc1", problemIds: ["p5"] } as unknown as PracticeContest],
    });
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={client} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Problems" }));
    const pool = await screen.findByRole("region", { name: "Add problems" });
    // Already in the contest, and a theory MCQ: neither is offered.
    expect(within(pool).queryByText("Two Sum")).toBeNull();
    expect(within(pool).queryByText("What is a process")).toBeNull();
    expect(await within(pool).findByRole("checkbox", { name: "Famous One" })).toBeDisabled();
    expect(within(pool).getByRole("checkbox", { name: "Weekly One" })).toBeDisabled();
    // Each row says its level, tags, languages, tests and limits.
    const gem = within(pool).getByRole("checkbox", { name: "Hidden Gem" }).closest("li")!;
    expect(within(gem).getByText("Hard")).toBeInTheDocument();
    expect(within(gem).getByText("graphs")).toBeInTheDocument();
    expect(gem).toHaveTextContent("Python, C++ · 3 tests · 2000 ms · 256 MB");
    // Level chips narrow the list.
    await userEvent.click(within(pool).getByText("Easy"));
    expect(within(pool).queryByRole("checkbox", { name: "Hidden Gem" })).toBeNull();
    await userEvent.click(within(pool).getByText("Hard"));
    // The row's text is the click target, not only the box.
    await userEvent.click(within(pool).getByText("Hidden Gem"));
    await userEvent.click(within(pool).getByRole("button", { name: "Add 1 problem" }));
    await waitFor(() => expect(api.addProblems).toHaveBeenCalledWith("c1", [{ problemId: "p3", letter: "C", points: 100 }]));
  });

  it("lets a fresh draft (unrated by default) tick and add a published coding problem; one with no tests stays off", async () => {
    const coding = (id: string, title: string, tests: number) =>
      ({ id, slug: id, title, published: true, difficulty: "easy", tags: ["arrays"], submissions: 0, solvedBy: 0, question: { kind: "code", language: "python", tests: Array.from({ length: tests }, () => ({})) } }) as unknown as PracticeProblem;
    const fresh = { ...contest(), rated: false, problems: [] };
    const api = fakeApi({ create: async () => fresh, get: async () => fresh });
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient({ practiceProblems: async () => [coding("p7", "Two Pointers", 4), coding("p8", "Untested One", 0)] })} can={canFor("owner")} contestId={null} onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.type(screen.getByLabelText("Title"), "Owner Round");
    fireEvent.change(screen.getByLabelText("Starts (IST)"), { target: { value: "2027-01-10T10:00" } });
    await userEvent.click(screen.getByRole("button", { name: /Next: Problems/ }));
    await waitFor(() => expect(api.create).toHaveBeenCalledWith(expect.objectContaining({ rated: false })));
    const pool = await screen.findByRole("region", { name: "Add problems" });
    expect(await within(pool).findByRole("checkbox", { name: "Untested One" })).toBeDisabled();
    expect(within(pool).getByText(/It has no tests yet/)).toBeInTheDocument();
    await userEvent.click(within(pool).getByText("Two Pointers"));
    await userEvent.click(within(pool).getByRole("button", { name: "Add 1 problem" }));
    await waitFor(() => expect(api.addProblems).toHaveBeenCalledWith(fresh.id, [{ problemId: "p7", letter: "A", points: 100 }]));
  });

  it("lets an unrated contest take a published coding problem, and shows a refusal in a banner", async () => {
    const famous = { id: "p4", slug: "famous-one", title: "Famous One", published: true, difficulty: "easy", tags: ["hashing"], submissions: 0, solvedBy: 0, question: { kind: "code", language: "python", tests: [{}] } } as unknown as PracticeProblem;
    const api = fakeApi({
      get: async () => ({ ...contest(), rated: false }),
      addProblems: async () => {
        throw new Error("boom");
      },
    });
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient({ practiceProblems: async () => [famous] })} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Problems" }));
    const pool = await screen.findByRole("region", { name: "Add problems" });
    await userEvent.click(await within(pool).findByRole("checkbox", { name: "Famous One" }));
    await userEvent.click(within(pool).getByRole("button", { name: "Add 1 problem" }));
    expect(await within(pool).findByText("Not added")).toBeInTheDocument();
  });

  it("lets staff try a solution on a problem, optionally", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Problems" }));
    const b = (await screen.findAllByRole("listitem")).find((li) => li.textContent?.includes("Grid Paths"))!;
    await userEvent.click(within(b).getByRole("button", { name: "Try a solution (optional)" }));
    fireEvent.change(within(b).getByLabelText("Solution"), { target: { value: "int main(){}" } });
    await userEvent.click(within(b).getByRole("button", { name: "Run on every test" }));
    await waitFor(() => expect(api.checkProblem).toHaveBeenCalledWith("c1", "B", "cpp", "int main(){}"));
    expect(await within(b).findByText(/2 of 2 passed/)).toBeInTheDocument();
  });

  it("keeps Schedule for those with two-step sign-in", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner", { oneStep: true })} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Review & schedule" }));
    expect(await screen.findByRole("button", { name: /Schedule\. Needs two-step sign-in/ })).toBeDisabled();
    expect(screen.getByText("The start must be at least 30 minutes away")).toBeInTheDocument();
  });

  it("schedules from the last step and goes to the contest", async () => {
    const api = fakeApi();
    const onClose = vi.fn();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={onClose} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Review & schedule" }));
    await userEvent.click(await screen.findByRole("button", { name: "Schedule" }));
    await waitFor(() => expect(api.schedule).toHaveBeenCalledWith("c1"));
    await waitFor(() => expect(onClose).toHaveBeenCalledWith("c1"));
  });

  it("shows a started contest's setup without letting it change, every step open to read", async () => {
    const started = contest({ state: "live", startsAt: "2026-01-10T04:30:00.000Z", endsAt: "2026-01-10T06:30:00.000Z" });
    renderWith(<ContestWizard rules={RULES} api={fakeApi({ get: async () => started })} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    expect(await screen.findByText("This contest has started")).toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Save draft" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Rules & proctoring" }));
    expect(await step("Rules & proctoring")).toBeInTheDocument();
  });
});
