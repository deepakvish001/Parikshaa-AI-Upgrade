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
  /** Which of the interview's problems; absent for runs kept before there could be more than one: the first. */
  readonly problem?: number;
  /** The company's tests, when it was these that ran. */
  readonly tests?: readonly TestRun[];
}
/** One of the company's tests as it went. */
export interface TestRun {
  readonly input: string;
  readonly expected: string;
  readonly output: string;
  readonly passed: boolean;
  readonly outcome: RoomRun["outcome"];
}
export interface ProblemTest {
  readonly input: string;
  readonly expected: string;
}
export interface RoomProblem {
  readonly n: number;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly codeUpdatedAt: string | null;
  readonly tests: readonly ProblemTest[];
}
/** What is kept beside the interview: the first problem's tests, and all of every other. */
export type KeptProblem = Omit<RoomProblem, "problem" | "language"> & { readonly problem: string | null; readonly language: string | null };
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

const problemAad = (orgId: string, interviewId: string, n: number, field: string) => `interview_problems/${orgId}/${interviewId}/${n}/${field}`;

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

  // --- the problems -----------------------------------------------------------------------------

  async problems(orgId: OrgId, interviewId: string): Promise<readonly KeptProblem[]> {
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query<{ n: number; problem: string | null; language: string | null; code: string | null; code_updated_at: string | Date | null; tests: string | null }>(
        `SELECT n, problem, language, code, code_updated_at, tests FROM interview_problems WHERE org_id = $1 AND interview_id = $2 ORDER BY n`,
        [orgId, interviewId],
      ),
    );
    return rows.map((r) => {
      const open = (value: string | null, field: string) => this.#seal.open(value, problemAad(orgId, interviewId, r.n, field));
      return {
        n: r.n,
        problem: open(r.problem, "problem"),
        language: r.language,
        code: open(r.code, "code") ?? "",
        codeUpdatedAt: r.code_updated_at === null ? null : new Date(r.code_updated_at).toISOString(),
        tests: r.tests === null ? [] : (JSON.parse(open(r.tests, "tests")!) as ProblemTest[]),
      };
    });
  }

  /** Put a problem, or for the first its tests alone, in an interview still on. False: it is over, or a problem before it is missing. */
  async putProblem(orgId: OrgId, interviewId: string, n: number, what: { readonly problem: string | null; readonly language: string | null; readonly tests: readonly ProblemTest[] }): Promise<boolean> {
    const seal = (value: string | null, field: string) => this.#seal.text(value, problemAad(orgId, interviewId, n, field));
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const on = await tx.query(`SELECT id FROM interviews WHERE org_id = $1 AND id = $2 AND status = 'scheduled' FOR UPDATE`, [orgId, interviewId]);
      if (on.length === 0) return false;
      if (n > 2 && (await tx.query(`SELECT n FROM interview_problems WHERE org_id = $1 AND interview_id = $2 AND n = $3`, [orgId, interviewId, n - 1])).length === 0) return false;
      // The code is the candidate's: a changed problem leaves it as it is.
      await tx.query(
        `INSERT INTO interview_problems (org_id, interview_id, n, problem, language, tests) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (org_id, interview_id, n) DO UPDATE SET problem = excluded.problem, tests = excluded.tests`,
        [orgId, interviewId, n, seal(what.problem, "problem"), what.language, what.tests.length === 0 ? null : seal(JSON.stringify(what.tests), "tests")],
      );
      return true;
    });
  }

  /** The candidate's code of a problem after the first. */
  async writeProblem(orgId: OrgId, interviewId: string, n: number, code: string, language: string, now: Date): Promise<boolean> {
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `UPDATE interview_problems p SET code = $4, language = $5, code_updated_at = $6 FROM interviews i
          WHERE p.org_id = $1 AND p.interview_id = $2 AND p.n = $3 AND p.n > 1 AND i.org_id = p.org_id AND i.id = p.interview_id AND i.status = 'scheduled' RETURNING p.n`,
        [orgId, interviewId, n, this.#seal.text(code, problemAad(orgId, interviewId, n, "code")), language, now],
      ),
    );
    return rows.length > 0;
  }

  /** Take the last one back, while nothing is written to it. */
  async dropProblem(orgId: OrgId, interviewId: string, n: number): Promise<boolean> {
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `DELETE FROM interview_problems p WHERE p.org_id = $1 AND p.interview_id = $2 AND p.n = $3 AND p.n > 1 AND p.code_updated_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM interview_problems q WHERE q.org_id = p.org_id AND q.interview_id = p.interview_id AND q.n > p.n)
            AND EXISTS (SELECT 1 FROM interviews i WHERE i.org_id = p.org_id AND i.id = p.interview_id AND i.status = 'scheduled') RETURNING n`,
        [orgId, interviewId, n],
      ),
    );
    return rows.length > 0;
  }

  /** Of applications erased since (S3): an interview called off ahead of its time keeps its row, blank, for the invite's cancellation. */
  async eraseLeft(orgId: OrgId): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      for (const table of ["interview_log", "interview_problems"]) {
        await tx.query(
          `DELETE FROM ${table} l USING interviews i, hire_applications a
            WHERE l.org_id = $1 AND i.org_id = l.org_id AND i.id = l.interview_id AND a.org_id = i.org_id AND a.id = i.hire_application AND a.erased_at IS NOT NULL`,
          [orgId],
        );
      }
    });
  }
}
