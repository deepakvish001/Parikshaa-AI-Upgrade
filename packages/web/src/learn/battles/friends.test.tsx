import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "../fake-api.tsx";
import { BATTLE, battleOf, battles, BOARD, CODE, FRIEND, friends, ME, PAGE, WON, ZOYA, type BattleServer, type FriendServer } from "../fixtures-battles.ts";

/**
 * Friends in Battles against a fake of the site's API (docs/learn/BATTLES.md, "Dost"): the leaderboard, asking and
 * answering, messages, a challenge that comes over any page, and what is said when something is not allowed; axe finding
 * nothing. The server's rules are in packages/api/src/learn-friends.test.ts, two browsers in
 * packages/e2e/tests/learn-battle-friends.spec.ts.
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
const press = async (name: string | RegExp) => userEvent.click(await screen.findByRole("button", { name }, { timeout: 5_000 }));

let api: FakeApi;
let battle: BattleServer;
let server: FriendServer;
const open = (to: string) => {
  window.history.replaceState(null, "", `/practice/${SITE}/${to}`);
  return renderLearn();
};
const sent = (method: string, what: string) => api.calls.filter((c) => c.method === method && c.path === `/practice/demo/battles${what}`);

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("reduced-motion"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  battle = battles(api);
  server = friends(api);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the leaderboard", () => {
  it("ranks everyone, with my own place under the page, and asks somebody on it", async () => {
    const { container } = open("battles/board");
    const list = await screen.findByRole("region", { name: "Everyone" }, { timeout: 5_000 });
    expect(within(list).getAllByRole("listitem").map((li) => li.textContent)).toEqual([expect.stringMatching(/^1.*kite_zoya.*3 won, 1 lost.*1290/), expect.stringMatching(/^2.*Player 30101/), expect.stringMatching(/^31.*Player 48211 \(you\).*1184/)]);
    expect(await violations(container)).toEqual([]);
    await press("Add friend: Player 30101");
    expect(await within(list).findByText("Asked")).toBeVisible();
    expect(sent("POST", "/friends/dev2345678")).toHaveLength(1);
    server.board = { ...BOARD, rows: [], total: 0, pages: 1, me: null };
    await press("My friends");
    expect(await screen.findByRole("heading", { level: 2, name: "None of you is here yet" })).toBeVisible();
  });
});

describe("friends", () => {
  it("shows who asks and who is there, my link, and answers a request", async () => {
    const { container } = open("battles/friends");
    expect(await screen.findByRole("link", { name: /kite_zoya.*Arrays today\?.*online/ }, { timeout: 5_000 })).toBeVisible();
    expect((screen.getByRole("textbox", { name: "Your friend link" }) as HTMLInputElement).value).toBe(`${window.location.origin}/practice/${SITE}/battles/friends/${ME}`);
    expect(await violations(container)).toEqual([]);
    await press("Accept Player 30101");
    await waitFor(() => expect(sent("POST", "/friends/dev2345678")).toHaveLength(1));
    await press("No to Player 30101");
    await waitFor(() => expect(sent("DELETE", "/friends/dev2345678")).toHaveLength(1));
  });

  it("writes, reports one of theirs, and blocks after asking once more", async () => {
    const { container } = open(`battles/friends/${ZOYA}`);
    const log = await screen.findByRole("log", { name: "Messages with kite_zoya" }, { timeout: 5_000 });
    expect(log).toHaveTextContent("Arrays today?");
    expect(await violations(container)).toEqual([]);
    const box = screen.getByRole("textbox", { name: "Write to kite_zoya" });
    await userEvent.type(box, "Yes, ten{Shift>}{Enter}{/Shift}minutes");
    expect(sent("POST", `/friends/${ZOYA}/messages`)).toHaveLength(0);
    await userEvent.type(box, "{Enter}");
    await waitFor(() => expect(log).toHaveTextContent("Yes, ten minutes"));
    expect(sent("POST", `/friends/${ZOYA}/messages`)[0]!.body).toEqual({ text: "Yes, ten\nminutes", clientKey: expect.any(String) });
    expect(box).toHaveValue("");
    await press("Report this message");
    const dialog = screen.getByRole("dialog", { name: "Report this message" });
    await userEvent.click(within(dialog).getByRole("radio", { name: "Rude or hurtful" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Send the report" }));
    expect(await within(dialog).findByText(/not told who reported it/)).toBeVisible();
    expect(sent("POST", "/messages/m1/report")[0]!.body).toEqual({ reason: "rude" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await press("More about kite_zoya");
    await userEvent.click(screen.getByRole("menuitem", { name: "Block" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Block kite_zoya?" })).getByRole("button", { name: "Block" }));
    await waitFor(() => expect(path()).toBe("/battles/friends"));
    expect(sent("PUT", `/friends/${ZOYA}/block`)).toHaveLength(1);
  });

  it("keeps what was typed when it could not be sent, and sends it again as the same message", async () => {
    const works = api.routes[`POST /practice/demo/battles/friends/${ZOYA}/messages`]!;
    api.routes[`POST /practice/demo/battles/friends/${ZOYA}/messages`] = () => ({ status: 503, body: { error: "unavailable" } });
    open(`battles/friends/${ZOYA}`);
    const box = await screen.findByRole("textbox", { name: "Write to kite_zoya" }, { timeout: 5_000 });
    await userEvent.type(box, "Hello{Enter}");
    expect(await screen.findByText("That did not go through. Try again.")).toBeVisible();
    expect(box).toHaveValue("Hello");
    api.routes[`POST /practice/demo/battles/friends/${ZOYA}/messages`] = works;
    await press("Send");
    await waitFor(() => expect(box).toHaveValue(""));
    const keys = sent("POST", `/friends/${ZOYA}/messages`).map((c) => (c.body as { clientKey: string }).clientKey);
    expect(new Set(keys).size).toBe(1);
  });

  it("asks for 18 or older first; says when messages are off, stopped, or not open with them yet", async () => {
    server.page = { ...PAGE, chat: "agree" };
    const first = open(`battles/friends/${ZOYA}`);
    expect(await screen.findByRole("button", { name: "Turn on messages" }, { timeout: 5_000 })).toBeDisabled();
    await userEvent.click(screen.getByRole("checkbox", { name: "I am 18 or older" }));
    await press("Turn on messages");
    expect(await screen.findByRole("log")).toBeVisible();
    expect(sent("PUT", "/chat")[0]!.body).toEqual({ adult: true, noticeVersion: 1 });
    first.unmount();
    for (const [page, words] of [
      [{ ...PAGE, chat: "off" }, /Messages are not open on this site/],
      [{ ...PAGE, chat: "stopped" }, /Our team has stopped your messages/],
      [{ ...PAGE, friends: [{ ...FRIEND, chat: false }] }, /has not opened messages yet/],
    ] as const) {
      server.page = page;
      const shown = open(`battles/friends/${ZOYA}`);
      expect(await screen.findByText(words, undefined, { timeout: 5_000 })).toBeVisible();
      shown.unmount();
    }
  });

  it("a friend's link asks, and a visitor makes an account first", async () => {
    server.page = { ...PAGE, asks: [] };
    const first = open("battles/friends/dev2345678");
    await screen.findByRole("heading", { level: 1, name: "Be friends with Player 30101?" }, { timeout: 5_000 });
    await press("Add friend: Player 30101");
    expect(await screen.findByText("Asked")).toBeVisible();
    first.unmount();
    localStorage.clear();
    open("battles/friends/dev2345678");
    expect((await screen.findByRole("link", { name: "Make a free account" }, { timeout: 5_000 })).getAttribute("href")).toContain("signup?next=battles%2Ffriends%2Fdev2345678");
  });
});

describe("a challenge", () => {
  const invite = { id: BATTLE, code: CODE, from: "kite_zoya", topic: "Arrays", level: "easy", minutes: 10 } as const;

  it("comes over any page of Learn, counts in the side bar, and Not now is told", async () => {
    server.bell = { asks: 1, unread: 2, invite };
    const { container } = open("problems");
    const card = await screen.findByRole("region", { name: "A friend's challenge" }, { timeout: 5_000 });
    expect(card).toHaveTextContent("kite_zoya wants a battleArrays, Easy, 10 min");
    expect(within(card).getByRole("link", { name: "Play" }).getAttribute("href")).toContain(`/battles/join/${CODE}`);
    expect(await screen.findByRole("link", { name: /Battles\s*4 new/ })).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(card).getByRole("button", { name: "Not now" }));
    await waitFor(() => expect(screen.queryByRole("region", { name: "A friend's challenge" })).toBeNull());
    expect(sent("POST", `/${BATTLE}/decline`)).toHaveLength(1);
  });

  it("does not come over a battle, nor to somebody signed out", async () => {
    server.bell = { asks: 0, unread: 0, invite };
    const first = open(`battles/play/${BATTLE}`);
    await screen.findByRole("region", { name: "The battle" }, { timeout: 5_000 });
    await waitFor(() => expect(sent("GET", "/bell").length).toBeGreaterThan(0));
    expect(screen.queryByRole("region", { name: "A friend's challenge" })).toBeNull();
    first.unmount();
    localStorage.clear();
    const before = sent("GET", "/bell").length;
    open("battles");
    await screen.findByRole("link", { name: "Start a battle" }, { timeout: 5_000 });
    expect(sent("GET", "/bell")).toHaveLength(before);
  });

  const waits = () => {
    battle.battle = battleOf({ kind: "friend", state: "waiting", code: CODE, startsAt: null, endsAt: null, them: null, problem: null, total: 0 });
    api.routes[`GET /practice/demo/battles/${BATTLE}/offered`] = () => ({ body: { to: { name: "kite_zoya", online: true, declined: false } } });
  };

  it("goes to one friend from their page, and says how it stands with them", async () => {
    waits();
    api.routes[`GET /practice/demo/battles/friends/${ZOYA}`] = () => ({ body: { person: ZOYA, name: "kite_zoya", rating: 1190, state: "friends" } });
    open(`battles/with/${ZOYA}`);
    await press(/^Any topic/);
    await press(/^Easy/);
    await press(/^10 min/);
    expect(screen.getByRole("heading", { level: 2, name: "Challenge kite_zoya?" })).toBeVisible();
    await press("Send the challenge");
    await waitFor(() => expect(sent("POST", "")).toHaveLength(1));
    expect(sent("POST", "")[0]!.body).toEqual({ kind: "friend", topic: null, level: "easy", minutes: 10, to: ZOYA });
    expect(await screen.findByText("Has been told. Waiting for them")).toBeVisible();
  });

  it("goes to a friend who is online with one press on a new battle", async () => {
    waits();
    open("battles/new");
    await press(/^Any topic/);
    await press(/^Easy/);
    await press(/^10 min/);
    await press(/^Challenge\s*kite_zoya/);
    await waitFor(() => expect(sent("POST", "")).toHaveLength(1));
    expect(sent("POST", "")[0]!.body).toMatchObject({ kind: "friend", to: ZOYA });
  });

  it("somebody I played can be added from the result", async () => {
    battle.battle = battleOf(WON);
    open(`battles/result/${BATTLE}`);
    await press("Add friend: kite_zoya");
    await waitFor(() => expect(sent("POST", `/friends/${ZOYA}`)).toHaveLength(1));
  });
});
