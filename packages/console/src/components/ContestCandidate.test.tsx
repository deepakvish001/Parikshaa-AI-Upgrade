import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { canFor, candidate, contest, fakeApi, fakeClient, proctoringView, renderWith, violations } from "./contest-fixtures.tsx";
import { CandidateDrawer } from "./ContestCandidate.tsx";

/**
 * One candidate (CONTEST.md §3.3 A6): their photos, a timeline of what was recorded by the server's clock, their
 * verdicts, identity and cases, and each action for a role that has it. An invigilator warns, pauses and reopens; a
 * reviewer reads the code, the real address, and voids.
 */

const live = contest({ state: "live" });
const tabs = () => within(screen.getByRole("tablist", { name: "ravi_k: record" }));

describe("a candidate (A6)", () => {
  it("shows an invigilator photos and verdicts, never code, cases, the real address or a void", async () => {
    renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient()} contest={live} attemptId="a1" can={canFor("invigilator")} onClose={vi.fn()} />);
    const drawer = await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    expect(within(drawer).getByRole("img", { name: /Webcam photo of ravi_k/ })).toBeInTheDocument();
    expect(tabs().queryByRole("tab", { name: "Integrity" })).toBeNull();
    expect(within(drawer).queryByText("Addresses and browsers (1)")).toBeNull();
    await userEvent.click(tabs().getByRole("tab", { name: "Submissions" }));
    expect(within(drawer).getByText("Verdicts only: the code is for reviewers.")).toBeInTheDocument();
    expect(within(drawer).queryByRole("button", { name: /^Code of submission/ })).toBeNull();
    await userEvent.click(tabs().getByRole("tab", { name: "Actions" }));
    expect(within(drawer).queryByRole("button", { name: /Void the attempt/ })).toBeNull();
    expect(within(drawer).getByRole("button", { name: "Pause…" })).toBeInTheDocument();
  });

  it("puts events and photos on one timeline, by the server's clock", async () => {
    renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient()} contest={live} attemptId="a1" can={canFor("invigilator")} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    await userEvent.click(tabs().getByRole("tab", { name: "Timeline" }));
    const moments = () => within(screen.getByRole("list", { name: "Events and photos, newest first" }));
    expect(moments().getByText("Left the tab")).toBeInTheDocument();
    expect(moments().getByText("Network changed")).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByLabelText("Show on the timeline"), "photos");
    expect(moments().queryByText("Left the tab")).toBeNull();
    expect(moments().getByText(/Screen · on blur/)).toBeInTheDocument();
  });

  it("sends a ready warning", async () => {
    const api = fakeApi();
    renderWith(<CandidateDrawer api={api} client={fakeClient()} contest={live} attemptId="a1" can={canFor("invigilator")} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    await userEvent.click(tabs().getByRole("tab", { name: "Actions" }));
    await userEvent.selectOptions(screen.getByLabelText("Message"), "quiet");
    await userEvent.click(screen.getByRole("button", { name: "Send the warning" }));
    await waitFor(() => expect(api.warn).toHaveBeenCalledWith("c1", "a1", "We can hear talking. Please keep the room quiet.", "quiet"));
  });

  it("reopens an attempt submitted by mistake, with minutes and a reason", async () => {
    const api = fakeApi({ candidate: async () => candidate({ attempt: { id: "a1", state: "submitted", startedAt: null, expiresAt: null, submittedAt: "2027-01-10T05:10:00.000Z" } }) });
    renderWith(<CandidateDrawer api={api} client={fakeClient()} contest={live} attemptId="a1" can={canFor("invigilator")} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    await userEvent.click(tabs().getByRole("tab", { name: "Actions" }));
    await userEvent.click(screen.getByRole("button", { name: "Reopen…" }));
    const dialog = screen.getByRole("dialog", { name: "Reopen ravi_k" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Submitted by full-screen exits during a power cut");
    await userEvent.click(within(dialog).getByRole("button", { name: "Reopen" }));
    await waitFor(() => expect(api.reopen).toHaveBeenCalledWith("c1", "a1", 15, "Submitted by full-screen exits during a power cut"));
  });

  it("shows a reviewer the code, every test, the real address, and lets them void a submission", async () => {
    const api = fakeApi();
    renderWith(<CandidateDrawer api={api} client={fakeClient()} contest={live} attemptId="a1" can={canFor("reviewer")} onClose={vi.fn()} />);
    const drawer = await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    expect(within(drawer).getByText("Addresses and browsers (1)")).toBeInTheDocument();
    await userEvent.click(tabs().getByRole("tab", { name: "Submissions" }));
    await userEvent.click(within(drawer).getByRole("button", { name: "Code of submission 9, problem A" }));
    const sub = await screen.findByRole("dialog", { name: "Submission" });
    expect(within(sub).getByLabelText("The code")).toHaveTextContent("int main()");
    expect(within(sub).getByText("(sample)", { exact: false })).toBeInTheDocument();
    await userEvent.click(within(sub).getByRole("button", { name: "Void this submission…" }));
    const dialog = screen.getByRole("dialog", { name: "Void submission #9" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Copied from a pair, decided");
    await userEvent.click(within(dialog).getByRole("button", { name: "Void it" }));
    await waitFor(() => expect(api.voidSubmission).toHaveBeenCalledWith("c1", "s-2", "Copied from a pair, decided"));
  });

  it("lists a reviewer the cases about this candidate", async () => {
    renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient()} contest={live} attemptId="a1" can={canFor("reviewer")} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    await userEvent.click(tabs().getByRole("tab", { name: "Integrity" }));
    expect(await screen.findByText(/No face seen for 6 minutes in all/)).toBeInTheDocument();
  });

  it("leaves the identity decision to who decides cases: never an invigilator, and with two-step sign-in", async () => {
    const decides = async (role: Parameters<typeof canFor>[0], options: Parameters<typeof canFor>[1] = {}) => {
      const view = renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient({ proctoring: async () => proctoringView() })} contest={live} attemptId="a1" can={canFor(role, options)} onClose={vi.fn()} />);
      const drawer = await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
      await userEvent.click(tabs().getByRole("tab", { name: "Identity" }));
      await within(drawer).findByRole("img", { name: "Photo ID held by ravi_k" });
      const form = within(drawer).queryByRole("form", { name: "Decide on the identity photos" });
      const note = drawer.querySelector(".ct-identity-who")?.textContent ?? null;
      view.unmount();
      return { form: form !== null, note };
    };
    expect(await decides("owner")).toEqual({ form: true, note: null });
    expect(await decides("owner", { oneStep: true })).toEqual({ form: false, note: "Recording whether the photos match: Needs two-step sign-in." });
    expect(await decides("invigilator")).toEqual({ form: false, note: "Recording whether the photos match: Needs: Reviewer or Owner. Anyone who can open this may look." });
    // On a contest's attempt the route asks integrity:decide (with two-step sign-in), as a case's decision does.
    expect(await decides("reviewer")).toEqual({ form: true, note: null });
    expect(await decides("reviewer", { oneStep: true })).toEqual({ form: false, note: "Recording whether the photos match: Needs two-step sign-in." });
  });

  it("asks for the candidate's report, behind two-step sign-in", async () => {
    renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient()} contest={live} attemptId="a1" can={canFor("reviewer", { oneStep: true })} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    await userEvent.click(tabs().getByRole("tab", { name: "Actions" }));
    expect(screen.getByRole("button", { name: /Report PDF\. Needs two-step sign-in/ })).toBeDisabled();
  });

  it("has nothing axe calls serious", async () => {
    const { baseElement } = renderWith(<CandidateDrawer api={fakeApi()} client={fakeClient()} contest={live} attemptId="a1" can={canFor("reviewer")} onClose={vi.fn()} />);
    await screen.findByRole("dialog", { name: "Candidate: ravi_k" });
    expect(await violations(baseElement)).toEqual([]);
  });
});
