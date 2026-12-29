import type { BattleBoard, BattleLobby, BattleView, Friend, FriendMessage, FriendsBell, FriendsPage } from "@parikshaa/core/browser";
import type { FakeApi } from "./fake-api.tsx";
import { testProblem } from "./fixtures-stage-tests.ts";

/** Battles' answers in the tests' fake API (docs/learn/BATTLES.md): `battles(api)`; a site has none unless a test asks. */

export const BATTLE = "b1000000-0000-4000-8000-000000000001";
export const AGAIN = "b2000000-0000-4000-8000-000000000002";
export const CODE = "k7m2pq9xvw";
const iso = (at: number) => new Date(at).toISOString();

export const LOBBY: BattleLobby = {
  me: { name: "Player 48211", named: false, rating: 1216, rated: 2, won: 1, lost: 1, drawn: 0, history: [1184, 1216] },
  topics: [
    { name: null, easy: 6, medium: 2, hard: 1 },
    { name: "Arrays", easy: 4, medium: 1, hard: 0 },
  ],
  mine: null,
  waiting: [{ id: AGAIN, name: "kite_zoya", rating: 1190, topic: "Arrays", level: "easy", minutes: 10 }],
  recent: [{ id: BATTLE, kind: "quick", them: "kite_zoya", problem: "Pair with target sum", level: "easy", outcome: "won", change: 16, mine: 8, theirs: 3, total: 8, at: "2026-12-29T10:00:00.000Z" }],
  closed: false,
};

const SIDE = { name: "Player 48211", computer: false, rating: 1200, change: null, tries: [], best: 0, checking: false, awayFor: null, said: null } as const;
export const THEM = { ...SIDE, name: "kite_zoya", rating: 1190 } as const;
export const COMPUTER = { ...SIDE, name: "Computer", computer: true, rating: null } as const;

/** A battle a minute old that runs; `more` makes another of it. */
export const battleOf = (more: Partial<BattleView> = {}): BattleView => ({
  id: BATTLE,
  kind: "quick",
  state: "running",
  movedTo: null,
  topic: "Arrays",
  level: "easy",
  minutes: 10,
  pace: null,
  code: null,
  createdAt: iso(Date.now() - 66_000),
  startsAt: iso(Date.now() - 60_000),
  endsAt: iso(Date.now() + 540_000),
  now: iso(Date.now()),
  problem: { slug: "pair-sum", title: "Pair with target sum" },
  total: 8,
  me: SIDE,
  them: THEM,
  submitOpensAt: null,
  result: null,
  swap: null,
  rematch: null,
  ...more,
});

/** One that is over: I passed all eight at 3:20. */
export const WON: Partial<BattleView> = {
  state: "over",
  endsAt: "2026-12-29T10:03:20.000Z",
  me: { ...SIDE, change: 16, best: 8, tries: [{ passed: 3, at: 100 }, { passed: 8, at: 200 }] },
  them: { ...THEM, change: -16, best: 3, tries: [{ passed: 3, at: 150 }] },
  result: { outcome: "won", by: "solved", seconds: 200 },
  swap: { mine: false, theirs: false, code: null },
};

export interface BattleServer {
  lobby: BattleLobby;
  /** What every asking of the battle answers. */
  battle: BattleView;
}

export function battles(api: FakeApi): BattleServer {
  const server: BattleServer = { lobby: LOBBY, battle: battleOf() };
  const base = "/practice/demo/battles";
  const view = () => ({ body: { ...server.battle, now: iso(Date.now()) } });
  api.routes[`GET ${base}`] = () => ({ body: server.lobby });
  api.routes[`POST ${base}`] = view;
  for (const id of [BATTLE, AGAIN]) {
    api.routes[`GET ${base}/${id}`] = view;
    for (const act of ["join", "rematch"]) api.routes[`POST ${base}/${id}/${act}`] = view;
    api.routes[`POST ${base}/${id}/cancel`] = () => {
      server.battle = { ...server.battle, state: "cancelled" };
      return { status: 204, body: null };
    };
    api.routes[`POST ${base}/${id}/quit`] = () => {
      server.battle = { ...server.battle, ...WON, result: { outcome: "lost", by: "quit", seconds: 60 } };
      return view();
    };
    api.routes[`POST ${base}/${id}/say`] = () => {
      server.battle = { ...server.battle, me: { ...server.battle.me, said: { words: 0, at: iso(Date.now()) } } };
      return view();
    };
    api.routes[`POST ${base}/${id}/swap`] = () => {
      server.battle = { ...server.battle, swap: { mine: true, theirs: true, code: { language: "python", answer: "print(sum(map(int, input().split())))" } } };
      return view();
    };
    api.routes[`GET ${base}/${id}/problem`] = () => ({ body: testProblem("pair-sum", "Pair with target sum", server.battle.state === "over") });
    api.routes[`GET ${base}/${id}/submissions`] = () => ({ body: { submissions: [] } });
  }
  return server;
}

/* ---------------- friends ---------------- */

export const ZOYA = "zoya234567";
export const ME = "mecode2345";
export const FRIEND: Friend = { person: ZOYA, name: "kite_zoya", rating: 1190, online: true, unread: 1, last: { text: "Arrays today?", mine: false, at: "2026-12-29T10:00:00.000Z" }, chat: true };
export const PAGE: FriendsPage = {
  me: { person: ME, name: "Player 48211", rating: 1216 },
  friends: [FRIEND],
  asks: [{ person: "dev2345678", name: "Player 30101", rating: 1200 }],
  asked: [],
  blocked: [],
  chat: "on",
};
const row = { drawn: 0, won: 3, lost: 1 };
export const BOARD: BattleBoard = {
  rows: [
    { ...row, rank: 1, person: ZOYA, name: "kite_zoya", rating: 1290, state: "friends" },
    { ...row, rank: 2, person: "dev2345678", name: "Player 30101", rating: 1240, state: "none" },
  ],
  total: 40,
  page: 1,
  pages: 2,
  me: { ...row, rank: 31, person: ME, name: "Player 48211", rating: 1184, state: "me" },
};
const message = (id: string, mine: boolean, text: string): FriendMessage => ({ id, mine, text, at: "2026-12-29T10:00:00.000Z", read: false });

export interface FriendServer {
  page: FriendsPage;
  bell: FriendsBell;
  board: BattleBoard;
  messages: FriendMessage[];
}

/** Friends' answers beside `battles(api)`. */
export function friends(api: FakeApi): FriendServer {
  const server: FriendServer = { page: PAGE, bell: { asks: 0, unread: 0, invite: null }, board: BOARD, messages: [message("m1", false, "Arrays today?")] };
  const base = "/practice/demo/battles";
  const none = () => ({ status: 204, body: null });
  api.routes[`GET ${base}/bell`] = () => ({ body: server.bell });
  api.routes[`GET ${base}/board`] = () => ({ body: server.board });
  api.routes[`GET ${base}/friends`] = () => ({ body: server.page });
  api.routes[`PUT ${base}/chat`] = () => {
    server.page = { ...server.page, chat: "on" };
    return none();
  };
  for (const person of [ZOYA, "dev2345678", ME]) {
    api.routes[`GET ${base}/friends/${person}`] = () => ({ body: { person, name: person === ME ? "Player 48211" : "Player 30101", rating: 1200, state: person === ME ? "me" : "none" } });
    api.routes[`POST ${base}/friends/${person}`] = () => ({ body: { state: "asked" } });
    api.routes[`DELETE ${base}/friends/${person}`] = none;
    api.routes[`PUT ${base}/friends/${person}/block`] = none;
    api.routes[`GET ${base}/friends/${person}/messages`] = () => ({ body: { with: server.page.friends[0] ?? FRIEND, messages: server.messages, more: false } });
    api.routes[`POST ${base}/friends/${person}/messages`] = () => {
      const made = message(`m${server.messages.length + 1}`, true, "Yes, ten minutes");
      server.messages = [...server.messages, made];
      return { status: 201, body: made };
    };
  }
  api.routes[`POST ${base}/messages/m1/report`] = none;
  for (const id of [BATTLE, AGAIN]) {
    api.routes[`GET ${base}/${id}/opponent`] = () => ({ body: { them: { person: ZOYA, name: "kite_zoya", rating: 1190, state: "none", chat: false } } });
    api.routes[`GET ${base}/${id}/offered`] = () => ({ body: { to: null } });
    api.routes[`POST ${base}/${id}/decline`] = none;
  }
  return server;
}
