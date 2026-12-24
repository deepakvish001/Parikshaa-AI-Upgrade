import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { ContestLearnView, StaffContest } from "../learn-contests-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { ContestRating } from "./ContestRating.tsx";
import type { PracticeCan } from "./Practice.tsx";

/** "Rating and practice" (TP6, lane F): release, take again, rate, take back and the settings, against a stub of the calls. */

const CUP: StaffContest = {
  kind: "proctored",
  id: "cup",
  slug: "cup",
  title: "December Cup",
  startsAt: "2026-12-20T10:00:00.000Z",
  endsAt: "2026-12-20T12:00:00.000Z",
  state: "published",
  rated: true,
  releasedAt: null,
  releasedBy: null,
  runsOpen: true,
  ratedAt: "2026-12-22T10:00:00.000Z",
  ratedField: 2,
  ratingHeld: false,
  problems: { total: 2, inBank: 2, shown: 0, withEditorial: 1, noEditorial: ["The queue"] },
};
const VIEW: ContestLearnView = {
  settings: { title: "Contests", lede: "Real rounds.", autoRate: true, minField: 2, rankCoins: [100, 50], version: 3, updatedBy: "Ravi", updatedAt: "2026-12-22T10:00:00.000Z" },
  features: { rating: true, runs: false, oneList: false },
  spread: [{ from: 1400, learners: 1 }, { from: 1500, learners: 3 }],
  contests: [CUP, { ...CUP, id: "early", title: "Early Cup", ratedAt: null, ratedField: null, ratingHeld: true, releasedAt: "2026-12-01T00:00:00.000Z", releasedBy: "Ravi", problems: { ...CUP.problems, shown: 2, noEditorial: [] } }],
};

type Answer = unknown | ((body: unknown) => unknown);
function show(answers: Record<string, Answer> = {}, publish: Allowed = "yes") {
  const all: Record<string, Answer> = { "GET /practice-admin/contest-learn": VIEW, ...answers };
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    const answer = all[`${init.method ?? "GET"} ${path}`];
    if (answer === undefined) throw new ConsoleError(404, "not_found", [], `No answer for ${path}`);
    return typeof answer === "function" ? (answer as (body: unknown) => unknown)(init.body === undefined ? undefined : JSON.parse(init.body as string)) : answer;
  });
  const can = { content: { read: true, edit: "yes", publish } } as unknown as PracticeCan;
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ContestRating client={{ request } as unknown as ConsoleClient} can={can} />
    </QueryClientProvider>,
  );
  const sent = (method: string) => request.mock.calls.filter(([, init]) => (init?.method ?? "GET") === method).map(([path, init]) => [path, init?.body === undefined ? undefined : (JSON.parse(init.body as string) as unknown)]);
  return { view, sent };
}
const violations = async (el: Element) => (await axe.run(el, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } })).violations.map((v) => v.id);

describe("Rating and practice", () => {
  it("releases a past contest only after saying what it does, and says what is missing", async () => {
    const { view, sent } = show({ "POST /practice-admin/contest-learn/proctored/cup/release": { shown: 2, problems: 2 } });
    const row = (await screen.findByText("December Cup")).closest("li")!;
    expect(within(row).getByText(/0 of 2 problems open/)).toBeInTheDocument();
    expect(within(row).getByText("No editorial written: The queue.")).toBeInTheDocument();
    expect(screen.getByText("Practise a past contest is off.")).toBeInTheDocument();
    expect(await violations(view.container)).toEqual([]);
    // One released already has nothing left to release.
    expect(within(screen.getByText("Early Cup").closest("li")!).queryByRole("button", { name: /Release/ })).toBeNull();
    await userEvent.click(within(row).getByRole("button", { name: "Release problems and editorials" }));
    expect(sent("POST")).toEqual([]);
    expect(within(row).getByText(/They cannot be used in a rated contest afterwards/)).toBeInTheDocument();
    await userEvent.click(within(row).getByRole("button", { name: "Yes, release problems and editorials" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("December Cup: 2 problems open in practice."));
    expect(sent("POST")).toEqual([["/practice-admin/contest-learn/proctored/cup/release", undefined]]);
  });

  it("says why a release was refused, and closes taking a contest again", async () => {
    const { sent } = show({
      "POST /practice-admin/contest-learn/proctored/cup/release": () => {
        throw new ConsoleError(409, "in_other_contest", [], "Another contest still to come has one of these problems: Finals");
      },
      "PUT /practice-admin/contest-learn/proctored/cup/runs": null,
    });
    const row = (await screen.findByText("December Cup")).closest("li")!;
    await userEvent.click(within(row).getByRole("button", { name: "Release problems and editorials" }));
    await userEvent.click(within(row).getByRole("button", { name: /^Yes/ }));
    expect(await within(row).findByRole("alert")).toHaveTextContent("Finals");
    await userEvent.click(within(row).getByRole("button", { name: "Stop learners taking it again" }));
    await waitFor(() => expect(sent("PUT")).toEqual([["/practice-admin/contest-learn/proctored/cup/runs", { open: false }]]));
  });

  it("shows the spread and a contest's changes, takes the latest rating back, and rates a held one", async () => {
    const { view, sent } = show({
      "GET /practice-admin/contest-ratings/cup": { changes: [{ name: "Asha", rank: 1, before: 1500, after: 1532 }, { name: "Bala", rank: 2, before: 1500, after: 1468 }] },
      "POST /practice-admin/contest-ratings/cup/undo": { learners: 2 },
      "POST /practice-admin/contest-ratings/early/rate": { field: 0 },
    });
    await userEvent.click(await screen.findByRole("tab", { name: "Rating" }));
    expect(await screen.findByText("1500 to 1599")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "See changes" }));
    expect(await screen.findByRole("row", { name: "1 Asha 1500 1532 +32" })).toBeInTheDocument();
    expect(screen.getByRole("row", { name: "2 Bala 1500 1468 -32" })).toBeInTheDocument();
    expect(await violations(view.container)).toEqual([]);
    expect(screen.getAllByRole("button", { name: "Take the rating back" })).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Take the rating back" }));
    await userEvent.click(screen.getByRole("button", { name: "Yes, take the rating back" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("2 ratings taken back"));
    await userEvent.click(within(screen.getByText("Early Cup").closest("li")!).getByRole("button", { name: "Rate it now" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("too few took part"));
    expect(sent("POST").map(([path]) => path)).toEqual(["/practice-admin/contest-ratings/cup/undo", "/practice-admin/contest-ratings/early/rate"]);
  });

  it("checks the settings before saving them with the version it read", async () => {
    const { view, sent } = show({ "PUT /practice-admin/contest-learn/settings": VIEW.settings });
    await userEvent.click(await screen.findByRole("tab", { name: "Words and coins" }));
    const coins = await screen.findByLabelText("Coins for the first places of a rated proctored contest");
    expect(coins).toHaveValue("100, 50");
    expect(await violations(view.container)).toEqual([]);
    await userEvent.clear(coins);
    await userEvent.type(coins, "20, 60");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("A lower place never gets more coins");
    await userEvent.clear(coins);
    await userEvent.type(coins, "60, 20");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(sent("PUT")).toEqual([["/practice-admin/contest-learn/settings", { title: "Contests", lede: "Real rounds.", autoRate: true, minField: 2, rankCoins: [60, 20], version: 3 }]]));
  });

  it("shows a reader everything and lets them change nothing; an empty and a failed page say so", async () => {
    const { view } = show({}, "no");
    const release = await screen.findByRole("button", { name: /Release problems and editorials/ });
    expect(release).toBeDisabled();
    view.unmount();
    const empty = show({ "GET /practice-admin/contest-learn": { ...VIEW, spread: [], contests: [] } });
    expect(await screen.findByText(/No contest has ended yet/)).toBeInTheDocument();
    empty.view.unmount();
    show({
      "GET /practice-admin/contest-learn": () => {
        throw new ConsoleError(500, "internal");
      },
    });
    expect(await screen.findByRole("alert")).toHaveTextContent("That did not work");
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});
