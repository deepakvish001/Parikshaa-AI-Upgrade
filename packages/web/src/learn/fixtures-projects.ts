import type { ProjectBoard, ProjectCard, ProjectPage, ProjectRunView, ProjectSubmissionView, ProjectTalk, ProjectTurn, ProjectVotes } from "@parikshaa/core/browser";
import { withEdits } from "@parikshaa/core/project-agent";
import type { FakeApi } from "./fake-api.tsx";

/** Projects' answers in the tests' fake API: one project, and its run as the server keeps it. A site has none unless a test asks: `projects(api)`. */
export const RUN = "b1000000-0000-4000-8000-000000000001";
const iso = (at: number) => new Date(at).toISOString();
const w = (text: string) => ({ en: text, hg: `${text} (hg)` });

export const CARD: ProjectCard = { slug: "seat-hold", title: "Seat Hold", summary: "Hold a seat, never sell it twice.", textLanguage: "en", kind: "build", difficulty: "medium", minutes: 45, topics: ["concurrency", "api-design"], languages: ["node", "python"], best: null };
const GROUPS = [
  { id: "basics", title: w("The basics"), worth: 60 },
  { id: "sold", title: w("Paid means sold"), worth: 40 },
];
const SHOWN = [{ id: "all-free", group: "basics", shown: true, title: w("All seats are free") }, { id: "pay-sold", group: "sold", shown: true, title: w("Paying sells it") }];
const HIDDEN = [{ id: "after-restart", group: "sold", shown: false, title: w("Sold stays sold after a restart") }];
export const START_FILE = "export const hold = () => null;\n";

export interface ProjectServer {
  votes: ProjectVotes;
  /** Null: the site has no such board. */
  board: ProjectBoard | null;
  run: ProjectRunView | null;
  /** Answers a submission: how many of the two groups hold, once it is read again. */
  points: 0 | 60 | 100;
  /** What the next PUT, POST or GET of the run is refused with. */
  refuse: { readonly status: number; readonly error: string } | null;
  startsLeft: number;
  /** Null: Sahayak is not in the workspace. */
  talk: ProjectTalk | null;
  /** What Sahayak says to the next messages, each once the talk is read again. */
  answers: Partial<ProjectTurn>[];
  /** The judge's word on each shown check of a Run. */
  passes: boolean;
}

export const submission = (points: number, late = false): ProjectSubmissionView => ({
  id: `s-${points}-${late}`,
  at: iso(Date.now()),
  after: 125,
  late,
  by: "learner",
  afterReference: false,
  withAi: false,
  points,
  parts: [
    { id: "basics", worth: 60, points: points >= 60 ? 60 : 0, passed: points >= 60 ? 1 : 0, of: 1 },
    { id: "sold", worth: 40, points: points === 100 ? 40 : 0, passed: points === 100 ? 2 : 1, of: 2 },
  ],
  checks: [
    { id: "all-free", status: points >= 60 ? "passed" : "wrong_answer", said: JSON.stringify({ message: w("GET /seats: expected `8`") }) },
    { id: "pay-sold", status: "passed", said: "{}" },
    { id: "after-restart", status: points === 100 ? "passed" : "wrong_answer", said: null },
  ],
});

export function projects(api: FakeApi, { others = [] }: { readonly others?: readonly ProjectCard[] } = {}): ProjectServer {
  const server: ProjectServer = { run: null, points: 60, refuse: null, startsLeft: 3, passes: true, votes: { helpful: null, interview: null, mine: { helpful: null, interview: null } }, board: null, talk: null, answers: [] };
  const base = "/practice/demo";
  const best = () => server.run?.best ?? server.run?.lateBest ?? null;
  const running = () => (server.run === null || server.run.state === "over" ? null : { runId: RUN, slug: "seat-hold", title: "Seat Hold", state: server.run.state, endsAt: server.run.endsAt, now: iso(Date.now()), best: best() });
  const refused = () => {
    const no = server.refuse;
    server.refuse = null;
    return no === null ? null : { status: no.status, body: { error: no.error, message: "" } };
  };
  const view = () => ({ body: { ...server.run!, now: iso(Date.now()) } });
  const change = (next: Partial<ProjectRunView>) => {
    server.run = { ...server.run!, ...next };
    return view();
  };
  const body = () => api.calls.at(-1)!.body as { files: Record<string, string>; saves: number; question: number; answer?: string; mark?: number };

  api.routes[`GET ${base}/projects`] = () => ({ body: { projects: [{ ...CARD, best: best() }, ...others], running: running() } });
  api.routes[`GET ${base}/projects/seat-hold`] = () => {
    const page: ProjectPage = {
      ...CARD, best: best(), ai: "allowed", brief: "## Background\n\nA cinema sells its seats.\n\n## Your task\n\nWrite who gets a seat.", groups: GROUPS, shownChecks: 2, hiddenChecks: 1, running: running(), startsLeft: server.startsLeft, votes: server.votes, board: server.board !== null,
      runs: server.run === null ? [] : [{ id: RUN, language: "node", state: server.run.state, startedAt: server.run.startedAt, best: server.run.best, lateBest: server.run.lateBest, submissions: server.run.submissions.length }],
    };
    return { body: page };
  };
  api.routes[`GET ${base}/projects/seat-hold/board`] = () => ({ body: server.board });
  api.routes[`PUT ${base}/projects/seat-hold/votes`] = () => {
    server.votes = { ...server.votes, mine: api.calls.at(-1)!.body as ProjectVotes["mine"] };
    return { body: server.votes };
  };
  api.routes[`POST ${base}/projects/seat-hold/runs`] = () => {
    const no = refused();
    if (no !== null) return no;
    const now = Date.now();
    server.run = {
      id: RUN, slug: "seat-hold", title: "Seat Hold", textLanguage: "en", state: "running", language: "node", startedAt: iso(now), endsAt: iso(now + 45 * 60_000), now: iso(now), extrasLeft: 3, endedBy: null,
      setup: { entry: "server.js", allowNew: false, runs: "server", start: "node server.js", packages: [], files: [{ path: "seats.js", content: START_FILE }, { path: "server.js", content: "// ours\n", readOnly: true }] },
      readme: "Change `seats.js` and nothing else.", files: { "seats.js": START_FILE }, saves: 0, groups: GROUPS, checks: SHOWN, hiddenChecks: 1,
      hints: [{ title: "Two people", steps: ["Look at the wait.", "Look after it."] }], submissions: [], queue: null, best: null, lateBest: null, runs: 0, explain: [], reference: "closed", sahayak: server.talk !== null, aiUse: { asked: 0, accepted: 0, rejected: 0 },
    };
    return { status: 201, body: view().body };
  };
  const at = `${base}/project-runs/${RUN}`;
  api.routes[`GET ${at}`] = () => {
    const no = refused();
    if (no !== null) return no;
    // A submission is judged by the second time it is asked for.
    if (server.run!.submissions[0]?.points === null) {
      const answer = view();
      const late = server.run!.state === "late";
      change({ submissions: [submission(server.points, late), ...server.run!.submissions.slice(1)], checks: [...SHOWN, ...HIDDEN], queue: null, [late ? "lateBest" : "best"]: Math.max(server.points, (late ? server.run!.lateBest : server.run!.best) ?? 0) });
      return answer;
    }
    return view();
  };
  api.routes[`PUT ${at}/files`] = () => {
    const no = refused();
    if (no !== null) return no;
    change({ files: body().files, saves: server.run!.saves + 1 });
    return { body: { saves: server.run!.saves } };
  };
  api.routes[`POST ${at}/run`] = () => ({
    body: { compiled: true, results: SHOWN.map(() => ({ input: "", expectedOutput: null, status: server.passes ? "passed" : "wrong_answer", stdout: JSON.stringify({ message: w("GET /seats: expected `8`"), seen: [], log: "hello from the server" }), result: null, stderr: "", timeMs: 5, memoryKb: null, checkerMessage: null })) },
  });
  api.routes[`GET ${base}/project-queue`] = () => ({ body: { ahead: 0 } });
  api.routes[`POST ${at}/submit`] = () => {
    const no = refused();
    if (no !== null) return no;
    const { files } = body();
    return { status: 202, body: change({ files, saves: server.run!.saves + 1, queue: 0, submissions: [{ ...submission(0, server.run!.state === "late"), id: `w-${server.run!.saves}`, points: null, parts: [], checks: [] }, ...server.run!.submissions] }).body };
  };
  const turns = (change: (turn: ProjectTurn) => ProjectTurn) => (server.talk = { ...server.talk!, turns: [...server.talk!.turns.slice(0, -1), change(server.talk!.turns.at(-1)!)] });
  const use = () => {
    const all = server.talk!.turns;
    server.run = { ...server.run!, aiUse: { asked: all.filter((t) => t.state === "answered").length, accepted: all.filter((t) => t.change?.said === "accepted").length, rejected: all.filter((t) => t.change?.said === "rejected").length } };
  };
  api.routes[`GET ${at}/talk`] = () => {
    if (server.talk?.turns.at(-1)?.state === "working") {
      turns((turn) => ({ ...turn, state: "answered", ...(server.answers.shift() ?? { answer: "Yes." }) }));
      use();
    }
    return { body: server.talk };
  };
  api.routes[`POST ${at}/ask`] = () => {
    const no = refused();
    if (no !== null) return no;
    const { text } = api.calls.at(-1)!.body as { text: string };
    server.talk = { ...server.talk!, left: server.talk!.left - 1, turns: [...server.talk!.turns, { n: server.talk!.turns.length + 1, at: iso(Date.now()), ask: text, state: "working", looked: [], answer: "", change: null }] };
    return { status: 202, body: server.talk };
  };
  for (const n of [1, 2, 3]) {
    api.routes[`POST ${at}/changes/${n}`] = () => {
      const no = refused();
      if (no !== null) return no;
      const { yes, reason } = api.calls.at(-1)!.body as { yes: boolean; reason: string };
      const { path, edits } = server.talk!.turns.at(-1)!.change!;
      if (yes) change({ files: { ...server.run!.files, [path]: withEdits(server.run!.files[path], edits)! }, saves: server.run!.saves + 1 });
      turns((turn) => ({ ...turn, change: { ...turn.change!, said: yes ? "accepted" : "rejected", reason } }));
      use();
      return { body: { talk: server.talk, files: server.run!.files, saves: server.run!.saves } };
    };
  }
  api.routes[`POST ${at}/extend`] = () => change({ extrasLeft: server.run!.extrasLeft - 1, endsAt: iso(Date.parse(server.run!.endsAt) + 15 * 60_000) });
  const EXPLAIN = [{ q: "Why is there no timer?", answer: null, good: null, mark: null }];
  api.routes[`POST ${at}/end`] = () => change({ state: "over", endedBy: "learner", ...(server.run!.submissions.length === 0 ? {} : { explain: EXPLAIN, reference: "open" as const }) });
  api.routes[`POST ${at}/words`] = () => {
    const { answer, mark } = body();
    const was = server.run!.explain[0]!;
    return change({ explain: [answer === undefined ? { ...was, mark: mark! } : { ...was, answer, good: "A timer can be late.", mark: null }] });
  };
  api.routes[`GET ${at}/reference`] = () => (change({ reference: "seen" }), { body: { files: { "seats.js": "export const right = 1;\n" }, editorial: "## Look and hold\n\nTogether.", textLanguage: "en" } });
  return server;
}
