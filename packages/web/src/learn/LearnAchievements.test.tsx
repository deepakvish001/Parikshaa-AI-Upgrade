import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ENGAGE_ARTS } from "@parikshaa/brand/engage";
import { BADGE_ARTS } from "../../../core/src/learn-badges.ts";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { ACHIEVEMENTS, milestone, NOTEBOOK, REWARDS, STREAK, WHATS_NEW } from "./fixtures-badges.ts";
import { COIN_STORE, coinItem, coinOrder } from "./fixtures-coins.ts";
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
  it("are in their groups with how many are earned, the closest one first, with what is new marked and then seen", async () => {
    at("/achievements");
    const { container } = renderLearn();
    const first = await screen.findByRole("region", { name: "Consistency" });
    expect(screen.getByText("2 of 4 badges earned.")).toBeInTheDocument();
    expect(first).toHaveTextContent("2 of 3");
    expect(within(first).getByRole("button", { name: /Three weeks in/ })).toHaveTextContent("12 of 21 days");
    const closest = screen.getByRole("region", { name: "Three weeks in" });
    expect(closest).toHaveTextContent("Closest to you now");
    expect(within(closest).getByRole("progressbar", { name: "Progress to Three weeks in" })).toHaveAttribute("aria-valuetext", "12 of 21 days");
    // Days are kept with the problem of the day, a problem or a lesson: the first of their screens that is on.
    expect(within(closest).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/^\/practice\/demo\/(potd|practice|courses)$/));
    expect(within(screen.getByRole("region", { name: "Problem solving" })).getByRole("button", { name: /First pass/ })).toHaveTextContent("Not earned yet");
    await userEvent.click(screen.getByRole("button", { name: /Warm start.*Earned 1 Oct.*New/ }));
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

describe("spending coins", () => {
  const open = async (path = "/achievements/rewards/coins") => {
    at(path);
    const view = renderLearn(undefined, { features: ["rewards"] });
    await screen.findByRole("heading", { level: 2, name: "Spend coins" });
    return view;
  };
  const item = (title: string) => screen.getByRole("listitem", { name: title });

  it("is a part of Rewards at its own address, by the keyboard too, and reads nothing before it is opened", async () => {
    at("/achievements/rewards");
    renderLearn(undefined, { features: ["rewards"] });
    await screen.findByRole("heading", { level: 2, name: "Streak milestones" });
    expect(sent("GET", "/store")).toEqual([]);
    screen.getByRole("radio", { name: "Milestones" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(await screen.findByRole("heading", { level: 2, name: "Spend coins" })).toBeInTheDocument();
    expect(window.location.pathname).toBe("/practice/demo/achievements/rewards/coins");
    expect(screen.getByRole("radio", { name: "Spend coins" })).toHaveFocus();
    expect(sent("GET", "/store").length).toBeGreaterThan(0);
    expect(sent("GET", "/coins")).toEqual([]);
  });

  it("opens at the coin store's and the coins' old addresses", async () => {
    for (const old of ["/store", "/coins/"]) {
      const { unmount } = await open(old);
      expect(window.location.pathname).toBe("/practice/demo/achievements/rewards/coins");
      expect(screen.getByRole("tab", { name: "Rewards", selected: true })).toBeInTheDocument();
      unmount();
    }
  });

  it("says the balance, and of each item its price, its limits and why it cannot be bought", async () => {
    const { container } = await open();
    expect(screen.getByText("640 coins")).toBeInTheDocument();
    expect(item("Plus for a week")).toHaveTextContent("7 days of Plus, from the moment you buy it");
    expect(item("Plus for a week")).toHaveTextContent("At most 1 a month");
    expect(item("Plus for a week")).toHaveTextContent("Up to 3 each, you have 1");
    expect(item("Arena T-shirt")).toHaveTextContent("4 left");
    expect(within(item("Arena T-shirt")).getByRole("button", { name: "Buy" })).toBeEnabled();
    expect(item("20% off Plus")).toHaveTextContent("260 coins to go");
    expect(item("Laptop stickers")).toHaveTextContent("None left right now");
    expect(item("A long poster for the wall beside your desk")).toHaveTextContent("You have this");
    for (const title of ["20% off Plus", "Laptop stickers", "A long poster for the wall beside your desk"]) expect(within(item(title)).queryByRole("button")).toBeNull();
    const orders = screen.getByRole("region", { name: "My orders" });
    expect(within(orders).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
      "A long poster for the wall beside your desk200 coins, 6 OctGetting it readyTake back",
      "Laptop stickers150 coins, 20 SeptNot sent, coins returnedThe last one was damaged.",
      "Key ring80 coins, 1 SeptSent 4 SeptIndia Post · EE123456789IN",
    ]);
    await userEvent.click(screen.getByRole("button", { name: "Coin history" }));
    expect(await screen.findByText("Bought with coins")).toBeInTheDocument();
    expect(screen.getByText("+10")).toBeInTheDocument();
    expect(screen.getByText(/Up to 300 coins a day/)).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("buys after a confirm, and a try sent again is the same purchase", async () => {
    let fail = true;
    api.routes["POST /practice/demo/store/plus/redeem"] = () => (fail ? { status: 502, body: null } : { status: 201, body: { order: coinOrder({ id: "o-9", status: "fulfilled" }), balance: 340 } });
    const { container } = await open();
    await userEvent.click(within(item("Plus for a week")).getByRole("button", { name: "Buy" }));
    const dialog = await screen.findByRole("dialog", { name: "Buy this with coins?" });
    expect(dialog).toHaveTextContent("300 coins. You will have 340 coins left.");
    expect(dialog).toHaveTextContent("It is yours at once, so it cannot be taken back.");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("did not go through");
    fail = false;
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy" }));
    expect(await screen.findByText("It is yours. 340 coins left.")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).toBeNull();
    const [one, two] = sent("POST", "/store/plus/redeem").map((c) => c.body as { address: string; key: string });
    expect(one).toEqual(two);
    expect(one!.address).toBe("");
    expect(one!.key).toMatch(/^[A-Za-z0-9-]{8,64}$/);
  });

  it("spends nothing at a price staff changed: it says so, shows the new one, and buys at that", async () => {
    let price = 300;
    api.routes["GET /practice/demo/store"] = () => ({ body: { ...COIN_STORE, items: [coinItem({ id: "plus", title: "Plus for a week", kind: "plus", plusDays: 7, priceCoins: price })] } });
    api.routes["POST /practice/demo/store/plus/redeem"] = () => (sent("POST", "/store/plus/redeem").length === 1 ? { status: 409, body: { error: "price_changed", message: "The price changed since you opened this. Nothing was spent" } } : { status: 201, body: { order: coinOrder({ id: "o-9", status: "fulfilled" }), balance: 140 } });
    await open();
    await userEvent.click(within(item("Plus for a week")).getByRole("button", { name: "Buy" }));
    const dialog = await screen.findByRole("dialog", { name: "Buy this with coins?" });
    price = 500;
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("The price changed since you opened this. Nothing was spent");
    await waitFor(() => expect(dialog).toHaveTextContent("500 coins. You will have 140 coins left."));
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy" }));
    expect(await screen.findByText("It is yours. 140 coins left.")).toBeInTheDocument();
    expect(sent("POST", "/store/plus/redeem").map((c) => (c.body as { price: number }).price)).toEqual([300, 500]);
  });

  it("asks where to post an item before it takes the coins", async () => {
    api.routes["POST /practice/demo/store/tee/redeem"] = () => ({ status: 201, body: { order: coinOrder({ id: "o-9" }), balance: 140 } });
    const { container } = await open();
    await userEvent.click(within(item("Arena T-shirt")).getByRole("button", { name: "Buy" }));
    const dialog = await screen.findByRole("dialog", { name: "Where should we send it?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy for 500 coins" }));
    expect(within(dialog).getByText("PIN code is needed")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    for (const [label, value] of [[/Name on the parcel/, "Asha R"], [/House/, "12 Lake Road"], [/City/, "Trichy"], [/^State/, "Tamil Nadu"], [/PIN code/, "620015"], [/Phone/, "98765 43210"]] as const) await userEvent.type(within(dialog).getByLabelText(label), value);
    await userEvent.click(within(dialog).getByRole("checkbox"));
    await userEvent.click(within(dialog).getByRole("button", { name: "Buy for 500 coins" }));
    expect(await screen.findByText("Ordered. You can follow it here. 140 coins left.")).toBeInTheDocument();
    expect(sent("POST", "/store/tee/redeem").map((c) => (c.body as { address: string }).address)).toEqual(["Asha R\n12 Lake Road\nTrichy, Tamil Nadu 620015\nPhone 98765 43210"]);
  });

  it("takes an order back before it is sent, or says why it cannot", async () => {
    api.routes["DELETE /practice/demo/rewards/claims/o-3"] = () => ({ status: 409, body: { error: "limit_reached", message: "This was sent or closed already" } });
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Take back A long poster for the wall beside your desk" }));
    const dialog = await screen.findByRole("dialog", { name: "Take this order back?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Take back" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("This was sent or closed already");
    api.routes["DELETE /practice/demo/rewards/claims/o-3"] = () => ({ status: 204, body: null });
    await userEvent.click(within(dialog).getByRole("button", { name: "Take back" }));
    expect(await screen.findByText("Order taken back. 200 coins returned.")).toBeInTheDocument();
  });

  it("is empty while staff sell nothing, waits for a new account, and reads an item in Hinglish", async () => {
    api.routes["GET /practice/demo/store"] = () => ({ body: { ...COIN_STORE, items: [], orders: [] } });
    const first = await open();
    expect(screen.getByText("Nothing to buy yet")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "My orders" })).toBeNull();
    expect(await serious(first.container)).toEqual([]);
    first.unmount();
    api.routes["GET /practice/demo/store"] = (url) => ({ body: { ...COIN_STORE, opensAt: "2026-10-20T05:00:00.000Z", items: [coinItem({ id: "poster", title: "Poster", description: url.searchParams.get("textLang") === "hi-Latn" ? "Deewar ke liye" : "For your wall" })] } });
    await open();
    expect(screen.getByText(/You can buy from 20 Oct/)).toBeInTheDocument();
    expect(within(item("Poster")).queryByRole("button")).toBeNull();
    await userEvent.click(screen.getByRole("radio", { name: /Hinglish/ }));
    expect(await screen.findByText("Deewar ke liye")).toBeInTheDocument();
  });

  it("asks a visitor to sign in and comes back; and with rewards off sells nothing more, but shows an order under way", async () => {
    api.routes["GET /practice/demo/achievements"] = () => ({ body: { ...ACHIEVEMENTS, openClaims: 1 } });
    at("/achievements/rewards/coins");
    const off = renderLearn();
    expect(await screen.findByText("Buying is closed for now")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Take back/ })).toBeInTheDocument();
    off.unmount();
    localStorage.removeItem(SESSION);
    at("/achievements/rewards/coins");
    renderLearn(undefined, { features: ["rewards"] });
    expect(await screen.findByText("Sign in to spend your coins")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Sign in" }).map((a) => a.getAttribute("href"))).toContain("/practice/demo/signin?next=achievements%2Frewards%2Fcoins");
    expect(sent("GET", "/coins")).toEqual([]);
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
