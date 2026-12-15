import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, examId, orgId } from "@parikshaa/core";
import { MemoryBlobs } from "./blobs.js";
import { ContestEyeStore, countedPhotoSql, type EyeLinkDraft, type PhoneSeen } from "./contest-eye-store.js";
import { LedgerStore, candidateScope, staffScope, withScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { ProctorStore } from "./proctor-store.js";
import { DataKeys } from "./sealing.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * The phone "third eye" (docs/learn/CONTEST.md §6.6, §9.5 #13; lane C7): a code once, for five minutes; the candidate's
 * yes before a photo counts, their no taking the photos with it; photos sealed as any proctoring photo; the pairing's
 * events and the counts the rules read; and what the sweep finds. Runs as `parikshaa_app`.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const A = attemptId("att-1");
const B = attemptId("att-2");
const E = examId("exam-1");
const KEK = Buffer.alloc(32, 5).toString("base64");
const PHOTO = Buffer.from("\xff\xd8\xff\xe0 the phone's photo of a desk", "binary");
const T0 = new Date("2027-01-10T04:30:00Z");
const at = (seconds: number) => new Date(T0.getTime() + seconds * 1000);
const PHONE: PhoneSeen = { hash: "f".repeat(64), uaHash: "0123456789abcdef", label: "Chrome on Android" };

let db: PGlite;
let sql: SqlExecutor;
let keys: DataKeys;
let ledger: LedgerStore;
let eye: ContestEyeStore;
let n = 0;

const draft = (attempt: string, seconds = 0, hash = `${String(++n).padStart(2, "0")}`.padEnd(64, "a")): EyeLinkDraft => ({
  id: `link-${n}`,
  attemptId: attempt,
  codeHash: hash,
  createdAt: at(seconds),
  expiresAt: at(seconds + 300),
});

/** A link made and claimed by a phone, for the photo tests. */
async function claimed(attempt = A, seconds = 0) {
  const made = await eye.createEyeLink(S, draft(attempt, seconds));
  if (!("link" in made)) throw new Error("in use");
  const link = await eye.claimEyeLink(S, made.link.id, PHONE, at(seconds + 10));
  expect(link?.state).toBe("claimed");
  return link!;
}

const photo = (linkId: string, seconds: number, kind: "phone" | "room" = "phone", attempt = A, image = PHOTO) => ({
  linkId,
  attemptId: attempt,
  kind,
  image,
  takenAt: at(seconds),
  trigger: kind === "room" ? "room_scan" : "interval",
  max: 10,
});

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A'), ('org-b', 'B')`, [ORG]);
  keys = new DataKeys(KEK);
  ledger = new LedgerStore(sql, { keys });
  eye = new ContestEyeStore(sql).sealingWith(keys, null);
  await ledger.createExam(S, { id: E, title: "December Cup", questions: [], policy: { durationMs: 7_200_000, allowRevision: true, vivaTriggerRatio: 0.5 } });
  await sql.exec(`
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'live', '2027-01-10T04:30:00Z', '2027-01-10T06:30:00Z', 'maximum', 'u-owner');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  for (const id of [A, B]) {
    await ledger.createAttempt(S, id, E, candidateId(`learner:${id}`));
    await ledger.append(S, id, { type: "attempt_started", attemptId: id, examId: E, candidateId: candidateId(`learner:${id}`) });
  }
  await db.exec(`RESET ROLE`);
  await sql.exec(`
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'r-1', 'ct-1', 'l-1', 'Coder One', true, '${"b".repeat(64)}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'r-2', 'ct-1', 'l-2', 'Coder Two', true, '${"b".repeat(64)}', 'open', 'inv-2', 'att-2');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  // Every migration on a fresh database: seconds alone, longer on a machine shared with other builds.
}, 60_000);

afterEach(async () => {
  await db.close();
});

describe("the code", () => {
  it("begins with four characters of the organisation's public ID, which find it again", async () => {
    const prefix = await eye.organisationPrefix(ORG);
    expect(prefix).toMatch(/^[0-9A-HJKMNP-TV-Z]{4}$/);
    expect(await eye.organisationsByPrefix(prefix!)).toContain(ORG);
    expect(await eye.organisationPrefix("nowhere")).toBeNull();
  });

  it("is made for an attempt, and a new one expires the one still waiting", async () => {
    const first = await eye.createEyeLink(candidateScope(ORG, A), draft(A));
    expect(first).toMatchObject({ link: { state: "waiting", attemptId: A } });
    const second = await eye.createEyeLink(candidateScope(ORG, A), draft(A, 30));
    expect("link" in second).toBe(true);
    const firstId = "link" in first ? first.link.id : "";
    expect((await eye.link(S, firstId))?.state).toBe("expired");
    // Another attempt's token sees none of it.
    expect(await eye.eyeState(candidateScope(ORG, B), A, at(31))).toBeNull();
  });

  it("is claimed once, by one phone, within its five minutes; a wrong, used or late code is the same nothing", async () => {
    const hash = "c".repeat(64);
    const made = await eye.createEyeLink(S, draft(A, 0, hash));
    const linkId = "link" in made ? made.link.id : "";
    expect(await eye.waiting(S, "d".repeat(64), at(5))).toBeNull();
    expect(await eye.waiting(S, hash, at(301))).toBeNull();
    expect((await eye.waiting(S, hash, at(5)))?.id).toBe(linkId);
    // Another organisation's scope does not find it.
    expect(await eye.waiting(staffScope(orgId("org-b")), hash, at(5))).toBeNull();
    expect(await eye.claimEyeLink(S, linkId, PHONE, at(301))).toBeNull();
    const won = await eye.claimEyeLink(S, linkId, PHONE, at(20));
    expect(won).toMatchObject({ state: "claimed", phoneLabel: "Chrome on Android", claimedAt: at(20).toISOString() });
    expect(await eye.claimEyeLink(S, linkId, { ...PHONE, hash: "e".repeat(64) }, at(21))).toBeNull();
    expect(await eye.waiting(S, hash, at(22))).toBeNull();
    // The phone that claimed it finds it again within its five minutes (it never heard the answer); no other does.
    expect(await eye.waiting(S, hash, at(22), PHONE.hash)).toMatchObject({ id: linkId, state: "claimed" });
    expect(await eye.waiting(S, hash, at(22), "e".repeat(64))).toBeNull();
    expect(await eye.waiting(S, hash, at(300), PHONE.hash)).toBeNull();
    await eye.confirmEye(S, A, false, at(23));
    expect(await eye.waiting(S, hash, at(24), PHONE.hash)).toBeNull();
  });

  it("is not made while a phone is in use: the candidate answers for it, or changes it, first", async () => {
    const link = await claimed();
    const again = await eye.createEyeLink(S, draft(A, 60));
    expect(again).toMatchObject({ inUse: { id: link.id, state: "claimed" } });
    expect((await eye.eyeState(S, A, at(61)))?.id).toBe(link.id);
  });

  it("reads as expired once its five minutes pass unclaimed", async () => {
    await eye.createEyeLink(S, draft(A));
    expect((await eye.eyeState(S, A, at(299)))?.state).toBe("waiting");
    expect((await eye.eyeState(S, A, at(300)))?.state).toBe("expired");
  });
});

describe("the phone's photos", () => {
  /** The attempt's events as the database keeps them: kind, source, detail. */
  const events = async (attempt = A) => {
    await db.exec(`RESET ROLE`);
    const rows = (await db.query<{ kind: string; source: string; detail: unknown }>(`SELECT kind, source, detail FROM proctor_events WHERE attempt_id = $1 ORDER BY at, seq`, [attempt]))
      .rows;
    await db.exec(`SET ROLE parikshaa_app`);
    return rows;
  };

  it("are taken only after the candidate's yes, then sealed as any proctoring photo and timed by the server", async () => {
    const blobs = new MemoryBlobs();
    eye = new ContestEyeStore(sql).sealingWith(keys, blobs);
    const link = await claimed();
    // Before the yes nothing is kept, not even in the bucket: the phone holds the photo.
    expect(await eye.addPhoto(S, photo(link.id, 40, "room"))).toEqual({ kind: "pending" });
    expect(blobs.objects.size).toBe(0);
    expect(await eye.photos(S, A)).toEqual([]);
    await eye.confirmEye(S, A, true, at(45));
    const added = await eye.addPhoto(S, photo(link.id, 50, "room"));
    expect(added).toMatchObject({ kind: "added", back: false, frozen: false, link: { state: "paired", lastPhotoAt: at(50).toISOString() } });
    // ProctorStore opens it, as the photo route and the exports do.
    const proctor = new ProctorStore(sql, keys, { blobs });
    const opened = await proctor.open(S, A, added.kind === "added" ? added.id : "");
    expect(opened?.image.equals(PHOTO)).toBe(true);
    expect(opened?.record.takenAt).toBe(at(50).toISOString());
    await db.exec(`RESET ROLE`);
    const row = (await db.query<{ object_key: string; trigger: string; bytes: number; eye_link_id: string; kind: string }>(`SELECT * FROM proctor_media`)).rows[0]!;
    await db.exec(`SET ROLE parikshaa_app`);
    expect(blobs.objects.get(row.object_key)?.includes(Buffer.from("a desk"))).toBe(false);
    expect(row).toMatchObject({ trigger: "room_scan", bytes: PHOTO.length, eye_link_id: link.id, kind: "room" });
  });

  it("leave nothing behind when the candidate says the phone is not theirs", async () => {
    const link = await claimed();
    expect(await eye.addPhoto(S, photo(link.id, 40))).toEqual({ kind: "pending" });
    const refused = await eye.confirmEye(S, A, false, at(80));
    expect(refused).toMatchObject({ link: { state: "revoked" }, photosDeleted: 0, back: false });
    expect(await eye.photos(S, A)).toEqual([]);
    expect(await events()).toEqual([]);
    // The phone's next photo finds no pairing.
    expect(await eye.addPhoto(S, photo(link.id, 90))).toEqual({ kind: "unlinked" });
    // Nothing waits for an answer now.
    expect(await eye.confirmEye(S, A, true, at(91))).toBeNull();
  });

  it("all count, whatever reads them: none is kept before the yes", async () => {
    const all = () =>
      withScope(sql, S, async (tx) => (await tx.query<{ kind: string }>(`SELECT m.kind FROM proctor_media m WHERE m.org_id = $1 AND m.attempt_id = $2 ORDER BY m.taken_at`, [ORG, A])).map((r) => r.kind));
    const counted = () =>
      withScope(sql, S, async (tx) =>
        (await tx.query<{ kind: string }>(`SELECT m.kind FROM proctor_media m WHERE m.org_id = $1 AND m.attempt_id = $2 AND ${countedPhotoSql("m")} ORDER BY m.taken_at`, [ORG, A])).map(
          (r) => r.kind,
        ),
      );
    const proctor = new ProctorStore(sql, keys);
    await proctor.addMedia(S, A, "snapshot", PHOTO, at(5));
    const link = await claimed();
    await eye.addPhoto(S, photo(link.id, 40, "room"));
    // A reader that does not ask (the wall, a case's evidence, an export) sees no phone photo before the yes.
    expect(await all()).toEqual(["snapshot"]);
    await eye.confirmEye(S, A, true, at(50));
    await eye.addPhoto(S, photo(link.id, 60, "room"));
    expect(await all()).toEqual(["snapshot", "room"]);
    expect(await counted()).toEqual(await all());
  });

  it("stay once the candidate says yes, and after the phone is changed, which is on the record", async () => {
    const link = await claimed();
    const yes = await eye.confirmEye(S, A, true, at(50), (l) => ({ phone: l.phoneLabel ?? "" }));
    expect(yes).toMatchObject({ link: { state: "paired", confirmedAt: at(50).toISOString() }, photosDeleted: 0, back: false });
    await eye.addPhoto(S, photo(link.id, 80));
    const changed = await eye.revokeEye(S, A, at(100));
    expect(changed).toMatchObject({ was: "paired", photosDeleted: 0, link: { state: "revoked" } });
    expect((await eye.photos(S, A)).map((p) => p.takenAt)).toEqual([at(80).toISOString()]);
    expect(await events()).toEqual([
      { kind: "third_eye_paired", source: "server", detail: { phone: "Chrome on Android" } },
      { kind: "third_eye_lost", source: "server", detail: { reason: "changed" } },
    ]);
    // A new code can be made now.
    expect("link" in (await eye.createEyeLink(S, draft(A, 110)))).toBe(true);
  });

  it("of a phone changed before the candidate said yes: there are none, and nothing is recorded", async () => {
    const link = await claimed();
    expect(await eye.addPhoto(S, photo(link.id, 40))).toEqual({ kind: "pending" });
    expect(await eye.revokeEye(S, A, at(50))).toMatchObject({ was: "claimed", photosDeleted: 0 });
    expect(await eye.revokeEye(S, A, at(51))).toBeNull();
    expect(await events()).toEqual([]);
  });

  it("stop at the attempt's limit of each kind", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    for (let i = 0; i < 2; i += 1) expect((await eye.addPhoto(S, { ...photo(link.id, 40 + i, "room"), max: 2 })).kind).toBe("added");
    expect(await eye.addPhoto(S, { ...photo(link.id, 50, "room"), max: 2 })).toEqual({ kind: "limit" });
    expect((await eye.addPhoto(S, { ...photo(link.id, 51), max: 2 })).kind).toBe("added");
  });

  it("stop once the attempt is submitted, and come again if it is reopened", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    await ledger.append(S, A, { type: "attempt_submitted", attemptId: A });
    expect(await eye.addPhoto(S, photo(link.id, 40))).toEqual({ kind: "closed" });
    await ledger.append(S, A, { type: "attempt_reopened", attemptId: A, extraMs: 600_000, reason: "Submitted by mistake", decidedBy: { userId: "u-owner", name: "Owner" } });
    expect((await eye.addPhoto(S, photo(link.id, 50))).kind).toBe("added");
  });

  it("come only on the attempt's own pairing", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    expect(await eye.addPhoto(S, photo(link.id, 40, "phone", B))).toEqual({ kind: "unlinked" });
  });

  it("bring a lost phone back, on the record", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    expect(await eye.markLost(S, link.id, at(100), at(100))).toBe(true);
    expect(await eye.markLost(S, link.id, at(100), at(100))).toBe(false);
    const back = await eye.addPhoto(S, photo(link.id, 110));
    expect(back).toMatchObject({ kind: "added", back: true, link: { state: "paired" } });
    expect(await eye.addPhoto(S, photo(link.id, 140, "phone", A, Buffer.from("\xff\xd8\xff another frame", "binary")))).toMatchObject({ back: false });
    expect((await events()).slice(1)).toEqual([
      { kind: "third_eye_lost", source: "server", detail: { gapMs: 80_000, reason: "silent" } },
      { kind: "third_eye_back", source: "server", detail: { how: "photo" } },
    ]);
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(false);
  });

  it("end a span of no phone that was opened against a phone watching, whatever opened it", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    // As if the sweep had looked just before the yes, and written after it.
    await eye.recordEvent(S, A, "third_eye_lost", at(25), { source: "server", detail: { reason: "none" } });
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(true);
    expect(await eye.addPhoto(S, photo(link.id, 40))).toMatchObject({ kind: "added", back: true });
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(false);
  });

  it("the same desk photo as the two before it, byte for byte, is frozen_camera from the server", async () => {
    const link = await claimed();
    await eye.confirmEye(S, A, true, at(20));
    const other = Buffer.from("\xff\xd8\xff a different frame", "binary");
    // Room photos are not compared; desk photos are, the attempt's latest two.
    for (let i = 0; i < 3; i += 1) expect(await eye.addPhoto(S, photo(link.id, 30 + i, "room"))).toMatchObject({ frozen: false });
    expect(await eye.addPhoto(S, photo(link.id, 40))).toMatchObject({ frozen: false });
    expect(await eye.addPhoto(S, photo(link.id, 70))).toMatchObject({ frozen: false });
    const third = await eye.addPhoto(S, photo(link.id, 100));
    expect(third).toMatchObject({ kind: "added", frozen: true });
    expect(await eye.addPhoto(S, photo(link.id, 130))).toMatchObject({ frozen: true });
    expect(await eye.addPhoto(S, photo(link.id, 160, "phone", A, other))).toMatchObject({ frozen: false });
    expect(await eye.addPhoto(S, photo(link.id, 190))).toMatchObject({ frozen: false });
    const frozen = (await events()).filter((e) => e.kind === "frozen_camera");
    expect(frozen).toEqual([
      { kind: "frozen_camera", source: "server", detail: { camera: "phone", photoId: third.kind === "added" ? third.id : "" } },
      { kind: "frozen_camera", source: "server", detail: expect.objectContaining({ camera: "phone" }) },
    ]);
    // Under the key the rules read for a camera that shows the same picture again and again.
    await db.exec(`RESET ROLE`);
    const count = (await db.query<{ n: number }>(`SELECT n FROM proctor_event_counts WHERE attempt_id = 'att-1' AND kind = 'frozen_camera'`)).rows[0];
    await db.exec(`SET ROLE parikshaa_app`);
    expect(count?.n).toBe(2);
  });
});

describe("the pairing's events and the counts the rules read", () => {
  const counts = async () => {
    await db.exec(`RESET ROLE`);
    const rows = (await db.query<{ kind: string; n: number; away_ms: string; open_since: string | Date | null }>(
      `SELECT kind, n, away_ms, open_since FROM proctor_event_counts WHERE attempt_id = 'att-1' ORDER BY kind`,
    )).rows;
    await db.exec(`SET ROLE parikshaa_app`);
    return Object.fromEntries(rows.map((r) => [r.kind, { n: r.n, awayMs: Number(r.away_ms), open: r.open_since === null ? null : new Date(r.open_since).toISOString() }]));
  };

  it("keep the phone's under its own keys, apart from the laptop's", async () => {
    await eye.recordEvent(S, A, "tab_hidden", at(10), { source: "phone" });
    await eye.recordEvent(S, A, "camera_off", at(20), { source: "phone" });
    await eye.recordEvent(S, A, "camera_on", at(25), { source: "phone" });
    expect(await counts()).toEqual({
      "tab_hidden.phone": { n: 1, awayMs: 0, open: null },
      "camera_off.phone": { n: 1, awayMs: 0, open: null },
      "camera_on.phone": { n: 1, awayMs: 0, open: null },
    });
    await db.exec(`RESET ROLE`);
    const events = (await db.query<{ kind: string; source: string }>(`SELECT kind, source FROM proctor_events ORDER BY at`)).rows;
    await db.exec(`SET ROLE parikshaa_app`);
    expect(events).toEqual([
      { kind: "tab_hidden", source: "phone" },
      { kind: "camera_off", source: "phone" },
      { kind: "camera_on", source: "phone" },
    ]);
  });

  it("time a lost phone from its last photo until it is back", async () => {
    await eye.recordEvent(S, A, "third_eye_lost", at(100), { source: "server", detail: { gapMs: 60_000 } });
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(true);
    expect((await counts())["third_eye_lost"]).toEqual({ n: 1, awayMs: 0, open: at(40).toISOString() });
    await eye.recordEvent(S, A, "third_eye_back", at(160), { source: "server" });
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(false);
    expect((await counts())["third_eye_lost"]).toEqual({ n: 1, awayMs: 120_000, open: null });
  });

  it("go on counting past a kind's cap of rows", async () => {
    for (let i = 0; i < 3; i += 1) {
      const id = await eye.recordEvent(S, A, "tab_hidden", at(i), { source: "phone", cap: 2 });
      expect(id === null).toBe(i === 2);
    }
    expect((await counts())["tab_hidden.phone"]?.n).toBe(3);
  });
});

describe("what the sweep finds", () => {
  it("phones paired in the contest's open attempts that went quiet, and attempts with no phone", async () => {
    const link = await claimed(A);
    await eye.confirmEye(S, A, true, at(20));
    await eye.addPhoto(S, photo(link.id, 30));
    expect(await eye.contestOf(S, "ct-1")).toEqual({ examId: "exam-1", state: "live" });
    // Quiet since a minute before now: the sweep asks with now less how long a phone may be silent.
    expect(await eye.silent(S, "ct-1", at(30))).toEqual([]);
    expect((await eye.silent(S, "ct-1", at(31))).map((l) => l.id)).toEqual([link.id]);
    // B has no phone; A's is paired.
    expect(await eye.unpaired(S, "ct-1")).toEqual([B]);
    expect(await eye.markUnpaired(S, B, at(30))).toBe(true);
    expect(await eye.unpaired(S, "ct-1")).toEqual([]);
    // A closed attempt is not watched.
    await ledger.append(S, A, { type: "attempt_submitted", attemptId: A });
    expect(await eye.silent(S, "ct-1", at(91))).toEqual([]);
  });

  it("a phone quiet since the later of its last photo and the yes", async () => {
    const link = await claimed(A);
    await eye.confirmEye(S, A, true, at(160));
    // A photo kept from before the yes (as a store before this one kept them) does not date the silence.
    await db.exec(`RESET ROLE`);
    await sql.query(`UPDATE contest_eye_links SET last_photo_at = $1 WHERE id = $2`, [at(100).toISOString(), link.id]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await eye.silent(S, "ct-1", at(110))).toEqual([]);
    expect(await eye.markLost(S, link.id, at(110), at(170))).toBe(false);
    expect((await eye.silent(S, "ct-1", at(161))).map((l) => l.id)).toEqual([link.id]);
    expect(await eye.markLost(S, link.id, at(161), at(221))).toBe(true);
    await db.exec(`RESET ROLE`);
    const lost = (await db.query<{ detail: unknown }>(`SELECT detail FROM proctor_events WHERE kind = 'third_eye_lost'`)).rows;
    await db.exec(`SET ROLE parikshaa_app`);
    expect(lost).toEqual([{ detail: { gapMs: 61_000, reason: "silent" } }]);
  });

  it("an attempt without a phone only once it has been in the contest a while, and timed once", async () => {
    await db.exec(`RESET ROLE`);
    await sql.query(`UPDATE attempts SET created_at = $1 WHERE id = $2`, [at(600).toISOString(), B]);
    await sql.query(`UPDATE attempts SET created_at = $1 WHERE id = $2`, [at(-600).toISOString(), A]);
    await db.exec(`SET ROLE parikshaa_app`);
    // B came in late, at 600 s: still in the lobby's steps by 700 s.
    expect(await eye.unpaired(S, "ct-1", at(500))).toEqual([A]);
    expect(await eye.unpaired(S, "ct-1", at(700))).toEqual([A, B]);
    expect(await eye.markUnpaired(S, A, at(700))).toBe(true);
    expect(await eye.markUnpaired(S, A, at(715))).toBe(false);
    expect(await eye.unpaired(S, "ct-1", at(700))).toEqual([B]);
  });

  it("not an attempt whose candidate said yes after the sweep looked, nor one that closed", async () => {
    await claimed(A);
    expect(await eye.unpaired(S, "ct-1")).toEqual([A, B]);
    await eye.confirmEye(S, A, true, at(20));
    expect(await eye.markUnpaired(S, A, at(21))).toBe(false);
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(false);
    await ledger.append(S, B, { type: "attempt_submitted", attemptId: B });
    expect(await eye.markUnpaired(S, B, at(21))).toBe(false);
  });

  it("not a phone whose photo came after the sweep looked", async () => {
    const link = await claimed(A);
    await eye.confirmEye(S, A, true, at(20));
    expect((await eye.silent(S, "ct-1", at(90))).map((l) => l.id)).toEqual([link.id]);
    // The sweep asked for phones quiet since before 90 s; a photo came at 95 s.
    await eye.addPhoto(S, photo(link.id, 95));
    expect(await eye.markLost(S, link.id, at(90), at(150))).toBe(false);
    expect(await eye.spanOpen(S, A, "third_eye_lost")).toBe(false);
  });

  it("not a disqualified candidate's", async () => {
    const link = await claimed(A);
    await eye.confirmEye(S, A, true, at(20));
    await db.exec(`RESET ROLE`);
    await sql.query(`UPDATE contest_registrations SET state = 'disqualified', disqualified_at = now(), disqualified_by = 'u' WHERE id = 'r-1'`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await eye.silent(S, "ct-1", at(500))).toEqual([]);
    expect(await eye.unpaired(S, "ct-1")).toEqual([B]);
    expect(link.id).toBeTruthy();
  });
});
