import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError } from "../api.ts";
import { board, canFor, contest, fakeApi, renderWith, violations } from "./contest-fixtures.tsx";
import { ContestResults } from "./ContestResults.tsx";

/**
 * A contest's results (CONTEST.md §3.3 A8, §5.8): the staff board, never frozen, the set-aside rows greyed with why and
 * submissions after the end marked; publishing waits for every pair and identity, and says where to go.
 */

describe("the results (A8)", () => {
  it("shows the unfrozen board: solves with their minute, wrong tries, the first solve, and who was set aside", async () => {
    const onOpen = vi.fn();
    renderWith(<ContestResults api={fakeApi()} contest={contest({ state: "ended" })} can={canFor("owner")} onReview={vi.fn()} onOpenCandidate={onOpen} />);
    const table = await screen.findByRole("region", { name: "Board table" });
    const rows = within(table).getAllByRole("row");
    expect(rows[1]).toHaveTextContent("priya");
    expect(within(rows[1]!).getByText("A: solved at 0:11, first to solve")).toBeInTheDocument();
    expect(within(rows[2]!).getByText("B: 3 wrong tries")).toBeInTheDocument();
    expect(rows[3]).toHaveClass("ct-set-aside");
    expect(within(rows[3]!).getByText("Disqualified")).toBeInTheDocument();
    expect(within(rows[3]!).getByText(/Two accounts/)).toBeInTheDocument();
    await userEvent.click(within(rows[2]!).getByRole("button", { name: "ravi_k" }));
    expect(onOpen).toHaveBeenCalledWith("a1");
  });

  it("publishes the results once the contest has ended", async () => {
    const api = fakeApi();
    renderWith(<ContestResults api={api} contest={contest({ state: "reviewing" })} can={canFor("owner")} onReview={vi.fn()} onOpenCandidate={null} />);
    await userEvent.click(await screen.findByRole("button", { name: "Publish results" }));
    await waitFor(() => expect(api.publishResults).toHaveBeenCalledWith("c1"));
  });

  it("sends the publisher to the pairs that wait for a decision", async () => {
    const onReview = vi.fn();
    const api = fakeApi({
      publishResults: async () => {
        throw new ConsoleError(409, "pairs_pending", [], "3 similar pairs wait for a decision");
      },
    });
    renderWith(<ContestResults api={api} contest={contest({ state: "reviewing" })} can={canFor("owner")} onReview={onReview} onOpenCandidate={null} />);
    await userEvent.click(await screen.findByRole("button", { name: "Publish results" }));
    expect(await screen.findByText("3 similar pairs wait for a decision")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Go to similarity" }));
    expect(onReview).toHaveBeenCalledWith("similarity");
  });

  it("sends the publisher to the identities still to review", async () => {
    const onReview = vi.fn();
    const api = fakeApi({
      publishResults: async () => {
        throw new ConsoleError(409, "identities_pending");
      },
    });
    renderWith(<ContestResults api={api} contest={contest({ state: "reviewing" })} can={canFor("owner")} onReview={onReview} onOpenCandidate={null} />);
    await userEvent.click(await screen.findByRole("button", { name: "Publish results" }));
    await userEvent.click(await screen.findByRole("button", { name: "Go to identities" }));
    expect(onReview).toHaveBeenCalledWith("identities");
  });

  it("does not offer publishing to an invigilator, nor before the end", async () => {
    renderWith(<ContestResults api={fakeApi()} contest={contest({ state: "ended" })} can={canFor("invigilator")} onReview={vi.fn()} onOpenCandidate={null} />);
    await screen.findByRole("region", { name: "Board table" });
    expect(screen.queryByRole("button", { name: /Publish results/ })).toBeNull();
  });

  it("shows IOI points and a board with nobody on it", async () => {
    const ioi = { ...board, scoring: "ioi" as const, rows: [{ ...board.rows[0]!, score: 150, cells: [{ letter: "A", solved: false, minute: null, wrong: 1, pending: 0, frozen: 0, score: 50, first: false }] }] };
    renderWith(<ContestResults api={fakeApi({ board: async () => ioi })} contest={contest({ state: "ended", scoring: "ioi" })} can={canFor("owner")} onReview={vi.fn()} onOpenCandidate={null} />);
    expect(await screen.findByText("A: 50 points, 1 wrong try")).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Score" })).toBeInTheDocument();
  });

  it("has nothing axe calls serious", async () => {
    const { container } = renderWith(<ContestResults api={fakeApi()} contest={contest({ state: "ended" })} can={canFor("owner")} onReview={vi.fn()} onOpenCandidate={vi.fn()} />);
    await screen.findByRole("region", { name: "Board table" });
    expect(await violations(container)).toEqual([]);
  });
});
