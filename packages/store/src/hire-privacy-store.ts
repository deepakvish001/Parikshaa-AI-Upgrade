import type { OrgId } from "@parikshaa/core";
import type { BlobStore } from "./blobs.js";
import { hireApplicant, hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore } from "./hire-application-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Erasing applications, how long they are kept, and people a company invites
 * (docs/HIRE-V2.md §10 S2, S3, S8, S9, F4, P11, B18–B20; H2d, migrations 0074
 * and 0128).
 *
 * An erased application stays as a row, for the job's counts, with everything
 * about the person gone: what they gave, the resume file, what the timeline
 * and the AI's reading said, and the link to their account. Someone the
 * company hired stays in its records by name, with the offer, and without
 * their contact details, resume or answers.
 */

export type ErasedReason = "account_deleted" | "retention" | "operator";

/** Someone a company invites to apply (P11): what it knows of them, until they apply themselves. */
export interface InvitedPerson {
  readonly id: string;
  readonly ref: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string | null;
  readonly hashes: { readonly email: string; readonly emailCanonical: string; readonly phone: string | null };
  /** The same in every organisation (S2): the person finds the invitation by the address they sign in with. */
  readonly claimHash: string;
  readonly outbox: readonly OutboxDraft[];
}

export type InviteOutcome = "invited" | "already_invited" | "already_applied";

/** An invitation waiting for a signed-in candidate. */
export interface WaitingInvitation {
  readonly orgId: string;
  readonly applicationId: string;
  readonly jobTitle: string;
  readonly jobCode: string | null;
  readonly jobStatus: string;
  readonly invitedAt: string;
}

/** The longest ago a decision may lie before the application goes, per kind (S8, S9). */
export interface RetentionCutoffs {
  readonly now: Date;
  /** The company's period now, in days; an application told less keeps to what it was told (B19). */
  readonly keepDays: number;
  /** For those who withdrew, and those invited who never applied. */
  readonly shortDays: number;
}

const DAY = 86_400_000;
const iso = (d: string | Date) => new Date(d).toISOString();

/** What a company says once for all its jobs (migration 0148). */
export interface HireCompany {
  /** One line for candidates, on its public pages. */
  readonly line: string;
  /** Where replies go for a job that names no address. */
  readonly replyTo: string | null;
  /** In the rejection mail of a job with no line of its own. */
  readonly rejectionLine: string;
  /** How long a recorded interview is kept where the job does not say; null: thirty days. */
  readonly videoDays: number | null;
  /** When its logo was last changed; null without one. */
  readonly logoAt: string | null;
}
export type LogoMime = "image/png" | "image/jpeg" | "image/webp";

export class HirePrivacyStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;
  readonly #blobs: BlobStore | null;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string; readonly blobs?: BlobStore | null } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
    this.#blobs = options.blobs ?? null;
  }

  // --- the period (F4) ------------------------------------------------------------

  /** The company's own period for applications, or null if it has not set one. */
  async keepDays(orgId: OrgId): Promise<number | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ hire_keep_days: number | null }>(`SELECT hire_keep_days FROM organisations WHERE id = $1`, [orgId]);
      return rows[0]?.hire_keep_days ?? null;
    });
  }

  async setKeepDays(orgId: OrgId, days: number | null): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) => tx.query(`UPDATE organisations SET hire_keep_days = $2 WHERE id = $1`, [orgId, days]));
  }

  // --- the company, to candidates ------------------------------------------------------

  async company(orgId: OrgId): Promise<HireCompany> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ line: string; reply_to: string | null; rejection_line: string; video_days: number | null; logo_at: string | Date | null }>(
        `SELECT line, reply_to, rejection_line, video_days, logo_at FROM hire_company WHERE org_id = $1`,
        [orgId],
      );
      return r === undefined
        ? { line: "", replyTo: null, rejectionLine: "", videoDays: null, logoAt: null }
        : { line: r.line, replyTo: r.reply_to, rejectionLine: r.rejection_line, videoDays: r.video_days, logoAt: r.logo_at === null ? null : iso(r.logo_at) };
    });
  }

  async saveCompany(orgId: OrgId, c: Omit<HireCompany, "logoAt">, now: Date): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `INSERT INTO hire_company (org_id, line, reply_to, rejection_line, video_days, updated_at) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (org_id) DO UPDATE SET line = $2, reply_to = $3, rejection_line = $4, video_days = $5, updated_at = $6`,
        [orgId, c.line, c.replyTo, c.rejectionLine, c.videoDays, now],
      ),
    );
  }

  /** Null takes it away. */
  async setLogo(orgId: OrgId, logo: { readonly mime: LogoMime; readonly bytes: Uint8Array } | null, now: Date): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `INSERT INTO hire_company (org_id, logo, logo_mime, logo_at, updated_at) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (org_id) DO UPDATE SET logo = $2, logo_mime = $3, logo_at = $4, updated_at = $5`,
        [orgId, logo?.bytes ?? null, logo?.mime ?? null, logo === null ? null : now, now],
      ),
    );
  }

  async logo(orgId: OrgId): Promise<{ readonly mime: LogoMime; readonly bytes: Uint8Array } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ logo: Uint8Array | null; logo_mime: LogoMime | null }>(`SELECT logo, logo_mime FROM hire_company WHERE org_id = $1`, [orgId]);
      return r?.logo == null || r.logo_mime === null ? null : { mime: r.logo_mime, bytes: r.logo };
    });
  }

  // --- erasing (S3) ---------------------------------------------------------------

  /**
   * Erase one application, in one transaction. One still going is ended first,
   * so nobody works on a person who has gone. False if there is none, or it
   * was erased already.
   */
  async erase(orgId: OrgId, applicationId: string, reason: ErasedReason, now: Date): Promise<boolean> {
    const empty = this.#seal.text("", HireApplicationStore.aad(orgId, applicationId, "email"));
    const gone = await hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ status: string; round_id: string | null; resume_key: string | null; accepted: boolean }>(
        `SELECT a.status, a.round_id, a.resume_key,
                EXISTS (SELECT 1 FROM hire_offers o WHERE o.org_id = a.org_id AND o.application_id = a.id AND o.status = 'accepted') AS accepted
           FROM hire_applications a WHERE a.org_id = $1 AND a.id = $2 AND a.erased_at IS NULL FOR UPDATE OF a`,
        [orgId, applicationId],
      );
      const a = rows[0];
      if (a === undefined) return null;
      // Hired, or an offer accepted: the company's record of who it took on stays, by name (§2).
      const record = a.accepted || a.status === "hired" || a.status === "joined";
      const going = (a.status === "active" && !record) || a.status === "invited";
      if (going) {
        await tx.query(
          `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
           VALUES ($1, $2, $3, NULL, $4, 'withdrawn', $5, $6, '{}', false)`,
          [orgId, this.#newId(), applicationId, now, a.round_id, reason === "account_deleted" ? "candidate" : "system"],
        );
      }
      await tx.query(
        `UPDATE hire_applications
            SET name = CASE WHEN $5 THEN name ELSE 'Erased' END,
                email = $4, phone = NULL, profile = NULL, answers = NULL, referrer = NULL,
                resume_text = NULL, resume_file = NULL, resume_key = NULL, resume_name = NULL, resume_type = NULL,
                email_hash = 'erased:' || id, email_canonical_hash = 'erased:' || id, phone_hash = NULL, resume_hash = NULL,
                claim_hash = NULL, candidate_wrote_at = NULL, messages_read_at = NULL, ref = CASE WHEN $5 THEN ref ELSE 'erased:' || id END, candidate_id = NULL,
                status = CASE WHEN $6 THEN 'withdrawn' ELSE status END,
                status_reason = CASE WHEN $6 THEN 'erased' ELSE status_reason END,
                decided_at = CASE WHEN $6 THEN $3 ELSE decided_at END,
                erased_at = $3, erased_reason = $7, updated_at = $3
          WHERE org_id = $1 AND id = $2`,
        [orgId, applicationId, now, empty, record, going, reason],
      );
      await tx.query(`UPDATE hire_screenings SET result = NULL, reason = NULL WHERE org_id = $1 AND application_id = $2`, [orgId, applicationId]);
      // Which signs there were stays, for how often each is right; what they said goes.
      await tx.query(
        `UPDATE hire_integrity
            SET note = NULL,
                reasons = coalesce((SELECT jsonb_agg(jsonb_build_object('code', r -> 'code', 'severity', r -> 'severity')) FROM jsonb_array_elements(reasons) r), '[]')
          WHERE org_id = $1 AND application_id = $2`,
        [orgId, applicationId],
      );
      await tx.query(`UPDATE hire_round_results SET detail = '{}' WHERE org_id = $1 AND application_id = $2`, [orgId, applicationId]);
      await tx.query(
        `UPDATE hire_offers SET note = NULL, candidate_id = NULL,
                status = CASE WHEN status = 'sent' THEN 'withdrawn' ELSE status END
          WHERE org_id = $1 AND application_id = $2`,
        [orgId, applicationId],
      );
      await tx.query(`DELETE FROM hire_questions WHERE org_id = $1 AND application_id = $2`, [orgId, applicationId]);
      await tx.query(`SELECT hire_erase_events($1, $2)`, [orgId, applicationId]);
      await tx.query(`SELECT candidate_unlink($1, $2)`, [orgId, applicationId]);
      await tx.query(`DELETE FROM candidate_learn_shares WHERE org_id = $1 AND application_id = $2`, [orgId, applicationId]);
      return { key: a.resume_key };
    });
    if (gone === null) return false;
    // The file goes after the row: if deleting it fails, what is left is sealed, and nothing points to it.
    if (gone.key !== null) await this.#blobs?.remove([gone.key]);
    return true;
  }

  /**
   * Applications whose time is up (S9): decided longer ago than they may be
   * kept; still open in a job closed that long ago; withdrawn, or invited and
   * never taken up, past the short period. Never someone the company hired.
   */
  async due(orgId: OrgId, c: RetentionCutoffs, limit: number): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `SELECT a.id FROM hire_applications a JOIN hire_jobs j ON j.org_id = a.org_id AND j.id = a.job_id
          WHERE a.org_id = $1 AND a.erased_at IS NULL
            AND ((a.status IN ('withdrawn', 'not_claimed') AND a.decided_at < $2::timestamptz - make_interval(days => $4))
              OR (a.status IN ('rejected', 'did_not_join') AND a.decided_at < $2::timestamptz - make_interval(days => least(coalesce(a.keep_days, $3), $3)))
              OR (a.status = 'active' AND j.status = 'closed' AND j.closed_at < $2::timestamptz - make_interval(days => least(coalesce(a.keep_days, $3), $3))
                  AND NOT EXISTS (SELECT 1 FROM hire_offers o WHERE o.org_id = a.org_id AND o.application_id = a.id AND o.status = 'accepted')))
          ORDER BY a.created_at, a.id LIMIT $5`,
        [orgId, c.now, c.keepDays, c.shortDays, limit],
      );
      return rows.map((r) => r.id);
    });
  }

  /** Close jobs whose last day to apply is this far behind (S9), so what they hold has an end. */
  async closeStale(orgId: OrgId, now: Date, days: number): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query(
        `UPDATE hire_jobs SET status = 'closed', closed_at = $2, updated_at = $2
          WHERE org_id = $1 AND status IN ('open', 'paused') AND apply_by IS NOT NULL AND apply_by < ($2::timestamptz AT TIME ZONE 'Asia/Kolkata')::date - $3::int
          RETURNING id`,
        [orgId, now, days],
      );
      return rows.length;
    });
  }

  // --- inviting (P11) ---------------------------------------------------------------

  /**
   * Invite someone to a job: an application without a candidate until they
   * apply themselves. One whose invitation lapsed is invited again.
   */
  async invite(orgId: OrgId, jobId: string, p: InvitedPerson, source: "manual" | "import", by: string, now: Date): Promise<InviteOutcome> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      // The job is locked, so the same person twice at once is one invitation.
      await tx.query(`SELECT id FROM hire_jobs WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, jobId]);
      const live = await tx.query<{ id: string; status: string }>(
        `SELECT id, status FROM hire_applications
          WHERE org_id = $1 AND job_id = $2 AND email_canonical_hash = $3 AND erased_at IS NULL
            AND status NOT IN ('rejected', 'withdrawn', 'did_not_join')`,
        [orgId, jobId, p.hashes.emailCanonical],
      );
      const before = live[0];
      if (before !== undefined && before.status !== "not_claimed") return before.status === "invited" ? "already_invited" : "already_applied";
      const id = before?.id ?? p.id;
      const aad = (field: string) => HireApplicationStore.aad(orgId, id, field);
      const values = [orgId, id, jobId, p.ref, p.name, this.#seal.text(p.email, aad("email")), this.#seal.text(p.phone, aad("phone")), p.hashes.email, p.hashes.emailCanonical, p.hashes.phone, source, p.claimHash, now];
      if (before === undefined) {
        await tx.query(
          `INSERT INTO hire_applications (org_id, id, job_id, ref, name, email, phone, email_hash, email_canonical_hash, phone_hash, source, claim_hash,
                                          status, round_since, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 'invited', $13, $13, $13)`,
          values,
        );
      } else {
        await tx.query(
          `UPDATE hire_applications SET ref = $4, name = $5, email = $6, phone = $7, email_hash = $8, email_canonical_hash = $9, phone_hash = $10, source = $11,
                  claim_hash = $12, status = 'invited', status_reason = NULL, decided_at = NULL, round_since = $13, created_at = $13, updated_at = $13
            WHERE org_id = $1 AND id = $2 AND job_id = $3`,
          values,
        );
      }
      await tx.query(
        `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
         VALUES ($1, $2, $3, NULL, $4, 'invited', NULL, $5, '{}', false)`,
        [orgId, this.#newId(), id, now, by],
      );
      // A mail names the application by id, which an invitation renewed keeps.
      await enqueue(tx, orgId, p.outbox.map((o) => ({ ...o, subject: { ...o.subject, applicationId: id } })), this.#newId);
      return "invited";
    });
  }

  /** How many people a job holds in all, invited or applied: an unverified company's limit counts both (S18). */
  async held(orgId: OrgId, jobId: string): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM hire_applications WHERE org_id = $1 AND job_id = $2`, [orgId, jobId]);
      return rows[0]!.n;
    });
  }

  /** Invitations nobody took up in time are over. */
  async lapse(orgId: OrgId, invitedBefore: Date, now: Date): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query(
        `UPDATE hire_applications SET status = 'not_claimed', claim_hash = NULL, decided_at = $3, updated_at = $3
          WHERE org_id = $1 AND status = 'invited' AND erased_at IS NULL AND created_at < $2 RETURNING id`,
        [orgId, invitedBefore, now],
      );
      return rows.length;
    });
  }

  /** The invitations waiting for a signed-in candidate, at every company, by the address they signed in with (S2). */
  async waiting(candidateId: string, claimHash: string): Promise<readonly WaitingInvitation[]> {
    const found = await hireScoped(this.#sql, hireApplicant(candidateId), (tx) =>
      tx.query<{ org_id: string; application_id: string }>(`SELECT org_id, application_id FROM hire_claimable($1)`, [claimHash]),
    );
    const out: WaitingInvitation[] = [];
    for (const orgId of new Set(found.map((f) => f.org_id))) {
      const ids = found.filter((f) => f.org_id === orgId).map((f) => f.application_id);
      const rows = await hireScoped(this.#sql, hireStaff(orgId as OrgId), (tx) =>
        tx.query<{ id: string; title: string; public_code: string | null; status: string; created_at: string | Date }>(
          `SELECT a.id, j.title, j.public_code, j.status, a.created_at
             FROM hire_applications a JOIN hire_jobs j ON j.org_id = a.org_id AND j.id = a.job_id
            WHERE a.org_id = $1 AND a.id = ANY($2) AND a.status = 'invited' AND a.erased_at IS NULL`,
          [orgId, ids],
        ),
      );
      for (const r of rows) out.push({ orgId, applicationId: r.id, jobTitle: r.title, jobCode: r.public_code, jobStatus: r.status, invitedAt: iso(r.created_at) });
    }
    return out.sort((a, b) => b.invitedAt.localeCompare(a.invitedAt));
  }
}

/** An invitation waits this long for the person to apply (P11). */
export const INVITATION_DAYS = 14;
export const invitedBefore = (now: Date): Date => new Date(now.getTime() - INVITATION_DAYS * DAY);
