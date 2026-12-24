import type { ContestListView, ContestRatingView, ListedContest } from "./api-contests.ts";
import type { Handler } from "./fake-api.tsx";

/** Lane F's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */
const listed = (over: Partial<ListedContest> & Pick<ListedContest, "slug" | "title">): ListedContest => ({
  kind: "proctored",
  when: "upcoming",
  startsAt: "2026-12-27T13:30:00.000Z",
  endsAt: "2026-12-27T15:30:00.000Z",
  problems: 4,
  people: null,
  preset: "strict",
  rated: true,
  invited: false,
  resultsOut: false,
  mine: null,
  entered: false,
  result: null,
  after: { released: false, practice: false },
  ...over,
});
export const CONTEST_LIST: ContestListView = {
  title: "Contests",
  lede: "Timed coding rounds with a real rank.",
  contests: [
    listed({ slug: "new-year-cup", title: "New Year Cup", people: 214, mine: "registered" }),
    listed({ slug: "weekly-14", title: "Weekly 14", kind: "practice", preset: null, startsAt: "2026-12-28T13:30:00.000Z", endsAt: "2026-12-28T15:00:00.000Z" }),
    listed({ slug: "december-cup", title: "December Cup", when: "past", startsAt: "2026-12-20T10:00:00.000Z", endsAt: "2026-12-20T12:00:00.000Z", resultsOut: true, mine: "registered", entered: true, people: 180, result: { rank: 12, field: 160, change: 41 }, after: { released: true, practice: true } }),
    listed({ slug: "weekly-13", title: "Weekly 13", kind: "practice", preset: null, when: "past", startsAt: "2026-12-13T13:30:00.000Z", endsAt: "2026-12-13T15:00:00.000Z", resultsOut: true, mine: "took", entered: true, result: { rank: 30, field: 90, change: -8 }, after: { released: false, practice: true } }),
  ],
  runs: [],
};
export const CONTEST_RATING: ContestRatingView = {
  rating: 1533,
  title: "Coder",
  best: 1533,
  contests: 2,
  topThree: 0,
  next: { name: "Expert", from: 1600, toGo: 67 },
  bands: [
    { from: 0, name: "Newbie" },
    { from: 1200, name: "Learner" },
    { from: 1400, name: "Coder" },
    { from: 1600, name: "Expert" },
    { from: 1900, name: "Master" },
    { from: 2200, name: "Grandmaster" },
  ],
  history: [
    { kind: "practice", slug: "weekly-13", title: "Weekly 13", rank: 30, field: 90, before: 1500, after: 1492, at: "2026-12-13T15:00:00.000Z" },
    { kind: "proctored", slug: "december-cup", title: "December Cup", rank: 12, field: 160, before: 1492, after: 1533, at: "2026-12-22T10:00:00.000Z" },
  ],
};
export const CONTESTS_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/contest-list": () => ({ body: CONTEST_LIST }),
  "GET /practice/demo/contest-runs": () => ({ body: { runs: [] } }),
  "GET /practice/demo/contest-rating": () => ({ body: CONTEST_RATING }),
};
