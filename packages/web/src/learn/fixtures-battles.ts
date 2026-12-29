import type { BattleLobby, BattleView } from "@parikshaa/core/browser";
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
  recent: [{ id: BATTLE, kind: "quick", them: "kite_zoya", problem: "Pair with target sum", level: "easy", outcome: "won", change: 16, mine: 8, theirs: 3, tests: 8, at: "2026-12-29T10:00:00.000Z" }],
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
  tests: 8,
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
