import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { StaffBoard } from "../contest-api.ts";
import { board, candidate, canFor, caseSummary, contest, fakeApi, fakeClient, integrityCase, pair, proctoringView, renderWith, submission, violations } from "./contest-fixtures.tsx";
import { RULES } from "./ContestKit.tsx";
import { boardTop, ContestReview, identityStatus, pairOf, sharedLines } from "./ContestReview.tsx";

/**
 * Reviewing a contest (CONTEST.md §3.3 A7, §5.10, §5.11, §12.1): pairs side by side with the shared lines marked and a
 * decision with a reason; a case decided, countersigned by another person (or labelled single review), and appealed to
 * a third; the identities to review before results; and how many people a case takes. A viewer reads; never decides.
 */

const ended = contest({ state: "reviewing" });

function review(
  role: Parameters<typeof canFor>[0],
  api = fakeApi(),
  tab: "similarity" | "integrity" | "identities" | "appeals" = "integrity",
  options: Parameters<typeof canFor>[1] = {},
  client = fakeClient(),
) {
  const onTab = vi.fn();
  const view = renderWith(<ContestReview rules={RULES} api={api} client={client} contest={ended} can={canFor(role, options)} tab={tab} onTab={onTab} onOpenCandidate={vi.fn()} />);
  return { api, onTab, view };
}

describe("shared lines", () => {
  it("marks the lines that share a run of code, names and numbers aside", () => {
    const a = "int main() {\n  int total = 0;\n  for (int i = 0; i < n; i++) total += a[i];\n  return total;\n}";
    const b = "// mine\nint main() {\n  int sum = 0;\n  for (int k = 0; k < m; k++) sum += b[k];\n  return sum;\n}";
    const [inA, inB] = sharedLines(a, b);
    expect(inA.has(2)).toBe(true);
    expect(inB.has(3)).toBe(true);
    expect(inB.has(0)).toBe(false);
    const [none] = sharedLines("print(1)", "x = [i for i in range(10)]");
    expect(none.size).toBe(0);
  });
});

describe("similarity", () => {
  it("lists the pairs and compares one side by side, then clears it with a reason", async () => {
    const api = fakeApi({ submission: async (_c: never, id: never) => ({ ...submission, id, source: id === "s-5" ? submission.source.replace("i * 2", "j * 2") : submission.source }) });
    review("reviewer", api, "similarity");
    await userEvent.click(await screen.findByRole("button", { name: "Compare ravi_k and priya, problem A" }));
    const drawer = await screen.findByRole("dialog", { name: "Compare: ravi_k and priya, problem A" });
    expect(await within(drawer).findByRole("list", { name: /^A: ravi_k/ })).toBeInTheDocument();
    expect(within(drawer).getAllByText((_, el) => el?.tagName === "MARK").length).toBeGreaterThan(0);
    await userEvent.click(within(drawer).getByRole("button", { name: "Clear" }));
    const dialog = screen.getByRole("dialog", { name: "Cleared: ravi_k and priya, problem A" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "The same fast-IO template, nothing more");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cleared" }));
    await waitFor(() => expect(api.decidePair).toHaveBeenCalledWith("c1", "A", "s-2", "s-5", "cleared", "The same fast-IO template, nothing more"));
  });

  it("lets a viewer look but not decide", async () => {
    review("viewer", fakeApi(), "similarity");
    await userEvent.click(await screen.findByRole("button", { name: /^Compare ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: /^Compare:/ });
    expect(within(drawer).queryByRole("group", { name: "Decide the pair" })).toBeNull();
    expect(within(drawer).getByText("Deciding a pair is for a Reviewer or Owner.")).toBeInTheDocument();
  });

  it("shows the pairs table to axe without anything serious", async () => {
    const { view } = review("reviewer", fakeApi(), "similarity");
    await screen.findByRole("region", { name: "Pairs table" });
    expect(await violations(view.container)).toEqual([]);
    expect(pair.similarity).toBeGreaterThan(0.7);
  });
});

describe("integrity cases", () => {
  it("confirms an open case with a reason the learner can read (20 characters at least)", async () => {
    const api = fakeApi();
    review("reviewer", api);
    await userEvent.click(await screen.findByRole("button", { name: "Open the case about ravi_k: No face" }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    await userEvent.click(within(drawer).getByRole("button", { name: "Confirm…" }));
    const dialog = screen.getByRole("dialog", { name: "Confirm the case" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Away twice");
    expect(within(dialog).getByRole("button", { name: "Confirm" })).toBeDisabled();
    await userEvent.type(within(dialog).getByLabelText("Reason"), " for three minutes, photos 10:42 and 10:51");
    await userEvent.click(within(dialog).getByRole("button", { name: "Confirm" }));
    await waitFor(() => expect(api.decide).toHaveBeenCalledWith("c1", "k1", "confirm", "Away twice for three minutes, photos 10:42 and 10:51"));
  });

  it("leaves the countersign to another person when a case takes three", async () => {
    const api = fakeApi({ case: async () => integrityCase({ state: "confirmed", decidedBy: "u-reviewer", decidedAt: "2027-01-11T10:00:00.000Z", decisionReason: "Seen in photos" }) });
    review("reviewer", api);
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    expect(within(drawer).getByRole("button", { name: /^Agree\. Another reviewer countersigns/ })).toBeDisabled();
  });

  it("lets another reviewer disagree, which sends the case back open", async () => {
    const api = fakeApi({ case: async () => integrityCase({ state: "confirmed", decidedBy: "u-someone", decidedAt: "2027-01-11T10:00:00.000Z" }) });
    review("reviewer", api);
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    await userEvent.click(within(drawer).getByRole("button", { name: "Disagree" }));
    const dialog = screen.getByRole("dialog", { name: "Disagree with the decision" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "The second face is a poster");
    await userEvent.click(within(dialog).getByRole("button", { name: "Disagree" }));
    await waitFor(() => expect(api.countersign).toHaveBeenCalledWith("c1", "k1", false, "The second face is a poster"));
  });

  it("labels a single review, and waits a day before its appeal is heard", async () => {
    const api = fakeApi({
      reviewers: async () => ({ minReviewers: 1, eligible: 1 }),
      case: async () =>
        integrityCase({
          state: "appealed",
          minReviewers: 1,
          singleReview: true,
          decidedBy: "u-owner",
          countersignedBy: "u-owner",
          decidedAt: "2027-01-11T10:00:00.000Z",
          countersignedAt: "2027-01-11T10:05:00.000Z",
          notifiedAt: "2027-01-11T10:06:00.000Z",
          appeal: { id: "ap1", body: "I was reading aloud.", filedAt: new Date().toISOString(), late: false, decidedAt: null, decidedBy: null, outcome: null, reason: null },
        }),
    });
    review("owner", api, "appeals");
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    expect(within(drawer).getByText("Single review")).toBeInTheDocument();
    expect(within(drawer).getByText("I was reading aloud.")).toBeInTheDocument();
    expect(within(drawer).getByRole("button", { name: /^Uphold…\. With a single reviewer/ })).toBeDisabled();
  });

  it("keeps deciding behind two-step sign-in", async () => {
    review("reviewer", fakeApi(), "integrity", { oneStep: true });
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    expect(within(drawer).getByRole("button", { name: /^Confirm…\. Needs two-step sign-in/ })).toBeDisabled();
  });

  it("says when the learner's notice did not go", async () => {
    review("reviewer", fakeApi({ cases: async () => [{ ...caseSummary, state: "confirmed", countersignedAt: "2027-01-11T10:00:00.000Z", notifyTries: 3 }] }));
    expect(await screen.findByText("Notice not delivered")).toBeInTheDocument();
  });

  it("shows each piece of evidence as itself: the event in words, photos around it, where it was taken", async () => {
    const api = fakeApi({
      case: async () =>
        integrityCase({
          evidence: [
            { type: "event", id: "e1", at: "2027-01-10T04:59:00.000Z" },
            { type: "event", id: "e2", at: "2027-01-10T04:55:00.000Z" },
            { type: "media", id: "m1", at: "2027-01-10T05:00:00.000Z" },
          ],
        }),
      candidate: async () =>
        candidate({
          events: [
            { id: "e1", kind: "tab_hidden", at: "2027-01-10T04:59:00.000Z", source: "page", detail: { awayMs: 4000 } },
            { id: "e2", kind: "no_face", at: "2027-01-10T04:55:00.000Z", source: "page", detail: null },
          ],
        }),
    });
    review("reviewer", api);
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    const evidence = within(drawer).getByRole("list", { name: "Evidence" });
    expect(await within(evidence).findByText("Left the tab")).toBeInTheDocument();
    expect(within(evidence).getByText(/awayMs 4000/)).toBeInTheDocument();
    // The webcam and screen photos a minute after it, with the event; the webcam photo is not listed twice.
    const near = within(evidence).getByRole("group", { name: /^Photos within two minutes of 10:29:00/ });
    expect(within(near).getByRole("img", { name: /^Webcam photo at 10:30:00/ })).toBeInTheDocument();
    expect(within(near).getByRole("img", { name: /^Screen photo at 10:30:00/ })).toBeInTheDocument();
    expect(within(evidence).getAllByRole("img", { name: /^Webcam photo at 10:30:00/ })).toHaveLength(1);
    expect(within(evidence).getByText("No face seen")).toBeInTheDocument();
    expect(within(evidence).getByText("No webcam, screen or phone photo within two minutes.")).toBeInTheDocument();
    expect(within(drawer).getByText("203.0.113.7")).toBeInTheDocument();
    expect(api.candidate).toHaveBeenCalledTimes(1);
  });

  it("opens a case's similar pair side by side, and names its submissions", async () => {
    const api = fakeApi({
      case: async () =>
        integrityCase({
          kind: "similarity",
          origin: "similarity",
          evidence: [
            { type: "pair", id: "A:s-2:s-5", at: "2027-01-10T07:00:00.000Z" },
            { type: "submission", id: "s-2", at: "2027-01-10T04:52:00.000Z" },
          ],
        }),
    });
    review("reviewer", api);
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    const drawer = await screen.findByRole("dialog", { name: "Integrity case" });
    expect(await within(drawer).findByText("Submission #9, problem A, Accepted")).toBeInTheDocument();
    await userEvent.click(await within(drawer).findByRole("button", { name: "Compare side by side: ravi_k and priya, problem A (86% alike)" }));
    expect(api.similarity).toHaveBeenCalledWith("c1", { letter: "A" });
    expect(await screen.findByRole("dialog", { name: "Compare: ravi_k and priya, problem A" })).toBeInTheDocument();
  });

  it("reads a pair's evidence id", () => {
    expect(pairOf("A:s-2:s-5")).toEqual({ letter: "A", a: "s-2", b: "s-5" });
    expect(pairOf("A:s-2")).toBeNull();
  });

  it("has nothing axe calls serious in a case", async () => {
    const { view } = review("reviewer");
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    await screen.findByRole("dialog", { name: "Integrity case" });
    expect(await violations(view.baseElement)).toEqual([]);
  });
});

describe("identities and reviewers", () => {
  it("lists the top of the board and anyone with a high case, each identity's state from its proctoring record", async () => {
    const api = fakeApi();
    const client = fakeClient({ proctoring: async (id: never) => (id === "a2" ? proctoringView({ outcome: "verified", reason: "Face and college ID match" }) : proctoringView()) });
    review("reviewer", api, "identities", {}, client);
    const table = await screen.findByRole("region", { name: "Identities table" });
    const rows = within(table).getAllByRole("row");
    expect(rows).toHaveLength(3);
    expect(rows[1]).toHaveTextContent("priya");
    expect(rows[1]).toHaveTextContent("Account: Priya N");
    expect(rows[2]).toHaveTextContent("Top 100, High case");
    expect(await within(rows[1]!).findByText("Confirmed")).toBeInTheDocument();
    expect(await within(rows[2]!).findByText("To review")).toBeInTheDocument();
    // A row's state is the light proctoring record, never the candidate's whole record of events and photos.
    expect(api.candidate).not.toHaveBeenCalled();
  });

  it("names each state a row can be in", () => {
    expect(identityStatus(proctoringView())).toBe("to_review");
    expect(identityStatus(proctoringView({ outcome: "rejected", reason: "Another face" }))).toBe("rejected");
    expect(identityStatus(proctoringView(null, false))).toBe("not_asked");
    const asked = proctoringView();
    expect(identityStatus({ ...asked, identity: { ...asked.identity, id: null } })).toBe("not_taken");
  });

  it("lets a reviewer record the decision, and tells an invigilator who records it, in place of a form that would be refused", async () => {
    const opened = async (role: "reviewer" | "invigilator") => {
      const { view } = review(role, fakeApi(), "identities", {}, fakeClient({ proctoring: async () => proctoringView() }));
      const section = await screen.findByRole("region", { name: "Identities to review" });
      const note = section.querySelector(".ct-identity-who")?.textContent ?? null;
      await userEvent.click(within(section).getByRole("button", { name: "Review the identity of ravi_k" }));
      const drawer = await screen.findByRole("dialog", { name: "Identity of ravi_k" });
      await within(drawer).findByRole("img", { name: "Photo ID held by ravi_k" });
      expect(within(drawer).getByText("Ravi Kumar")).toBeInTheDocument();
      const form = within(drawer).queryByRole("form", { name: "Decide on the identity photos" }) !== null;
      view.unmount();
      return { note, form };
    };
    expect(await opened("reviewer")).toEqual({ note: null, form: true });
    expect(await opened("invigilator")).toEqual({ note: "Recording whether the photos match: Needs: Reviewer or Owner. Anyone who can open this may look.", form: false });
  });

  it("lets an owner record it, and reads the account's name of a high case below the board's top", async () => {
    const api = fakeApi({ board: async () => ({ ...board, rows: board.rows.filter((r) => r.attemptId !== "a1") }) });
    review("owner", api, "identities", {}, fakeClient({ proctoring: async () => proctoringView() }));
    await userEvent.click(await screen.findByRole("button", { name: "Review the identity of ravi_k" }));
    const drawer = await screen.findByRole("dialog", { name: "Identity of ravi_k" });
    expect(await within(drawer).findByText("Ravi Kumar")).toBeInTheDocument();
    expect(api.candidate).toHaveBeenCalledTimes(1);
    expect(within(drawer).getByRole("form", { name: "Decide on the identity photos" })).toBeInTheDocument();
  });

  it("reads the board page by page down past the top to review, ties at its last rank included", async () => {
    const row = board.rows[0]!;
    // Two pages of 100: ranks 1-100 (two at 100), then 100 again and 102 on.
    const page = (n: number): StaffBoard => ({
      ...board,
      total: 250,
      page: n,
      rows: Array.from({ length: 100 }, (_, i) => {
        const at = (n - 1) * 100 + i + 1;
        return { ...row, attemptId: `a${at}`, rank: at === 101 ? 100 : at };
      }),
    });
    const api = fakeApi({ board: async (_c: never, n: never) => page(n) });
    const rows = await boardTop(api, "c1", 100);
    expect(api.board).toHaveBeenCalledTimes(2);
    expect(rows.filter((r) => r.rank !== null && r.rank <= 100).map((r) => r.attemptId)).toContain("a101");
    expect(await boardTop(fakeApi(), "c1", 100)).toHaveLength(board.rows.length);
  });

  it("lets an owner set how many people a case takes; a reviewer only reads it", async () => {
    const api = fakeApi();
    review("owner", api);
    await userEvent.selectOptions(await screen.findByLabelText("People a case takes"), "1");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(api.setReviewers).toHaveBeenCalledWith(1));
  });

  it("keeps the setting behind two-step sign-in, as the server does", async () => {
    review("owner", fakeApi(), "integrity", { oneStep: true });
    await screen.findByLabelText("People a case takes");
    expect(screen.getByRole("button", { name: /^Save\. Needs two-step sign-in/ })).toBeDisabled();
  });

  it("shows a reviewer how many a case takes, without the setting", async () => {
    review("reviewer");
    expect(await screen.findByRole("region", { name: "Who decides a case" })).toHaveTextContent("3 different people");
    expect(screen.queryByLabelText("People a case takes")).toBeNull();
  });
});
