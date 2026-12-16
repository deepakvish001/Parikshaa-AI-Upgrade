import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, examId, orgId } from "@parikshaa/core";
import { AlreadyPaused, ContestLiveStore, type DeviceSeen, type WallQuery } from "./contest-live-store.js";
import { LedgerStore, candidateScope, staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { ProctorStore } from "./proctor-store.js";
import { DataKeys } from "./sealing.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * A proctored contest while it runs (docs/learn/CONTEST.md §5.4, §5.6, §5.9, §3.3 A5; lane C1b): the session lock's
 * device, the beat, the wall, warnings, pauses and clarifications. Runs as `parikshaa_app`, so row-level security is
 * the one production has.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const A = attemptId("att-1");
const B = attemptId("att-2");
const E = examId("exam-1");
const KEK = Buffer.alloc(32, 7).toString("base64");
const START = "2026-12-20T10:00:00.000Z";
const END = "2026-12-20T12:00:00.000Z";
const T0 = new Date("2026-12-20T10:05:00.000Z");
const later = (ms: number) => new Date(T0.getTime() + ms);
const PHOTO = Buffer.from("\xff\xd8\xff\xe0 a jpeg", "binary");

let db: PGlite;
let sql: SqlExecutor;
let ledger: LedgerStore;
let live: ContestLiveStore;
let proctor: ProctorStore;

const device = (hash: string, ip = "ip-aaaaaaaaaaaaa", at = T0): DeviceSeen => ({ hash: hash.padEnd(64, "0"), ipHmac: ip.padEnd(16, "0").slice(0, 16), uaHash: "ua".padEnd(16, "0"), at });
const D1 = device("d1");
const D2 = device("d2", "ip-bbbbbbbbbbbbb");

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A')`, [ORG]);
  const keys = new DataKeys(KEK);
  ledger = new LedgerStore(sql, { keys });
  live = new ContestLiveStore(sql);
  proctor = new ProctorStore(sql, keys);
  await ledger.createExam(S, { id: E, title: "Contest", questions: [], policy: { durationMs: 7_200_000, allowRevision: true, vivaTriggerRatio: 0.5 } });
  for (const id of [A, B]) {
    await ledger.createAttempt(S, id, E, candidateId(`learner:${id}`));
    await ledger.append(S, id, { type: "attempt_started", attemptId: id, examId: E, candidateId: candidateId(`learner:${id}`) });
  }
  await sql.exec(`
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One Kumar', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two Singh', 'x'),
      ('l-3', 'org-a', 'three@college.edu.in', 'Three Rao', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'live', '${START}', '${END}', 'strict', 'u-owner');
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'r-1', 'ct-1', 'l-1', 'Coder One', true, '${"a".repeat(64)}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'r-2', 'ct-1', 'l-2', 'Coder Two', true, '${"a".repeat(64)}', 'open', 'inv-2', 'att-2'),
             ('org-a', 'r-3', 'ct-1', 'l-3', 'Coder Three', true, '${"a".repeat(64)}', 'open', NULL, NULL);
  `);
  await db.exec(`SET ROLE parikshaa_app`);
});

afterEach(async () => {
  await db.close();
});

describe("the contest, as the live side reads it", () => {
  it("is found by its id and by its exam, and an exam that is no contest's finds none", async () => {
    expect(await live.contest(S, "ct-1")).toMatchObject({ id: "ct-1", examId: "exam-1", state: "live", startsAt: START, endsAt: END, pausedAt: null });
    expect((await live.contestOfExam(S, E))?.id).toBe("ct-1");
    expect(await live.contestOfExam(S, "exam-x")).toBeNull();
    expect((await live.running(S)).map((c) => c.id)).toEqual(["ct-1"]);
  });

  it("moves only from where it was read", async () => {
    expect(await live.advance(S, "ct-1", "scheduled", "live", T0)).toBeNull();
    const ended = await live.advance(S, "ct-1", "live", "ended", T0, { by: "u-1", reason: "Asked to end" });
    expect(ended?.state).toBe("ended");
    expect(await live.advance(S, "ct-1", "live", "ended", T0)).toBeNull();
  });

  it("knows each attempt's registration, and which attempts are still open", async () => {
    expect(await live.entrantOfAttempt(S, A)).toMatchObject({ registrationId: "r-1", displayName: "Coder One", learnerName: "One Kumar", state: "registered" });
    expect(await live.entrantOfAttempt(S, "att-x")).toBeNull();
    expect((await live.entrants(S, "ct-1")).map((e) => e.attemptId)).toEqual([A, B]);
    await ledger.append(S, B, { type: "attempt_submitted", attemptId: B });
    expect(await live.openAttempts(S, "ct-1")).toEqual([A]);
  });
});

describe("the session lock's device (§5.9)", () => {
  it("claims a device, refuses another while the first beats, and hands over when asked", async () => {
    expect((await live.claimDevice(S, A, D1, false, 45_000)).outcome).toBe("ok");
    expect((await live.claimDevice(S, A, { ...D1, at: later(1_000) }, false, 45_000)).outcome).toBe("ok");
    const refused = await live.claimDevice(S, A, { ...D2, at: later(10_000) }, false, 45_000);
    expect(refused).toEqual({ outcome: "in_use", other: { since: T0.toISOString(), lastSeenAt: later(1_000).toISOString(), sameNetwork: false } });
    const taken = await live.claimDevice(S, A, { ...D2, at: later(20_000) }, true, 45_000);
    expect(taken.outcome).toBe("took_over");
    expect((await live.devices(S, A)).map((d) => [d.hash.slice(0, 2), d.state])).toEqual([
      ["d1", "superseded"],
      ["d2", "active"],
    ]);
    expect(await live.lockFacts(S, A)).toEqual({ registration: "registered", activeHash: D2.hash, devices: 2, released: [], activePlace: { ipHmac: D2.ipHmac, uaHash: D2.uaHash } });
  });

  it("lets another device in quietly once the first has gone silent", async () => {
    await live.claimDevice(S, A, D1, false, 45_000);
    const changed = await live.claimDevice(S, A, { ...D2, at: later(60_000) }, false, 45_000);
    expect(changed.outcome).toBe("changed");
    expect((await live.activeDevice(S, A))?.hash).toBe(D2.hash);
  });

  it("tells one change of place from a change back within a beat", async () => {
    await live.claimDevice(S, A, D1, false, 45_000);
    const ipA = D1.ipHmac;
    const ipB = "ip-cccccccccccc0";
    expect(await live.noteOrigin(S, A, D1.hash, ipA, D1.uaHash, later(1_000))).toMatchObject({ switched: false, back: false });
    const first = await live.noteOrigin(S, A, D1.hash, ipB, D1.uaHash, later(2_000));
    expect(first).toMatchObject({ switched: true, back: false, switches: 1 });
    const back = await live.noteOrigin(S, A, D1.hash, ipA, D1.uaHash, later(5_000));
    expect(back).toEqual({ switched: true, ipChanged: true, uaChanged: false, back: true, previousSwitchAt: later(2_000).toISOString(), switches: 2 });
    expect(await live.noteOrigin(S, A, D2.hash, ipA, D1.uaHash, later(6_000))).toBeNull();
  });

  it("keeps a candidate to their own attempt's device", async () => {
    await live.claimDevice(candidateScope(ORG, A), A, D1, false, 45_000);
    expect(await live.devices(candidateScope(ORG, B), A)).toEqual([]);
    await expect(live.claimDevice(candidateScope(ORG, B), A, D2, true, 45_000)).rejects.toThrow();
    expect(await live.releaseDevices(S, A, T0)).toBe(1);
    expect(await live.lockFacts(S, A)).toEqual({ registration: "registered", activeHash: null, devices: 1, released: [D1.hash], activePlace: null });
  });
});

describe("the beat (§5.4)", () => {
  const beat = (hash: string, at: Date, face: "one" | null = "one") => ({
    attemptId: A,
    contestId: "ct-1",
    deviceHash: hash,
    status: { visible: true, focus: true, fullscreen: true, cameraOn: true, ...(face === null ? {} : { face }) },
    ipHmac: D1.ipHmac,
    uaHash: D1.uaHash,
    at,
  });

  it("touches only the active device, and tells the page what is new", async () => {
    await live.claimDevice(S, A, D1, false, 45_000);
    expect((await live.beat(S, beat(D2.hash, later(5_000)))).active).toBe(false);

    await live.addWarning(S, { id: "w-1", contestId: "ct-1", attemptId: A, preset: null, message: "Eyes on your own screen, please", sentBy: "Invigilator", at: later(1_000) });
    const facts = await live.beat(S, beat(D1.hash, later(15_000)));
    expect(facts).toMatchObject({ active: true, paused: false, answered: 0, offlineSince: null, eye: null });
    expect(facts.warnings.map((w) => w.id)).toEqual(["w-1"]);
    await ledger.append(S, A, { type: "time_extended", attemptId: A, extraMs: 60_000, reason: "Power cut in the lab", decidedBy: { userId: "u-1", name: "Invigilator" } });
    expect((await live.beat(S, beat(D1.hash, later(30_000)))).ledgerSeq).toBeGreaterThan(facts.ledgerSeq);
    expect((await live.activeDevice(S, A))?.lastSeenAt).toBe(later(30_000).toISOString());
  });

  it("keeps when a beat last said anything of the face", async () => {
    await live.claimDevice(S, A, D1, false, 45_000);
    await live.beat(S, beat(D1.hash, later(15_000)));
    await live.beat(S, beat(D1.hash, later(30_000), null));
    const status = (await live.activeDevice(S, A))?.status as Record<string, unknown>;
    expect(status["faceAt"]).toBe(later(15_000).toISOString());
    expect(status["face"]).toBeUndefined();
  });

  it("counts what moves slowly for everyone once per contest", async () => {
    await live.announce(S, { id: "an-1", examId: E, message: "Problem C's limit is 2 s", authorName: "Invigilator", at: T0 });
    await live.ask(candidateScope(ORG, A), { id: "c-1", contestId: "ct-1", attemptId: A, letter: "C", question: "Is n at most 10^5?", at: T0 });
    await live.answer(S, "c-1", "Yes.", true, "Invigilator", later(1_000));
    expect(await live.totals(S, "ct-1", E)).toEqual({ announcements: 1, answeredToAll: 1, boardVersion: "0.0.0" });
  });
});

describe("warnings", () => {
  it("are sent by staff, read by their candidate alone, and acknowledged once", async () => {
    await live.addWarning(S, { id: "w-1", contestId: "ct-1", attemptId: A, preset: "eyes", message: "Eyes on your screen", sentBy: "Invigilator", at: T0 });
    expect((await live.warnings(candidateScope(ORG, A), A)).map((w) => w.id)).toEqual(["w-1"]);
    expect(await live.warnings(candidateScope(ORG, B), A)).toEqual([]);
    expect(await live.ackWarning(candidateScope(ORG, B), A, "w-1", later(1_000))).toBe(false);
    expect(await live.ackWarning(candidateScope(ORG, A), A, "w-1", later(1_000))).toBe(true);
    expect(await live.ackWarning(candidateScope(ORG, A), A, "w-1", later(2_000))).toBe(false);
    expect((await live.warnings(S, A))[0]?.ackedAt).toBe(later(1_000).toISOString());
  });
});

describe("pauses and the end (§5.6)", () => {
  it("pause the whole contest or one attempt, once at a time, and end with their minutes", async () => {
    const whole = await live.startPause(S, { id: "p-1", contestId: "ct-1", attemptId: null, reason: "Judge is down", by: "Invigilator", at: T0 });
    expect(whole.endedAt).toBeNull();
    expect((await live.contest(S, "ct-1"))?.pausedAt).toBe(T0.toISOString());
    await expect(live.startPause(S, { id: "p-2", contestId: "ct-1", attemptId: null, reason: "Again", by: "Invigilator", at: T0 })).rejects.toBeInstanceOf(AlreadyPaused);
    await live.startPause(S, { id: "p-3", contestId: "ct-1", attemptId: A, reason: "Power cut", by: "Invigilator", at: T0 });

    const ended = await live.endPause(S, "ct-1", null, "Invigilator", later(90_000));
    expect(ended).toMatchObject({ id: "p-1", endedAt: later(90_000).toISOString(), endedBy: "Invigilator" });
    expect((await live.contest(S, "ct-1"))?.pausedAt).toBeNull();
    expect(await live.endPause(S, "ct-1", null, "Invigilator", later(91_000))).toBeNull();
    expect((await live.endPause(S, "ct-1", A, "Invigilator", later(95_000)))?.id).toBe("p-3");
    expect((await live.pauses(S, "ct-1")).map((p) => p.id)).toEqual(["p-1", "p-3"]);
  });

  it("move the end by the minutes given back", async () => {
    expect(await live.extendEnd(S, "ct-1", 90_000, T0)).toEqual({ endsAt: "2026-12-20T12:01:30.000Z" });
  });
});

describe("clarifications", () => {
  it("are asked by a candidate, listed for staff unanswered first, and answered to one or all", async () => {
    await live.ask(candidateScope(ORG, A), { id: "c-1", contestId: "ct-1", attemptId: A, letter: "A", question: "1-indexed?", at: T0 });
    await live.ask(candidateScope(ORG, B), { id: "c-2", contestId: "ct-1", attemptId: B, letter: null, question: "Can I use Java 21?", at: later(1_000) });
    await expect(live.ask(candidateScope(ORG, B), { id: "c-3", contestId: "ct-1", attemptId: A, letter: null, question: "As someone else", at: T0 })).rejects.toThrow();
    expect(await live.asked(candidateScope(ORG, A), A)).toBe(1);

    await live.answer(S, "c-1", "Yes, 1-indexed.", false, "Invigilator", later(2_000));
    expect((await live.clarifications(S, { contestId: "ct-1" })).map((c) => c.id)).toEqual(["c-2", "c-1"]);
    expect((await live.clarifications(S, { contestId: "ct-1", open: true })).map((c) => c.id)).toEqual(["c-2"]);
    expect((await live.clarifications(candidateScope(ORG, B), { attemptId: A })).length).toBe(0);
    expect(await live.answer(S, "c-x", "No such", false, "Invigilator", T0)).toBeNull();

    await live.answer(S, "c-2", "Java 17 only.", true, "Invigilator", later(3_000));
    expect((await live.answeredToAll(S, "ct-1")).map((c) => c.id)).toEqual(["c-2"]);
  });
});

describe("the wall (§3.3 A5)", () => {
  const query = (over: Partial<WallQuery> = {}): WallQuery => ({
    page: 1,
    size: 24,
    filter: "all",
    sort: "attention",
    camera: true,
    screen: true,
    signals: ["many_faces", "devtools"],
    staleMs: 45_000,
    now: later(20_000),
    ...over,
  });

  it("puts those needing a look first, with their latest photos and counts", async () => {
    await live.claimDevice(S, A, D1, false, 45_000);
    await live.beat(S, { attemptId: A, contestId: "ct-1", deviceHash: D1.hash, status: { visible: true, focus: true, fullscreen: true, cameraOn: true, screenShare: true, face: "one" }, ipHmac: D1.ipHmac, uaHash: D1.uaHash, at: later(15_000) });
    await live.claimDevice(S, B, { ...D2, at: T0 }, false, 45_000);
    await live.beat(S, { attemptId: B, contestId: "ct-1", deviceHash: D2.hash, status: { visible: true, focus: true, fullscreen: false, cameraOn: true, screenShare: true, face: "many" }, ipHmac: D2.ipHmac, uaHash: D2.uaHash, at: later(15_000) });
    const photo = await proctor.addMedia(S, B, "snapshot", PHOTO, later(10_000), { trigger: "event:many_faces" });
    await proctor.addEvent(S, B, "many_faces", later(10_000), { detail: { count: 2 } });

    const wall = await live.wall(S, "ct-1", query());
    expect(wall.total).toBe(3);
    expect(wall.rows.map((r) => [r.displayName, r.status, r.attention])).toEqual([
      ["Coder Two", "online", true],
      ["Coder One", "online", false],
      ["Coder Three", "not_started", false],
    ]);
    expect(wall.rows[0]).toMatchObject({ learnerName: "Two Singh", latest: { snapshot: { id: photo.id, takenAt: later(10_000).toISOString() } }, counts: { many_faces: 1 } });

    expect((await live.wall(S, "ct-1", query({ filter: "flagged" }))).rows.map((r) => r.displayName)).toEqual(["Coder Two"]);
    expect((await live.wall(S, "ct-1", query({ filter: "offline", now: later(120_000) }))).rows.map((r) => r.status)).toEqual(["offline", "offline"]);
    expect((await live.wall(S, "ct-1", query({ sort: "name", size: 1, page: 2 }))).rows.map((r) => r.displayName)).toEqual(["Coder Three"]);
  });

  it("shows a submitted attempt as submitted, and a paused one as paused", async () => {
    await ledger.append(S, B, { type: "attempt_submitted", attemptId: B });
    await live.startPause(S, { id: "p-1", contestId: "ct-1", attemptId: A, reason: "Power cut", by: "Invigilator", at: T0 });
    const rows = (await live.wall(S, "ct-1", query({ sort: "name" }))).rows;
    expect(rows.map((r) => [r.displayName, r.status])).toEqual([
      ["Coder One", "paused"],
      ["Coder Three", "not_started"],
      ["Coder Two", "submitted"],
    ]);
  });

  it("gives the figures above it", async () => {
    await live.claimDevice(S, A, { ...D1, at: later(10_000) }, false, 45_000);
    expect(await live.stats(S, "ct-1", later(20_000), 45_000)).toEqual({ live: 1, submissionsLastMinute: 0, judgeQueue: 0, judgeP95Ms: null, errors: 0, openFlags: 0 });
  });
});

describe("events and their counts (§5.3, §5.10)", () => {
  it("count every event, keep rows only under each kind's cap, and time spans by the server", async () => {
    const limits = { perKind: (k: string) => (k === "blur" ? 2 : 100), total: 1_000 };
    await proctor.addEvents(candidateScope(ORG, A), A, [{ kind: "blur" }, { kind: "blur" }, { kind: "blur" }], T0, limits);
    await proctor.addEvents(S, A, [{ kind: "focus", detail: { awayMs: 3_000 } }], later(3_000), limits);
    const counts = Object.fromEntries((await proctor.counts(S, A)).map((c) => [c.kind, c]));
    expect(counts["blur"]).toMatchObject({ n: 3, awayMs: 3_000, openSince: null });
    expect(counts["blur.long"]?.n).toBe(1);
    expect((await proctor.events(S, A)).filter((e) => e.kind === "blur")).toHaveLength(2);
  });

  it("keep the server's own observations as rows after a page filled its share, and a phone's apart", async () => {
    const limits = { perKind: () => 100, total: 3 };
    await proctor.addEvents(candidateScope(ORG, A), A, [{ kind: "blur" }, { kind: "focus" }, { kind: "tab_hidden" }, { kind: "tab_visible" }], T0, limits);
    await proctor.addEvent(S, A, "typing_burst", later(1_000), { source: "server", detail: { chars: 120, ms: 580, questionId: "q1" } }, limits);
    await proctor.addEvent(S, A, "device_cloned", later(2_000), { source: "server", detail: { ip: true, ua: false, switches: 3 } }, limits);
    await proctor.addEvents(candidateScope(ORG, A), A, [{ kind: "no_face", source: "phone" }, { kind: "blur" }], later(3_000), limits);
    const rows = await proctor.events(S, A);
    expect(rows.map((e) => `${e.kind}/${e.source}`)).toEqual(["blur/page", "focus/page", "tab_hidden/page", "typing_burst/server", "device_cloned/server", "no_face/phone"]);
    expect(rows.find((e) => e.kind === "typing_burst")?.detail).toEqual({ chars: 120, ms: 580, questionId: "q1" });
    // Past its share the page's are still counted.
    expect((await proctor.counts(S, A)).find((c) => c.kind === "blur")?.n).toBe(2);
  });

  it("let the server open its own span once, and end it only while open", async () => {
    const open = { key: "offline.server", open: false } as const;
    expect(await proctor.addEvent(S, A, "offline", T0, { source: "server", detail: { gapMs: 50_000 }, when: open })).not.toBeNull();
    expect(await proctor.addEvent(S, A, "offline", later(15_000), { source: "server", detail: { gapMs: 65_000 }, when: open })).toBeNull();
    expect(await proctor.addEvent(S, A, "online", later(60_000), { source: "server", when: { key: "offline.server", open: true } })).not.toBeNull();
    expect(await proctor.addEvent(S, A, "online", later(75_000), { source: "server", when: { key: "offline.server", open: true } })).toBeNull();
    const offline = (await proctor.counts(S, A)).find((c) => c.kind === "offline.server");
    expect(offline).toMatchObject({ n: 1, awayMs: 110_000, openSince: null });
  });

  it("refuse a candidate's server events, or events for another attempt", async () => {
    await expect(proctor.addEvents(candidateScope(ORG, A), A, [{ kind: "offline", source: "server" }], T0)).rejects.toThrow();
    await expect(proctor.addEvents(candidateScope(ORG, A), B, [{ kind: "blur" }], T0)).rejects.toThrow();
  });

  it("keep the detail and source of each, and what took each photo", async () => {
    await proctor.addEvent(S, A, "paste_blocked", T0, { detail: { chars: 412, clientAt: 1_765_000_000_000 } });
    const [event] = await proctor.events(S, A);
    expect(event).toMatchObject({ kind: "paste_blocked", at: T0.toISOString(), detail: { chars: 412, clientAt: 1_765_000_000_000 }, source: "page" });
    await proctor.addMedia(S, A, "screen", PHOTO, T0, { trigger: "interval" });
    await proctor.addMedia(S, A, "screen", PHOTO, later(1_000), { trigger: "event:blur", eventId: event!.id! });
    expect(await proctor.countMedia(S, A, "screen", "interval")).toBe(1);
    expect(await proctor.countMedia(S, A, "screen", "event")).toBe(1);
    expect((await proctor.media(S, A, "screen")).map((m) => [m.trigger, m.bytes])).toEqual([
      ["event:blur", PHOTO.length],
      ["interval", PHOTO.length],
    ]);
    expect((await proctor.lastTaken(S, [A, B], "screen")).get(A)).toBe(later(1_000).getTime());
    expect((await proctor.latest(S, E)).map((m) => [m.attemptId, m.kind])).toEqual([[A, "screen"]]);
  });
});
