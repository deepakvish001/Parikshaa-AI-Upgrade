import { newestText } from "./learn-export-text.js";
import { BATTLE_LANGUAGES, BATTLE_RATING, type BattleEnd, type BattleKind, type BattleLevel, type BattlePace, type OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Battles (migration 0170; docs/learn/BATTLES.md): the rows of api learn-battles.ts. Always in the staff scope: the
 * service tells each side what it may know. What two people can do at once (join, find each other, be the first to pass)
 * is settled here, under a lock: `alone` for a site's queue, the battle's own row for what happens in it.
 */

/** A try the judge has not answered yet. */
export const BATTLE_PENDING = "pending";

export interface Battle {
  readonly id: string;
  readonly kind: BattleKind;
  readonly status: "waiting" | "running" | "over" | "cancelled";
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
  readonly pace: BattlePace | null;
  readonly code: string | null;
  readonly rematchOf: string | null;
  readonly movedTo: string | null;
  readonly problemId: string | null;
  readonly tests: number | null;
  readonly createdAt: string;
  readonly startsAt: string | null;
  readonly endsAt: string | null;
  readonly finishedAt: string | null;
  readonly winner: 0 | 1 | 2 | null;
  readonly endedBy: BattleEnd | null;
  /** Its sides, the first first; one while it waits and against the computer. */
  readonly players: readonly BattlePlayer[];
}

export interface BattlePlayer {
  readonly side: 1 | 2;
  readonly learnerId: string | null;
  readonly name: string;
  readonly open: boolean;
  readonly seenAt: string;
  readonly quitAt: string | null;
  readonly rating: number;
  readonly ratingAfter: number | null;
  readonly said: number | null;
  readonly saidAt: string | null;
  readonly swap: boolean;
}

export interface BattleSubmission {
  readonly id: string;
  readonly side: 1 | 2;
  readonly language: string | null;
  /** Empty where a list was asked for without the code. */
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly createdAt: string;
}

/** What a learner asks for. */
export interface BattleAsk {
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
}
/** Who takes a side. */
export interface BattleSeat {
  readonly learnerId: string;
  readonly name: string;
  readonly rating: number;
}
/** The problem a battle starts on, and when. */
export interface BattleStart {
  readonly problemId: string;
  readonly tests: number;
  readonly startsAt: Date;
  readonly endsAt: Date;
}
/** A learner's record, for the lobby. */
export interface BattleRecord {
  readonly won: number;
  readonly lost: number;
  readonly drawn: number;
  readonly rated: number;
  /** After each rated battle, the newest first, at most 30. */
  readonly ratings: readonly number[];
}
/** What a problem is chosen by. */
export interface BattleProblem {
  readonly id: string;
  readonly slug: string;
  readonly level: BattleLevel;
  readonly tags: readonly string[];
  readonly tests: number;
}

interface BattleSql {
  readonly id: string;
  readonly kind: BattleKind;
  readonly status: Battle["status"];
  readonly topic: string | null;
  readonly difficulty: BattleLevel;
  readonly minutes: number;
  readonly pace: BattlePace | null;
  readonly code: string | null;
  readonly rematch_of: string | null;
  readonly moved_to: string | null;
  readonly problem_id: string | null;
  readonly tests: number | null;
  readonly created_at: string | Date;
  readonly starts_at: string | Date | null;
  readonly ends_at: string | Date | null;
  readonly finished_at: string | Date | null;
  readonly winner: 0 | 1 | 2 | null;
  readonly ended_by: BattleEnd | null;
}
interface PlayerSql {
  readonly battle_id: string;
  readonly side: 1 | 2;
  readonly learner_id: string | null;
  readonly name: string;
  readonly open: boolean;
  readonly seen_at: string | Date;
  readonly quit_at: string | Date | null;
  readonly rating: number;
  readonly rating_after: number | null;
  readonly said: number | null;
  readonly said_at: string | Date | null;
  readonly swap: boolean;
}
interface SubmissionSql {
  readonly id: string;
  readonly side: 1 | 2;
  readonly language: string | null;
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly time_ms: number | null;
  readonly memory_kb: number | null;
  readonly created_at: string | Date;
}

const iso = (value: string | Date): string => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null): string | null => (value === null ? null : iso(value));
const BATTLE = "id, kind, status, topic, difficulty, minutes, pace, code, rematch_of, moved_to, problem_id, tests, created_at, starts_at, ends_at, finished_at, winner, ended_by";
const PLAYER = "battle_id, side, learner_id, name, open, seen_at, quit_at, rating, rating_after, said, said_at, swap";
const SUBMISSION = "id, side, language, answer, status, passed, total, time_ms, memory_kb, created_at";
const toPlayer = (r: PlayerSql): BattlePlayer => ({
  side: r.side,
  learnerId: r.learner_id,
  name: r.name,
  open: r.open,
  seenAt: iso(r.seen_at),
  quitAt: isoOrNull(r.quit_at),
  rating: r.rating,
  ratingAfter: r.rating_after,
  said: r.said,
  saidAt: isoOrNull(r.said_at),
  swap: r.swap,
});
const toBattle = (r: BattleSql, players: readonly PlayerSql[]): Battle => ({
  id: r.id,
  kind: r.kind,
  status: r.status,
  topic: r.topic,
  level: r.difficulty,
  minutes: r.minutes,
  pace: r.pace,
  code: r.code,
  rematchOf: r.rematch_of,
  movedTo: r.moved_to,
  problemId: r.problem_id,
  tests: r.tests,
  createdAt: iso(r.created_at),
  startsAt: isoOrNull(r.starts_at),
  endsAt: isoOrNull(r.ends_at),
  finishedAt: isoOrNull(r.finished_at),
  winner: r.winner,
  endedBy: r.ended_by,
  players: players.filter((p) => p.battle_id === r.id).map(toPlayer),
});
const toSubmission = (r: SubmissionSql): BattleSubmission => ({
  id: r.id,
  side: r.side,
  language: r.language,
  answer: r.answer,
  status: r.status,
  passed: r.passed,
  total: r.total,
  timeMs: r.time_ms,
  memoryKb: r.memory_kb,
  createdAt: iso(r.created_at),
});

export class LearnBattlesStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceStaff(orgId), fn);
  }

  /**
   * Runs `fn` while nobody else of the site changes who plays whom: starting, joining, finding an opponent and calling
   * one off. What it does is one transaction; it is short.
   */
  async alone<T>(orgId: OrgId, fn: (queue: BattleQueue) => Promise<T>): Promise<T> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`battles:${orgId}`]);
      return fn(new BattleQueue(tx, orgId, this.#newId));
    });
  }

  async battle(orgId: OrgId, id: string): Promise<Battle | null> {
    return this.#staff(orgId, async (tx) => (await readBattles(tx, orgId, "b.id = $2", [id]))[0] ?? null);
  }

  /** The battle a friend's link names. */
  async byCode(orgId: OrgId, code: string): Promise<Battle | null> {
    return this.#staff(orgId, async (tx) => (await readBattles(tx, orgId, "b.code = $2", [code]))[0] ?? null);
  }

  /** The battle the learner is in, waiting or running. */
  async open(orgId: OrgId, learnerId: string): Promise<Battle | null> {
    return this.#staff(orgId, (tx) => openBattle(tx, orgId, learnerId));
  }

  /** The newest rematch asked for after this battle, if one waits. */
  async rematch(orgId: OrgId, id: string): Promise<Battle | null> {
    return this.#staff(orgId, async (tx) => (await readBattles(tx, orgId, "b.rematch_of = $2 AND b.status = 'waiting'", [id], "ORDER BY b.created_at DESC LIMIT 1"))[0] ?? null);
  }

  /** The quick battles that wait for somebody whose page was open at `since`, the oldest first. */
  async waiting(orgId: OrgId, since: Date, limit = 20): Promise<readonly Battle[]> {
    return this.#staff(orgId, (tx) => waitingBattles(tx, orgId, since, limit));
  }

  /** The learner's battles that are over, the newest first. */
  async recent(orgId: OrgId, learnerId: string, limit = 30): Promise<readonly (Battle & { readonly title: string; readonly best: readonly [number, number] })[]> {
    return this.#staff(orgId, async (tx) => {
      const battles = await readBattles(
        tx,
        orgId,
        "b.status = 'over' AND EXISTS (SELECT 1 FROM prep_battle_players m WHERE m.org_id = b.org_id AND m.battle_id = b.id AND m.learner_id = $2)",
        [learnerId, Math.min(limit, 100)],
        "ORDER BY b.finished_at DESC, b.id LIMIT $3",
      );
      if (battles.length === 0) return [];
      const ids = battles.map((b) => b.id);
      const bests = await tx.query<{ battle_id: string; side: 1 | 2; best: number }>(
        `SELECT battle_id, side, max(passed)::int AS best FROM prep_battle_submissions WHERE org_id = $1 AND battle_id = ANY($2::text[]) AND status <> '${BATTLE_PENDING}' GROUP BY battle_id, side`,
        [orgId, ids],
      );
      const titles = await tx.query<{ id: string; title: string }>(`SELECT id, title FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, [...new Set(battles.flatMap((b) => b.problemId ?? []))]]);
      const best = (id: string, side: 1 | 2) => bests.find((r) => r.battle_id === id && r.side === side)?.best ?? 0;
      return battles.map((b) => ({ ...b, title: titles.find((t) => t.id === b.problemId)?.title ?? "", best: [best(b.id, 1), best(b.id, 2)] as const }));
    });
  }

  async record(orgId: OrgId, learnerId: string): Promise<BattleRecord> {
    return this.#staff(orgId, async (tx) => {
      const [sums] = await tx.query<{ won: number; lost: number; drawn: number; rated: number }>(
        `SELECT count(*) FILTER (WHERE b.winner = p.side)::int AS won, count(*) FILTER (WHERE b.winner NOT IN (0, p.side))::int AS lost,
                count(*) FILTER (WHERE b.winner = 0)::int AS drawn, count(p.rating_after)::int AS rated
           FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
          WHERE p.org_id = $1 AND p.learner_id = $2 AND b.status = 'over' AND b.kind <> 'computer'`,
        [orgId, learnerId],
      );
      const ratings = await tx.query<{ rating: number }>(
        `SELECT p.rating_after AS rating FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
          WHERE p.org_id = $1 AND p.learner_id = $2 AND p.rating_after IS NOT NULL ORDER BY b.finished_at DESC, b.id LIMIT 30`,
        [orgId, learnerId],
      );
      return { won: sums?.won ?? 0, lost: sums?.lost ?? 0, drawn: sums?.drawn ?? 0, rated: sums?.rated ?? 0, ratings: ratings.map((r) => r.rating) };
    });
  }

  /** The learner's battle rating now. */
  async rating(orgId: OrgId, learnerId: string): Promise<number> {
    return this.#staff(orgId, (tx) => ratingOf(tx, orgId, learnerId));
  }

  /**
   * Every problem a battle may be on: published code answered in each of BATTLE_LANGUAGES, so never a query, a page, a
   * server or one language's own course, nor one a stage test keeps.
   * Without the questions themselves: how many tests each has is all that is read of them.
   */
  async problems(orgId: OrgId): Promise<readonly BattleProblem[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ id: string; slug: string; difficulty: BattleLevel; tags: string[]; tests: number }>(
          `SELECT id, slug, difficulty, tags,
                  coalesce((question->'storedTests'->>'count')::int, jsonb_array_length(coalesce(question->'tests', '[]'::jsonb))) AS tests
             FROM practice_problems
            WHERE org_id = $1 AND published AND NOT reserved AND question->>'kind' = 'code' AND question->'languages' ?& $2::text[]
            ORDER BY id`,
          [orgId, BATTLE_LANGUAGES],
        )
      )
        .filter((r) => r.tests > 0)
        .map((r) => ({ id: r.id, slug: r.slug, level: r.difficulty, tags: r.tags, tests: r.tests })),
    );
  }

  // --- in a battle -------------------------------------------------------------------------------------------------------

  /** The learner's page asked at `at`: they are there. Written at most every few seconds. */
  async seen(orgId: OrgId, id: string, side: 1 | 2, at: Date): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE prep_battle_players SET seen_at = $4 WHERE org_id = $1 AND battle_id = $2 AND side = $3 AND open`, [orgId, id, side, at]));
  }

  async quit(orgId: OrgId, id: string, side: 1 | 2, at: Date): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE prep_battle_players SET quit_at = $4 WHERE org_id = $1 AND battle_id = $2 AND side = $3 AND open AND quit_at IS NULL`, [orgId, id, side, at]));
  }

  async say(orgId: OrgId, id: string, side: 1 | 2, words: number, at: Date): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE prep_battle_players SET said = $4, said_at = $5 WHERE org_id = $1 AND battle_id = $2 AND side = $3`, [orgId, id, side, words, at]));
  }

  async swap(orgId: OrgId, id: string, side: 1 | 2): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE prep_battle_players SET swap = true WHERE org_id = $1 AND battle_id = $2 AND side = $3`, [orgId, id, side]));
  }

  /**
   * Ends a running battle as `decide` says, once: it is asked under the battle's lock, with the tries as they are then.
   * Null leaves it running. A rated one moves both ratings by `delta`.
   */
  async settle(
    orgId: OrgId,
    id: string,
    decide: (battle: Battle, tries: readonly BattleSubmission[]) => { readonly winner: 0 | 1 | 2; readonly by: BattleEnd; readonly at: Date } | null,
    delta: (mine: number, theirs: number, score: 0 | 0.5 | 1) => number,
  ): Promise<Battle | null> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM prep_battles WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      const [battle] = await readBattles(tx, orgId, "b.id = $2", [id]);
      if (battle === undefined || battle.status !== "running") return battle ?? null;
      const tries = (await tx.query<SubmissionSql>(`SELECT ${LISTED} FROM prep_battle_submissions WHERE org_id = $1 AND battle_id = $2 ORDER BY created_at, id`, [orgId, id])).map(toSubmission);
      const end = decide(battle, tries);
      if (end === null) return battle;
      await tx.query(`UPDATE prep_battles SET status = 'over', finished_at = $3, winner = $4, ended_by = $5 WHERE org_id = $1 AND id = $2`, [orgId, id, end.at, end.winner, end.by]);
      await tx.query(`UPDATE prep_battle_players SET open = false WHERE org_id = $1 AND battle_id = $2`, [orgId, id]);
      const [a, b] = battle.players;
      if (battle.kind === "quick" && a !== undefined && b !== undefined && a.learnerId !== null && b.learnerId !== null) {
        const score = (side: 1 | 2) => (end.winner === 0 ? 0.5 : end.winner === side ? 1 : 0);
        for (const [me, other] of [[a, b], [b, a]] as const) {
          await tx.query(`UPDATE prep_battle_players SET rating_after = $4 WHERE org_id = $1 AND battle_id = $2 AND side = $3`, [orgId, id, me.side, me.rating + delta(me.rating, other.rating, score(me.side))]);
        }
      }
      return (await readBattles(tx, orgId, "b.id = $2", [id]))[0]!;
    });
  }

  /** The running battles whose time was up before `at`, for the hourly sweep. */
  async overdue(at: Date, limit = 200): Promise<readonly { readonly orgId: OrgId; readonly id: string }[]> {
    const orgs = await this.#sql.query<{ id: OrgId }>(`SELECT id FROM organisations`);
    const out: { orgId: OrgId; id: string }[] = [];
    for (const { id: orgId } of orgs) {
      const rows = await this.#staff(orgId, (tx) => tx.query<{ id: string }>(`SELECT id FROM prep_battles WHERE org_id = $1 AND status = 'running' AND ends_at < $2 ORDER BY ends_at LIMIT $3`, [orgId, at, limit]));
      out.push(...rows.map((r) => ({ orgId, id: r.id })));
    }
    return out;
  }

  // --- tries -------------------------------------------------------------------------------------------------------------

  /**
   * Keeps an answer that came in at `at`, before the judge has it. Null when it may not: the battle does not run then, or
   * `mayAt` (given this side's tries so far) puts it off.
   */
  async receive(
    orgId: OrgId,
    id: string,
    side: 1 | 2,
    given: Pick<BattleSubmission, "language" | "answer">,
    at: Date,
    may: (battle: Battle, mine: readonly BattleSubmission[]) => boolean,
  ): Promise<BattleSubmission | null> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM prep_battles WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      const [battle] = await readBattles(tx, orgId, "b.id = $2", [id]);
      if (battle === undefined) return null;
      const mine = (await tx.query<SubmissionSql>(`SELECT ${LISTED} FROM prep_battle_submissions WHERE org_id = $1 AND battle_id = $2 AND side = $3 ORDER BY created_at, id`, [orgId, id, side])).map(toSubmission);
      if (!may(battle, mine)) return null;
      const [row] = await tx.query<SubmissionSql>(
        `INSERT INTO prep_battle_submissions (org_id, id, battle_id, side, language, answer, status, passed, total, created_at) VALUES ($1, $2, $3, $4, $5, $6, '${BATTLE_PENDING}', 0, 0, $7) RETURNING ${SUBMISSION}`,
        [orgId, this.#newId(), id, side, given.language, given.answer, at],
      );
      return toSubmission(row!);
    });
  }

  /** The judge's verdict; the first one stands. False when it had one already. */
  async judged(orgId: OrgId, id: string, given: Omit<BattleSubmission, "id" | "side" | "createdAt">): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query(
        `UPDATE prep_battle_submissions SET language = $3, answer = $4, status = $5, passed = $6, total = $7, time_ms = $8, memory_kb = $9 WHERE org_id = $1 AND id = $2 AND status = '${BATTLE_PENDING}' RETURNING id`,
        [orgId, id, given.language, given.answer, given.status, given.passed, given.total, given.timeMs, given.memoryKb],
      );
      return rows.length > 0;
    });
  }

  /** Takes back an answer that was never judged. */
  async drop(orgId: OrgId, id: string): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`DELETE FROM prep_battle_submissions WHERE org_id = $1 AND id = $2 AND status = '${BATTLE_PENDING}'`, [orgId, id]));
  }

  /** A battle's tries, oldest first, without their code. */
  async tries(orgId: OrgId, id: string): Promise<readonly BattleSubmission[]> {
    return this.#staff(orgId, async (tx) => (await tx.query<SubmissionSql>(`SELECT ${LISTED} FROM prep_battle_submissions WHERE org_id = $1 AND battle_id = $2 ORDER BY created_at, id LIMIT 500`, [orgId, id])).map(toSubmission));
  }

  /** One side's tries with their code, newest first. */
  async codes(orgId: OrgId, id: string, side: 1 | 2): Promise<readonly BattleSubmission[]> {
    return this.#staff(orgId, async (tx) =>
      (await tx.query<SubmissionSql>(`SELECT ${SUBMISSION} FROM prep_battle_submissions WHERE org_id = $1 AND battle_id = $2 AND side = $3 ORDER BY created_at DESC, id LIMIT 100`, [orgId, id, side])).map(toSubmission),
    );
  }
}

const LISTED = "id, side, language, '' AS answer, status, passed, total, time_ms, memory_kb, created_at";

async function readBattles(tx: SqlExecutor, orgId: OrgId, where: string, params: readonly unknown[], more = ""): Promise<readonly Battle[]> {
  const rows = await tx.query<BattleSql>(`SELECT ${BATTLE.split(", ").map((c) => `b.${c}`).join(", ")} FROM prep_battles b WHERE b.org_id = $1 AND ${where} ${more}`, [orgId, ...params]);
  if (rows.length === 0) return [];
  const players = await tx.query<PlayerSql>(`SELECT ${PLAYER} FROM prep_battle_players WHERE org_id = $1 AND battle_id = ANY($2::text[]) ORDER BY side`, [orgId, rows.map((r) => r.id)]);
  return rows.map((r) => toBattle(r, players));
}

const openBattle = async (tx: SqlExecutor, orgId: OrgId, learnerId: string): Promise<Battle | null> =>
  (await readBattles(tx, orgId, "b.id = (SELECT battle_id FROM prep_battle_players WHERE org_id = $1 AND learner_id = $2 AND open)", [learnerId]))[0] ?? null;

const waitingBattles = (tx: SqlExecutor, orgId: OrgId, since: Date, limit: number): Promise<readonly Battle[]> =>
  readBattles(
    tx,
    orgId,
    "b.status = 'waiting' AND b.kind = 'quick' AND EXISTS (SELECT 1 FROM prep_battle_players p WHERE p.org_id = b.org_id AND p.battle_id = b.id AND p.seen_at >= $2)",
    [since, limit],
    "ORDER BY b.created_at, b.id LIMIT $3",
  );

const ratingOf = async (tx: SqlExecutor, orgId: OrgId, learnerId: string): Promise<number> => {
  const [row] = await tx.query<{ rating: number }>(
    `SELECT p.rating_after AS rating FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
      WHERE p.org_id = $1 AND p.learner_id = $2 AND p.rating_after IS NOT NULL ORDER BY b.finished_at DESC, b.id LIMIT 1`,
    [orgId, learnerId],
  );
  return row?.rating ?? BATTLE_RATING;
};

/** Who plays whom, for whoever holds the site's lock (`LearnBattlesStore.alone`). */
export class BattleQueue {
  constructor(
    private readonly tx: SqlExecutor,
    private readonly orgId: OrgId,
    private readonly newId: () => string,
  ) {}

  open = (learnerId: string): Promise<Battle | null> => openBattle(this.tx, this.orgId, learnerId);
  waiting = (since: Date): Promise<readonly Battle[]> => waitingBattles(this.tx, this.orgId, since, 100);
  battle = async (id: string): Promise<Battle | null> => (await readBattles(this.tx, this.orgId, "b.id = $2", [id]))[0] ?? null;

  byCode = async (code: string): Promise<Battle | null> => (await readBattles(this.tx, this.orgId, "b.code = $2", [code]))[0] ?? null;

  /** The problems that one of the learners has met: submitted to in practice, or had in a battle. */
  async met(learnerIds: readonly string[]): Promise<ReadonlySet<string>> {
    const rows = await this.tx.query<{ id: string }>(
      `SELECT DISTINCT problem_id AS id FROM practice_submissions WHERE org_id = $1 AND learner_id = ANY($2::text[])
       UNION SELECT b.problem_id FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
              WHERE p.org_id = $1 AND p.learner_id = ANY($2::text[]) AND b.problem_id IS NOT NULL`,
      [this.orgId, [...learnerIds]],
    );
    return new Set(rows.map((r) => r.id));
  }

  async add(
    ask: BattleAsk,
    seat: BattleSeat,
    at: Date,
    more: { readonly kind: BattleKind; readonly code?: string; readonly pace?: BattlePace; readonly rematchOf?: string; /** The friend it is offered to (migration 0171). */ readonly invited?: string; readonly start?: BattleStart },
  ): Promise<Battle> {
    const id = this.newId();
    const { start } = more;
    await this.tx.query(
      `INSERT INTO prep_battles (org_id, id, kind, status, topic, difficulty, minutes, pace, code, rematch_of, created_at, problem_id, tests, starts_at, ends_at, invited)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
      [this.orgId, id, more.kind, start === undefined ? "waiting" : "running", ask.topic, ask.level, ask.minutes, more.pace ?? null, more.code ?? null, more.rematchOf ?? null, at, start?.problemId ?? null, start?.tests ?? null, start?.startsAt ?? null, start?.endsAt ?? null, more.invited ?? null],
    );
    await this.#sit(id, 1, seat, at);
    return (await this.battle(id))!;
  }

  #sit = (id: string, side: 1 | 2, seat: BattleSeat, at: Date): Promise<unknown> =>
    this.tx.query(`INSERT INTO prep_battle_players (org_id, battle_id, side, learner_id, name, seen_at, rating) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [this.orgId, id, side, seat.learnerId, seat.name, at, seat.rating]);

  /** The second side sits down, and the clock is set. */
  async join(id: string, seat: BattleSeat, start: BattleStart, at: Date): Promise<Battle> {
    await this.#sit(id, 2, seat, at);
    await this.tx.query(`UPDATE prep_battles SET status = 'running', problem_id = $3, tests = $4, starts_at = $5, ends_at = $6 WHERE org_id = $1 AND id = $2 AND status = 'waiting'`, [this.orgId, id, start.problemId, start.tests, start.startsAt, start.endsAt]);
    // The one who waited is there too: their page asked a moment ago, or their friend has just opened the link.
    await this.tx.query(`UPDATE prep_battle_players SET seen_at = greatest(seen_at, $3) WHERE org_id = $1 AND battle_id = $2`, [this.orgId, id, at]);
    return (await this.battle(id))!;
  }

  /** A battle that waits is called off, `movedTo` where its learner went. */
  async cancel(id: string, movedTo: string | null = null): Promise<void> {
    await this.tx.query(`UPDATE prep_battles SET status = 'cancelled', moved_to = $3 WHERE org_id = $1 AND id = $2 AND status = 'waiting'`, [this.orgId, id, movedTo]);
    await this.tx.query(`UPDATE prep_battle_players p SET open = false FROM prep_battles b WHERE p.org_id = $1 AND p.battle_id = $2 AND b.org_id = p.org_id AND b.id = p.battle_id AND b.status = 'cancelled'`, [this.orgId, id]);
  }
}

/**
 * What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). A battle
 * stays in the other one's list, without this learner's name or code; one that waits is called off.
 */
export const LEARN_BATTLES_DATA: LearnerDataPart = {
  key: "battles",
  erase: async (tx, orgId, learnerId) => {
    const mine = "SELECT battle_id FROM prep_battle_players WHERE org_id = $1 AND learner_id = $2";
    await tx.query(`UPDATE prep_battles SET status = 'cancelled' WHERE org_id = $1 AND id IN (${mine}) AND status = 'waiting'`, [orgId, learnerId]);
    await tx.query(`DELETE FROM prep_battle_submissions s USING prep_battle_players p WHERE s.org_id = $1 AND p.org_id = s.org_id AND p.battle_id = s.battle_id AND p.side = s.side AND p.learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM prep_battles b WHERE b.org_id = $1 AND b.id IN (${mine}) AND NOT EXISTS (SELECT 1 FROM prep_battle_players o WHERE o.org_id = b.org_id AND o.battle_id = b.id AND o.learner_id IS NOT NULL AND o.learner_id <> $2)`, [orgId, learnerId]);
    // Under way: they have left it.
    await tx.query(`UPDATE prep_battle_players SET learner_id = NULL, name = 'A former learner', open = false, said = NULL, said_at = NULL, swap = false, quit_at = CASE WHEN open THEN coalesce(quit_at, now()) ELSE quit_at END WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const battles = await tx.query<BattleSql & { side: 1 | 2; rating: number; rating_after: number | null; problem: string | null }>(
      `SELECT ${BATTLE.split(", ").map((c) => `b.${c}`).join(", ")}, p.side, p.rating, p.rating_after, q.slug AS problem
         FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id LEFT JOIN practice_problems q ON q.org_id = b.org_id AND q.id = b.problem_id
        WHERE p.org_id = $1 AND p.learner_id = $2 ORDER BY b.created_at`,
      [orgId, learnerId],
    );
    if (battles.length === 0) return null;
    const tries = await tx.query<SubmissionSql & { battle_id: string }>(
      `SELECT s.battle_id, ${SUBMISSION.split(", ").map((c) => (c === "answer" ? `${newestText("s.answer", "s.created_at DESC")} AS answer` : `s.${c}`)).join(", ")} FROM prep_battle_submissions s JOIN prep_battle_players p ON p.org_id = s.org_id AND p.battle_id = s.battle_id AND p.side = s.side
        WHERE s.org_id = $1 AND p.learner_id = $2 ORDER BY s.created_at LIMIT 20000`,
      [orgId, learnerId],
    );
    return battles.map((b) => ({
      against: b.kind === "computer" ? "the computer" : b.kind === "friend" ? "a friend" : "a learner",
      level: b.difficulty,
      topic: b.topic,
      minutes: b.minutes,
      problem: b.problem,
      startedAt: isoOrNull(b.starts_at),
      endedAt: isoOrNull(b.finished_at),
      result: b.winner === null ? null : b.winner === 0 ? "draw" : b.winner === b.side ? "won" : "lost",
      rating: b.rating_after ?? b.rating,
      submissions: tries.filter((s) => s.battle_id === b.id).map((s) => ({ language: s.language, answer: s.answer, status: s.status, at: iso(s.created_at) })),
    }));
  },
};
