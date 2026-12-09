import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import type { PracticeContest, PracticeProblem } from "../api.ts";
import { canFor, contest, fakeApi, fakeClient, renderWith, violations } from "./contest-fixtures.tsx";
import { RULES } from "./ContestKit.tsx";
import { automatic, ContestWizard, fromIstInput, noticeLines, toIstInput } from "./ContestWizard.tsx";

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

  it("tells the candidate what the policy records, and the public record only in a rated contest", () => {
    const strict = noticeLines(PROCTORING_PRESETS.strict, true, 90);
    expect(strict.some((l) => l.startsWith("Your whole screen, shared"))).toBe(true);
    expect(strict.some((l) => l.includes("public Parikshaa integrity record"))).toBe(true);
    expect(strict.some((l) => l.includes("deleted 90 days after"))).toBe(true);
    const standard = noticeLines(PROCTORING_PRESETS.standard, false, 30);
    expect(standard.some((l) => l.includes("Your whole screen"))).toBe(false);
    expect(standard.some((l) => l.includes("public Parikshaa integrity record"))).toBe(false);
  });

  it("says what happens by itself", () => {
    expect(automatic(PROCTORING_PRESETS.maximum)).toContain("If you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.");
    expect(automatic(PROCTORING_PRESETS.maximum)).toContain("The contest does not start while a second screen or a virtual camera is connected.");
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
    expect(draft).toMatchObject({ slug: "weekly-round-1", title: "Weekly Round 1", startsAt: "2027-01-10T10:00:00+05:30", preset: "strict", rated: true, lobbyMinutes: 30 });
    expect(Date.parse(draft["endsAt"] as string)).toBe(Date.parse("2027-01-10T12:00:00+05:30"));
    expect(await step("Problems")).toBeInTheDocument();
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
    await userEvent.click(screen.getByRole("button", { name: "Rules & scoring" }));
    await step("Rules & scoring");
    expect(screen.getByRole("option", { name: /Every test's verdict letter \(unrated contests only\)/ })).toBeDisabled();
    expect(screen.getByLabelText("Minutes for each wrong try")).toHaveValue("20");
  });

  it("sets proctoring from a level, field by field, and shows what the candidate is told", async () => {
    const api = fakeApi();
    const { container } = renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Proctoring" }));
    await step("Proctoring");
    const levels = screen.getByRole("radiogroup", { name: "Level" });
    expect(within(levels).getByRole("radio", { name: /^Strict/ })).toBeChecked();
    expect(within(levels).getByRole("radio", { name: /Maximum/ })).toBeDisabled();
    const told = screen.getByRole("region", { name: "What the candidate is told" });
    expect(within(told).getByText(/Your whole screen, shared for the whole contest/)).toBeInTheDocument();

    await userEvent.click(within(levels).getByRole("radio", { name: /Standard/ }));
    expect(within(told).queryByText(/Your whole screen/)).toBeNull();

    await userEvent.click(within(levels).getByRole("radio", { name: /^Strict/ }));
    await userEvent.selectOptions(screen.getByLabelText("Submit at exits from full screen"), "5");
    expect(screen.getByText("Custom: changed from a level, field by field.")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "What happens by itself" })).getByText(/If you leave full screen 5 times/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(api.update).toHaveBeenCalled());
    expect(api.update.mock.calls[0]![1]).toMatchObject({ preset: "custom", proctoring: { fullscreen: { enforce: true, autoSubmitAfter: 5 } } });
  });

  it("checks the lab networks and does not go on with one that is not an address", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Proctoring" }));
    await userEvent.type(await screen.findByLabelText("Lab networks"), "the lab");
    await userEvent.click(screen.getByRole("button", { name: /Next: Eligibility/ }));
    expect(screen.getByText("Not an address or range: the lab.")).toBeInTheDocument();
    // Back is allowed, without saving what is still wrong.
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await step("Rules & scoring")).toBeInTheDocument();
    expect(api.update).not.toHaveBeenCalled();
  });

  it("asks for the domains when only some domains may take it", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Eligibility & registration" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Addresses at some domains" }));
    await userEvent.click(screen.getByRole("button", { name: /Next: Review/ }));
    expect(screen.getByText("At least one domain, such as college.edu.in.")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "18 and over only" })).not.toBeChecked();
  });

  it("adds problems from the private pool; a published one only to an unrated contest", async () => {
    const problem = (id: string, title: string, published: boolean) => ({ id, slug: id, title, published, difficulty: "medium" }) as unknown as PracticeProblem;
    const client = fakeClient({
      practiceProblems: async () => [problem("p1", "Two Sum", false), problem("p3", "Hidden Gem", false), problem("p4", "Famous One", true), problem("p5", "Weekly One", false)],
      practiceContests: async () => [{ id: "pc1", problemIds: ["p5"] } as unknown as PracticeContest],
    });
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={client} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Problems" }));
    const pool = await screen.findByRole("region", { name: "Add problems" });
    expect(within(pool).queryByText("Two Sum")).toBeNull();
    expect(await within(pool).findByRole("checkbox", { name: "Famous One" })).toBeDisabled();
    expect(within(pool).getByRole("checkbox", { name: "Weekly One" })).toBeDisabled();
    await userEvent.click(within(pool).getByRole("checkbox", { name: "Hidden Gem" }));
    await userEvent.click(within(pool).getByRole("button", { name: "Add 1 problem" }));
    await waitFor(() => expect(api.addProblems).toHaveBeenCalledWith("c1", [{ problemId: "p3", letter: "C", points: 100 }]));
  });

  it("checks a problem against a reference solution", async () => {
    const api = fakeApi();
    renderWith(<ContestWizard rules={RULES} api={api} client={fakeClient()} can={canFor("owner")} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Problems" }));
    const b = (await screen.findAllByRole("listitem")).find((li) => li.textContent?.includes("Grid Paths"))!;
    await userEvent.click(within(b).getByRole("button", { name: "Check" }));
    fireEvent.change(within(b).getByLabelText("Reference solution"), { target: { value: "int main(){}" } });
    await userEvent.click(within(b).getByRole("button", { name: "Run on every test" }));
    await waitFor(() => expect(api.checkProblem).toHaveBeenCalledWith("c1", "B", "cpp", "int main(){}"));
    expect(await within(b).findByText(/2 of 2 passed/)).toBeInTheDocument();
  });

  it("keeps Schedule for those with two-step sign-in", async () => {
    renderWith(<ContestWizard rules={RULES} api={fakeApi()} client={fakeClient()} can={canFor("owner", { oneStep: true })} contestId="c1" onClose={vi.fn()} />);
    await step("Basics");
    await userEvent.click(screen.getByRole("button", { name: "Review & schedule" }));
    expect(await screen.findByRole("button", { name: /Schedule\. Needs two-step sign-in/ })).toBeDisabled();
    expect(screen.getByText("Problem B is not checked against a reference solution")).toBeInTheDocument();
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
    await userEvent.click(screen.getByRole("button", { name: "Proctoring" }));
    expect(await step("Proctoring")).toBeInTheDocument();
  });
});
