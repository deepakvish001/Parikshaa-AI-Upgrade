import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "../fake-api.tsx";
import { AGAIN, BATTLE, battleOf, battles, CODE, friends, COMPUTER, LOBBY, WON, type BattleServer } from "../fixtures-battles.ts";

/**
 * Battles' pages and stage against a fake of the site's API (docs/learn/BATTLES.md): what a new one asks and sends, who
 * is played when nobody is around, a friend's link, the row over the workspace, the end, the result, and what is said when
 * something is closed, gone or not allowed; axe finding nothing. The real server's own rules are in
 * packages/api/src/learn-battles.test.ts, a whole battle in packages/e2e/tests/learn-battles.spec.ts.
 */
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const path = () => window.location.pathname.replace(`/practice/${SITE}`, "");
const heading = (name: string | RegExp, level = 1) => screen.findByRole("heading", { level, name }, { timeout: 5_000 });
const press = async (name: string | RegExp) => userEvent.click(await screen.findByRole("button", { name }));

let api: FakeApi;
let server: BattleServer;
const open = (to: string) => {
  window.history.replaceState(null, "", `/practice/${SITE}/${to}`);
  return renderLearn();
};
const sent = (what: string) => api.calls.filter((c) => c.method === "POST" && c.path === `/practice/demo/battles${what}`);

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  // Whoever asks for less motion: the headline and the sample stand still.
  window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("reduced-motion"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  server = battles(api);
  friends(api);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a new battle", () => {
  it("asks topic, level, time and opponent, then makes the battle on them", async () => {
    server.battle = battleOf({ state: "waiting", startsAt: null, endsAt: null, them: null, problem: null, total: 0, createdAt: new Date().toISOString() });
    const { container } = open("battles/new");
    await heading("What do you want to battle on?", 2);
    expect(await violations(container)).toEqual([]);
    await press(/^Arrays/);
    await waitFor(async () => expect(await heading("How hard?", 2)).toHaveFocus());
    expect(screen.getByRole("button", { name: /^Hard/ })).toBeDisabled();
    await press(/^Medium/);
    expect(await screen.findByRole("button", { name: /^20 min/ })).toHaveTextContent("Usual for Medium");
    await press(/^30 min/);
    await heading("Against whom?", 2);
    expect(await violations(container)).toEqual([]);
    // An answer can be changed on the way.
    await press(/^Time 30 min/);
    await press(/^20 min/);
    await press(/^Find a player/);
    await heading("Finding a player");
    expect(sent("")[0]!.body).toEqual({ kind: "quick", topic: "Arrays", level: "medium", minutes: 20 });
    expect(path()).toBe(`/battles/play/${BATTLE}`);
    expect(await violations(container)).toEqual([]);
    await press("Stop looking");
    await waitFor(() => expect(path()).toBe("/battles"));
    expect(sent(`/${BATTLE}/cancel`)).toHaveLength(1);
  });

  it("against the computer, asks its pace in place of who", async () => {
    server.battle = battleOf({ kind: "computer", pace: "steady", state: "ready", startsAt: new Date(Date.now() + 5_000).toISOString(), them: COMPUTER, problem: null, total: 0 });
    open("battles/new/computer");
    await press(/^Any topic/);
    await press(/^Easy/);
    await press(/^10 min/);
    await heading("How fast should the computer be?", 2);
    expect(screen.queryByRole("button", { name: /^Find a player/ })).toBeNull();
    await press(/^Steady/);
    await heading("You and the computer");
    expect(sent("")[0]!.body).toEqual({ kind: "computer", topic: null, level: "easy", minutes: 10, pace: "steady" });
    expect(screen.getByText(/Your rating does not change/)).toBeVisible();
  });

  it("says why one could not be started, and that a contest has closed them", async () => {
    server.lobby = { ...LOBBY, closed: true };
    api.routes["POST /practice/demo/battles"] = () => ({ status: 409, body: { error: "no_battle_problem" } });
    const first = open("battles/new");
    await press(/^Any topic/);
    await press(/^Easy/);
    await press(/^10 min/);
    expect(screen.getByText(/Battles are closed while a contest runs/)).toBeVisible();
    expect(screen.getByRole("button", { name: /^Fast/ })).toBeDisabled();
    first.unmount();
    server.lobby = LOBBY;
    open("battles/new");
    await press(/^Any topic/);
    await press(/^Easy/);
    await press(/^10 min/);
    await press(/^Fast/);
    expect(await screen.findByRole("alert")).toHaveTextContent("There is no problem left here that you have not met. Pick another topic or level.");
  });
});

describe("nobody around", () => {
  it("offers the computer and a friend after a while, on what was asked", async () => {
    server.battle = battleOf({ state: "waiting", startsAt: null, endsAt: null, them: null, problem: null, total: 0, createdAt: new Date(Date.now() - 20_000).toISOString() });
    open(`battles/play/${BATTLE}`);
    await heading("Nobody yet");
    await press(/^Play the computer now/);
    await waitFor(() => expect(sent("")).toHaveLength(1));
    expect(sent("")[0]!.body).toEqual({ kind: "computer", pace: "steady", topic: "Arrays", level: "easy", minutes: 10 });
  });
});

describe("a friend's link", () => {
  const invite = (more: object = {}) => ({ body: { from: "kite_zoya", topic: "Arrays", level: "easy", minutes: 10, state: "open", id: null, here: true, ...more } });

  it("gives a link to send, and can be called off", async () => {
    server.battle = battleOf({ kind: "friend", state: "waiting", code: CODE, startsAt: null, endsAt: null, them: null, problem: null, total: 0 });
    const { container } = open(`battles/play/${BATTLE}`);
    expect(((await screen.findByRole("textbox", { name: "The link to send" })) as HTMLInputElement).value).toBe(`${window.location.origin}/practice/${SITE}/battles/join/${CODE}`);
    expect(await violations(container)).toEqual([]);
    await press("Call it off");
    await waitFor(() => expect(path()).toBe("/battles"));
  });

  it("opens on who asks, and starts for both on Accept", async () => {
    api.routes[`GET /practice/demo/battles/invites/${CODE}`] = () => invite();
    api.routes[`POST /practice/demo/battles/invites/${CODE}/accept`] = () => ({ body: server.battle });
    const { container } = open(`battles/join/${CODE}`);
    await heading("kite_zoya wants a battle");
    expect(await violations(container)).toEqual([]);
    await press("Accept and start");
    await waitFor(() => expect(path()).toBe(`/battles/play/${BATTLE}`));
  });

  it("waits by itself for one who is away", async () => {
    api.routes[`GET /practice/demo/battles/invites/${CODE}`] = () => invite({ here: false });
    api.routes[`POST /practice/demo/battles/invites/${CODE}/accept`] = () => ({ status: 409, body: { error: "friend_away", message: "Away." } });
    open(`battles/join/${CODE}`);
    await press("Accept and start");
    expect(await screen.findByText(/starts by itself when they are back/)).toBeVisible();
  });

  it("asks a visitor to sign up, and says when it is over or not there", async () => {
    localStorage.clear();
    api.routes[`GET /practice/demo/battles/invites/${CODE}`] = () => invite();
    const first = open(`battles/join/${CODE}`);
    expect((await screen.findByRole("link", { name: "Make a free account and play" })).getAttribute("href")).toContain(`signup?next=battles%2Fjoin%2F${CODE}`);
    first.unmount();
    api.routes[`GET /practice/demo/battles/invites/${CODE}`] = () => invite({ state: "gone" });
    const second = open(`battles/join/${CODE}`);
    await heading("This challenge is over");
    second.unmount();
    api.routes[`GET /practice/demo/battles/invites/${CODE}`] = () => ({ status: 404, body: { error: "not_found" } });
    open(`battles/join/${CODE}`);
    await heading("No challenge at this link", 2);
  });
});

describe("the battle", () => {
  it("opens the problem in the workspace under both rows, without help, with Submit shut after a wrong try", async () => {
    server.battle = battleOf({ me: { ...battleOf().me, best: 3, tries: [{ passed: 3, at: 40 }] }, submitOpensAt: new Date(Date.now() + 20_000).toISOString() });
    const { container } = open(`battles/play/${BATTLE}`);
    const bar = await screen.findByRole("region", { name: "The battle" }, { timeout: 5_000 });
    expect(bar).toHaveTextContent("3 of 8 tests, 1 try");
    expect(bar).toHaveTextContent("You lead by 3");
    expect(await screen.findByRole("button", { name: /^Submit in 0:(20|1\d)$/ })).toBeDisabled();
    expect(screen.queryByRole("button", { name: /Sahayak|Guide me/ })).toBeNull();
    expect(api.calls.some((c) => c.path === "/practice/demo/problems/pair-sum")).toBe(false);
    expect(await violations(container)).toEqual([]);
    await press("Say something");
    await press("Good luck");
    await waitFor(() => expect(bar).toHaveTextContent("Good luck"));
    expect(sent(`/${BATTLE}/say`)[0]!.body).toEqual({ words: 0 });
    // Giving up is asked once more, and the end takes the stage.
    await press("Give up");
    const dialog = await screen.findByRole("dialog", { name: "Give up this battle?" });
    expect(dialog).toHaveTextContent("your battle rating drops");
    await userEvent.click(within(dialog).getByRole("button", { name: "Give up" }));
    await heading("kite_zoya won");
    expect(screen.getByText("You gave up at 1:00.")).toBeVisible();
    expect(await violations(container)).toEqual([]);
  });

  it("says that the other may have left", async () => {
    server.battle = battleOf({ them: { ...battleOf().them!, awayFor: 48 } });
    open(`battles/play/${BATTLE}`);
    expect(await screen.findByText(/kite_zoya may have left\. If they are not back in 48 s, you win\./, undefined, { timeout: 5_000 })).toBeVisible();
  });

  it("goes on to the battle of whoever was found, and is not there for others", async () => {
    server.battle = battleOf({ state: "cancelled", movedTo: AGAIN });
    const first = open(`battles/play/${BATTLE}`);
    await waitFor(() => expect(path()).toBe(`/battles/play/${AGAIN}`));
    first.unmount();
    api.routes[`GET /practice/demo/battles/${BATTLE}`] = () => ({ status: 404, body: { error: "not_found" } });
    open(`battles/play/${BATTLE}`);
    await heading("No battle at this address", 2);
  });
});

describe("after it", () => {
  it("shows how it went, asks for a rematch, and shows their code once both would", async () => {
    server.battle = battleOf(WON);
    const { container } = open(`battles/result/${BATTLE}`);
    await heading("You won");
    expect(screen.getByText("You passed all 8 tests at 3:20. kite_zoya had 3.")).toBeVisible();
    expect(screen.getByText("+16")).toBeVisible();
    expect(screen.getByRole("img", { name: "3 tests at 1:40, 8 tests at 3:20" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Finish it without a clock" })).toBeNull();
    expect(await violations(container)).toEqual([]);
    await press(/swap/i);
    expect(await screen.findByText(/print\(sum/)).toBeVisible();
    await press("Ask for a rematch");
    await waitFor(() => expect(sent(`/${BATTLE}/rematch`)).toHaveLength(1));
  });

  it("lists mine with the rating, and opens a finished one on its result", async () => {
    server.battle = battleOf(WON);
    const { container } = open("battles/history");
    await heading("Your battles");
    expect(await screen.findByRole("img", { name: /over the last 2 rated battles, from 1184 to 1216/ })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("link", { name: /Won.*kite_zoya/ }));
    await heading("You won");
    act(() => window.history.pushState(null, "", `/practice/${SITE}/battles/play/${BATTLE}`));
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    await waitFor(() => expect(path()).toBe(`/battles/result/${BATTLE}`));
  });
});

describe("the page", () => {
  it("shows the two ways in and who waits, and joins them with one press", async () => {
    server.battle = battleOf({ id: AGAIN });
    const { container } = open("battles");
    await heading(/^Battles/);
    expect(await screen.findByText("Player 48211")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await press("Join kite_zoya");
    await waitFor(() => expect(path()).toBe(`/battles/play/${AGAIN}`));
  });

  it("brings back to the one I am in, in place of starting another", async () => {
    server.lobby = { ...LOBBY, mine: { id: BATTLE, state: "running", them: "kite_zoya" } };
    open("battles");
    expect(await screen.findByRole("link", { name: "Go back to it" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Start a battle" })).toBeNull();
  });

  it("tells the rules, and sends a visitor to sign in first", async () => {
    localStorage.clear();
    server.lobby = { ...LOBBY, me: null, recent: [], waiting: [] };
    const first = open("battles/rules");
    await heading("How battles work");
    expect(screen.getByText(/never pretends to be a person/)).toBeVisible();
    expect(await violations(first.container)).toEqual([]);
    first.unmount();
    open("battles");
    expect((await screen.findByRole("link", { name: "Start a battle" })).getAttribute("href")).toContain("signin?next=battles%2Fnew");
  });
});
