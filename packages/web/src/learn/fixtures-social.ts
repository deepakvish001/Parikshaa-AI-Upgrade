import type { BoardMe, BoardPage, DiscussionPage, Post, Thread } from "@parikshaa/core/browser";
import type { Handler } from "./fake-api.tsx";

/** Lane B's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */

export const BOARD_ME: BoardMe = { joined: true, name: "Night Owl", points: 41, days: 4, rank: 5, pastEnd: false, hiddenReason: null, ageLocked: false, renameFrom: null, ratingShown: true };
export const BOARD: BoardPage = {
  period: "week",
  from: "2026-12-21",
  to: "2026-12-27",
  open: true,
  rows: [
    { rank: 1, name: "Quiet Cat", points: 80, days: 4, you: false },
    { rank: 2, name: "Blue Fox", points: 63, days: 4, you: false },
    { rank: 2, name: "Red Kite", points: 63, days: 4, you: false },
    { rank: 4, name: "Lime Tree", points: 44, days: 3, you: false },
    { rank: 5, name: "Night Owl", points: 41, days: 4, you: true },
  ],
  page: 1,
  pages: 1,
  me: BOARD_ME,
  noticeVersion: 2,
};
export const NOT_JOINED: BoardMe = { joined: false, name: null, points: null, days: null, rank: null, pastEnd: false, hiddenReason: null, ageLocked: false, renameFrom: null, ratingShown: false };

export const post = (id: string, body: string | null, more: Partial<Post> = {}): Post => ({
  id,
  author: { name: "Learner 1", username: null, team: false },
  mine: false,
  body,
  state: "up",
  hiddenReason: null,
  spoiler: false,
  locked: false,
  likes: 0,
  liked: false,
  createdAt: "2026-12-20T06:00:00.000Z",
  editedAt: null,
  canEdit: false,
  ...more,
});
export const THREADS: readonly Thread[] = [
  {
    ...post("t1", "Why does the map come **first**?\n\n```python\nseen = {}\n```", { likes: 3 }),
    replies: [
      post("r1", "So that a pair is met once.", { author: { name: "Learner 2", username: null, team: false }, mine: true, canEdit: true }),
      post("r2", "Learner 2 is right. See the editorial.", { author: { name: "Demo team", username: null, team: true } }),
    ],
    moreReplies: 1,
  },
  { ...post("t2", null, { spoiler: true, locked: true, author: { name: "asha-k", username: "asha-k", team: false } }), replies: [], moreReplies: 0 },
  { ...post("t3", null, { state: "deleted" }), replies: [post("r3", "Same here", { author: { name: "Learner 2", username: null, team: false } })], moreReplies: 0 },
];
export const DISCUSSION: DiscussionPage = { houseRules: "Be kind. Mark solutions as spoilers.", username: null, cannotPost: null, total: 2, threads: THREADS, next: null };
export const NO_DISCUSSION: DiscussionPage = { ...DISCUSSION, total: 0, threads: [] };

export const SOCIAL_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/board": () => ({ body: BOARD }),
  "PUT /practice/demo/board/me": () => ({ body: BOARD }),
  "GET /practice/demo/discussion/problem/two-sum": () => ({ body: DISCUSSION }),
  "GET /practice/demo/discussion/lesson/stack-lifo": () => ({ body: NO_DISCUSSION }),
  "GET /practice/demo/discussion-posts/t1": () => ({ body: { kind: "problem", slug: "two-sum", title: "Two sum", thread: { ...THREADS[0]!, replies: [...THREADS[0]!.replies, post("r9", "One more.")], moreReplies: 0 } } }),
};
