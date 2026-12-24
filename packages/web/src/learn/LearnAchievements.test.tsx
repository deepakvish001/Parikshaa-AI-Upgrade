import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ENGAGE_ARTS } from "@parikshaa/brand/engage";
import { BADGE_ARTS } from "../../../core/src/learn-badges.ts";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { ACHIEVEMENTS, milestone, NOTEBOOK, REWARDS, STREAK, WHATS_NEW } from "./fixtures-badges.ts";
import { FULL_CONFIG } from "./launch.ts";
import { forgetNews } from "./top-streak.tsx";
import { forgetOpened } from "./whats-new.tsx";

/** TP2 lane A in Learn: the streak's panel, the badges, the streak path and its claims, "What's new" (TP2-PLAN §11). */
let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}
const sent = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === `/practice/demo${path}`);

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  forgetNews();
  forgetOpened();
  at("");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

it("has a drawing for every name the server may send", () => {
  expect([...ENGAGE_ARTS].sort()).toEqual([...BADGE_ARTS].sort());
});

describe("the streak in the top bar", () => {
  it("opens the week, days off and the next milestone; Escape closes it and gives focus back", async () => {
    const { container } = renderLearn(undefined, { features: ["streakPanel"] });
    const button = await screen.findByRole("button", { name: "Streak: 12 days, not kept yet today. Open details" });
    await userEvent.click(button);
    const panel = await screen.findByRole("dialog", { name: "Your streak" });
    expect(within(panel).getByRole("heading", { name: "12 days in a row" })).toBeInTheDocument();
    expect(within(panel).getByText("Your best: 31 days")).toBeInTheDocument();
    const week = within(panel).getByRole("list", { name: "This week" });
    expect(within(week).getAllByRole("listitem").map((li) => li.querySelector(".eng-sr")!.textContent)).toEqual([
      "Monday: kept",
      "Tuesday: day off",
      "Wednesday: kept",
      "Thursday, today: not kept yet",
      "Friday: to come",
      "Saturday: to come",
      "Sunday: to come",
    ]);
    expect(within(panel).getByText("To keep a day, solve a new problem, finish a lesson, solve one again after a week or get 5 quiz questions right.")).toBeInTheDocument();
    expect(within(panel).getByText("2 a month, and 1 from milestones")).toBeInTheDocument();
    expect(within(panel).getByRole("progressbar", { name: "Next milestone: 21 days" })).toHaveAttribute("aria-valuetext", "12 of 21 days");
    expect(await serious(container)).toEqual([]);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Your streak" })).toBeNull();
    expect(button).toHaveFocus();
    // No other read of the day for it.
    expect(sent("GET", "/streak").length).toBeGreaterThan(0);
  });

  it("saves yesterday with a day off, and says why when it cannot", async () => {
    api.routes["GET /practice/demo/streak"] = () => ({ body: { ...STREAK, current: 1, todayState: "practised", dayOff: { ...STREAK.dayOff, today: false, yesterday: { saves: 12 } } } });
    api.routes["POST /practice/demo/streak/freeze"] = () => ({ status: 409, body: { error: "limit_reached", message: "A month has 2 days off; this month's are taken" } });
    renderLearn(undefined, { features: ["streakPanel"] });
    await userEvent.click(await screen.findByRole("button", { name: /Yesterday can still be saved/ }));
    expect(await screen.findByText("Yesterday is not kept. Use a day off for it and keep your 12 days.")).toBeInTheDocument();
    const save = screen.getByRole("button", { name: "Save yesterday" });
    await userEvent.click(save);
    expect(await screen.findByRole("alert")).toHaveTextContent("this month's are taken");
    expect(save).toBeEnabled();
    expect(sent("POST", "/streak/freeze").map((c) => c.body)).toEqual([{ day: "yesterday" }]);
    // A press outside closes it.
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog", { name: "Your streak" })).toBeNull();
  });

  it("is the old link while the panel is off, and nothing for a visitor", async () => {
    at("/notes");
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: FULL_CONFIG });
    const { unmount } = renderLearn();
    expect(await screen.findByRole("link", { name: /^Streak: \d+ days. Open the problem of the day$/ })).toBeInTheDocument();
    expect(sent("GET", "/streak").length).toBe(0);
    unmount();
    localStorage.removeItem(SESSION);
    renderLearn(undefined, { features: ["streakPanel"] });
    await screen.findAllByRole("link");
    expect(screen.queryByRole("button", { name: /Streak/ })).toBeNull();
    expect(sent("GET", "/streak").length).toBe(0);
  });

  it("says a badge earned since Learn was opened once, above the page; one from before only as a dot", async () => {
    let news = [{ id: "warm-start", title: "Warm start" }];
    api.routes["GET /practice/demo/streak"] = () => ({ body: { ...STREAK, newBadges: news } });
    at("/achievements");
    renderLearn(undefined, { features: ["streakPanel"] });
    await screen.findByRole("button", { name: /A new badge/ });
    expect(screen.queryByText(/New badge:/)).toBeNull();
    news = [...news, { id: "first-pass", title: "First pass" }];
    // The page marks its new badges seen, which reads the streak again.
    expect(await screen.findByText("New badge: First pass")).toBeInTheDocument();
  });
});

describe("badges", () => {
  it("are four long cards that open to every badge, with what is new marked and then seen", async () => {
    at("/achievements");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "Your badges" })).toBeInTheDocument();
    expect(screen.getByText("2 badges earned", { selector: ".la-pill" })).toBeInTheDocument();
    const first = screen.getByRole("button", { name: /^Consistency/, expanded: true });
    const second = screen.getByRole("button", { name: /^Problem solving/ });
    // Closed, a card shows the next badge; open, that badge is only among its stamps.
    expect(first).toHaveAccessibleName(/Consistency · 2 badges earned/);
    expect(screen.getAllByText("Three weeks in")).toHaveLength(1);
    await userEvent.click(first);
    expect(first).toHaveAccessibleName(/Three weeks in\s*12 of 21 days/);
    await userEvent.click(first);
    expect(second).toHaveAccessibleName(/Not started yet/);
    expect(second).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: /Warm start\s*Earned 1 Oct\s*New/ }));
    const dialog = await screen.findByRole("dialog", { name: "Warm start" });
    expect(within(dialog).getByText("Three days in a row")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(sent("POST", "/achievements/seen").map((c) => c.body)).toEqual([{ ids: ["warm-start"] }]);
  });

  it("have a first-time line, a failure with a way to try again, and a sign-in for a visitor", async () => {
    api.routes["GET /practice/demo/achievements"] = () => ({ body: { ...ACHIEVEMENTS, groups: ACHIEVEMENTS.groups.slice(1) } });
    at("/achievements");
    const { unmount } = renderLearn();
    expect(await screen.findByText(/Your first badge is one solved problem away/)).toBeInTheDocument();
    unmount();
    api.routes["GET /practice/demo/achievements"] = () => ({ status: 500, body: { error: "internal" } });
    const again = renderLearn();
    expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
    again.unmount();
    localStorage.removeItem(SESSION);
    renderLearn();
    expect(await screen.findByRole("heading", { name: "Sign in to see your badges" })).toBeInTheDocument();
  });
});

describe("rewards", () => {
  const open = async () => {
    at("/achievements/rewards");
    const view = renderLearn(undefined, { features: ["rewards"] });
    await screen.findByRole("heading", { level: 2, name: "Streak milestones" });
    return view;
  };
  const stop = (title: string) => screen.getByRole("heading", { level: 3, name: title }).closest("li")!;

  it("are a path in order, each stop saying what it gives and where the learner stands", async () => {
    const { container } = await open();
    expect(screen.getByText(/A streak kept by a script/)).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["3 days", "10 days", "Twelve", "21 days", "45 days"]);
    expect(stop("3 days")).toHaveTextContent("Passed before milestones began");
    expect(stop("10 days")).toHaveTextContent("Reached 6 Oct");
    expect(stop("21 days")).toHaveTextContent("9 days to go");
    expect(stop("21 days")).toHaveTextContent("100 coins and a day off");
    expect(stop("45 days")).toHaveTextContent("Badge: Steady hand");
    expect(within(stop("21 days")).queryByRole("button")).toBeNull();
    // On a phone each stop has its own mark: the first carries it, the others get it from the line into them.
    const marks = container.querySelectorAll(".eng-link");
    expect([...marks].map((m) => m.classList.contains("eng-link-on"))).toEqual([true, true, true, false, false]);
    expect(marks[0]).toHaveClass("eng-link-first");
    expect(await serious(container)).toEqual([]);
  });

  it("an item is claimed after a confirm; a refusal is said in its own words", async () => {
    api.routes["POST /practice/demo/rewards/streak-12/claim"] = () => ({ status: 409, body: { error: "sold_out", message: "None of these are left right now" } });
    await open();
    await userEvent.click(within(stop("Twelve")).getByRole("button", { name: "Claim" }));
    const dialog = await screen.findByRole("dialog", { name: "Claim this reward?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Claim" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("None of these are left right now");
    const claim = { id: "c1", state: "checking", at: "2026-10-08T05:00:00.000Z", reason: "", courier: null, tracking: null, needsAddress: false };
    api.routes["POST /practice/demo/rewards/streak-12/claim"] = () => ({ status: 201, body: claim });
    api.routes["GET /practice/demo/rewards"] = () => ({ body: { ...REWARDS, milestones: [milestone({ id: "streak-12", days: 12, title: "Twelve", item: NOTEBOOK, reachedOn: "2026-10-08", claim: claim as never })] } });
    await userEvent.click(within(dialog).getByRole("button", { name: "Claim" }));
    expect(await screen.findByText("Being checked")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("an approved one asks for an address, checked field by field, kept when saving fails", async () => {
    const claim = { id: "c1", state: "approved", at: "2026-10-08T05:00:00.000Z", reason: "", courier: null, tracking: null, needsAddress: true } as const;
    api.routes["GET /practice/demo/rewards"] = () => ({ body: { ...REWARDS, open: false, milestones: [milestone({ id: "streak-12", days: 12, title: "Twelve", item: NOTEBOOK, reachedOn: "2026-10-08", claim })] } });
    api.routes["GET /practice/demo/achievements"] = () => ({ body: { ...ACHIEVEMENTS, openClaims: 1 } });
    api.routes["PUT /practice/demo/rewards/claims/c1/address"] = () => ({ status: 500, body: { error: "internal" } });
    // Rewards are off: the tab is there for this learner's claim alone.
    at("/achievements/rewards");
    const { container } = renderLearn();
    await screen.findByRole("tab", { name: "Rewards", selected: true });
    expect(await screen.findByText(/New claims are closed for now/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add address" }));
    const dialog = await screen.findByRole("dialog", { name: "Where should we send it?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Save address" }));
    expect(within(dialog).getByLabelText(/Name on the parcel/)).toHaveFocus();
    expect(within(dialog).getByText("City is needed")).toBeInTheDocument();
    for (const [label, value] of [[/Name on the parcel/, "Asha R"], [/House/, "12 Lake Road"], [/City/, "Trichy"], [/^State/, "Tamil Nadu"], [/PIN code/, "012345"]] as const) await userEvent.type(within(dialog).getByLabelText(label), value);
    expect(within(dialog).getByText("A PIN code has six digits")).toBeInTheDocument();
    await userEvent.clear(within(dialog).getByLabelText(/PIN code/));
    await userEvent.type(within(dialog).getByLabelText(/PIN code/), "620015");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("checkbox"));
    await userEvent.click(within(dialog).getByRole("button", { name: "Save address" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("did not go through");
    expect(within(dialog).getByLabelText(/City/)).toHaveValue("Trichy");
    expect(sent("PUT", "/rewards/claims/c1/address").map((c) => c.body)).toEqual([{ name: "Asha R", lines: "12 Lake Road", city: "Trichy", state: "Tamil Nadu", pin: "620015", phone: "", agrees: true }]);
    expect(JSON.stringify({ ...localStorage })).not.toContain("Lake Road");
  });

  it("say why a claim cannot be made yet, and stay open when there are no milestones", async () => {
    const item = milestone({ id: "streak-12", days: 12, title: "Twelve", item: { ...NOTEBOOK, available: false }, reachedOn: "2026-10-08" });
    const answers = [{ ...REWARDS, verified: false }, { ...REWARDS, opensAt: "2026-10-20T00:00:00.000Z" }, REWARDS, { ...REWARDS, milestones: [] }];
    const words = ["Confirm your email to claim", "Opens 20 Oct", "None left right now", "Rewards open here when the site adds them"];
    for (const [i, view] of answers.entries()) {
      api.routes["GET /practice/demo/rewards"] = () => ({ body: { ...view, milestones: view.milestones.length === 0 ? [] : [item] } });
      const { unmount } = await open();
      expect(screen.getByText(words[i]!)).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Claim" })).toBeNull();
      unmount();
    }
  });
});

describe("What's new", () => {
  it("opens once, page by page, and stays closed on this device and the learner's others", async () => {
    api.routes["GET /practice/demo/whats-new"] = () => ({ body: { window: WHATS_NEW } });
    api.routes["POST /practice/demo/whats-new/w-1/seen"] = () => ({ status: 204, body: null });
    const { container, unmount } = renderLearn(undefined, { features: ["whatsNew"] });
    const dialog = await screen.findByRole("dialog", { name: "What's new" }, { timeout: 4000 });
    expect(within(dialog).getByRole("heading", { name: "Your streak has a home" })).toBeInTheDocument();
    expect(within(dialog).queryByRole("button", { name: "Back" })).toBeNull();
    await userEvent.click(within(dialog).getByRole("button", { name: "Next" }));
    expect(within(dialog).getByText("Page 2 of 3")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: "Next" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("dialog", { name: "What's new" })).toBeNull();
    await waitFor(() => expect(sent("POST", "/whats-new/w-1/seen")).toHaveLength(1));
    unmount();
    forgetOpened();
    renderLearn(undefined, { features: ["whatsNew"] });
    await waitFor(() => expect(sent("GET", "/whats-new").length).toBeGreaterThan(1));
    await new Promise((done) => setTimeout(done, 900));
    expect(screen.queryByRole("dialog", { name: "What's new" })).toBeNull();
  });
});

describe("home", () => {
  it("shows the next milestone and the nearest badge while Achievements is on", async () => {
    renderLearn();
    const card = await screen.findByRole("region", { name: "Next goals" });
    expect(await within(card).findByText("21 days in a row")).toBeInTheDocument();
    expect(await within(card).findByText("9 of 15 problems")).toBeInTheDocument();
    expect(within(card).getByRole("progressbar", { name: "Toward the badge Fifteen down" })).toBeInTheDocument();
    expect((await axe.run(card)).violations).toEqual([]);
    expect(within(card).getByRole("link", { name: "See badges" })).toHaveAttribute("href", "/practice/demo/achievements");
  });
});
