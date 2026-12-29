import { readFile, writeFile } from "node:fs/promises";
import { hashPassword } from "@parikshaa/api";
import { connect } from "@parikshaa/store";
import { ContestApi, DEVICE_HEADER, jpegOf, moveStart, PASSED_CHECK, seedContest, seedLearners, type SeededContest } from "./contest-seed.js";
import { ownerUrl, resetDatabase } from "./database.js";
import { startServer } from "./harness.js";

/**
 * Load for a proctored contest (docs/learn/CONTEST.md §8.2 C6, §9.5 #6, #25): thousands in one Strict contest, on the
 * exam's own routes.
 *
 * Every candidate registers, passes the system check, agrees to the notice, enters the lobby and sends the identity
 * photos; then, as a Strict page does, a beat every 15 s, a webcam photo every minute (about 25 KB) and a picture of the
 * screen every two minutes (about 120 KB), from the lobby to the end. At the start each opens the problems and works
 * through them as contest-load.ts's learners do: reads one, runs it on the examples, submits (a third wrong first),
 * looks at the board now and then. Alongside, `slow` attempts submit a program that never ends (SLEEP_FOREVER, the
 * simulated runner holds it for its time limit) over and over until the judge's budget for them is spent: the judge must
 * stay fair to everyone else (§9.5 #6). The judge is the simulated runner, `runnerMs` a program, `concurrency` at once.
 *
 *   npm run contest-exam-load -w @parikshaa/e2e -- [candidates=2000] [minutes=5] [runnerMs=400] [concurrency=32] [slow=20] [phases=both]
 *
 * `phases=both` (the default, when there are slow attempts) runs the contest twice, each on a fresh database and server:
 * first without the slow attempts, then with them, and compares everyone else's verdict p95 (§9.5 #6: the slow attempts
 * may add at most {@link SLOW_TOLERANCE} of it, and a second). `phases=one` runs only the second. For a diagnosis,
 * CONTEST_LOAD_BOARD=off leaves out the candidates' looks at the board (`GET board`). CONTEST_LOAD_CHECKS=on gives the
 * contest its own checks (docs/learn/PROOF-BUILD.md, P3): each candidate an order, a page code and one of six sets of
 * hidden tests, to hold against a run without them.
 *
 * Reports latency per route, every error, the verdict's time from Submit to its answer (the page waits for it, or polls
 * its list while the judge is busy), and how many bytes of photos arrived a second; checks the database at the end. One
 * machine plays everyone and runs the server and the database (and here, other work too), so the numbers are a floor
 * for a real deployment, not a ceiling. The server's per-address rate limits are off (every candidate here is one
 * address); each attempt's own limits (submissions, judge time, photos a minute) stay.
 */

const count = Number.parseInt(process.argv[2] ?? "2000", 10);
const minutes = Number.parseFloat(process.argv[3] ?? "5");
const runnerMs = Number.parseInt(process.argv[4] ?? "400", 10);
const concurrency = Number.parseInt(process.argv[5] ?? "32", 10);
const slowCount = Math.min(count, Number.parseInt(process.argv[6] ?? "20", 10));
const phases = process.argv[7] === "one" || slowCount === 0 ? "one" : "both";
const lookAtBoard = process.env["CONTEST_LOAD_BOARD"] !== "off";
const withChecks = process.env["CONTEST_LOAD_CHECKS"] === "on";
/** How much the slow attempts may add to everyone else's verdict p95 (§9.5 #6), over a second's noise. */
const SLOW_TOLERANCE = 0.25;
/** The contest's targets (CONTEST.md §8.2 C6). */
const TARGETS = { beatP95: 300, photoP95: 800, verdictP95: 10_000 } as const;
const PORT = Number.parseInt(process.env["E2E_LOAD_PORT"] ?? "4212", 10);

const BEAT_MS = 15_000;
const WEBCAM_MS = 60_000;
const SCREEN_MS = 120_000;
const WEBCAM = jpegOf(25_000);
const SCREEN = jpegOf(120_000);
const SOLUTION = "a, b = map(int, input().split())\nprint(a + b)\n";
const NEVER_ENDS = "import time\n# SLEEP_FOREVER\nwhile True:\n    time.sleep(1)\n";

/** Five more sets of hidden tests a problem, straight into the database: making them (contest-own-tests.ts) is done long before a contest and is not what this measures. */
async function otherSets(contest: SeededContest): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const problems = await sql.query<{ question_id: string }>(`SELECT question_id FROM exam_contest_problems WHERE org_id = $1 AND contest_id = $2`, [contest.org, contest.contestId]);
    for (const { question_id } of problems) {
      await sql.query(`INSERT INTO contest_own_tests (org_id, contest_id, question_id, state, wanted) VALUES ($1, $2, $3, 'ready', 5) ON CONFLICT (org_id, contest_id, question_id) DO UPDATE SET state = 'ready', claim = NULL`, [contest.org, contest.contestId, question_id]);
      for (let n = 1; n <= 5; n++) {
        const hidden = [1, 2].map((i) => ({ id: `hidden-${i}`, input: `${n * 7 + i} ${n * 11}\n`, expected: `${n * 18 + i}\n`, hidden: true, weight: 1 }));
        const tests = [{ id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 }, ...hidden];
        await sql.query(`INSERT INTO contest_own_test_sets (org_id, contest_id, question_id, n, tests, measured) VALUES ($1, $2, $3, $4, $5::jsonb, '{"bytes":1,"baseBytes":1,"times":[]}') ON CONFLICT (org_id, contest_id, question_id, n) DO UPDATE SET tests = EXCLUDED.tests`, [contest.org, contest.contestId, question_id, n, JSON.stringify(tests)]);
      }
    }
  } finally {
    await sql.end();
  }
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, Math.max(0, ms)));
const jitter = (ms: number) => ms * (0.5 + Math.random());

interface Sample {
  readonly route: string;
  /** When it was sent (performance.now()). */
  readonly at: number;
  readonly ms: number;
  readonly status: number;
  readonly code: string | null;
}
let samples: Sample[] = [];
/** Submit to verdict, by kind of attempt: what the candidate waits for. */
let verdicts: { readonly slow: boolean; readonly ms: number; readonly verdict: string }[] = [];
let photoBytes = 0;

/** A request timed and recorded; refusals are kept with their code. */
async function timed<T>(route: string, request: () => Promise<Response>): Promise<{ status: number; body: T | null; code: string | null }> {
  const started = performance.now();
  try {
    const res = await request();
    const text = await res.text();
    let body: unknown = null;
    try {
      body = text === "" ? null : JSON.parse(text);
    } catch {
      body = null;
    }
    const code = res.ok ? null : ((body as { error?: string } | null)?.error ?? null);
    samples.push({ route, at: started, ms: performance.now() - started, status: res.status, code });
    return { status: res.status, body: res.ok ? (body as T) : null, code };
  } catch {
    samples.push({ route, at: started, ms: performance.now() - started, status: 0, code: "network" });
    return { status: 0, body: null, code: "network" };
  }
}

/**
 * Refusals that are the system working, not failing: a never-ending program's attempt told its judge time is spent, or
 * to slow down. Only on that route: anyone else refused is an error.
 */
const expected = (s: Sample) => s.route === "POST submit (never ends)" && (s.code === "judge_budget_spent" || s.code === "submission_limit" || s.code === "rate_limited");
const isError = (s: Sample) => (s.status < 200 || s.status >= 300) && !expected(s);

function percentile(sorted: readonly number[], p: number): number {
  if (sorted.length === 0) return 0;
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))]!;
}

function p95Of(route: string, from = 0, to = samples.length): number {
  return percentile(
    samples
      .slice(from, to)
      .filter((s) => s.route === route && s.status >= 200 && s.status < 300)
      .map((s) => s.ms)
      .sort((a, b) => a - b),
    95,
  );
}

function report(title: string, from: number, to: number): string {
  const byRoute = new Map<string, Sample[]>();
  for (const s of samples.slice(from, to)) byRoute.set(s.route, [...(byRoute.get(s.route) ?? []), s]);
  const lines = [`\n${title}`, "route".padEnd(40) + "count".padStart(7) + "errors".padStart(8) + "p50".padStart(8) + "p95".padStart(8) + "p99".padStart(8) + "max".padStart(8)];
  for (const [route, list] of [...byRoute].sort((a, b) => b[1].length - a[1].length)) {
    const ms = list.map((s) => s.ms).sort((a, b) => a - b);
    const refused = list.filter((s) => s.status < 200 || s.status >= 300);
    const kinds = [...new Set(refused.map((e) => `${e.status}${e.code === null ? "" : ` ${e.code}`}`))].map((k) => `${k}×${refused.filter((e) => `${e.status}${e.code === null ? "" : ` ${e.code}`}` === k).length}`).join(", ");
    lines.push(
      route.padEnd(40) +
        String(list.length).padStart(7) +
        String(list.filter(isError).length).padStart(8) +
        [50, 95, 99, 100].map((p) => `${Math.round(percentile(ms, p))}`.padStart(8)).join("") +
        (kinds === "" ? "" : `   ${kinds}`),
    );
  }
  return lines.join("\n");
}

interface Seat {
  readonly n: number;
  readonly slow: boolean;
  readonly learner: ContestApi;
  attempt: ContestApi | null;
  deviceId: string;
  revealAt: number;
}

/** Register, check, agree and enter, then the identity photos: a page's lobby, through the API. */
async function enter(contest: SeededContest, seat: Seat, notice: { version: number; hash: string } | null, rulesVersion: string): Promise<boolean> {
  const path = `/practice/${contest.site}/proctored-contests/${contest.slug}`;
  const me = seat.learner;
  if ((await timed("POST registration", () => me.call("POST", `${path}/registration`, { displayName: `Cand ${seat.n}`, adult: true, rulesVersion }))).status !== 201) return false;
  if ((await timed("POST check", () => me.call("POST", `${path}/check`, PASSED_CHECK))).status >= 300) return false;
  const entered = await timed<{ attemptToken: string; revealAt: string }>("POST enter", () =>
    me.call("POST", `${path}/enter`, { deviceId: seat.deviceId, camera: true, ...(notice === null ? {} : { consent: { noticeVersion: notice.version, noticeHash: notice.hash } }) }),
  );
  if (entered.body === null) return false;
  seat.attempt = me.as(entered.body.attemptToken, { [DEVICE_HEADER]: seat.deviceId });
  seat.revealAt = Date.parse(entered.body.revealAt);
  const identity = await timed("POST identity", () => seat.attempt!.call("POST", "/attempts/me/identity", { selfie: WEBCAM, id: WEBCAM }));
  if (identity.status < 300) photoBytes += 2 * (WEBCAM.length * 3) / 4;
  return identity.status < 300;
}

/** What a Strict page sends by itself until `until`: the beat, the webcam's photos, the screen's pictures. */
async function proctor(seat: Seat, until: number, letter: () => string | null): Promise<void> {
  const a = seat.attempt!;
  const beats = (async () => {
    await pause(Math.random() * BEAT_MS);
    while (Date.now() < until) {
      const answer = await timed<{ revealAt: string }>("POST beat", () =>
        a.call("POST", "/attempts/me/contest/beat", {
          deviceId: seat.deviceId,
          visible: true,
          focus: true,
          fullscreen: true,
          screenShare: true,
          cameraOn: true,
          face: "one",
          eye: "none",
          online: true,
          queued: 0,
          letter: letter(),
        }),
      );
      if (answer.body !== null) seat.revealAt = Date.parse(answer.body.revealAt);
      await pause(Math.min(BEAT_MS, until - Date.now()));
    }
  })();
  const webcam = (async () => {
    await pause(Math.random() * WEBCAM_MS);
    while (Date.now() < until) {
      const sent = await timed("POST webcam photo", () => a.call("POST", "/attempts/me/snapshots", { image: WEBCAM }));
      if (sent.status < 300) photoBytes += (WEBCAM.length * 3) / 4;
      await pause(Math.min(WEBCAM_MS, until - Date.now()));
    }
  })();
  const screen = (async () => {
    await pause(Math.random() * SCREEN_MS);
    while (Date.now() < until) {
      const sent = await timed("POST screen picture", () => a.call("POST", "/attempts/me/screen-snapshots", { image: SCREEN, trigger: "interval" }));
      if (sent.status < 300) photoBytes += (SCREEN.length * 3) / 4;
      await pause(Math.min(SCREEN_MS, until - Date.now()));
    }
  })();
  await Promise.all([beats, webcam, screen]);
}

/** Submit and wait for the verdict as the page does: the answer, or, while the judge is busy, the own list every 2 s. */
async function submit(seat: Seat, letter: string, source: string, until: number): Promise<string | null> {
  const a = seat.attempt!;
  const started = performance.now();
  const sent = await timed<{ submissionId: string; verdict: string }>(seat.slow ? "POST submit (never ends)" : "POST submit", () => a.call("POST", "/attempts/me/contest/submit", { letter, language: "python", source }));
  if (sent.body === null) return sent.code;
  let verdict = sent.body.verdict;
  while (verdict === "pending" && Date.now() < until + 120_000) {
    await pause(2_000);
    const list = await timed<{ submissions: { submissionId: string; verdict: string }[] }>("GET own submissions", () => a.call("GET", `/attempts/me/contest/submissions?letter=${letter}`));
    verdict = list.body?.submissions.find((s) => s.submissionId === sent.body!.submissionId)?.verdict ?? verdict;
  }
  verdicts.push({ slow: seat.slow, ms: performance.now() - started, verdict });
  return verdict;
}

/** A candidate's contest from the start: the problems opened, then each read, run and submitted; the board now and then. */
async function compete(seat: Seat, letters: readonly string[], endsAt: number, onLetter: (l: string) => void): Promise<void> {
  const a = seat.attempt!;
  // The start as the beats last said it (it moves when the contest is postponed, or here, brought forward).
  while (Date.now() < seat.revealAt && Date.now() < endsAt) await pause(1_000);
  await pause(Math.random() * 5_000);
  for (let tries = 0; ; tries++) {
    const view = await timed<{ problems?: unknown[] }>("GET attempt (start)", () => a.call("GET", "/attempts/me/contest"));
    if (view.status === 200 && JSON.stringify(view.body).includes("Read two integers")) break;
    if (tries > 30 || Date.now() > endsAt) return;
    await pause(2_000);
  }
  if (seat.slow) {
    onLetter("A");
    while (Date.now() < endsAt - 1_000) {
      const verdict = await submit(seat, "A", NEVER_ENDS, endsAt);
      if (verdict === "judge_budget_spent" || verdict === "submission_limit" || verdict === null) return;
      // Told to slow down, or a verdict read: the page's Submit again a few seconds on, as a person presses it.
      await pause(verdict === "rate_limited" ? 10_000 : jitter(4_000));
    }
    return;
  }
  let nextBoard = Date.now() + jitter(20_000);
  for (const letter of letters) {
    if (Date.now() >= endsAt - 2_000) return;
    onLetter(letter);
    await pause(jitter(10_000));
    if (Date.now() >= endsAt - 1_000) return;
    await timed("POST run", () => a.call("POST", "/attempts/me/contest/run", { letter, language: "python", source: SOLUTION }));
    const tries = Math.random() < 1 / 3 ? ["# WRONG\nprint(0)\n", SOLUTION] : [SOLUTION];
    for (const source of tries) {
      await pause(jitter(8_000));
      if (Date.now() >= endsAt - 500) return;
      await submit(seat, letter, source, endsAt);
    }
    if (lookAtBoard && Date.now() >= nextBoard) {
      await timed("GET board", () => a.call("GET", "/attempts/me/contest/board"));
      nextBoard = Date.now() + jitter(20_000);
    }
  }
}

/** At most `limit` of `work` at once, as a lobby fills over a few minutes rather than in one instant. */
async function pool<T>(items: readonly T[], limit: number, work: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) await work(items[next++]!);
    }),
  );
}

/** The API process's resident memory, in MB (Linux), or null. */
async function rssMb(pid: number | undefined): Promise<number | null> {
  if (pid === undefined) return null;
  const status = await readFile(`/proc/${pid}/status`, "utf8").catch(() => "");
  const kb = /VmRSS:\s+(\d+)/.exec(status)?.[1];
  return kb === undefined ? null : Math.round(Number(kb) / 1024);
}

interface Phase {
  readonly slow: number;
  readonly text: string;
  readonly errors: number;
  readonly entered: number;
  readonly beatP95: number;
  readonly photoP95: number;
  /** Everyone else's verdict, Submit to answer. */
  readonly verdictP50: number;
  readonly verdictP95: number;
}

/** One contest, from an empty database and a fresh server: the lobby, then `minutes` of contest with `slow` slow attempts. */
async function phase(slow: number): Promise<Phase> {
  samples = [];
  verdicts = [];
  photoBytes = 0;
  process.stdout.write(`\n${count} candidates (${slow} with a program that never ends) in a ${minutes}-minute Strict contest, judge ${concurrency} at once at ~${runnerMs} ms a program${lookAtBoard ? "" : ", no looks at the board"}\n`);
  await resetDatabase(hashPassword);
  const server = await startServer({
    port: PORT,
    reset: false,
    env: {
      E2E_RUNNER: "simulated",
      E2E_RUNNER_MS: String(runnerMs),
      JUDGE_CONCURRENCY: String(concurrency),
      JUDGE_QUEUE_MAX: String(count * 2),
      JUDGE_WAIT_MS: "120000",
      // The sweep as main.ts runs it.
      E2E_CONTEST_SWEEP_MS: "15000",
      DATABASE_POOL_MAX: process.env["DATABASE_POOL_MAX"] ?? "20",
    },
  });
  try {
    const contest = await seedContest(server.base, hashPassword, { preset: "strict", minutes, problems: 3, startsInMs: 25 * 60_000, ...(withChecks ? { checks: ["order", "watermark", "hiddenNumbers"] as const } : {}) });
    if (withChecks) await otherSets(contest);
    const seeded = Date.now();
    const learners = await seedLearners(contest.org, count, "Cand", hashPassword);
    process.stdout.write(`seeded ${count} learners in ${((Date.now() - seeded) / 1000).toFixed(1)}s\n`);
    const anyone = new ContestApi(server.base, learners[0]!.token);
    const brief = await anyone.json<{ rulesVersion: string; notice: { version: number; hash: string } | null }>("GET", `/practice/${contest.site}/proctored-contests/${contest.slug}`);
    const seats: Seat[] = learners.map((l, i) => ({ n: i + 1, slow: i < slow, learner: new ContestApi(server.base, l.token), attempt: null, deviceId: `load-${i + 1}-${contest.slug}`, revealAt: 0 }));

    // The lobby, 100 pages at a time.
    const lobbyStarted = Date.now();
    let entered = 0;
    await pool(seats, 100, async (seat) => {
      if (await enter(contest, seat, brief.notice, brief.rulesVersion)) entered += 1;
    });
    const lobbyMs = Date.now() - lobbyStarted;
    process.stdout.write(`${entered} of ${count} in the lobby in ${(lobbyMs / 1000).toFixed(1)}s\n`);
    const lobbyEnd = samples.length;

    // The start, 45 s away: beats and photos from the lobby on.
    await moveStart(contest, 45_000);
    const startsAt = Date.now() + 45_000;
    const startsAtPerf = performance.now() + 45_000;
    const endsAt = startsAt + minutes * 60_000;
    const inside = seats.filter((s) => s.attempt !== null);
    const letters = contest.problems.map((p) => p.letter);
    const peaks = { waiting: 0, running: 0 };
    let watching = true;
    const watch = (async () => {
      while (watching) {
        const j = await contest.owner.json<{ running: number; waiting: Record<string, number> }>("GET", `/contests/${contest.contestId}/judge`).catch(() => null);
        if (j !== null) {
          peaks.waiting = Math.max(peaks.waiting, Object.values(j.waiting).reduce((a, b) => a + b, 0));
          peaks.running = Math.max(peaks.running, j.running);
        }
        await pause(5_000);
      }
    })();
    const rssBefore = await rssMb(server.process.pid);
    const started = Date.now();
    await Promise.all(
      inside.map(async (seat) => {
        let open: string | null = null;
        await Promise.all([proctor(seat, endsAt, () => open), compete(seat, letters, endsAt, (l) => (open = l))]);
      }),
    );
    const ranFor = (Date.now() - started) / 1000;
    const rssAfter = await rssMb(server.process.pid);
    watching = false;
    await watch;
    const judge = await contest.owner.json<unknown>("GET", `/contests/${contest.contestId}/judge`).catch(() => null);

    const sql = connect(ownerUrl, { max: 2 });
    const [db] = await sql.query<{ submissions: string; judged: string; snapshots: string; screens: string; attempts: string }>(
      `SELECT (SELECT count(*) FROM contest_submissions WHERE org_id = $1) AS submissions,
              (SELECT count(*) FROM contest_submissions WHERE org_id = $1 AND verdict <> 'pending') AS judged,
              (SELECT count(*) FROM proctor_media WHERE org_id = $1 AND kind = 'snapshot') AS snapshots,
              (SELECT count(*) FROM proctor_media WHERE org_id = $1 AND kind = 'screen') AS screens,
              (SELECT count(*) FROM attempts WHERE org_id = $1) AS attempts`,
      [contest.org],
    );
    await sql.end();

    const normal = verdicts.filter((v) => !v.slow).map((v) => v.ms).sort((a, b) => a - b);
    const slowVerdicts = verdicts.filter((v) => v.slow);
    const errors = samples.filter(isError).length;
    const beatP95 = p95Of("POST beat", lobbyEnd);
    const photoP95 = Math.max(p95Of("POST webcam photo", lobbyEnd), p95Of("POST screen picture", lobbyEnd));
    const verdictP95 = percentile(normal, 95);
    // What the judge was asked for at the start, against what it can do: every program sent (runs and submits) in the
    // contest's first 30 s, a second, and the judge's `concurrency` at ~`runnerMs` each.
    const programs = samples.filter((x) => (x.route === "POST run" || x.route.startsWith("POST submit")) && x.at >= startsAtPerf && x.at < startsAtPerf + 30_000).length;
    const text = [
      report(`The lobby: ${entered} of ${count} entered in ${(lobbyMs / 1000).toFixed(0)}s, 100 pages at a time`, 0, lobbyEnd),
      report(`The contest: ${samples.length - lobbyEnd} requests in ${ranFor.toFixed(0)}s (${((samples.length - lobbyEnd) / ranFor).toFixed(0)} req/s on average)`, lobbyEnd, samples.length),
      `\nverdict, Submit to answer (${normal.length} submissions${slow > 0 ? ", the slow attempts' left out" : ""}): p50 ${Math.round(percentile(normal, 50))} ms, p95 ${Math.round(verdictP95)} ms, p99 ${Math.round(percentile(normal, 99))} ms, max ${Math.round(percentile(normal, 100))} ms`,
      slow === 0
        ? "never-ending programs: none in this phase"
        : `never-ending programs: ${slow} attempts, ${slowVerdicts.length} judged (${[...new Set(slowVerdicts.map((v) => v.verdict))].join(", ") || "none"}), each verdict p50 ${Math.round(percentile(slowVerdicts.map((v) => v.ms).sort((x, y) => x - y), 50))} ms`,
      `the judge at the start: ${(programs / 30).toFixed(0)} programs a second sent in the contest's first 30 s; it does about ${((concurrency * 1000) / runnerMs).toFixed(0)} a second (${concurrency} at once at ~${runnerMs} ms)`,
      `photos in: ${(photoBytes / 1_048_576).toFixed(1)} MB, ${(photoBytes / 1_048_576 / ((Date.now() - lobbyStarted) / 1000)).toFixed(2)} MB/s from the lobby to the end`,
      `judge: ${concurrency} at once; at the busiest ${peaks.running} running and ${peaks.waiting} waiting; at the end ${JSON.stringify(judge)}`,
      `API process memory: ${rssBefore ?? "?"} MB at the start, ${rssAfter ?? "?"} MB at the end`,
      `database: ${db!.attempts} attempts, ${db!.submissions} submissions (${db!.judged} judged), ${db!.snapshots} webcam photos, ${db!.screens} screen pictures`,
      `\ntargets (CONTEST.md §8.2 C6): errors ${errors} (0), beat p95 ${Math.round(beatP95)} ms (< ${TARGETS.beatP95}), photo p95 ${Math.round(photoP95)} ms (< ${TARGETS.photoP95}), verdict p95 ${Math.round(verdictP95)} ms (< ${TARGETS.verdictP95} at 32 at once)`,
    ].join("\n");
    process.stdout.write(`${text}\n`);
    return { slow, text, errors, entered, beatP95, photoP95, verdictP50: percentile(normal, 50), verdictP95 };
  } finally {
    await server.stop();
  }
}

async function main() {
  const runs: Phase[] = [];
  if (phases === "both") runs.push(await phase(0));
  runs.push(await phase(slowCount));
  const last = runs[runs.length - 1]!;
  const met = (p: Phase) => p.errors === 0 && p.entered === count && p.beatP95 < TARGETS.beatP95 && p.photoP95 < TARGETS.photoP95 && p.verdictP95 < TARGETS.verdictP95;
  const lines = runs.map((p, i) => `\n== Phase ${i + 1} of ${runs.length}: ${p.slow === 0 ? "no slow attempts" : `${p.slow} slow attempts`} ==\n${p.text}`);
  let fair = true;
  if (runs.length === 2) {
    const [base, withSlow] = runs as [Phase, Phase];
    const allowed = base.verdictP95 * (1 + SLOW_TOLERANCE) + 1_000;
    fair = withSlow.verdictP95 <= allowed;
    lines.push(
      `\nthe slow attempts and everyone else (§9.5 #6): verdict p50 ${Math.round(base.verdictP50)} → ${Math.round(withSlow.verdictP50)} ms, p95 ${Math.round(base.verdictP95)} → ${Math.round(withSlow.verdictP95)} ms ` +
        `(${base.verdictP95 > 0 ? `${withSlow.verdictP95 >= base.verdictP95 ? "+" : ""}${Math.round(((withSlow.verdictP95 - base.verdictP95) / base.verdictP95) * 100)}%` : "-"}); allowed up to ${Math.round(allowed)} ms (+${SLOW_TOLERANCE * 100}% and 1 s): ${fair ? "within" : "NOT within"}`,
    );
  }
  lines.push(`\nall targets met: ${runs.every(met) && fair ? "yes" : "no"}`);
  const text = lines.join("\n");
  process.stdout.write(`${text}\n`);
  await writeFile(`contest-exam-${count}${withChecks ? "-checks" : ""}.txt`, `${new Date().toISOString()}\nnpm run contest-exam-load -- ${count} ${minutes} ${runnerMs} ${concurrency} ${slowCount} ${phases}${lookAtBoard ? "" : " (CONTEST_LOAD_BOARD=off)"}${withChecks ? " (CONTEST_LOAD_CHECKS=on)" : ""}\n${text}\n`);
  process.exitCode = runs.every(met) && fair && last.entered === count ? 0 : 1;
}

await main();
