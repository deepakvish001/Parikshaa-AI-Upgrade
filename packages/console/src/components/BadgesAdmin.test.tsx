import type { ComponentType } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { LearnerEngagement as Engagement, Order, OrderDetail, RewardItem, StaffBadge, StaffMilestone, WhatsNewRow } from "../learn-badges-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { BadgesAdmin, LearnerEngagement } from "./BadgesAdmin.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import type { PracticeCan } from "./Practice.tsx";
import { RewardsAdmin } from "./RewardsAdmin.tsx";
import { phaseOf, WhatsNewAdmin } from "./WhatsNewAdmin.tsx";

/** TP2 lane A's console pages (TP2-PLAN §12) against a stub of the client: badges, rules, one learner, orders, milestones, items, "What's new". */
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const badge = (id: string, over: Partial<StaffBadge> = {}): StaffBadge => ({ id, builtin: true, position: 0, category: "solving", rule: { type: "solved", count: 15 }, title: id, line: "A line", translations: { "hi-Latn": { title: "Ek", line: "Do" } }, art: "stack", tone: "tick", enabled: true, version: 3, holders: 2, ...over });
const RULES = { lesson: true, revision: true, quizRight: 5, lateDayOff: true, minAccountDays: 14, addressKeepDays: 30, rewardsNote: "" };
const milestone = (id: string, over: Partial<StaffMilestone> = {}): StaffMilestone => ({ id, builtin: true, days: 21, title: "21 days", line: "", translations: {}, coins: 100, daysOff: 1, badgeId: null, itemId: null, claimDays: null, enabled: true, version: 1, reached: 0, ...over });
const item: RewardItem = { id: "i-1", title: "Notebook", description: "", kind: "physical", plusDays: 0, couponPercent: 0, stock: 5, translations: {}, version: 1, milestoneOnly: true };
const order = (over: Partial<Order> = {}): Order => ({ id: "o-1", learnerId: "l-1", title: "Notebook", kind: "physical", priceCoins: 0, source: "milestone", state: "checking", hasAddress: false, note: "", courier: null, tracking: null, createdAt: "2026-10-08T05:00:00.000Z", approvedBy: null, closedAt: null, closedBy: null, ...over });
const detail = (o: Order): OrderDetail => ({ order: o, learner: { name: "Asha", joinedAt: "2026-08-01T00:00:00.000Z", verified: true }, streak: { current: 21, longest: 21, lastKeptOn: "2026-10-08" }, ways: { solve: 18, lesson: 3 }, otherOrders: [] });
const engagement: Engagement = {
  learner: { id: "l-1", name: "Asha", email: "asha@example.com", joinedAt: "2026-08-01T00:00:00.000Z" },
  streak: { current: 2, longest: 9 },
  today: "2026-10-08",
  days: [
    { day: "2026-10-06", kind: "none", way: null, note: null, setBy: null },
    { day: "2026-10-07", kind: "practice", way: "solve", note: null, setBy: null },
    { day: "2026-10-08", kind: "practice", way: "lesson", note: null, setBy: null },
  ],
  badges: [{ badgeId: "first", title: "First pass", earnedAt: "2026-10-07T05:00:00.000Z", source: "rule", givenBy: null, reason: null, revokedAt: null, revokeReason: null }],
  milestones: [{ milestoneId: "streak-3", title: "3 days", days: 3, reachedOn: "2026-09-08", source: "streak", coinsPaid: 10, daysOffPaid: 0 }],
  orders: [],
};

type Answer = unknown | ((body: unknown) => unknown);
function show(Page: ComponentType<LaneTabProps>, answers: Record<string, Answer>, can: { manage?: boolean; fulfil?: Allowed; write?: boolean } = {}) {
  const calls: { readonly method: string; readonly path: string; readonly body: unknown }[] = [];
  const client = {
    request: async (path: string, init: RequestInit = {}) => {
      const method = init.method ?? "GET";
      const body = typeof init.body === "string" ? (JSON.parse(init.body) as unknown) : undefined;
      calls.push({ method, path, body });
      const answer = answers[`${method} ${path}`];
      if (answer === undefined) throw new ConsoleError(404, "not_found", [], `no answer for ${method} ${path}`);
      if (answer instanceof Error) throw answer;
      return typeof answer === "function" ? (answer as (b: unknown) => unknown)(body) : answer;
    },
  } as unknown as ConsoleClient;
  const allowed: PracticeCan = { manage: can.manage ?? true, write: can.write ?? true, read: true, readLearners: true, bank: true, content: { read: true, edit: "yes", publish: "yes" }, desk: { moderate: "no", fulfil: can.fulfil ?? "yes", support: "no" } };
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <Page client={client} can={allowed} />
    </QueryClientProvider>,
  );
  return { ...view, calls, wrote: () => calls.filter((c) => c.method !== "GET") };
}
const E = "/practice-admin/engagement";
const BADGES = { [`GET ${E}/badges`]: { badges: [badge("first", { title: "First pass", rule: { type: "solved", count: 1 }, holders: 1 }), badge("many", { title: "Fifteen down", translations: {} }), badge("off", { title: "Old one", enabled: false })], rules: RULES, rulesVersion: 4 } };

describe("badges", () => {
  it("lists each group with how it is earned and who has it, and orders by button", async () => {
    const { container, wrote } = show(BadgesAdmin, { ...BADGES, [`PUT ${E}/badge-order`]: {} });
    const group = await screen.findByRole("region", { name: "Problem solving" });
    expect(group).toHaveTextContent("1 problem solved · 1 learner has it");
    expect(group).toHaveTextContent("Hinglish missing");
    expect(within(group).getByRole("button", { name: "Move First pass up" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(group).getByRole("button", { name: "Move First pass down" }));
    expect(await screen.findByText("Order saved.")).toBeInTheDocument();
    expect(wrote()).toEqual([{ method: "PUT", path: `${E}/badge-order`, body: { category: "solving", ids: ["many", "first", "off"] } }]);
  });

  it("adds one with a rule as a form, and shows what the server refuses in words", async () => {
    let tries = 0;
    const { container, wrote } = show(BadgesAdmin, {
      ...BADGES,
      [`POST ${E}/badges`]: (body: unknown) => {
        tries += 1;
        if (tries === 1) throw new ConsoleError(422, "invalid", [], "line: 1 to 200 characters; rule.days: a whole number from 1 to 3650");
        return body;
      },
    });
    await userEvent.click(await screen.findByRole("button", { name: "Add a badge" }));
    const form = screen.getByRole("form", { name: "Add a badge" });
    await userEvent.type(within(form).getByLabelText("Title"), "Two weeks ");
    await userEvent.selectOptions(within(form).getByLabelText("Earned by"), "Days in one streak");
    await userEvent.selectOptions(within(form).getByLabelText("Group"), "Consistency");
    await userEvent.click(within(form).getByRole("radio", { name: "flame" }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Save badge" }));
    expect((await within(form).findByRole("alert")).textContent).toBe("1 to 200 charactersA whole number from 1 to 3650");
    await userEvent.type(within(form).getByLabelText("Line"), "Fourteen days");
    await userEvent.clear(within(form).getByLabelText("Days"));
    await userEvent.type(within(form).getByLabelText("Days"), "14");
    await userEvent.click(within(form).getByRole("button", { name: "Save badge" }));
    expect(await screen.findByText("Badge saved.")).toBeInTheDocument();
    expect(wrote()[1]!.body).toEqual({ badge: { category: "consistency", rule: { type: "streak", days: 14 }, title: "Two weeks", line: "Fourteen days", translations: {}, art: "flame", tone: "tick", enabled: true }, version: 0 });
  });

  it("saves the streak's rules with the version read, and says when someone else saved first", async () => {
    const { container, wrote } = show(BadgesAdmin, { ...BADGES, [`PUT ${E}/rules`]: new ConsoleError(409, "stale", [], "x") });
    await userEvent.click(await screen.findByRole("tab", { name: "Streak rules" }));
    await userEvent.click(await screen.findByRole("checkbox", { name: "A lesson finished for the first time" }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Save rules" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone else saved this");
    expect(wrote()[0]!.body).toEqual({ rules: { ...RULES, lesson: false }, version: 4 });
  });

  it("opens one learner from their row in Learners, for the owner alone", async () => {
    const at = `${E}/learners/l-1`;
    const back = vi.fn();
    const Page = (props: LaneTabProps) => <LearnerEngagement {...props} who={engagement.learner} onBack={back} />;
    const { container } = show(Page, { ...BADGES, [`GET ${at}`]: engagement });
    expect(await screen.findByRole("heading", { name: "2 days now, best 9" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "← All learners" }));
    expect(back).toHaveBeenCalled();
  });

  it("finds a learner, corrects a day and takes a badge back, each with a reason", async () => {
    const at = `${E}/learners/l-1`;
    const { container, wrote } = show(BadgesAdmin, { ...BADGES, [`GET ${E}/learners?q=asha`]: { learners: [engagement.learner] }, [`GET ${at}`]: engagement, [`POST ${at}/streak-day`]: {}, [`POST ${at}/badges/first/take-back`]: {}, [`POST ${at}/badges`]: {} });
    await userEvent.click(await screen.findByRole("tab", { name: "One learner" }));
    await userEvent.type(screen.getByRole("searchbox"), "asha{Enter}");
    await userEvent.click(await screen.findByRole("button", { name: "Open Asha, asha@example.com" }));
    expect(await screen.findByRole("heading", { name: "2 days now, best 9" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "8 Oct 2026: finished a lesson" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "6 Oct 2026: nothing" }));
    const form = screen.getByRole("form", { name: "Correct 6 Oct 2026" });
    expect(within(form).getByRole("button", { name: "Correct the day" })).toBeDisabled();
    await userEvent.type(within(form).getByLabelText(/Reason/), "The site was down that evening");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Correct the day" }));
    expect(await screen.findByText(/Done\. The learner sees it/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Take back First pass" }));
    await userEvent.type(screen.getByLabelText(/Reason/), "It was somebody else's code");
    await userEvent.click(screen.getByRole("button", { name: "Take it back" }));
    await waitFor(() => expect(wrote()).toHaveLength(2));
    await userEvent.click(await screen.findByRole("button", { name: "Give a badge" }));
    await userEvent.selectOptions(screen.getByLabelText("Badge"), "Fifteen down");
    await userEvent.type(screen.getByLabelText(/Reason/), "Won the campus round");
    await userEvent.click(screen.getByRole("button", { name: "Give it" }));
    await waitFor(() => expect(wrote()).toHaveLength(3));
    expect(wrote().map((c) => c.body)).toEqual([{ day: "2026-10-06", to: "count", reason: "The site was down that evening" }, { reason: "It was somebody else's code" }, { badgeId: "many", reason: "Won the campus round" }]);
  });

  it("asks for two-step sign-in and reads nothing without it, and can be read again when it failed", async () => {
    const { calls, unmount } = show(BadgesAdmin, BADGES, { fulfil: "two-step" });
    expect(screen.getByRole("button", { name: /Needs two-step sign-in/ })).toBeDisabled();
    expect(calls).toEqual([]);
    unmount();
    show(BadgesAdmin, {});
    expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});

describe("rewards", () => {
  const O = "/practice-admin/orders";
  const queue = (o: Order) => ({ orders: [{ ...o, learnerName: "Asha" }], counts: { check: 1, send: 0 }, next: null });

  it("shows Finance the queue only; a claim is checked and approved without an address in sight", async () => {
    const { container, wrote } = show(RewardsAdmin, { [`GET ${O}?view=check`]: queue(order()), [`GET ${O}/o-1`]: detail(order()), [`POST ${O}/o-1/approve`]: order({ state: "approved" }) }, { manage: false });
    expect(screen.queryByRole("tab")).toBeNull();
    expect(await screen.findByRole("button", { name: "To check (1)", pressed: true })).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: "Open Notebook for Asha" }));
    expect(await screen.findByText("18 a problem solved, 3 a lesson only")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Mark sent" })).toBeNull();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(await screen.findByText("Approved. The learner is asked for an address.")).toBeInTheDocument();
    expect(wrote()).toEqual([{ method: "POST", path: `${O}/o-1/approve`, body: {} }]);
  });

  it("shows an address only when asked, sends with a tracking number, and refuses with a reason", async () => {
    const ready = order({ state: "approved", hasAddress: true });
    const answers = { [`GET ${O}?view=check`]: queue(ready), [`GET ${O}/o-1`]: detail(ready), [`POST ${O}/o-1/address`]: { address: "Asha\n12 Lake Road" }, [`POST ${O}/o-1/sent`]: ready, [`POST ${O}/o-1/refuse`]: new ConsoleError(409, "limit_reached", [], "Someone changed this order since you opened it. Reload to see it") };
    const { wrote } = show(RewardsAdmin, answers);
    await userEvent.click(await screen.findByRole("button", { name: "Open Notebook for Asha" }));
    await screen.findByText("Opening it is recorded.");
    expect(screen.queryByText(/Lake Road/)).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Show address" }));
    expect(await screen.findByText(/Lake Road/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Refuse" }));
    await userEvent.type(screen.getByLabelText(/Reason/), "Kept by a script, by its times");
    await userEvent.click(within(screen.getByRole("form", { name: "Refuse this claim" })).getByRole("button", { name: "Refuse" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone changed this order");
    await userEvent.type(screen.getByLabelText(/Courier/), "India Post");
    await userEvent.click(screen.getByRole("button", { name: "Mark sent" }));
    expect(await screen.findByText(/Marked sent/)).toBeInTheDocument();
    expect(wrote().at(-1)).toEqual({ method: "POST", path: `${O}/o-1/sent`, body: { courier: "India Post", tracking: null } });
  });

  it("lets the owner set milestones, says how many one would reach, and fixes what learners have reached", async () => {
    const { container, wrote } = show(RewardsAdmin, {
      ...BADGES,
      [`GET ${O}?view=check`]: { orders: [], counts: { check: 0, send: 0 }, next: null },
      [`GET ${E}/milestones`]: { milestones: [milestone("streak-21"), milestone("streak-45", { days: 45, title: "45 days", reached: 7 })], items: [item] },
      [`GET ${E}/milestones/estimate?days=7`]: { learners: 12 },
      [`POST ${E}/milestones`]: (body: unknown) => body,
    });
    expect(await screen.findByText(/Nothing to check/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: "Milestones" }));
    expect(await screen.findByText("100 coins, 1 day off · reached by 0")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Edit 45 days" }));
    expect(screen.getByLabelText("Days in one streak")).toBeDisabled();
    expect(screen.getByLabelText(/Item to claim/)).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.click(screen.getByRole("button", { name: "Add a milestone" }));
    await userEvent.type(screen.getByLabelText("Title"), "A week");
    await userEvent.selectOptions(screen.getByLabelText(/Item to claim/), "Notebook");
    await userEvent.type(screen.getByLabelText(/Days to claim it/), "30");
    await userEvent.click(screen.getByRole("checkbox", { name: "On" }));
    expect(await screen.findByText(/About 12 learners have a streak this long now/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Save milestone" }));
    expect(await screen.findByText("Milestone saved.")).toBeInTheDocument();
    expect(wrote()[0]!.body).toEqual({ milestone: { days: 7, title: "A week", line: "", translations: {}, coins: 0, daysOff: 0, badgeId: null, itemId: "i-1", claimDays: 30, enabled: true }, version: 0 });
  });

  it("starts with no items, and adds one with its stock", async () => {
    const { wrote } = show(RewardsAdmin, { [`GET ${O}?view=check`]: { orders: [], counts: { check: 0, send: 0 }, next: null }, [`GET ${E}/milestones`]: { milestones: [], items: [] }, [`POST ${E}/items`]: item });
    await userEvent.click(await screen.findByRole("tab", { name: "Items" }));
    expect(await screen.findByText("No items yet. Add one when you have something to give.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add an item" }));
    await userEvent.type(screen.getByLabelText("Title"), "Notebook");
    await userEvent.selectOptions(screen.getByLabelText("How it reaches the learner"), "Posted, by our team");
    await userEvent.type(screen.getByLabelText(/How many there are/), "5");
    await userEvent.click(screen.getByRole("button", { name: "Save item" }));
    expect(await screen.findByText("Item saved.")).toBeInTheDocument();
    expect(wrote()[0]!.body).toEqual({ title: "Notebook", description: "", kind: "physical", plusDays: 0, couponPercent: 0, stock: 5, translations: {}, version: 0 });
  });
});

describe("What's new", () => {
  const W = "/practice-admin/whats-new";
  const row: WhatsNewRow = { id: "w-1", name: "Streaks", slides: [{ title: "Your streak", body: "At the top.", art: "flame" }], audience: "all", startsAt: null, endsAt: null, enabled: true, version: 2, updatedBy: "Ravi", updatedAt: "2026-10-08T05:00:00.000Z" };
  it("is written page by page with a preview, and deleted after a second press", async () => {
    const { container, wrote } = show(WhatsNewAdmin, { [`GET ${W}`]: { windows: [row] }, [`POST ${W}`]: row, [`DELETE ${W}/w-1`]: {} });
    expect(await screen.findByText("Showing")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Delete Streaks" }));
    await userEvent.click(screen.getByRole("button", { name: "Delete for good" }));
    expect(await screen.findByText("Deleted.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Write a window" }));
    await userEvent.type(screen.getByLabelText("Name, for our team"), "Badges");
    await userEvent.type(screen.getByLabelText("Title of page 1"), "Badges");
    await userEvent.type(screen.getByLabelText(/Words, in English/), "Four groups of them.");
    expect(screen.getByRole("figure", { name: "Preview" })).toHaveTextContent("Four groups of them.");
    await userEvent.click(screen.getByRole("button", { name: "Add a page" }));
    await userEvent.type(screen.getByLabelText("Title of page 2"), "Milestones");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Remove page 2" }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved.")).toBeInTheDocument();
    expect(wrote().at(-1)!.body).toEqual({ window: { name: "Badges", slides: [{ title: "Badges", body: "Four groups of them.", art: "star" }], audience: "signed_in", startsAt: null, endsAt: null, enabled: false }, version: 0 });
  });

  it("can be read, not written, without the permission; and says where each stands", async () => {
    show(WhatsNewAdmin, { [`GET ${W}`]: { windows: [row] } }, { write: false });
    expect(await screen.findByText("Only an author or an owner can write these.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Edit Streaks" })).toBeNull();
    const now = Date.parse("2026-10-08T00:00:00Z");
    expect([{}, { enabled: false }, { endsAt: "2026-10-01T00:00:00Z" }, { startsAt: "2026-10-20T00:00:00Z" }].map((o) => phaseOf({ ...row, ...o }, now))).toEqual(["Showing", "Off", "Over", "From 20 Oct 2026"]);
  });
});
