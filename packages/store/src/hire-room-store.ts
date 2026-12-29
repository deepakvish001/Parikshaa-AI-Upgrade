import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import type { RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * What is run and said in an applicant's live interview (migration 0142): one list for a room, in order. Who may read or
 * add to it is the service's to say (api hire-rooms.ts).
 */

export interface RoomRun {
  readonly language: string;
  readonly input: string;
  /** ran: it ended by itself, whatever it printed. */
  readonly outcome: "ran" | "failed" | "did_not_compile" | "too_slow" | "too_big";
  readonly output: string;
  readonly errors: string;
  readonly timeMs: number | null;
}
export type RoomEntryBody = { readonly kind: "run"; readonly run: RoomRun } | { readonly kind: "message"; readonly text: string };
export type RoomEntry = RoomEntryBody & {
  readonly seq: number;
  /** 'applicant', or the member of staff. */
  readonly by: string;
  readonly at: string;
};

interface Row {
  seq: number;
  kind: RoomEntry["kind"];
  by_id: string;
  body: string;
  at: string | Date;
}

const aad = (orgId: string, interviewId: string, seq: number) => `interview_log/${orgId}/${interviewId}/${seq}`;

export class HireRoomStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;

  constructor(sql: SqlExecutor, seal: RecordSeal) {
    this.#sql = sql;
    this.#seal = seal;
  }

  /** What came after `after`, oldest first. */
  async after(orgId: OrgId, interviewId: string, after: number, most = 500): Promise<readonly RoomEntry[]> {
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query<Row>(`SELECT seq, kind, by_id, body, at FROM interview_log WHERE org_id = $1 AND interview_id = $2 AND seq > $3 ORDER BY seq LIMIT $4`, [orgId, interviewId, after, most]),
    );
    return rows.map((r) => {
      const body = this.#seal.open(r.body, aad(orgId, interviewId, r.seq));
      const at = { seq: r.seq, by: r.by_id, at: new Date(r.at).toISOString() };
      return r.kind === "run" ? { ...at, kind: "run", run: JSON.parse(body) as RoomRun } : { ...at, kind: "message", text: body };
    });
  }

  async count(orgId: OrgId, interviewId: string, kind: RoomEntry["kind"]): Promise<number> {
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) => tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM interview_log WHERE org_id = $1 AND interview_id = $2 AND kind = $3`, [orgId, interviewId, kind]));
    return rows[0]!.n;
  }

  /** Put it at the end of an interview still on; null when it is over, or has `most` of its kind already. */
  async add(orgId: OrgId, interviewId: string, by: string, what: RoomEntryBody, most: number, now: Date): Promise<RoomEntry | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      // The interview's row makes them take turns, so nobody who reads up to a number misses one before it.
      const on = await tx.query(`SELECT id FROM interviews WHERE org_id = $1 AND id = $2 AND status = 'scheduled' FOR UPDATE`, [orgId, interviewId]);
      if (on.length === 0) return null;
      const [has] = await tx.query<{ last: number; n: number }>(
        `SELECT coalesce(max(seq), 0)::int AS last, (count(*) FILTER (WHERE kind = $3))::int AS n FROM interview_log WHERE org_id = $1 AND interview_id = $2`,
        [orgId, interviewId, what.kind],
      );
      if (has!.n >= most) return null;
      const seq = has!.last + 1;
      await tx.query(`INSERT INTO interview_log (org_id, interview_id, seq, kind, by_id, body, at) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
        orgId,
        interviewId,
        seq,
        what.kind,
        by,
        this.#seal.text(what.kind === "run" ? JSON.stringify(what.run) : what.text, aad(orgId, interviewId, seq)),
        now,
      ]);
      return { ...what, seq, by, at: now.toISOString() };
    });
  }

  /** Of applications erased since (S3): an interview called off ahead of its time keeps its row, blank, for the invite's cancellation. */
  async eraseLeft(orgId: OrgId): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `DELETE FROM interview_log l USING interviews i, hire_applications a
          WHERE l.org_id = $1 AND i.org_id = l.org_id AND i.id = l.interview_id AND a.org_id = i.org_id AND a.id = i.hire_application AND a.erased_at IS NOT NULL`,
        [orgId],
      ),
    );
  }
}
