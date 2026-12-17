import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Clarification } from "../contest-api.ts";
import { canFor, contest, fakeApi, fakeClient, renderWith, submission, violations } from "./contest-fixtures.tsx";
import { ContestLive } from "./ContestLive.tsx";

/**
 * A contest, live (CONTEST.md §3.3 A5): the figures, the wall (attention first, chips of what was recorded, a tile
 * opens the candidate), the whole contest paused or extended with a reason, the questions answered, and only what
 * each role may: an invigilator never ends the contest nor reads code.
 */

const live = contest({ state: "live" });
const question: Clarification = {
  id: "q1",
  attemptId: "a1",
  displayName: "ravi_k",
  letter: "B",
  question: "Can n be 1?",
  askedAt: "2027-01-10T05:00:00.000Z",
  answer: null,
  answeredBy: null,
  answeredAt: null,
  toAll: false,
};

describe("the live wall (A5)", () => {
  it("shows the figures and a tile for each candidate, with what was recorded; a tile opens the candidate", async () => {
    const onOpen = vi.fn();
    const client = fakeClient();
    renderWith(<ContestLive api={fakeApi()} client={client} contest={live} can={canFor("invigilator")} onOpenCandidate={onOpen} />);
    const tile = await screen.findByRole("button", { name: /^ravi_k: Away, on problem B, 1 solved, Tab 5, No face 2, 1 warning not read, 1 open case/ });
    expect(screen.getByRole("button", { name: /^priya: Online/ })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "The contest now" })).toHaveTextContent("Live now");
    await userEvent.click(tile);
    expect(onOpen).toHaveBeenCalledWith("a1");
    // Only the photos a tile shows are asked for, each with the session.
    await waitFor(() => expect((client as { photoUrl: unknown }).photoUrl).toHaveBeenCalledWith("a1", "m1"));
  });

  it("shows a classroom contest's start PIN, large, for the room's screen; none when the contest asks for none", async () => {
    const classroom = contest({ state: "live", proctoring: { ...live.proctoring, startPin: true } });
    const { unmount } = renderWith(<ContestLive api={fakeApi()} client={fakeClient()} contest={classroom} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    expect(await screen.findByRole("region", { name: "Start PIN" })).toHaveTextContent("482913");
    unmount();
    renderWith(<ContestLive api={fakeApi()} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    await screen.findByRole("button", { name: /^ravi_k/ });
    expect(screen.queryByRole("region", { name: "Start PIN" })).toBeNull();
  });

  it("filters and orders the wall on the server", async () => {
    const api = fakeApi();
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    await screen.findByRole("button", { name: /^ravi_k/ });
    await userEvent.selectOptions(screen.getByLabelText("Show on the wall"), "offline");
    await waitFor(() => expect(api.live).toHaveBeenLastCalledWith("c1", { page: 1, filter: "offline", sort: "attention" }));
  });

  it("lets an invigilator pause the contest with a reason, never end it", async () => {
    const api = fakeApi();
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    const bar = await screen.findByRole("toolbar", { name: "The whole contest" });
    expect(within(bar).queryByRole("button", { name: /End now/ })).toBeNull();
    await userEvent.click(within(bar).getByRole("button", { name: "Pause the contest" }));
    const dialog = screen.getByRole("dialog", { name: "Pause the contest" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "The judge is down");
    await userEvent.click(within(dialog).getByRole("button", { name: "Pause everyone" }));
    await waitFor(() => expect(api.pause).toHaveBeenCalledWith("c1", "The judge is down"));
  });

  it("gives the whole contest more time", async () => {
    const api = fakeApi();
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("owner")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("button", { name: "Extend" }));
    const dialog = screen.getByRole("dialog", { name: "Extend the contest" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "The judge was down for ten minutes");
    await userEvent.click(within(dialog).getByRole("button", { name: "Extend" }));
    await waitFor(() => expect(api.extend).toHaveBeenCalledWith("c1", 10, "The judge was down for ten minutes"));
  });

  it("announces to everyone", async () => {
    const api = fakeApi();
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("button", { name: "Announce" }));
    const dialog = screen.getByRole("dialog", { name: "Announce to everyone" });
    await userEvent.type(within(dialog).getByLabelText("Message"), "Problem C, sample 2 is fixed.");
    await userEvent.click(within(dialog).getByRole("button", { name: "Send to everyone" }));
    await waitFor(() => expect(api.announce).toHaveBeenCalledWith("c1", "Problem C, sample 2 is fixed."));
  });

  it("postpones a scheduled contest, for those who may publish", async () => {
    const scheduled = contest({ state: "scheduled" });
    renderWith(<ContestLive api={fakeApi()} client={fakeClient()} contest={scheduled} can={canFor("owner", { oneStep: true })} onOpenCandidate={vi.fn()} />);
    expect(await screen.findByRole("button", { name: /Postpone\. Needs two-step sign-in/ })).toBeDisabled();
  });

  it("keeps the submissions feed and its code for reviewers", async () => {
    renderWith(<ContestLive api={fakeApi()} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    const views = await screen.findByRole("tablist", { name: "Live views" });
    expect(within(views).queryByRole("tab", { name: "Submissions" })).toBeNull();
  });

  it("shows a reviewer the submissions as they come, and opens the code", async () => {
    const api = fakeApi({ submissions: async () => [submission] });
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("reviewer")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("tab", { name: "Submissions" }));
    await userEvent.click(await screen.findByRole("button", { name: "Code of submission 9" }));
    expect(await screen.findByLabelText("The code")).toHaveTextContent("std::cin >> n");
  });

  it("replaces Judging with the verdict once it comes", async () => {
    let judged = false;
    const submissions = vi.fn(async (_: string, filter: { readonly after?: number }) => {
      if (filter.after === undefined) return [{ ...submission, verdict: "pending", passed: null, total: null }];
      // Asked again from just before the judging one: by now it has its verdict.
      if (filter.after === submission.seq - 1) {
        judged = true;
        return [submission];
      }
      return [];
    });
    renderWith(<ContestLive api={fakeApi({ submissions })} client={fakeClient()} contest={live} can={canFor("reviewer")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("tab", { name: "Submissions" }));
    const table = await screen.findByRole("region", { name: "Submissions table" });
    await waitFor(() => expect(judged).toBe(true));
    expect(await within(table).findByText("Accepted")).toBeInTheDocument();
    expect(within(table).queryByText("Judging")).toBeNull();
    expect(submissions).toHaveBeenCalledWith(live.id, expect.objectContaining({ after: submission.seq }));
  });

  it("answers a question to everyone", async () => {
    const api = fakeApi({ clarifications: async () => [question] });
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("invigilator")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("tab", { name: "Messages (1)" }));
    const form = await screen.findByRole("form", { name: "Answer ravi_k" });
    await userEvent.type(within(form).getByLabelText("Answer"), "Yes, n can be 1.");
    await userEvent.click(within(form).getByRole("checkbox", { name: /To everyone/ }));
    await userEvent.click(within(form).getByRole("button", { name: "Send the answer" }));
    await waitFor(() => expect(api.answer).toHaveBeenCalledWith("c1", "q1", "Yes, n can be 1.", true));
  });

  it("shows the judge, and a rejudge for those who may publish", async () => {
    const api = fakeApi();
    renderWith(<ContestLive api={api} client={fakeClient()} contest={live} can={canFor("owner")} onOpenCandidate={vi.fn()} />);
    await userEvent.click(await screen.findByRole("tab", { name: "Judge" }));
    expect(await screen.findByText("2 / 4")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Rejudge…" }));
    const dialog = screen.getByRole("dialog", { name: "Rejudge problem A" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Test 14's answer is fixed");
    await userEvent.click(within(dialog).getByRole("button", { name: "Rejudge" }));
    await waitFor(() => expect(api.rejudge).toHaveBeenCalledWith("c1", "A", { reason: "Test 14's answer is fixed" }));
  });

  it("has nothing axe calls serious", async () => {
    const { container } = renderWith(<ContestLive api={fakeApi()} client={fakeClient()} contest={live} can={canFor("owner")} onOpenCandidate={vi.fn()} />);
    await screen.findByRole("button", { name: /^ravi_k/ });
    expect(await violations(container)).toEqual([]);
  });
});
