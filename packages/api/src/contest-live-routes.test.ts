import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS, attemptId, candidateId, examId, orgId, type ProctoringPolicy } from "@parikshaa/core";
import {
  ContestLiveStore,
  DataKeys,
  InvitationStore,
  LedgerStore,
  ProctorStore,
  pgliteExecutor,
  staffScope,
  type IdentityStore,
  type SqlExecutor,
} from "@parikshaa/store";
import { AttemptTokens, type AttemptClaims } from "./auth.js";
import { ContestLiveService, examControls, type ContestView } from "./contest-live.js";
import { FACTS_KEEP_MS, SessionLock } from "./contest-lock.js";
import { ContestSweep, advisoryExclusive, type Exclusive } from "./contest-sweep.js";
import type { ContestServices } from "./contest-wiring.js";
import { ProctorService, typingBurst } from "./proctoring.js";
import type { ExamService } from "./service.js";
import type { Actor } from "./staff-auth.js";
import { DATA_KEY, TOKEN_SECRET, addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A proctored contest while it runs (docs/learn/CONTEST.md §5.2, §5.4, §5.6, §5.9, §9.5 #8, #14, #15; lane C1b): the
 * session lock on every attempt request, the beat, the wall, warnings, announcements, clarifications, pauses,
 * extensions (capped at the contest's end for an invigilator), reopening, ending and voiding, one candidate's record,
 * the page's events and screen pictures, and the sweep's clock and the server's own signals. Runs as `parikshaa_app`.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const MIN = 60_000;
const T0 = Date.parse("2027-01-10T10:05:00.000Z");
const START = T0 - 5 * MIN;
const END = T0 + 115 * MIN;
const E = examId("e-cup");
const PLAIN = examId("e-plain");
const A1 = attemptId("att-1");
const A2 = attemptId("att-2");
const DEV1 = "tab-0000000001";
const DEV2 = "tab-0000000002";
const STRICT: ProctoringPolicy = { ...PROCTORING_PRESETS.strict, fullscreen: { enforce: true, autoSubmitAfter: 3 }, tabSwitchAutoSubmitAfter: 4 };
const jpeg = (fill: number, size = 400) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(size, fill)]).toString("base64");

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let identity: IdentityStore;
let store: LedgerStore;
let service: ExamService;
let live: ContestLiveStore;
let proctor: ProctorStore;
let liveService: ContestLiveService;
let lock: SessionLock;
let sweep: ContestSweep;
let owner = "";
let invigilator = "";
let reviewer = "";
let tok1 = "";
let tok2 = "";
let viewJoined = true;
const warned: string[] = [];
/** Every statement any store runs, the server's own included (the beat's budget, §5.4): counted while `counting.on`. */
const counting = { on: false, statements: [] as string[] };

/** The contest's services, joined after the server is built (its routes read them per request). */
const holder: { -readonly [K in keyof ContestServices]: ContestServices[K] } = {};

/** C1a's view of the contest, as the live routes that answer with it need it: here from the live store's reads. */
async function view(_actor: unknown, id: string): Promise<ContestView> {
  const c = (await live.contest(S, id))!;
  return {
    id,
    examId: c.examId,
    slug: c.slug,
    title: c.title,
    description: "",
    visibility: "listed",
    rated: true,
    state: c.state,
    registrationOpensAt: null,
    registrationClosesAt: null,
    lobbyMinutes: c.lobbyMinutes,
    startsAt: c.startsAt,
    endsAt: c.endsAt,
    lateEntryMinutes: c.lateEntryMinutes,
    scoring: c.scoring,
    penaltyMinutes: 20,
    wrongPenaltyPoints: 0,
    freezeMinutes: c.freezeMinutes,
    results: c.results,
    feedback: "first_failure",
    maxSubmitsPerProblem: 50,
    languages: ["cpp"],
    preset: "strict",
    proctoring: STRICT,
    eligibility: { kind: "open" },
    capacity: null,
    adultsOnly: false,
    appealDays: 7,
    mediaKeepDays: 90,
    identityReviewTop: 100,
    lab: { networks: [], startTogether: false },
    pausedAt: c.pausedAt,
    lobbyOpensAt: new Date(Date.parse(c.startsAt) - c.lobbyMinutes * MIN).toISOString(),
    problems: [],
    registrations: { registered: 2, checked: 0, entered: 2, withdrawn: 0, disqualified: 0 },
    checklist: [],
    minReviewers: 1,
    createdBy: "u-owner",
    createdAt: c.updatedAt,
    updatedAt: c.updatedAt,
    scheduledBy: null,
    scheduledAt: null,
    endedBy: null,
    endedAt: null,
    endReason: null,
    resultsPublishedBy: null,
    resultsPublishedAt: null,
  };
}

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(T0);
  viewJoined = true;
  warned.length = 0;
  for (const key of Object.keys(holder)) delete holder[key as keyof ContestServices];
  db = await freshDatabase();
  counting.on = false;
  counting.statements = [];
  sql = countedExecutor(pgliteExecutor(db));
  ({ app, identity, store, service } = await wire(sql, { client: {} as unknown as Anthropic, now: () => Date.now(), server: { contests: holder } }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Olivia Owner");
  await addStaff(identity, org, "inv@nit.test", "invigilator", "Ivan Invigilator");
  await addStaff(identity, org, "rev@nit.test", "reviewer", "Rita Reviewer");

  const policy = { durationMs: 120 * MIN, allowRevision: true, vivaTriggerRatio: 0.5 };
  await store.createExam(S, { id: E, title: "January Cup", questions: [], policy: { ...policy, mode: "contest", proctoring: STRICT } });
  await store.createExam(S, { id: PLAIN, title: "Aptitude", questions: [], policy: { ...policy, proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true } } });
  for (const [id, exam, who] of [
    [A1, E, "learner:l-1"],
    [A2, E, "learner:l-2"],
    [attemptId("att-plain"), PLAIN, "c-9"],
  ] as const) {
    await store.createAttempt(S, id, exam, candidateId(who));
    await store.append(S, id, { type: "attempt_started", attemptId: id, examId: exam, candidateId: candidateId(who), closesAt: END });
  }
  await sql.exec(`
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@nit.test', 'Asha Kumar', 'x'), ('l-2', 'org-a', 'two@nit.test', 'Bilal Khan', 'x');
    INSERT INTO exam_windows (org_id, exam_id, opens_at, closes_at, hard_close)
      VALUES ('org-a', 'e-cup', '${new Date(START - 30 * MIN).toISOString()}', '${new Date(END).toISOString()}', true);
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'e-cup', 'january-cup', 'January Cup', 'live', '${new Date(START).toISOString()}', '${new Date(END).toISOString()}', 'strict', 'u-owner');
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'r-1', 'ct-1', 'l-1', 'Asha K', true, '${"a".repeat(64)}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'r-2', 'ct-1', 'l-2', 'Bilal K', true, '${"a".repeat(64)}', 'open', 'inv-2', 'att-2');
  `);
  await db.exec(`SET ROLE parikshaa_app`);

  const keys = new DataKeys(DATA_KEY);
  live = new ContestLiveStore(sql);
  proctor = new ProctorStore(sql, keys);
  const proctoring = new ProctorService({ store, proctor, exams: service });
  lock = new SessionLock({ live, proctoring, keys, secret: TOKEN_SECRET });
  const controls = examControls(service);
  liveService = new ContestLiveService({ live, ledger: store, proctor, proctoring, invitations: new InvitationStore(sql), exams: controls, lock, views: () => (viewJoined ? view : null) });
  sweep = new ContestSweep({ organisations: () => identity.organisationIds(), live, ledger: store, proctor, proctoring, exams: controls, warn: (line) => warned.push(line) });
  Object.assign(holder, { sessionLock: lock, lock, live: liveService, sweep });

  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  invigilator = await signIn(app, "inv@nit.test");
  reviewer = await signIn(app, "rev@nit.test");
  const tokens = new AttemptTokens(TOKEN_SECRET);
  tok1 = await tokens.issue({ orgId: ORG, attemptId: A1, examId: E, candidateId: candidateId("learner:l-1") }, 4 * 3600);
  tok2 = await tokens.issue({ orgId: ORG, attemptId: A2, examId: E, candidateId: candidateId("learner:l-2") }, 4 * 3600);
});

afterEach(async () => {
  vi.useRealTimers();
  await app.close();
  await db.close();
});

const later = (ms: number) => vi.setSystemTime(Date.now() + ms);

/** The database as every store and the server reach it, each statement noted while {@link counting} is on. */
function countedExecutor(raw: SqlExecutor): SqlExecutor {
  const note = (text: string) => {
    if (counting.on) counting.statements.push(text.replace(/\s+/g, " ").trim());
  };
  const wrap = (x: SqlExecutor): SqlExecutor => ({
    query: (text, params) => (note(text), x.query(text, params)),
    exec: (text) => x.exec(text),
    transaction: (fn, settings) => x.transaction((tx) => fn(wrap(tx)), settings),
  });
  return wrap(raw);
}

interface Asked {
  readonly device?: string | null;
  readonly ip?: string;
  readonly ua?: string;
  readonly body?: object;
}
const ask = (method: "GET" | "POST", url: string, token: string, o: Asked = {}) =>
  app.inject({
    method,
    url,
    remoteAddress: o.ip ?? "198.51.100.7",
    headers: { ...bearer(token), "user-agent": o.ua ?? "Chrome/131", ...(o.device === null ? {} : { "x-parikshaa-device": o.device ?? DEV1 }) },
    ...(o.body === undefined ? {} : { payload: o.body }),
  });
const staff = (method: "GET" | "POST", url: string, token: string, body?: object) => app.inject({ method, url, headers: bearer(token), ...(body === undefined ? {} : { payload: body }) });
const beatOf = (device = DEV1, over: object = {}) => ({ deviceId: device, visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0, letter: "B", ...over });
const kinds = async (attempt: string) => (await proctor.events(S, attempt)).map((e) => `${e.kind}${e.source === "server" ? "*" : ""}`);
const countOf = async (attempt: string, key: string) => (await proctor.counts(S, attempt)).find((c) => c.kind === key);

describe("the session lock on every attempt request (§5.9)", () => {
  it("lets the first device in, refuses a second, and refuses the first once the second takes over", async () => {
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).statusCode).toBe(200);
    const second = await ask("POST", "/attempts/me/contest/beat", tok1, { device: DEV2, body: beatOf(DEV2) });
    expect(second.statusCode).toBe(409);
    expect(second.json()).toMatchObject({ error: "session_superseded" });
    expect((await ask("GET", "/attempts/me/announcements", tok1, { device: null })).statusCode).toBe(409);

    // The lobby's enter, asked to bring it here (§5.9 step 2): in use first, then taken over.
    await expect(lock.enter(ORG, A1, DEV2, "198.51.100.7", "Chrome/131", false)).rejects.toMatchObject({ status: 409, code: "device_in_use", detail: { sameNetwork: true } });
    expect((await lock.enter(ORG, A1, DEV2, "198.51.100.7", "Chrome/131", true)).outcome).toBe("took_over");
    lock.forget(A1);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).statusCode).toBe(409);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { device: DEV2, body: beatOf(DEV2) })).statusCode).toBe(200);
    expect(await kinds(A1)).toContain("session_takeover*");
  });

  it("sees a takeover made in another process within a few seconds, the database being the truth (§5.9 step 3)", async () => {
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).statusCode).toBe(200);
    const elsewhere = new SessionLock({ live, proctoring: new ProctorService({ store, proctor, exams: service }), keys: new DataKeys(DATA_KEY), secret: TOKEN_SECRET });
    later(1_000);
    expect((await elsewhere.enter(ORG, A1, DEV2, "198.51.100.7", "Chrome/131", true)).outcome).toBe("took_over");
    // This process still holds its copy of the device in use: the window between two processes.
    expect((await ask("GET", "/attempts/me/announcements", tok1)).statusCode).toBe(200);
    later(FACTS_KEEP_MS);
    expect((await ask("GET", "/attempts/me/announcements", tok1)).statusCode).toBe(409);
    expect((await ask("GET", "/attempts/me/announcements", tok1, { device: DEV2 })).statusCode).toBe(200);
  });

  it("lets another device in quietly once the first has been silent for three beats", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    later(46_000);
    expect((await lock.enter(ORG, A1, DEV2, "203.0.113.9", "Firefox/133", false)).outcome).toBe("changed");
    expect(await kinds(A1)).toContain("device_changed*");
  });

  it("refuses a disqualified registration at once, and asks nothing of an exam that is not a contest's", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE contest_registrations SET state = 'disqualified', disqualified_at = now(), disqualified_by = 'Olivia', disqualified_reason = 'Proxy' WHERE id = 'r-1'`);
    await db.exec(`SET ROLE parikshaa_app`);
    lock.forget(A1);
    const refused = await ask("GET", "/attempts/me/announcements", tok1);
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toMatchObject({ error: "disqualified" });

    const plain = await new AttemptTokens(TOKEN_SECRET).issue({ orgId: ORG, attemptId: attemptId("att-plain"), examId: PLAIN, candidateId: candidateId("c-9") }, 3600);
    expect((await ask("GET", "/attempts/me/announcements", plain, { device: null })).statusCode).toBe(200);
  });

  it("answers the contest's own enter as it asks: null once claimed, the other device's facts while it is in use", async () => {
    const device = (deviceId: string, ip = "198.51.100.7") => ({ deviceId, ip, userAgent: "Chrome/131" });
    expect(await lock.claim(ORG, A1, device(DEV1), false)).toBeNull();
    expect(await lock.claim(ORG, A1, device(DEV2), false)).toEqual({ since: new Date(T0).toISOString(), lastSeenAt: new Date(T0).toISOString(), sameNetwork: true });
    later(5_000);
    expect(await lock.claim(ORG, A1, device(DEV2, "203.0.113.9"), true)).toBeNull();
    await expect(lock.claim(ORG, A1, device("no"), false)).rejects.toMatchObject({ status: 400, code: "invalid_device" });
    // Brought back to the first device from another place: both of its places are kept, not only the latest.
    later(5_000);
    expect(await lock.claim(ORG, A1, device(DEV1, "192.0.2.44"), true)).toBeNull();
    expect((await lock.origins(ORG, A1))?.map((o) => o.ip)).toEqual(["198.51.100.7", "203.0.113.9", "192.0.2.44"]);
    expect((await kinds(A1)).filter((k) => k === "session_takeover*")).toHaveLength(2);
  });

  it("calls the same device id used from two places by turns within a beat device_cloned, and one change network_changed", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    later(20_000);
    await ask("GET", "/attempts/me/announcements", tok1, { ip: "203.0.113.50" });
    expect(await kinds(A1)).toEqual(["network_changed*"]);
    later(4_000);
    await ask("GET", "/attempts/me/announcements", tok1, { ip: "198.51.100.7" });
    later(2_000);
    await ask("GET", "/attempts/me/announcements", tok1, { ip: "203.0.113.50" });
    expect((await kinds(A1)).filter((k) => k === "device_cloned*")).toHaveLength(1);
    // The places are kept sealed, for a reviewer: opened only by the service.
    expect((await lock.origins(ORG, A1))?.map((o) => o.ip)).toEqual(["198.51.100.7", "203.0.113.50", "198.51.100.7", "203.0.113.50"]);
    await db.exec(`RESET ROLE`);
    const stored = (await db.query<{ origin_sealed: string }>(`SELECT origin_sealed FROM contest_devices`)).rows[0]!.origin_sealed;
    expect(Buffer.from(stored, "base64").toString("latin1")).not.toContain("203.0.113.50");
    await db.exec(`SET ROLE parikshaa_app`);
  });

  it("sees the same device id used from two places by turns when another process serves the copy (§5.9 step 4)", async () => {
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).statusCode).toBe(200);
    // The original's requests reach this process; the copy's (the same token and device id) reach another.
    const elsewhere = new SessionLock({ live, proctoring: new ProctorService({ store, proctor, exams: service }), keys: new DataKeys(DATA_KEY), secret: TOKEN_SECRET });
    const claims: AttemptClaims = { orgId: ORG, attemptId: A1, examId: E, candidateId: candidateId("learner:l-1") };
    for (let i = 0; i < 4; i += 1) {
      later(2_000);
      expect((await ask("GET", "/attempts/me/announcements", tok1)).statusCode).toBe(200);
      later(2_000);
      expect(await elsewhere.check(claims, DEV1, "203.0.113.50", "Chrome/131")).toBeNull();
    }
    // Each process compares a request with where the database has the device, so the copy is seen within a few seconds.
    expect(await kinds(A1)).toEqual(expect.arrayContaining(["network_changed*", "device_cloned*"]));
  });
});

describe("the beat (§5.2 #68, §5.4)", () => {
  it("says the clock, the pause, warnings, announcements and answers, and keeps the page's report for the wall", async () => {
    const first = await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    expect(first.statusCode, first.payload).toBe(200);
    expect(first.json()).toMatchObject({ state: "in_progress", endsAt: new Date(END).toISOString(), revealAt: new Date(START).toISOString(), paused: false, warnings: [], announcements: 0, clarifications: 0, eye: null });

    const warning = await staff("POST", "/contests/ct-1/attempts/att-1/warnings", invigilator, { preset: "eyes", message: "Keep your eyes on your screen, please." });
    expect(warning.statusCode, warning.payload).toBe(201);
    expect((await staff("POST", "/contests/ct-1/announcements", invigilator, { message: "Problem C's limit is 2 s." })).statusCode).toBe(201);
    later(15_000);
    const second = (await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json();
    expect(second.warnings).toEqual([expect.objectContaining({ id: warning.json().id, message: "Keep your eyes on your screen, please.", ackedAt: null })]);
    expect(second.announcements).toBe(1);

    expect((await ask("POST", `/attempts/me/contest/warnings/${warning.json().id}/ack`, tok1)).statusCode).toBe(204);
    expect((await ask("POST", `/attempts/me/contest/warnings/${warning.json().id}/ack`, tok1)).statusCode).toBe(404);
    expect(await kinds(A1)).toContain("warning_ack");
    later(15_000);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().warnings).toEqual([]);
  });

  it("is counted offline by the server's own clock, never the page's word, and back online at the next beat", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    later(2 * MIN);
    await sweep.tick();
    await sweep.tick();
    expect((await countOf(A1, "offline.server"))?.n).toBe(1);
    later(4 * MIN);
    // The page says it was away a moment: its word is kept as detail, never counted for the rule.
    await ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: [{ kind: "online", clientAt: Date.now(), detail: { awayMs: 1_000 } }] } });
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    const offline = await countOf(A1, "offline.server");
    expect(offline).toMatchObject({ n: 1, openSince: null, awayMs: 6 * MIN });
  });

  it("stays within three statements a beat, every store and the server's own reads counted (2,000 beats in 15 s, §5.4)", async () => {
    // Ten candidates: what a process reads once per contest or exam every few seconds is shared between them, as between 2,000.
    const tokens = [tok1, tok2];
    for (let i = 3; i <= 10; i += 1) {
      const id = attemptId(`att-${i}`);
      await store.createAttempt(S, id, E, candidateId(`learner:l-${i}`));
      await store.append(S, id, { type: "attempt_started", attemptId: id, examId: E, candidateId: candidateId(`learner:l-${i}`), closesAt: END });
      await sql.transaction(
        async (tx) => {
          await tx.query(`INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ($1, 'org-a', $2, $3, 'x')`, [`l-${i}`, `l${i}@nit.test`, `Learner ${i}`]);
          await tx.query(
            `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
             VALUES ('org-a', $1, 'ct-1', $2, $3, true, $4, 'open', $5, $6)`,
            [`r-${i}`, `l-${i}`, `Coder ${i}`, "a".repeat(64), `inv-${i}`, id],
          );
        },
        { "parikshaa.org_id": "org-a", "parikshaa.actor": "staff", "parikshaa.attempt_id": "" },
      );
      tokens.push(await new AttemptTokens(TOKEN_SECRET).issue({ orgId: ORG, attemptId: id, examId: E, candidateId: candidateId(`learner:l-${i}`) }, 4 * 3600));
    }
    const device = (i: number) => `tab-${String(i).padStart(10, "0")}`;
    for (const [i, token] of tokens.entries()) await ask("POST", "/attempts/me/contest/beat", token, { device: device(i), body: beatOf(device(i)) });
    counting.on = true;
    const rounds = 16;
    for (let round = 0; round < rounds; round += 1) {
      later(15_000);
      for (const [i, token] of tokens.entries()) expect((await ask("POST", "/attempts/me/contest/beat", token, { device: device(i), body: beatOf(device(i)) })).statusCode).toBe(200);
    }
    counting.on = false;
    const beats = rounds * tokens.length;
    const count = (pattern: RegExp) => counting.statements.filter((t) => pattern.test(t)).length;
    // Each beat's own: the lock's read (its 5 s copy is older by the next beat, §5.9) and the beat's one statement.
    expect(count(/^SELECT \(SELECT state FROM contest_registrations/)).toBe(beats);
    expect(count(/^WITH old AS/)).toBe(beats);
    // The exam service's whole read of the attempt every eighth beat: its ledger, its key, the exam, and last seen.
    const whole = count(/^SELECT seq, ts, event, preimage/);
    expect(whole).toBe(beats / 8);
    expect(count(/^SELECT wrapped_key FROM attempt_keys/) + count(/^SELECT definition FROM exams/) + count(/^UPDATE attempts SET last_seen_at/)).toBe(3 * whole);
    // Shared by everyone in the contest, per process, however many there are: the contest's clock and totals (kept 5 s),
    // the lab's settings and the exam's window (the lab hook on every attempt request, server.ts: kept 10 s), whether the
    // exam is a contest's (kept a minute). A handful each round here; nothing a beat for 2,000.
    const shared = counting.statements.length - 2 * beats - 4 * whole;
    expect(shared).toBeLessThanOrEqual(5 * rounds);
    // So: 2.5 a beat of its own, and the shared reads spread over the contest (ten candidates here: 0.4 more).
    const perBeat = counting.statements.length / beats;
    expect(perBeat).toBeLessThanOrEqual(3);
  });
});

describe("the wall and one candidate (§5.2 #15, #39)", () => {
  it("shows each candidate's tile, those needing a look first", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    await ask("POST", "/attempts/me/contest/beat", tok2, { device: DEV2, body: beatOf(DEV2, { fullscreen: false, face: "many" }) });
    await ask("POST", "/attempts/me/snapshots", tok2, { device: DEV2, body: { image: jpeg(3), trigger: "event:many_faces" } });
    const wall = await staff("GET", "/contests/ct-1/live", invigilator);
    expect(wall.statusCode, wall.payload).toBe(200);
    const body = wall.json();
    expect(body).toMatchObject({ state: "live", total: 2, page: 1, stats: { live: 2, judgeQueue: 0 } });
    expect(body.tiles.map((t: { displayName: string; attention: boolean; status: string }) => [t.displayName, t.attention, t.status])).toEqual([
      ["Bilal K", true, "online"],
      ["Asha K", false, "online"],
    ]);
    expect(body.tiles[0].latest.snapshot.id).toEqual(expect.any(String));
    expect(body.tiles[0].device).toMatchObject({ fullscreen: false, face: "many", letter: "B" });
    expect((await staff("GET", "/contests/ct-x/live", invigilator)).statusCode).toBe(404);
  });

  it("gives the addresses as they were to attempt:review only; anyone else sees an HMAC's first characters", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    const asInvigilator = (await staff("GET", "/contests/ct-1/candidates/att-1", invigilator)).json();
    expect(asInvigilator.origins).toBeNull();
    expect(asInvigilator.registration.ip).toMatch(/^[0-9a-f]{6}$/);
    expect(asInvigilator).toMatchObject({ attempt: { id: "att-1", state: "in_progress" }, registration: { displayName: "Asha K", learnerEmail: "one@nit.test" }, identity: { accountName: "Asha Kumar", decision: "pending" } });
    const asReviewer = await staff("GET", "/contests/ct-1/candidates/att-1", reviewer);
    expect(asReviewer.statusCode, asReviewer.payload).toBe(200);
    expect(asReviewer.json().origins).toEqual([{ ip: "198.51.100.7", userAgent: "Chrome/131", firstSeenAt: new Date(T0).toISOString() }]);
    expect(asReviewer.json().registration.ip).toBe("198.51.100.7");
    expect((await staff("GET", "/contests/ct-1/candidates/att-x", reviewer)).statusCode).toBe(404);
  });

  it("warns only a candidate of this contest", async () => {
    expect((await staff("POST", "/contests/ct-1/attempts/att-plain/warnings", invigilator, { message: "Not yours" })).statusCode).toBe(404);
  });
});

describe("clarifications (§5.2 #82-#85)", () => {
  it("are asked by a candidate, answered to one or to all, and an answer to all is an announcement too", async () => {
    const asked = await ask("POST", "/attempts/me/contest/clarifications", tok1, { body: { letter: "A", question: "Is the array 1-indexed?" } });
    expect(asked.statusCode, asked.payload).toBe(201);
    later(1_000);
    const other = await ask("POST", "/attempts/me/contest/clarifications", tok2, { device: DEV2, body: { question: "May I use Java 21?" } });
    const queue = (await staff("GET", "/contests/ct-1/clarifications?open=true", invigilator)).json().clarifications;
    expect(queue.map((c: { displayName: string }) => c.displayName)).toEqual(["Asha K", "Bilal K"]);

    const answered = await staff("POST", `/contests/ct-1/clarifications/${asked.json().id}/answer`, invigilator, { answer: "Yes, 1-indexed.", toAll: true });
    expect(answered.statusCode, answered.payload).toBe(200);
    expect(answered.json()).toMatchObject({ answer: "Yes, 1-indexed.", toAll: true, answeredBy: "Ivan Invigilator" });
    later(1_000);
    await staff("POST", `/contests/ct-1/clarifications/${other.json().id}/answer`, invigilator, { answer: "Java 17 only.", toAll: false });

    const seenByTwo = (await ask("GET", "/attempts/me/contest/clarifications", tok2, { device: DEV2 })).json().clarifications;
    expect(seenByTwo).toEqual([
      expect.objectContaining({ mine: false, question: null, answer: "Yes, 1-indexed.", toAll: true }),
      expect.objectContaining({ mine: true, question: "May I use Java 21?", answer: "Java 17 only." }),
    ]);
    const announcements = (await ask("GET", "/attempts/me/announcements", tok1)).json();
    expect(JSON.stringify(announcements)).toContain("Clarification (A): Yes, 1-indexed.");
    expect((await staff("POST", "/contests/ct-1/clarifications/c-x/answer", invigilator, { answer: "?", toAll: false })).statusCode).toBe(404);
  });

  it("are thirty an attempt at most", async () => {
    for (let i = 0; i < 30; i += 1) await liveService.ask({ orgId: ORG, attemptId: A1, examId: E, candidateId: candidateId("learner:l-1") }, null, `Question ${i}`);
    await expect(liveService.ask({ orgId: ORG, attemptId: A1, examId: E, candidateId: candidateId("learner:l-1") }, null, "One more")).rejects.toMatchObject({ status: 429, code: "too_many_questions" });
  });
});

describe("pauses, time and the end (§5.2 #22-#27, #81; §5.6)", () => {
  const deadlineOf = async (token: string, device = DEV1) => {
    later(15_000);
    return (await ask("POST", "/attempts/me/contest/beat", token, { device, body: beatOf(device) })).json().endsAt as string;
  };

  it("pauses the whole contest and gives its minutes back to the end, the window and every open attempt", async () => {
    const paused = await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "The judge is restarting" });
    expect(paused.statusCode, paused.payload).toBe(200);
    expect(paused.json().pausedAt).toBe(new Date(T0).toISOString());
    expect((await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "Again" })).statusCode).toBe(409);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().paused).toBe(true);
    later(150_000);
    const resumed = await staff("POST", "/contests/ct-1/resume", invigilator, { reason: "The judge is back" });
    expect(resumed.statusCode, resumed.payload).toBe(200);
    expect(resumed.json()).toMatchObject({ pausedAt: null, endsAt: new Date(END + 3 * MIN).toISOString() });
    expect(await deadlineOf(tok1)).toBe(new Date(END + 3 * MIN).toISOString());
    expect((await new InvitationStore(sql).getWindow(S, E))?.closesAt).toBe(new Date(END + 3 * MIN).toISOString());
  });

  it("tells the contest's clock to forget what it keeps when the clock changes here", async () => {
    const forgot: string[] = [];
    const withClock = new ContestLiveService({
      live,
      ledger: store,
      proctor,
      proctoring: new ProctorService({ store, proctor, exams: service }),
      invitations: new InvitationStore(sql),
      exams: examControls(service),
      lock,
      forgetClock: (_org, exam) => void forgot.push(exam),
    });
    const inv: Actor = { kind: "user", id: "u-inv", orgId: ORG, role: "invigilator", name: "Ivan Invigilator", email: "inv@nit.test" };
    await withClock.pause(inv, "ct-1", "The judge is restarting");
    later(MIN);
    await withClock.resume(inv, "ct-1", "The judge is back");
    await withClock.extend(inv, "ct-1", 5, "A late start in one lab");
    expect(forgot).toEqual([E, E, E, E]);
  });

  it("answers 501 before acting when the contest's own view is not joined", async () => {
    viewJoined = false;
    expect((await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "The judge is restarting" })).statusCode).toBe(501);
    expect(await live.pauses(S, "ct-1")).toEqual([]);
  });

  it("pauses one candidate and gives their minutes back to them alone, past the end only from an owner", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/pause", invigilator, { reason: "Power cut in their lab" })).statusCode).toBe(204);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().paused).toBe(true);
    later(4 * MIN);
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/resume", owner, { reason: "Power is back" })).statusCode).toBe(204);
    expect(await deadlineOf(tok1)).toBe(new Date(END + 4 * MIN).toISOString());
    expect(await deadlineOf(tok2, DEV2)).toBe(new Date(END).toISOString());

    // An invigilator's resume lets them go on at once, with the minutes up to the end; the rest is an owner's to give.
    expect((await staff("POST", "/contests/ct-1/attempts/att-2/pause", invigilator, { reason: "Checking their desk" })).statusCode).toBe(204);
    later(2 * MIN);
    expect((await staff("POST", "/contests/ct-1/attempts/att-2/resume", invigilator, { reason: "Desk is clear" })).statusCode).toBe(204);
    expect(await deadlineOf(tok2, DEV2)).toBe(new Date(END).toISOString());
    expect(await live.pauses(S, "ct-1")).toEqual(expect.arrayContaining([expect.objectContaining({ attemptId: A2, endedBy: "Ivan Invigilator" })]));
    expect((await staff("POST", "/contests/ct-1/attempts/att-2/resume", invigilator, { reason: "Again" })).statusCode).toBe(409);
  });

  it("extends a candidate up to the contest's end with attempt:extend, past it only with content:publish", async () => {
    vi.setSystemTime(END - 10 * MIN);
    const past = await staff("POST", "/contests/ct-1/attempts/att-1/extend", invigilator, { minutes: 15, reason: "Laptop restarted" });
    expect(past.statusCode).toBe(403);
    expect(past.json()).toMatchObject({ error: "past_contest_end" });
    const owners = await staff("POST", "/contests/ct-1/attempts/att-1/extend", owner, { minutes: 15, reason: "Laptop restarted, approved" });
    expect(owners.statusCode, owners.payload).toBe(200);
    expect(owners.json().expiresAt).toBe(new Date(END + 15 * MIN).toISOString());
  });

  it("reopens an attempt submitted by mistake, and ends the contest early, submitting what is open", async () => {
    await service.submitAttempt({ orgId: ORG, attemptId: A2 });
    const reopened = await staff("POST", "/contests/ct-1/attempts/att-2/reopen", invigilator, { minutes: 10, reason: "Pressed Finish by mistake" });
    expect(reopened.statusCode, reopened.payload).toBe(200);
    // Ten minutes from now is within its deadline (the contest's end): nothing is added to it.
    expect(reopened.json().expiresAt).toBe(new Date(END).toISOString());

    expect((await staff("POST", "/contests/ct-1/end", invigilator, { reason: "Paper leaked" })).statusCode).toBe(403);
    const ended = await staff("POST", "/contests/ct-1/end", owner, { reason: "The paper leaked" });
    expect(ended.statusCode, ended.payload).toBe(200);
    expect(ended.json().state).toBe("ended");
    expect(await live.openAttempts(S, "ct-1")).toEqual([]);
  });

  it("voids an attempt and lets its device go: its page reads that it was voided, and why; no device takes it", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/void", invigilator, { reason: "Someone else sat it" })).statusCode).toBe(403);
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/void", owner, { reason: "Someone else sat it, seen on camera" })).statusCode).toBe(204);
    expect(await live.activeDevice(S, A1)).toBeNull();
    // Told plainly, not "open on another device" (a candidate set aside is told why).
    const seen = await ask("GET", "/attempts/me", tok1);
    expect(seen.statusCode, seen.payload).toBe(200);
    expect(seen.json()).toMatchObject({ state: "void", voidReason: "Someone else sat it, seen on camera" });
    const beat = await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    expect(beat.statusCode, beat.payload).toBe(200);
    expect(beat.json()).toMatchObject({ state: "void", warnings: [] });
    expect(await live.activeDevice(S, A1)).toBeNull();
    expect((await ask("GET", "/attempts/me", tok1, { device: DEV2 })).statusCode).toBe(409);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { device: DEV2, body: beatOf(DEV2) })).statusCode).toBe(409);
  });

  it("keeps a contest paused past its end live, closing nothing, and its resume gives every attempt the minutes back (§5.6)", async () => {
    vi.setSystemTime(END - 5 * MIN);
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    await ask("POST", "/attempts/me/contest/beat", tok2, { device: DEV2, body: beatOf(DEV2) });
    expect((await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "The judge is down" })).statusCode).toBe(200);
    vi.setSystemTime(END + 5 * MIN);
    expect(await sweep.tick()).toEqual({ moved: [], signals: 0, closed: 0 });
    expect(await live.openAttempts(S, "ct-1")).toEqual([A1, A2]);
    expect((await live.contest(S, "ct-1"))?.state).toBe("live");

    const resumed = await staff("POST", "/contests/ct-1/resume", invigilator, { reason: "The judge is back" });
    expect(resumed.statusCode, resumed.payload).toBe(200);
    expect(resumed.json()).toMatchObject({ state: "live", endsAt: new Date(END + 10 * MIN).toISOString() });
    expect(await deadlineOf(tok1)).toBe(new Date(END + 10 * MIN).toISOString());
    expect(await deadlineOf(tok2, DEV2)).toBe(new Date(END + 10 * MIN).toISOString());
    vi.setSystemTime(END + 11 * MIN);
    expect(await sweep.tick()).toMatchObject({ moved: [{ contestId: "ct-1", to: "ended" }, { contestId: "ct-1", to: "reviewing" }], closed: 2 });
  });

  it("closes no candidate paused past their deadline, so that their resume can give the minutes back (§5.6)", async () => {
    vi.setSystemTime(END - 5 * MIN);
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    await ask("POST", "/attempts/me/contest/beat", tok2, { device: DEV2, body: beatOf(DEV2) });
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/pause", invigilator, { reason: "Power cut in their lab" })).statusCode).toBe(204);
    vi.setSystemTime(END + 2 * MIN);
    expect(await sweep.tick()).toMatchObject({ moved: [], closed: 1 });
    expect(await live.openAttempts(S, "ct-1")).toEqual([A1]);
    expect((await live.contest(S, "ct-1"))?.state).toBe("live");

    // Past the contest's end, so an owner's (§5.6 rule 1): the seven minutes paused come back.
    expect((await staff("POST", "/contests/ct-1/attempts/att-1/resume", owner, { reason: "Power is back" })).statusCode).toBe(204);
    expect(await deadlineOf(tok1)).toBe(new Date(END + 7 * MIN).toISOString());
    vi.setSystemTime(END + 8 * MIN);
    expect((await sweep.tick()).moved).toEqual([
      { contestId: "ct-1", to: "ended" },
      { contestId: "ct-1", to: "reviewing" },
    ]);
  });

  it("ends a contest's open pauses with it, and changes no one's time once it has ended", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    expect((await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "The judge is down" })).statusCode).toBe(200);
    expect((await staff("POST", "/contests/ct-1/end", owner, { reason: "The judge will not come back today" })).statusCode).toBe(200);
    expect((await live.pauses(S, "ct-1")).map((p) => [p.endedAt, p.endedBy])).toEqual([[new Date(T0).toISOString(), "Olivia Owner"]]);
    expect(await liveService.pausedFor(ORG, "ct-1", A1)).toBe(false);
    const resumed = await staff("POST", "/contests/ct-1/resume", owner, { reason: "The judge is back" });
    expect(resumed.statusCode).toBe(409);
    expect(resumed.json()).toMatchObject({ error: "not_running" });

    // Once its results are out, nothing reopens, extends, pauses or resumes an attempt of it, an owner's word included.
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE exam_contests SET state = 'published'`);
    await db.exec(`SET ROLE parikshaa_app`);
    vi.setSystemTime(END + 3 * 60 * MIN);
    for (const [url, body] of [
      ["/contests/ct-1/attempts/att-2/reopen", { minutes: 30, reason: "Pressed Finish by mistake" }],
      ["/contests/ct-1/attempts/att-1/extend", { minutes: 240, reason: "Laptop restarted, approved" }],
      ["/contests/ct-1/attempts/att-1/pause", { reason: "Checking their desk" }],
      ["/contests/ct-1/attempts/att-1/resume", { reason: "Desk is clear" }],
    ] as const) {
      const refused = await staff("POST", url, owner, body);
      expect(refused.statusCode, url).toBe(409);
      expect(refused.json()).toMatchObject({ error: "not_running" });
    }
  });

  it("checks a whole contest's extension as each attempt's ledger would, before its end or window moves", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    const short = await staff("POST", "/contests/ct-1/extend", invigilator, { minutes: 10, reason: "Power cut" });
    expect(short.statusCode).toBe(422);
    expect(short.json()).toMatchObject({ error: "reason_required" });
    expect((await live.contest(S, "ct-1"))?.endsAt).toBe(new Date(END).toISOString());
    expect((await new InvitationStore(sql).getWindow(S, E))?.closesAt).toBe(new Date(END).toISOString());
    expect(await deadlineOf(tok1)).toBe(new Date(END).toISOString());
    const extended = await staff("POST", "/contests/ct-1/extend", invigilator, { minutes: 10, reason: "Power cut in lab 2" });
    expect(extended.statusCode, extended.payload).toBe(200);
    expect(await deadlineOf(tok1)).toBe(new Date(END + 10 * MIN).toISOString());
  });

  it("gives back a pause longer than one extension may give, in as many as it takes", async () => {
    // A token that lasts the day (the attempt's own lasts its window and an hour).
    const token = await new AttemptTokens(TOKEN_SECRET).issue({ orgId: ORG, attemptId: A1, examId: E, candidateId: candidateId("learner:l-1") }, 12 * 3600);
    await ask("POST", "/attempts/me/contest/beat", token, { body: beatOf() });
    expect((await staff("POST", "/contests/ct-1/pause", invigilator, { reason: "The building lost power" })).statusCode).toBe(200);
    later(250 * MIN);
    const resumed = await staff("POST", "/contests/ct-1/resume", invigilator, { reason: "Power is back" });
    expect(resumed.statusCode, resumed.payload).toBe(200);
    expect(resumed.json().endsAt).toBe(new Date(END + 250 * MIN).toISOString());
    expect(await deadlineOf(token)).toBe(new Date(END + 250 * MIN).toISOString());
  });
});

describe("what the page reports (§5.2 #74, §6.2)", () => {
  it("times every event by the server, keeps the page's clock as detail, and refuses what only the server observes", async () => {
    const sent = await ask("POST", "/attempts/me/proctor-events", tok1, {
      body: { events: ["tab_hidden", { kind: "paste_blocked", clientAt: T0 - 5 * MIN, detail: { chars: 412, skew: 1, clientAt: 3 } }] },
    });
    expect(sent.statusCode, sent.payload).toBe(202);
    const [, paste] = await proctor.events(S, A1);
    expect(paste).toMatchObject({ kind: "paste_blocked", at: new Date(T0).toISOString(), source: "page", detail: { chars: 412, clientAt: T0 - 5 * MIN, skew: 5 * MIN } });
    const forged = await ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: [{ kind: "device_cloned" }] } });
    expect(forged.statusCode).toBe(400);
    expect(forged.json()).toMatchObject({ error: "server_only" });
    expect((await ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: [{ kind: "blur", detail: { nested: { a: 1 } } }] } })).statusCode).toBe(400);
  });

  it("submits the attempt at the contest's limit of counted exits from full screen; an expected exit is not counted", async () => {
    const exit = (expected?: boolean) => ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: [{ kind: "fullscreen_exit", clientAt: Date.now(), ...(expected === undefined ? {} : { detail: { expected } }) }] } });
    await exit();
    await exit(true);
    await exit();
    expect((await countOf(A1, "fullscreen_exit.counted"))?.n).toBe(2);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().state).toBe("in_progress");
    await exit();
    later(15_000);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().state).toBe("submitted");
    expect(await kinds(A1)).toContain("auto_submit*");
  });

  it("submits the attempt at the contest's limit of tab switches, counted by the server (a classroom's rule)", async () => {
    const away = () => ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: [{ kind: "tab_hidden", clientAt: Date.now() }, { kind: "tab_visible", clientAt: Date.now() }] } });
    for (let i = 0; i < 3; i++) await away();
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().state).toBe("in_progress");
    await away();
    later(15_000);
    expect((await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() })).json().state).toBe("submitted");
    const auto = (await proctor.events(S, A1)).find((e) => e.kind === "auto_submit");
    expect(auto).toMatchObject({ source: "server", detail: { reason: "tab_switches", n: 4, limit: 4 } });
  });

  it("keeps pictures of the shared screen, a JPEG of 300 KB at most", async () => {
    expect((await ask("POST", "/attempts/me/screen-snapshots", tok1, { body: { image: jpeg(4), trigger: "interval" } })).statusCode).toBe(204);
    expect((await ask("POST", "/attempts/me/screen-snapshots", tok1, { body: { image: jpeg(4), trigger: "event:blur" } })).statusCode).toBe(204);
    const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(300)]).toString("base64");
    expect((await ask("POST", "/attempts/me/screen-snapshots", tok1, { body: { image: png, trigger: "interval" } })).statusCode).toBe(422);
    expect((await proctor.media(S, A1, "screen")).map((m) => m.trigger).sort()).toEqual(["event:blur", "interval"]);
  });

  it("holds webcam and screen pictures to their caps, the interval's and the events' each, counted as staff see them (§5.3)", async () => {
    // Pictures already kept, one short of each cap: a candidate reads none of theirs back (0011), so only staff's count holds.
    const keep = async (attempt: string, kind: "snapshot" | "screen", trigger: string | null, n: number) => {
      await db.exec(`RESET ROLE`);
      await db.query(
        `INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, trigger, bytes)
         SELECT 'org-a', $1, $2 || g, $3, now(), repeat('a', 64), '\\x00'::bytea, $4, 1 FROM generate_series(1, $5) g`,
        [attempt, `kept-${attempt}-${kind}-${trigger ?? "none"}-`, kind, trigger, n],
      );
      await db.exec(`SET ROLE parikshaa_app`);
    };
    const minutes = (END - T0) / MIN;
    const webcam = Math.ceil(minutes / 1) * 2 + 10;
    const screen = Math.ceil(minutes / 2) * 2 + 10;
    const photo = (body: object) => ask("POST", "/attempts/me/snapshots", tok1, { body: { image: jpeg(5), ...body } });
    const picture = (trigger: string) => ask("POST", "/attempts/me/screen-snapshots", tok1, { body: { image: jpeg(6), trigger } });

    await keep(A1, "snapshot", null, webcam - 1);
    expect((await photo({})).statusCode).toBe(202);
    expect((await photo({})).statusCode).toBe(429);
    await keep(A1, "snapshot", "event:no_face", 59);
    expect((await photo({ trigger: "event:no_face" })).statusCode).toBe(202);
    expect((await photo({ trigger: "event:many_faces" })).statusCode).toBe(429);
    await keep(A1, "screen", "interval", screen - 1);
    expect((await picture("interval")).statusCode).toBe(204);
    expect((await picture("interval")).statusCode).toBe(429);
    await keep(A1, "screen", "event:blur", 59);
    expect((await picture("event:blur")).statusCode).toBe(204);
    expect((await picture("event:devtools")).statusCode).toBe(429);

    // Any other exam's photos all count against its interval's cap, whatever they name: no 60 more for "events".
    const CAMERA = examId("e-camera");
    await store.createExam(S, { id: CAMERA, title: "Aptitude with a camera", questions: [], policy: { durationMs: 120 * MIN, allowRevision: true, vivaTriggerRatio: 0.5, proctoring: { identity: false, snapshotEverySeconds: 600, browserEvents: false } } });
    const plain = attemptId("att-camera");
    await store.createAttempt(S, plain, CAMERA, candidateId("c-7"));
    await store.append(S, plain, { type: "attempt_started", attemptId: plain, examId: CAMERA, candidateId: candidateId("c-7"), closesAt: END });
    const token = await new AttemptTokens(TOKEN_SECRET).issue({ orgId: ORG, attemptId: plain, examId: CAMERA, candidateId: candidateId("c-7") }, 4 * 3600);
    await keep(plain, "snapshot", null, Math.ceil(minutes / 10) * 2 + 10 - 1);
    const tagged = () => ask("POST", "/attempts/me/snapshots", token, { device: null, body: { image: jpeg(8), trigger: "event:no_face" } });
    expect((await tagged()).statusCode).toBe(202);
    expect((await tagged()).statusCode).toBe(429);
  });

  it("gives a contest attempt's photos, events and typing only to a person who sees contests (§5.1)", async () => {
    expect((await ask("POST", "/attempts/me/snapshots", tok1, { body: { image: jpeg(3) } })).statusCode).toBe(202);
    const [taken] = await proctor.media(S, A1, "snapshot");
    const urls = ["/attempts/att-1/proctoring", `/attempts/att-1/proctoring/photos/${taken!.id}`, "/attempts/att-1/playback"];
    await db.exec(`RESET ROLE`);
    await addStaff(identity, ORG, "rec@nit.test", "recruiter", "Ravi Recruiter");
    await db.exec(`SET ROLE parikshaa_app`);
    const recruiter = await signIn(app, "rec@nit.test");
    const issued = await staff("POST", "/api-keys", owner, { name: "Reports", role: "viewer" });
    expect(issued.statusCode, issued.payload).toBe(201);
    const key = (issued.json() as { secret: string }).secret;
    for (const url of urls) {
      expect((await staff("GET", url, invigilator)).statusCode, url).toBe(200);
      // A recruiter reads any exam's attempts (attempt:read), not a contest's; an API key reaches none of a contest's.
      const refused = await staff("GET", url, recruiter);
      expect(refused.statusCode, url).toBe(403);
      expect(refused.json()).toMatchObject({ error: "forbidden" });
      expect((await staff("GET", url, key)).statusCode, url).toBe(403);
    }
    expect((await staff("GET", "/attempts/att-plain/proctoring", recruiter)).statusCode).toBe(200);
    expect((await staff("GET", "/attempts/att-plain/proctoring", key)).statusCode).toBe(200);
  });

  it("leaves a contest attempt's identity to a reviewer signed in in two steps, never to an invigilator (§2.3, §2.4)", async () => {
    const captured = await ask("POST", "/attempts/me/identity", tok1, { body: { selfie: jpeg(1), id: jpeg(2) } });
    expect(captured.statusCode, captured.payload).toBeLessThan(300);
    const decide = (token: string) => staff("POST", "/attempts/att-1/identity/review", token, { outcome: "verified", reason: "Face matches the college ID." });
    // The invigilator watches and warns; on any other exam their attempt:extend decides this.
    const asInvigilator = await decide(invigilator);
    expect(asInvigilator.statusCode).toBe(403);
    expect(asInvigilator.json()).toMatchObject({ error: "forbidden" });
    const once = await decide(reviewer);
    expect(once.statusCode).toBe(403);
    expect(once.json()).toMatchObject({ error: "two_factor_required" });
    await enrolTotp(app, reviewer);
    const decided = await decide(reviewer);
    expect(decided.statusCode, decided.payload).toBe(200);
    expect((await staff("GET", "/attempts/att-1/proctoring", reviewer)).json().identity.review).toMatchObject({ outcome: "verified", decidedBy: "Rita Reviewer" });
  });

  it("calls the same webcam picture three times running frozen_camera, and a photo after the server's camera_off ends it", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf() });
    later(4 * MIN + 1_000);
    await sweep.tick();
    expect((await countOf(A1, "camera_off.server"))?.openSince).not.toBeNull();
    for (let i = 0; i < 4; i += 1) {
      expect((await ask("POST", "/attempts/me/snapshots", tok1, { body: { image: jpeg(7) } })).statusCode).toBe(202);
      later(1_000);
    }
    expect((await countOf(A1, "camera_off.server"))?.openSince).toBeNull();
    expect((await countOf(A1, "frozen_camera"))?.n).toBe(1);
  });

  it("refuses a contest's typing before its start the same way, whatever the question", async () => {
    // No question is on the paper before the start (C1a's candidate view): one refusal for every id.
    for (const id of ["q_whatever", "q1"]) {
      const timeline = await ask("POST", `/attempts/me/code/${id}/timeline`, tok1, { body: { ops: [{ t: 1, at: 0, del: 0, ins: "x" }] } });
      expect(timeline.statusCode).toBe(403);
      expect(timeline.json()).toMatchObject({ error: "contest_not_started" });
    }
  });

  it("records a contest's Run for the timeline (letter, language, compiled), never from the page", async () => {
    await new ProctorService({ store, proctor, exams: service }).codeRun(ORG, A1, { letter: "C", language: "python", compiled: false });
    expect((await proctor.events(S, A1)).at(-1)).toMatchObject({ kind: "code_run", source: "server", detail: { letter: "C", language: "python", ok: false } });
    const forged = await ask("POST", "/attempts/me/proctor-events", tok1, { body: { events: ["code_run"] } });
    expect(forged.statusCode).toBe(400);
    expect(forged.json()).toMatchObject({ error: "server_only" });
  });

  it("calls code that arrives faster than anyone types, with no paste, a typing burst", () => {
    const op = (t: number, ins: string, paste?: boolean) => ({ t, at: 0, del: 0, ins, ...(paste === undefined ? {} : { paste }) });
    const typed = Array.from({ length: 30 }, (_, i) => op(1_000 + i * 300, "ab"));
    expect(typingBurst(typed)).toBeNull();
    const fast = Array.from({ length: 30 }, (_, i) => op(1_000 + i * 20, "abcd"));
    expect(typingBurst(fast)).toEqual({ chars: 120, ms: 580 });
    expect(typingBurst([...fast.slice(0, 10), op(1_100, "x".repeat(50), true), ...fast.slice(10)])).toBeNull();
    expect(typingBurst([{ ...op(1_000, "x".repeat(500)), reset: true }])).toBeNull();
  });
});

describe("the sweep (§2.5, §5.4)", () => {
  it("ends a contest only after its last open attempt's deadline, extensions included, then hands it to review", async () => {
    const ran: string[] = [];
    sweep.use({ name: "similarity", ended: async (_org, c) => void ran.push(c.id) });
    await staff("POST", "/contests/ct-1/attempts/att-1/extend", owner, { minutes: 10, reason: "Lab power cut, approved" });
    vi.setSystemTime(END + MIN);
    expect((await sweep.tick()).moved).toEqual([]);
    expect(await live.openAttempts(S, "ct-1")).toEqual([A1]);
    vi.setSystemTime(END + 11 * MIN);
    const report = await sweep.tick();
    expect(report.moved).toEqual([
      { contestId: "ct-1", to: "ended" },
      { contestId: "ct-1", to: "reviewing" },
    ]);
    expect(ran).toEqual(["ct-1"]);
  });

  it("puts a scheduled contest live at its start", async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE exam_contests SET state = 'scheduled', starts_at = '${new Date(T0 + MIN).toISOString()}'`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect((await sweep.tick()).moved).toEqual([]);
    later(MIN);
    expect((await sweep.tick()).moved).toEqual([{ contestId: "ct-1", to: "live" }]);
  });

  it("runs a tick in one process at a time, when given the lock (§5.4)", async () => {
    const ran: string[] = [];
    sweep.use({ name: "similarity", ended: async (_org, c) => void ran.push(c.id) });
    vi.setSystemTime(END + MIN);
    // Another process holds it: this one does nothing, what runs at the end included.
    const held: Exclusive = async () => ({ ran: false });
    expect(await sweep.tick(held)).toEqual({ moved: [], signals: 0, closed: 0 });
    expect((await live.contest(S, "ct-1"))?.state).toBe("live");
    expect(ran).toEqual([]);
    const free: Exclusive = async (run) => ({ ran: true, value: await run() });
    expect((await sweep.tick(free)).moved).toEqual([
      { contestId: "ct-1", to: "ended" },
      { contestId: "ct-1", to: "reviewing" },
    ]);
    expect(ran).toEqual(["ct-1"]);

    // The lock itself: Postgres's, held by its own transaction while the tick runs, and let go when it ends.
    expect(await advisoryExclusive(sql)(async () => 7)).toEqual({ ran: true, value: 7 });
    const taken: SqlExecutor = { ...sql, transaction: (fn) => fn({ ...sql, query: async <Row>() => [{ got: false }] as Row[] }) };
    let started = false;
    expect(await advisoryExclusive(taken)(async () => void (started = true))).toEqual({ ran: false });
    expect(started).toBe(false);
  });

  it("records the screen's pictures and the face check gone quiet, once per gap, and nothing while paused", async () => {
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf(DEV1, { face: null }) });
    await ask("POST", "/attempts/me/snapshots", tok1, { body: { image: jpeg(1) } });
    later(7 * MIN);
    await ask("POST", "/attempts/me/snapshots", tok1, { body: { image: jpeg(2) } });
    await ask("POST", "/attempts/me/contest/beat", tok1, { body: beatOf(DEV1, { face: null }) });
    await sweep.tick();
    await sweep.tick();
    expect((await countOf(A1, "screen_missing"))?.n).toBe(1);
    expect((await countOf(A1, "face_check_unavailable.server"))?.n).toBe(1);

    await staff("POST", "/contests/ct-1/attempts/att-1/pause", invigilator, { reason: "Checking their room" });
    later(10 * MIN);
    await sweep.tick();
    expect((await countOf(A1, "screen_missing"))?.n).toBe(1);
  });
});
