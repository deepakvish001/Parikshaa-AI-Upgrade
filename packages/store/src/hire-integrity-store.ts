import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore } from "./hire-application-store.js";
import type { IntegrityLevel } from "./hire-pipeline-store.js";
import type { ScreeningResult } from "./hire-screening-store.js";
import type { RoundKind } from "./hire-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Whether an applicant is who they say, and did their own work (docs/HIRE-V2.md
 * §6, §10 S14, P2, P9, F15, F18; H5a): what the records say about one
 * application, read for it alone, and what was made of it. Signs, never a
 * verdict, until a person gives one.
 */

/** Where a sign comes from. Only what is certain, or what a person said, can be `high` (S14). */
export type SignSource = "record" | "person" | "pattern" | "ai";
export interface IntegrityReason {
  readonly code: string;
  readonly severity: "info" | "warn" | "high";
  readonly source: SignSource;
  /** What a person is shown: what was seen, never a conclusion. */
  readonly detail: string;
  /** Someone looked, and says it is so (F18): it then counts as `high`. */
  readonly confirmedBy?: string | undefined;
  readonly confirmedAt?: string | undefined;
  readonly note?: string | undefined;
}
export type CheckState = "passed" | "flagged" | "not_run";

export interface Integrity {
  readonly computedAt: string;
  readonly level: IntegrityLevel;
  readonly score: number | null;
  readonly reasons: readonly IntegrityReason[];
  /** Each check that there is, and whether it ran for them (P2). */
  readonly coverage: Readonly<Record<string, CheckState>>;
  readonly verdict: "genuine" | "not_genuine" | null;
  readonly reviewedBy: string | null;
  readonly reviewedAt: string | null;
  readonly note: string | null;
}

/** Another application here with the same phone or resume, made by someone with another address. */
export interface Twin {
  readonly applicationId: string;
  readonly same: "phone" | "resume";
}

/** What the records say, but for the test's own ledger, which the service reads. */
export interface IntegrityFacts {
  readonly applicationId: string;
  readonly jobId: string;
  readonly ref: string;
  readonly twins: readonly Twin[];
  readonly results: readonly { readonly kind: RoundKind; readonly status: string; readonly score: number | null; readonly detail: Readonly<Record<string, unknown>>; readonly attemptId: string | null; readonly aiInterviewId: string | null }[];
  readonly screening: ScreeningResult | null;
  readonly aiConcerns: readonly string[];
  /** Of the AI interview, over its answers (P8); null when its page counted nothing. */
  readonly room: { readonly pastedChars: number; readonly awayMs: number; /** The fastest answer of some length, in characters a second. */ readonly fastest: number } | null;
  /** For the latest test they took. */
  readonly test: {
    readonly attemptId: string;
    readonly durationMs: number | null;
    /** How long others here took over the same test, those who finished it. */
    readonly others: readonly number[];
    readonly events: Readonly<Record<string, number>>;
    /** Applicants of the same job who opened it from the same network, and of those, from the same browser too. */
    readonly sameNetwork: number;
    readonly sameDevice: number;
    /** Other people's attempts here with the very same identity photo. */
    readonly samePhoto: number;
    readonly faceCheck: { readonly flagged: boolean; readonly flags: readonly string[] } | null;
    readonly snapshots: number;
    /** Code alike with another applicant's of this job (P15): the closest, or null; undefined until they have been compared. */
    readonly similar?: { readonly percent: number; readonly people: number } | null | undefined;
  } | null;
}

/** The latest test an applicant handed in, for the checks made after it. */
export interface HandedIn {
  readonly jobId: string;
  readonly attemptId: string;
  readonly examId: string;
  readonly aiOptOut: boolean;
  /** The notice they agreed to. */
  readonly noticeVersion: string | null;
}

/** One applicant's code alike with another's. */
export interface Alike {
  readonly applicationId: string;
  readonly with: string;
  readonly question: string;
  readonly percent: number;
}

/** What the outbox items for the checks made after a test are called: they have a loop of their own. */
export const CHECK_PURPOSES = ["hire_face_check", "hire_similarity"] as const;

interface IntegrityRow {
  computed_at: string | Date;
  level: IntegrityLevel;
  score: number | null;
  reasons: IntegrityReason[] | string;
  coverage: Record<string, CheckState> | string;
  verdict: "genuine" | "not_genuine" | null;
  reviewed_by: string | null;
  reviewed_at: string | Date | null;
  note: string | null;
}

const json = <T>(value: T | string): T => (typeof value === "string" ? (JSON.parse(value) as T) : value);
/** The closest of the people whose code is alike, from what a round's result keeps. */
function similarOf(kept: unknown): { readonly percent: number; readonly people: number } | null | undefined {
  if (!Array.isArray(kept)) return undefined;
  const pairs = kept as readonly Omit<Alike, "applicationId">[];
  return pairs.length === 0 ? null : { percent: Math.max(...pairs.map((p) => p.percent)), people: new Set(pairs.map((p) => p.with)).size };
}
const iso = (d: string | Date) => new Date(d).toISOString();

export class HireIntegrityStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;

  /** `seal`: the note of whoever reviewed is kept sealed, as every other note is. */
  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL) {
    this.#sql = sql;
    this.#seal = seal;
  }

  /** What the records say of one application. Null if there is none, or it has been erased. */
  async facts(orgId: OrgId, applicationId: string, twinsSince: Date): Promise<IntegrityFacts | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [a] = await tx.query<{ job_id: string; ref: string; phone_hash: string | null; resume_hash: string | null }>(
        `SELECT job_id, ref, phone_hash, resume_hash FROM hire_applications WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`,
        [orgId, applicationId],
      );
      if (a === undefined) return null;
      const twins = await tx.query<{ id: string; same: "phone" | "resume" }>(
        `SELECT id, CASE WHEN phone_hash = $3 THEN 'phone' ELSE 'resume' END AS same FROM hire_applications
          WHERE org_id = $1 AND id <> $2 AND ref <> $5 AND erased_at IS NULL AND created_at >= $6 AND (phone_hash = $3 OR resume_hash = $4) ORDER BY created_at LIMIT 10`,
        [orgId, applicationId, a.phone_hash, a.resume_hash, a.ref, twinsSince],
      );
      const results = await tx.query<{ kind: RoundKind; status: string; score: string | number | null; detail: Record<string, unknown> | string; attempt_id: string | null; exam_id: string | null; ai_interview_id: string | null }>(
        `SELECT r.kind, x.status, x.score, x.detail, x.attempt_id, x.exam_id, x.ai_interview_id FROM hire_round_results x JOIN hire_rounds r ON r.org_id = x.org_id AND r.id = x.round_id
          WHERE x.org_id = $1 AND x.application_id = $2 ORDER BY r.position`,
        [orgId, applicationId],
      );
      const [screened] = await tx.query<{ result: ScreeningResult | string | null }>(`SELECT result FROM hire_screenings WHERE org_id = $1 AND application_id = $2 AND status = 'done'`, [orgId, applicationId]);
      const interviews = await tx.query<{ assessment: { concerns?: string[] } | string | null }>(
        `SELECT assessment FROM ai_interviews WHERE org_id = $1 AND id = ANY($2)`,
        [orgId, results.map((r) => r.ai_interview_id).filter((id) => id !== null)],
      );
      const [room] = await tx.query<{ n: number; pasted: number; away: number; fastest: number | null }>(
        `SELECT count(*)::int AS n, coalesce(sum(pasted_chars), 0)::int AS pasted, coalesce(sum(away_ms), 0)::int AS away,
                max(typed_chars * 1000.0 / greatest(took_ms, 1)) FILTER (WHERE typed_chars >= 200)::float8 AS fastest
           FROM ai_interview_signals WHERE org_id = $1 AND interview_id = ANY($2)`,
        [orgId, results.map((r) => r.ai_interview_id).filter((id) => id !== null)],
      );
      const sat = results.filter((r) => r.attempt_id !== null).at(-1);
      let test: IntegrityFacts["test"] = null;
      if (sat !== undefined) {
        const attempt = sat.attempt_id!;
        const events = await tx.query<{ kind: string; n: number }>(// The phone's events, and the server's own of a kind the page sends too, are counted apart (core integrity.ts
          // counterKeyOf); an exit from full screen the page itself caused is none (core contest.ts countedExit).
          `SELECT kind || CASE WHEN source = 'phone' THEN '.phone' WHEN source = 'server' AND kind IN ('camera_off', 'offline', 'face_check_unavailable') THEN '.server' ELSE '' END AS kind,
                  count(*)::int AS n FROM proctor_events
            WHERE org_id = $1 AND attempt_id = $2 AND NOT (kind = 'fullscreen_exit' AND coalesce(detail ->> 'expected', '') = 'true') GROUP BY 1`, [orgId, attempt]);
        const [origin] = await tx.query<{ network: number; device: number }>(
          `SELECT count(DISTINCT o.candidate_ref)::int AS network, count(DISTINCT o.candidate_ref) FILTER (WHERE o.device = m.device)::int AS device
             FROM attempt_origins m JOIN attempt_origins o ON o.org_id = m.org_id AND o.exam_id = m.exam_id AND o.network = m.network AND o.attempt_id <> m.attempt_id
             JOIN hire_applications b ON b.org_id = o.org_id AND b.job_id = $3 AND b.ref = split_part(o.candidate_ref, '~', 1) AND b.ref <> $4
            WHERE m.org_id = $1 AND m.attempt_id = $2`,
          [orgId, attempt, a.job_id, a.ref],
        );
        // A retake is the same person: only an attempt under another reference is someone else's.
        const [photo] = await tx.query<{ n: number }>(
          `SELECT count(DISTINCT p.attempt_id)::int AS n FROM proctor_media m
             JOIN proctor_media p ON p.org_id = m.org_id AND p.sha256 = m.sha256 AND p.kind IN ('selfie', 'id') AND p.attempt_id <> m.attempt_id
             LEFT JOIN invitations i ON i.org_id = p.org_id AND i.attempt_id = p.attempt_id
            WHERE m.org_id = $1 AND m.attempt_id = $2 AND m.kind IN ('selfie', 'id') AND split_part(coalesce(i.candidate_ref, ''), '~', 1) <> $3`,
          [orgId, attempt, a.ref],
        );
        const [snapshots] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND kind = 'snapshot'`, [orgId, attempt]);
        const [face] = await tx.query<{ flagged: boolean; result: { flags?: string[] } | string }>(`SELECT flagged, result FROM identity_checks WHERE org_id = $1 AND attempt_id = $2`, [orgId, attempt]);
        const others = await tx.query<{ ms: string | number }>(
          `SELECT (x.detail ->> 'durationMs')::bigint AS ms FROM hire_round_results x WHERE x.org_id = $1 AND x.exam_id = $2 AND x.attempt_id <> $3 AND x.status IN ('done', 'passed', 'failed')
              AND x.detail ->> 'durationMs' IS NOT NULL LIMIT 1000`,
          [orgId, sat.exam_id, attempt],
        );
        const duration = json(sat.detail)["durationMs"];
        test = {
          attemptId: attempt,
          durationMs: typeof duration === "number" ? duration : null,
          others: others.map((o) => Number(o.ms)),
          events: Object.fromEntries(events.map((e) => [e.kind, e.n])),
          sameNetwork: origin?.network ?? 0,
          sameDevice: origin?.device ?? 0,
          samePhoto: photo?.n ?? 0,
          faceCheck: face === undefined ? null : { flagged: face.flagged, flags: json(face.result).flags ?? [] },
          snapshots: snapshots?.n ?? 0,
          similar: similarOf(json(sat.detail)["similar"]),
        };
      }
      return {
        applicationId,
        jobId: a.job_id,
        ref: a.ref,
        twins: twins.map((t) => ({ applicationId: t.id, same: t.same })),
        results: results.map((r) => ({ kind: r.kind, status: r.status, score: r.score === null ? null : Number(r.score), detail: json(r.detail), attemptId: r.attempt_id, aiInterviewId: r.ai_interview_id })),
        screening: screened?.result == null ? null : json(screened.result),
        aiConcerns: interviews.flatMap((i) => (i.assessment === null ? [] : (json(i.assessment).concerns ?? []))),
        room: (room?.n ?? 0) === 0 ? null : { pastedChars: room!.pasted, awayMs: room!.away, fastest: room!.fastest ?? 0 },
        test,
      };
    });
  }

  /** The latest test of an application that is over. Null if there is none. */
  async handedIn(orgId: OrgId, applicationId: string): Promise<HandedIn | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ job_id: string; attempt_id: string; exam_id: string; ai_opt_out: boolean; consent_version: string | null }>(
        `SELECT a.job_id, x.attempt_id, x.exam_id, a.ai_opt_out, a.consent_version FROM hire_applications a
           JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id JOIN hire_rounds r ON r.org_id = x.org_id AND r.id = x.round_id
          WHERE a.org_id = $1 AND a.id = $2 AND a.erased_at IS NULL AND x.attempt_id IS NOT NULL AND x.exam_id IS NOT NULL AND x.completed_at IS NOT NULL ORDER BY r.position DESC LIMIT 1`,
        [orgId, applicationId],
      );
      const r = rows[0];
      return r === undefined ? null : { jobId: r.job_id, attemptId: r.attempt_id, examId: r.exam_id, aiOptOut: r.ai_opt_out, noticeVersion: r.consent_version };
    });
  }

  /** The attempts at one test handed in by a job's applicants, by attempt. */
  async attempts(orgId: OrgId, jobId: string, examId: string): Promise<ReadonlyMap<string, string>> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ attempt_id: string; application_id: string }>(
        `SELECT x.attempt_id, x.application_id FROM hire_round_results x JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE x.org_id = $1 AND a.job_id = $2 AND x.exam_id = $3 AND x.attempt_id IS NOT NULL AND x.completed_at IS NOT NULL AND a.erased_at IS NULL`,
        [orgId, jobId, examId],
      );
      return new Map(rows.map((r) => [r.attempt_id, r.application_id]));
    });
  }

  /** Keep whose code is alike with whose, over all of these applications: those with none are said to have none. Returns whose changed. */
  async saveAlike(orgId: OrgId, examId: string, applicationIds: readonly string[], pairs: readonly Alike[]): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const changed: string[] = [];
      for (const id of applicationIds) {
        const similar = pairs.filter((p) => p.applicationId === id).map(({ applicationId: _, ...p }) => p).slice(0, 20);
        const rows = await tx.query(
          `UPDATE hire_round_results SET detail = detail || jsonb_build_object('similar', $4::jsonb)
            WHERE org_id = $1 AND application_id = $2 AND exam_id = $3 AND completed_at IS NOT NULL AND detail -> 'similar' IS DISTINCT FROM $4::jsonb RETURNING application_id`,
          [orgId, id, examId, JSON.stringify(similar)],
        );
        if (rows.length > 0) changed.push(id);
      }
      return changed;
    });
  }

  /** Put checks in the outbox; one queued already is left as it is. */
  async queue(orgId: OrgId, drafts: readonly OutboxDraft[]): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) => enqueue(tx, orgId, drafts, () => crypto.randomUUID()));
  }

  readonly #aad = (orgId: string, applicationId: string) => HireApplicationStore.aad(orgId, applicationId, "integrity_note");

  async get(orgId: OrgId, applicationId: string): Promise<Integrity | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => this.#read(orgId, applicationId, await this.#row(tx, orgId, applicationId, false)));
  }

  async #row(tx: SqlExecutor, orgId: OrgId, applicationId: string, lock: boolean) {
    const rows = await tx.query<IntegrityRow>(`SELECT computed_at, level, score, reasons, coverage, verdict, reviewed_by, reviewed_at, note FROM hire_integrity WHERE org_id = $1 AND application_id = $2${lock ? " FOR UPDATE" : ""}`, [orgId, applicationId]);
    return rows[0];
  }

  #read(orgId: OrgId, applicationId: string, r: IntegrityRow | undefined): Integrity | null {
    if (r === undefined) return null;
    return {
      computedAt: iso(r.computed_at),
      level: r.level,
      score: r.score,
      reasons: json(r.reasons),
      coverage: json(r.coverage),
      verdict: r.verdict,
      reviewedBy: r.reviewed_by,
      reviewedAt: r.reviewed_at === null ? null : iso(r.reviewed_at),
      note: this.#seal.open(r.note, this.#aad(orgId, applicationId)),
    };
  }

  /**
   * Change what is made of an application, from what was made of it before,
   * with nobody else changing it between. Null if the application is gone.
   * `event`: said in its timeline, for the company alone.
   */
  async change(
    orgId: OrgId,
    applicationId: string,
    now: Date,
    make: (before: Integrity | null) => (Omit<Integrity, "computedAt"> & { readonly event?: { readonly by: string } | undefined }) | null,
    newId: () => string = () => crypto.randomUUID(),
  ): Promise<Integrity | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [a] = await tx.query<{ round_id: string | null }>(`SELECT round_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND erased_at IS NULL FOR UPDATE`, [orgId, applicationId]);
      if (a === undefined) return null;
      const before = this.#read(orgId, applicationId, await this.#row(tx, orgId, applicationId, true));
      const after = make(before);
      if (after === null) return before;
      await tx.query(
        `INSERT INTO hire_integrity (org_id, application_id, computed_at, level, score, reasons, coverage, verdict, reviewed_by, reviewed_at, note)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         ON CONFLICT (org_id, application_id) DO UPDATE SET computed_at = $3, level = $4, score = $5, reasons = $6, coverage = $7, verdict = $8, reviewed_by = $9, reviewed_at = $10, note = $11`,
        [
          orgId, applicationId, now, after.level, after.score, JSON.stringify(after.reasons), JSON.stringify(after.coverage), after.verdict, after.reviewedBy, after.reviewedAt,
          after.note === null ? null : this.#seal.text(after.note, this.#aad(orgId, applicationId)),
        ],
      );
      if (after.event !== undefined) {
        await tx.query(
          `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible) VALUES ($1, $2, $3, NULL, $4, 'integrity_reviewed', $5, $6, $7, false)`,
          [orgId, newId(), applicationId, now, a.round_id, after.event.by, JSON.stringify({ verdict: after.verdict })],
        );
      }
      const { event: _, ...rest } = after;
      return { ...rest, computedAt: now.toISOString() };
    });
  }
}
