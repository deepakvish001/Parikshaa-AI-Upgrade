import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { StaffBoard } from "../contest-api.ts";
import { board, canFor, caseSummary, contest, fakeApi, fakeClient, integrityCase, pair, renderWith, submission, violations } from "./contest-fixtures.tsx";
import { RULES } from "./ContestKit.tsx";
import { boardTop, ContestReview, sharedLines } from "./ContestReview.tsx";

/**
 * Reviewing a contest (CONTEST.md §3.3 A7, §5.10, §5.11, §12.1): pairs side by side with the shared lines marked and a
 * decision with a reason; a case decided, countersigned by another person (or labelled single review), and appealed to
 * a third; the identities to review before results; and how many people a case takes. A viewer reads; never decides.
 */

const ended = contest({ state: "reviewing" });

function review(role: Parameters<typeof canFor>[0], api = fakeApi(), tab: "similarity" | "integrity" | "identities" | "appeals" = "integrity", options: Parameters<typeof canFor>[1] = {}) {
  const onTab = vi.fn();
  const view = renderWith(<ContestReview rules={RULES} api={api} client={fakeClient()} contest={ended} can={canFor(role, options)} tab={tab} onTab={onTab} onOpenCandidate={vi.fn()} />);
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

  it("has nothing axe calls serious in a case", async () => {
    const { view } = review("reviewer");
    await userEvent.click(await screen.findByRole("button", { name: /^Open the case about ravi_k/ }));
    await screen.findByRole("dialog", { name: "Integrity case" });
    expect(await violations(view.baseElement)).toEqual([]);
  });
});

describe("identities and reviewers", () => {
  it("lists the top of the board and anyone with a high case, with each identity's state", async () => {
    review("reviewer", fakeApi(), "identities");
    const table = await screen.findByRole("region", { name: "Identities table" });
    const rows = within(table).getAllByRole("row");
    expect(rows).toHaveLength(3);
    expect(rows[1]).toHaveTextContent("priya");
    expect(rows[2]).toHaveTextContent("Top 100, High case");
    expect(await within(rows[2]!).findByText("To review")).toBeInTheDocument();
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
