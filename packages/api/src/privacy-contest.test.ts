import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PROCTORING_PRESETS, attemptId, orgId, type AttemptId, type Timestamp } from "@parikshaa/core";
import { DataKeys, IdentityStore, InvitationStore, LedgerStore, PrivacyStore, migrate, pgliteExecutor, type PrivacySettings, type SqlExecutor } from "@parikshaa/store";
import { AUTOMATIC_HEADING, PrivacyService, contestNoticeOf, guardianNoticeOf, noticeOf } from "./privacy.js";
import type { ExamService } from "./service.js";

/**
 * A proctored contest's notice (docs/learn/CONTEST.md §7.3, §9.5 #20, §12.2; lane C1c): the lines come from the
 * contest's policy, in English and Hindi; the face check's line says a photo is kept; what happens by itself is said
 * apart; the hash changes with the policy, so a consent commits to what was shown; and a guardian's version, in
 * English, Hindi and Hinglish. Nowhere a promise that cheating is impossible.
 */

const SETTINGS: PrivacySettings = {
  controllerName: "Parikshaa Assessments",
  grievanceName: "Grievance Officer",
  grievanceEmail: "grievance@parikshaa.test",
  purpose: "To run proctored coding contests and decide their results.",
  retentionDays: 365,
  noticeVersion: 3,
  updatedAt: "2026-12-01T00:00:00.000Z",
};
const CONTEST = { mediaKeepDays: 90 };

describe("contestNoticeOf", () => {
  it("says only what the policy turns on: Standard takes no photos and shows no screen", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST);
    const text = notice.contest.lines.join("\n");
    expect(text).toContain("Which keys and menus were blocked");
    expect(text).toContain("Your network address and your browser's name");
    expect(text).toContain("How your code was typed");
    expect(text).toContain("The finding is kept with this contest's records");
    expect(text).toContain("It is not published.");
    expect(text).not.toMatch(/public Parikshaa|integrity record/);
    expect(text).not.toMatch(/screen, shared|camera's picture|second camera|Photos and screen pictures/);
    expect(notice.contest.automatic).toEqual([]);
    expect(notice.contest.hi.lines).toHaveLength(notice.contest.lines.length);
    // The organisation's notice is all there, under a hash of its own.
    const base = noticeOf(SETTINGS);
    expect(notice).toMatchObject({ version: 3, controllerName: SETTINGS.controllerName, collected: base.collected, rights: base.rights });
    expect(notice.hash).not.toBe(base.hash);
  });

  it("says Strict shares the screen, checks the face and keeps a photo when it finds something, for the days the contest keeps them", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, CONTEST);
    const text = notice.contest.lines.join("\n");
    expect(text).toContain("Your whole screen, shared for the whole contest");
    expect(text).toContain("When it finds one, a camera photo is taken and kept for a reviewer");
    expect(text).toContain("deleted 90 days after the results are published");
    expect(text).not.toContain("second camera");
    expect(notice.contest.hi.lines.join("\n")).toContain("पूरी स्क्रीन साझा होगी");
    expect(notice.contest.automatic).toEqual([]);
  });

  it("says apart what happens by itself in Maximum: submitted after five exits, no start with a second screen", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, CONTEST);
    expect(notice.contest.lines.join("\n")).toContain("It takes a photo every half minute");
    expect(notice.contest.automatic).toEqual([
      "Automatic: if you leave full screen 5 times, your contest is submitted. An invigilator can reopen it.",
      "Automatic: the contest does not start while a second screen or a virtual camera is connected.",
    ]);
    expect(notice.contest.hi.automatic).toHaveLength(2);
    expect(AUTOMATIC_HEADING.en).toBe("In this contest, these things happen by themselves:");
  });

  it("says what becomes of a finding in every contest, rated or not: each has cases, the email and appeals", () => {
    for (const preset of ["standard", "strict", "maximum"] as const) {
      expect(contestNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], CONTEST).contest.lines.join("\n"), preset).toContain("The finding is kept");
      expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], CONTEST).lines.join("\n"), preset).toContain("The finding is kept");
    }
  });

  it("changes its hash whenever what it says changes, and only then", () => {
    const strict = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, CONTEST);
    expect(contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict }, { ...CONTEST }).hash).toBe(strict.hash);
    const hashes = new Set([
      strict.hash,
      contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, faceCheck: false }, CONTEST).hash,
      contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, screenSnapshotEverySeconds: null }, CONTEST).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { mediaKeepDays: 30 }).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { ...CONTEST, minReviewers: 1 }).hash,
      contestNoticeOf({ ...SETTINGS, noticeVersion: 4 }, PROCTORING_PRESETS.strict, CONTEST).hash,
      contestNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, CONTEST).hash,
    ]);
    expect(hashes.size).toBe(7);
  });
});

describe("contestNoticeOf, what it promises", () => {
  it("names the microphone wherever the policy listens, and changes its hash with it", () => {
    for (const preset of ["strict", "maximum"] as const) {
      const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], CONTEST);
      expect(notice.contest.lines.join("\n"), preset).toContain("Your microphone: how loud it is around you is measured on your own device. No sound is recorded or sent");
      expect(notice.contest.hi.lines.join("\n"), preset).toContain("माइक्रोफ़ोन");
    }
    expect(contestNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST).contest.lines.join("\n")).not.toContain("microphone");
    expect(contestNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, audio: false }, CONTEST).hash).not.toBe(contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, CONTEST).hash);
  });

  it("says who confirms a finding as the organisation's number of reviewers makes it true", () => {
    const line = (minReviewers?: number) => {
      const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, { ...CONTEST, ...(minReviewers === undefined ? {} : { minReviewers }) });
      return { en: notice.contest.lines.find((l) => l.includes("The finding is kept"))!, hash: notice.hash, hi: notice.contest.hi.lines.join("\n") };
    };
    const single = line(1);
    expect(single.en).toContain("it has one reviewer, who decides and checks a finding alone");
    expect(single.en).toContain("no sooner than a day after you make it");
    expect(single.en).not.toContain("second reviewer");
    expect(single.hi).toContain("एक ही समीक्षक");
    for (const n of [2, 3]) expect(line(n).en).toContain("a second reviewer agrees");
    expect(line().en).toMatch(/^If reviewers confirm/);
    expect(new Set([single.hash, line(2).hash, line().hash]).size).toBe(3);
    expect(line(2).hash).toBe(line(3).hash);
  });

  it("says that a deleted account's contest data waits for the review, never past 180 days", () => {
    const notice = contestNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST);
    expect(notice.contest.lines.join("\n")).toContain("If you delete your account, your name goes at once. What this contest recorded of you is kept until its review ends");
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST).lines.join("\n")).toContain("never more than 180 days after the contest");
  });
});

describe("guardianNoticeOf", () => {
  it("tells a guardian, in English, Hindi and Hinglish, what the contest records, how to withdraw, and that no finding is published", () => {
    const notice = guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, CONTEST);
    expect(notice.version).toBe(2);
    expect(notice.hi).toHaveLength(notice.lines.length);
    expect(notice.hiLatn).toHaveLength(notice.lines.length);
    const text = notice.lines.join("\n");
    expect(text).toContain("under 18");
    expect(text).toContain("grievance@parikshaa.test");
    expect(text).toContain("It is not published.");
    expect(text).not.toContain("public Parikshaa");
    expect(text).toContain("takes a photo every 30 seconds");
    expect(notice.hiLatn.join("\n")).toContain("sahmati");
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, CONTEST).hash).toBe(notice.hash);
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST).hash).not.toBe(notice.hash);
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.standard, CONTEST).lines.join("\n")).not.toContain("camera");
  });

  it("says what Maximum does by itself, and does not say that no machine decides anything when something does", () => {
    const max = guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.maximum, CONTEST);
    const text = max.lines.join("\n");
    expect(text).not.toContain("never a machine");
    expect(text).toContain("By itself: if they leave full screen 5 times, their contest is submitted.");
    expect(text).toContain("By itself: the contest does not start while a second screen or a virtual camera is connected.");
    expect(max.hiLatn.join("\n")).toContain("Apne aap");
    expect(text).toContain("Their microphone: how loud it is around them is measured on their own device. No sound is recorded or sent");
    expect(max.hi).toHaveLength(max.lines.length);
    expect(max.hiLatn).toHaveLength(max.lines.length);
    // Nothing happens by itself in Standard or Strict: the line stays.
    expect(guardianNoticeOf(SETTINGS, PROCTORING_PRESETS.strict, CONTEST).lines.join("\n")).toContain("only people decide anything, never a machine");
  });

  it("speaks of a photo ID only when the contest asks for one, and of photos while working only when it takes them", () => {
    const snapshotsOnly = guardianNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, identity: false }, CONTEST).lines.join("\n");
    expect(snapshotsOnly).not.toContain("photo ID");
    expect(snapshotsOnly).toContain("Their camera while they work: a photo every few minutes.");
    const identityOnly = guardianNoticeOf(SETTINGS, { ...PROCTORING_PRESETS.strict, snapshotEverySeconds: null }, CONTEST).lines.join("\n");
    expect(identityOnly).toContain("a photo of them and of a photo ID");
    expect(identityOnly).not.toContain("while they work");
  });

  it("never promises that cheating cannot happen", () => {
    for (const preset of ["standard", "strict", "maximum"] as const) {
      const all = [contestNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], CONTEST), guardianNoticeOf(SETTINGS, PROCTORING_PRESETS[preset], CONTEST)].map((n) => JSON.stringify(n)).join("\n");
      expect(all).not.toMatch(/cheat|impossible/i);
    }
  });
});

describe("the retention sweep, for contests", () => {
  const ORG_A = orgId("org-a");
  let db: PGlite;
  let sql: SqlExecutor;

  beforeEach(async () => {
    db = new PGlite();
    sql = pgliteExecutor(db);
    await migrate(sql);
    await db.exec(`
      INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
      INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-a', 'Cup', '{}'), ('org-b', 'exam-b', 'Cup', '{}');
      INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-a', 'exam-a', 'learner:l-a'), ('org-b', 'att-b', 'exam-b', 'learner:l-b');
      INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-a', 'org-a', 'a@x.in', 'A', 'x'), ('l-b', 'org-b', 'b@x.in', 'B', 'x');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by, media_keep_days, results_published_at)
        VALUES ('org-a', 'ct-a', 'exam-a', 'cup', 'Cup', 'published', '2026-01-10T10:00:00Z', '2026-01-10T12:00:00Z', 'strict', 'u-1', 30, '2026-01-11T00:00:00Z'),
               ('org-b', 'ct-b', 'exam-b', 'cup', 'Cup', 'published', '2026-01-10T10:00:00Z', '2026-01-10T12:00:00Z', 'strict', 'u-1', 30, '2026-01-11T00:00:00Z');
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
        VALUES ('org-a', 'reg-a', 'ct-a', 'l-a', 'Coder A', true, '${"a".repeat(64)}', 'open', 'inv-a', 'att-a'),
               ('org-b', 'reg-b', 'ct-b', 'l-b', 'Coder B', true, '${"a".repeat(64)}', 'open', 'inv-b', 'att-b');
      INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, object_key)
        SELECT org, att, org || '-m-' || n, 'snapshot', '2026-01-10T10:00:00Z'::timestamptz + n * interval '1 second', '${"b".repeat(64)}', NULL, 'media/' || org || '/' || n
          FROM generate_series(1, 4500) AS n, (VALUES ('org-a', 'att-a'), ('org-b', 'att-b')) AS o(org, att);
    `);
    await db.exec(`SET ROLE parikshaa_app`);
  }, 120_000);

  afterEach(async () => {
    await db.close();
  });

  const count = async (text: string) => {
    await db.exec(`RESET ROLE`);
    try {
      return Number((await db.query<{ n: number }>(text)).rows[0]!.n);
    } finally {
      await db.exec(`SET ROLE parikshaa_app`);
    }
  };

  function service(ledger: LedgerStore, warned: string[]) {
    return new PrivacyService({
      store: ledger,
      privacy: new PrivacyStore(sql),
      invitations: new InvitationStore(sql),
      identity: new IdentityStore(sql),
      exams: { closeIfExpired: async () => true } as unknown as ExamService,
      now: () => Date.parse("2026-06-01T00:00:00Z"),
      warn: (line) => void warned.push(line),
    });
  }

  it("deletes every photo past keeping in one sweep, not two thousand an hour", async () => {
    const warned: string[] = [];
    const ledger = new LedgerStore(sql, { keys: new DataKeys(Buffer.alloc(32, 3).toString("base64")) });
    expect(await service(ledger, warned).sweep()).toBe(9_000);
    expect(await count(`SELECT count(*)::int AS n FROM proctor_media`)).toBe(0);
    expect(await count(`SELECT count(*)::int AS n FROM media_trash`)).toBe(9_000);
    expect(warned).toEqual([]);
  });

  it("goes on past an organisation or an attempt that fails, saying which and the kind only", async () => {
    const warned: string[] = [];
    class Shaky extends LedgerStore {
      override dropContestMedia(scope: Parameters<LedgerStore["dropContestMedia"]>[0], now: Timestamp, limit?: number) {
        if (scope.orgId === ORG_A) return Promise.reject(new RangeError("duplicate key value: (org-a, Deleted 9ab)"));
        return super.dropContestMedia(scope, now, limit);
      }
      override dueForErasure(scope: Parameters<LedgerStore["dueForErasure"]>[0]) {
        if (scope.orgId !== "org-b") return Promise.resolve([]);
        return Promise.resolve([
          { attemptId: attemptId("att-x"), open: false },
          { attemptId: attemptId("att-b"), open: false },
        ]);
      }
      override erase(scope: Parameters<LedgerStore["erase"]>[0], id: AttemptId, reason: Parameters<LedgerStore["erase"]>[2], options?: Parameters<LedgerStore["erase"]>[3]) {
        if (id === "att-x") return Promise.reject(new TypeError("a row's words"));
        return super.erase(scope, id, reason, options);
      }
    }
    const ledger = new Shaky(sql, { keys: new DataKeys(Buffer.alloc(32, 3).toString("base64")) });
    expect(await service(ledger, warned).sweep()).toBeGreaterThanOrEqual(4_500);
    expect(await count(`SELECT count(*)::int AS n FROM proctor_media WHERE org_id = 'org-b'`)).toBe(0);
    expect(warned).toEqual([
      "retention sweep: organisation org-a failed (RangeError)",
      "retention sweep: attempt att-x of org-b could not be erased (TypeError)",
    ]);
  });
});
