import { BATTLE_RATING, FRIEND_LIMITS, type FriendReportReason, type OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Friends in Battles (migration 0171; docs/learn/BATTLES.md, "Dost"): the rows of api learn-friends.ts. Always in the
 * staff scope: the service tells each learner only what they may know, and never another's id.
 */
export interface FriendRow {
  readonly learnerId: string;
  readonly code: string;
  readonly seenAt: string | null;
  readonly agreed: boolean;
  readonly stopped: boolean;
}
/** Two learners as one of them sees it. */
export interface TieRow {
  readonly other: string;
  readonly mine: boolean;
  readonly since: string | null;
}
export interface MessageRow {
  readonly id: string;
  readonly fromId: string;
  readonly toId: string;
  readonly body: string;
  readonly at: string;
  readonly readAt: string | null;
}
export interface FriendReportRow {
  readonly id: string;
  readonly reason: FriendReportReason;
  readonly body: string;
  readonly sentAt: string;
  readonly createdAt: string;
  readonly reporterId: string | null;
  readonly reporterName: string | null;
  readonly againstId: string | null;
  readonly againstName: string | null;
  readonly stopped: boolean;
  readonly decision: "fine" | "stopped" | null;
  readonly decidedBy: string | null;
}
export interface BoardStanding {
  readonly learnerId: string;
  readonly rank: number;
  readonly rating: number;
  readonly won: number;
  readonly lost: number;
  readonly drawn: number;
}

type Moment = string | Date;
const iso = (at: Moment): string => new Date(at).toISOString();
const isoOrNull = (at: Moment | null): string | null => (at === null ? null : iso(at));

interface PersonSql {
  readonly learner_id: string;
  readonly code: string;
  readonly seen_at: Moment | null;
  readonly agreed: boolean;
  readonly stopped: boolean;
}
/** They told a contest that they are under 18: writing is closed for them, whatever they said here, before or after. */
const SAID_UNDER_18 = (org: string, learner: string) => `EXISTS (SELECT 1 FROM contest_registrations c WHERE c.org_id = ${org} AND c.learner_id = ${learner} AND NOT c.adult_declared)`;
const PERSON = `learner_id, code, seen_at, agreed_at IS NOT NULL AND NOT ${SAID_UNDER_18("learn_friend_people.org_id", "learn_friend_people.learner_id")} AS agreed, stopped_at IS NOT NULL AS stopped`;
const toPerson = (r: PersonSql): FriendRow => ({ learnerId: r.learner_id, code: r.code, seenAt: isoOrNull(r.seen_at), agreed: r.agreed, stopped: r.stopped });
interface MessageSql {
  readonly id: string;
  readonly from_id: string;
  readonly to_id: string;
  readonly body: string;
  readonly created_at: Moment;
  readonly read_at: Moment | null;
}
const MESSAGE = "id, from_id, to_id, body, created_at, read_at";
const toMessage = (r: MessageSql): MessageRow => ({ id: r.id, fromId: r.from_id, toId: r.to_id, body: r.body, at: iso(r.created_at), readAt: isoOrNull(r.read_at) });
const pair = (x: string, y: string): readonly [string, string] => (x < y ? [x, y] : [y, x]);
/** The messages of two learners, `$2` and `$3` in order: as the index has them. */
const BETWEEN = "least(from_id, to_id) = $2 AND greatest(from_id, to_id) = $3";

/**
 * Everyone who finished a battle against another learner, as the leaderboard has them: by battle rating, then by battles
 * won, then the fewest lost. Those level on all three share a place. A deleted account is on no row.
 */
const STANDINGS = `
  SELECT s.learner_id, s.rating, s.won, s.lost, s.drawn, rank() OVER (ORDER BY s.rating DESC, s.won DESC, s.lost)::int AS rank
    FROM (SELECT p.learner_id,
                 coalesce((array_agg(p.rating_after ORDER BY b.finished_at DESC, b.id) FILTER (WHERE p.rating_after IS NOT NULL))[1], ${BATTLE_RATING}) AS rating,
                 count(*) FILTER (WHERE b.winner = p.side)::int AS won,
                 count(*) FILTER (WHERE b.winner NOT IN (0, p.side))::int AS lost,
                 count(*) FILTER (WHERE b.winner = 0)::int AS drawn
            FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
           WHERE p.org_id = $1 AND p.learner_id IS NOT NULL AND b.status = 'over' AND b.kind <> 'computer'
             AND ($2::text[] IS NULL OR p.learner_id = ANY($2::text[]))
           GROUP BY p.learner_id) s`;

export class LearnFriendsStore {
  readonly #sql: SqlExecutor;
  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceStaff(orgId), fn);
  }

  // --- people ----------------------------------------------------------------------------------------------------------

  /** The learners' rows here, made for whoever has none yet, each with a code of `newCode`'s. */
  async people(orgId: OrgId, learnerIds: readonly string[], newCode: () => string): Promise<ReadonlyMap<string, FriendRow>> {
    const ids = [...new Set(learnerIds)].sort();
    if (ids.length === 0) return new Map();
    return this.#staff(orgId, async (tx) => {
      const read = () => tx.query<PersonSql>(`SELECT ${PERSON} FROM learn_friend_people WHERE org_id = $1 AND learner_id = ANY($2::text[])`, [orgId, ids]);
      let rows = await read();
      if (rows.length < ids.length) {
        const without = ids.filter((id) => !rows.some((r) => r.learner_id === id));
        await tx.query(`INSERT INTO learn_friend_people (org_id, learner_id, code) SELECT $1, x.id, x.code FROM unnest($2::text[], $3::text[]) AS x(id, code) ON CONFLICT DO NOTHING`, [orgId, without, without.map(newCode)]);
        rows = await read();
      }
      return new Map(rows.map((r) => [r.learner_id, toPerson(r)]));
    });
  }

  async byCode(orgId: OrgId, code: string): Promise<FriendRow | null> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<PersonSql>(`SELECT ${PERSON} FROM learn_friend_people WHERE org_id = $1 AND code = $2`, [orgId, code]));
    return row === undefined ? null : toPerson(row);
  }

  /** Their page asked at `at`; written at most once in `every` ms. */
  async seen(orgId: OrgId, learnerId: string, at: Date, every: number): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_friend_people SET seen_at = $3 WHERE org_id = $1 AND learner_id = $2 AND (seen_at IS NULL OR seen_at < $4)`, [orgId, learnerId, at, new Date(at.getTime() - every)]));
  }

  /** False, and nothing kept, for one who told a contest that they are under 18. */
  async agree(orgId: OrgId, learnerId: string, version: number, at: Date): Promise<boolean> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query(`UPDATE learn_friend_people SET agreed_at = $3, notice_version = $4 WHERE org_id = $1 AND learner_id = $2 AND NOT ${SAID_UNDER_18("$1", "$2")} RETURNING learner_id`, [orgId, learnerId, at, version]),
    );
    return rows.length > 0;
  }

  // --- who is whose friend ---------------------------------------------------------------------------------------------

  /** Everyone the learner is tied to: friends, and requests either way. */
  async ties(orgId: OrgId, learnerId: string): Promise<readonly TieRow[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ other: string; mine: boolean; since: Moment | null }>(
        `SELECT CASE WHEN a = $2 THEN b ELSE a END AS other, asked_by = $2 AS mine, since FROM learn_friends WHERE org_id = $1 AND (a = $2 OR b = $2) ORDER BY coalesce(since, asked_at) DESC, 1`,
        [orgId, learnerId],
      ),
    );
    return rows.map((r) => ({ other: r.other, mine: r.mine, since: isoOrNull(r.since) }));
  }

  /** Whom the learner blocked, and who blocked them. */
  async blocks(orgId: OrgId, learnerId: string): Promise<{ readonly mine: ReadonlySet<string>; readonly theirs: ReadonlySet<string> }> {
    const rows = await this.#staff(orgId, (tx) => tx.query<{ learner_id: string; blocked_id: string }>(`SELECT learner_id, blocked_id FROM learn_friend_blocks WHERE org_id = $1 AND (learner_id = $2 OR blocked_id = $2) ORDER BY created_at DESC`, [orgId, learnerId]));
    return { mine: new Set(rows.filter((r) => r.learner_id === learnerId).map((r) => r.blocked_id)), theirs: new Set(rows.filter((r) => r.blocked_id === learnerId).map((r) => r.learner_id)) };
  }

  /**
   * One learner asks another; where the other had asked already, that is a yes. Held to the limits under a lock on both
   * learners' rows, so two presses at once count as they should. `blocked`: the one who asks blocked the other. `unseen`:
   * the other blocked them; the request is kept and waits as any does, and the one who blocked is shown none of it
   * ({@link bell}, and `blocks` for the page) until they let them back.
   */
  async ask(orgId: OrgId, from: string, to: string, at: Date): Promise<"asked" | "friends" | "blocked" | "unseen" | "full" | "theirs_full" | "waiting"> {
    const [a, b] = pair(from, to);
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM learn_friend_people WHERE org_id = $1 AND learner_id = ANY($2::text[]) ORDER BY learner_id FOR UPDATE`, [orgId, [a, b]]);
      const blocks = await tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_friend_blocks WHERE org_id = $1 AND ((learner_id = $2 AND blocked_id = $3) OR (learner_id = $3 AND blocked_id = $2))`, [orgId, a, b]);
      if (blocks.some((r) => r.learner_id === from)) return "blocked";
      const asked = blocks.length > 0 ? "unseen" : "asked";
      const [tie] = await tx.query<{ asked_by: string; since: Moment | null }>(`SELECT asked_by, since FROM learn_friends WHERE org_id = $1 AND a = $2 AND b = $3`, [orgId, a, b]);
      if (tie !== undefined && tie.since !== null) return "friends";
      if (tie !== undefined && (tie.asked_by === from || asked === "unseen")) return asked;
      const count = async (who: string) => (await tx.query<{ friends: number; out: number }>(`SELECT count(since)::int AS friends, count(*) FILTER (WHERE since IS NULL AND asked_by = $2)::int AS out FROM learn_friends WHERE org_id = $1 AND (a = $2 OR b = $2)`, [orgId, who]))[0]!;
      const mine = await count(from);
      if (mine.friends >= FRIEND_LIMITS.friends) return "full";
      if (tie !== undefined) {
        if ((await count(to)).friends >= FRIEND_LIMITS.friends) return "theirs_full";
        await tx.query(`UPDATE learn_friends SET since = $4 WHERE org_id = $1 AND a = $2 AND b = $3`, [orgId, a, b, at]);
        return "friends";
      }
      if (mine.out >= FRIEND_LIMITS.asksOut) return "waiting";
      await tx.query(`INSERT INTO learn_friends (org_id, a, b, asked_by, asked_at) VALUES ($1, $2, $3, $4, $5)`, [orgId, a, b, from, at]);
      return asked;
    });
  }

  /** Undoes a tie: a request taken back or turned down, a friend no more. What they wrote stays until it is old, unread by either. */
  async untie(orgId: OrgId, x: string, y: string): Promise<boolean> {
    const [a, b] = pair(x, y);
    return this.#staff(orgId, async (tx) => (await tx.query(`DELETE FROM learn_friends WHERE org_id = $1 AND a = $2 AND b = $3 RETURNING a`, [orgId, a, b])).length > 0);
  }

  async block(orgId: OrgId, learnerId: string, blocked: string, on: boolean, at: Date): Promise<void> {
    const [a, b] = pair(learnerId, blocked);
    await this.#staff(orgId, async (tx) => {
      if (!on) return void (await tx.query(`DELETE FROM learn_friend_blocks WHERE org_id = $1 AND learner_id = $2 AND blocked_id = $3`, [orgId, learnerId, blocked]));
      await tx.query(`INSERT INTO learn_friend_blocks (org_id, learner_id, blocked_id, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`, [orgId, learnerId, blocked, at]);
      await tx.query(`DELETE FROM learn_friends WHERE org_id = $1 AND a = $2 AND b = $3`, [orgId, a, b]);
      // A challenge between the two that waits is shown to neither.
      await tx.query(`UPDATE prep_battles SET declined_at = $4 WHERE org_id = $1 AND status = 'waiting' AND declined_at IS NULL AND ((invited = $2 AND id IN (SELECT battle_id FROM prep_battle_players WHERE org_id = $1 AND learner_id = $3 AND open)) OR (invited = $3 AND id IN (SELECT battle_id FROM prep_battle_players WHERE org_id = $1 AND learner_id = $2 AND open)))`, [orgId, learnerId, blocked, at]);
    });
  }

  // --- messages --------------------------------------------------------------------------------------------------------

  /** Keeps a message; the same press sent twice finds the first. */
  async send(orgId: OrgId, message: { readonly id: string; readonly from: string; readonly to: string; readonly body: string; readonly clientKey: string }, at: Date): Promise<MessageRow> {
    return this.#staff(orgId, async (tx) => {
      const [made] = await tx.query<MessageSql>(
        `INSERT INTO learn_friend_messages (org_id, id, from_id, to_id, body, client_key, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (org_id, from_id, client_key) DO NOTHING RETURNING ${MESSAGE}`,
        [orgId, message.id, message.from, message.to, message.body, message.clientKey, at],
      );
      const [row] = made !== undefined ? [made] : await tx.query<MessageSql>(`SELECT ${MESSAGE} FROM learn_friend_messages WHERE org_id = $1 AND from_id = $2 AND client_key = $3`, [orgId, message.from, message.clientKey]);
      return toMessage(row!);
    });
  }

  /** Two learners' messages, the newest last, `limit` of them from before the message `before`; reading marks theirs as read. */
  async talk(orgId: OrgId, me: string, other: string, before: string | null, limit: number, at: Date): Promise<readonly MessageRow[]> {
    const [a, b] = pair(me, other);
    return this.#staff(orgId, async (tx) => {
      if (before === null) await tx.query(`UPDATE learn_friend_messages SET read_at = $4 WHERE org_id = $1 AND to_id = $2 AND from_id = $3 AND read_at IS NULL`, [orgId, me, other, at]);
      const rows = await tx.query<MessageSql>(
        `SELECT ${MESSAGE} FROM learn_friend_messages WHERE org_id = $1 AND ${BETWEEN}
            AND ($4::text IS NULL OR (created_at, id) < (SELECT m.created_at, m.id FROM learn_friend_messages m WHERE m.org_id = $1 AND m.id = $4 AND least(m.from_id, m.to_id) = $2 AND greatest(m.from_id, m.to_id) = $3))
          ORDER BY created_at DESC, id DESC LIMIT $5`,
        [orgId, a, b, before, limit],
      );
      return rows.map(toMessage).reverse();
    });
  }

  /** For each of `others`: the last message with them, and how many of theirs the learner has not read. */
  async heads(orgId: OrgId, me: string, others: readonly string[]): Promise<ReadonlyMap<string, { readonly last: MessageRow | null; readonly unread: number }>> {
    if (others.length === 0) return new Map();
    return this.#staff(orgId, async (tx) => {
      const last = await tx.query<MessageSql & { other: string }>(
        `SELECT o.other, m.* FROM unnest($3::text[]) AS o(other)
           JOIN LATERAL (SELECT ${MESSAGE} FROM learn_friend_messages WHERE org_id = $1 AND least(from_id, to_id) = least($2, o.other) AND greatest(from_id, to_id) = greatest($2, o.other) ORDER BY created_at DESC, id DESC LIMIT 1) m ON true`,
        [orgId, me, [...others]],
      );
      const unread = await tx.query<{ from_id: string; n: number }>(`SELECT from_id, count(*)::int AS n FROM learn_friend_messages WHERE org_id = $1 AND to_id = $2 AND read_at IS NULL AND from_id = ANY($3::text[]) GROUP BY from_id`, [orgId, me, [...others]]);
      return new Map(others.map((id) => [id, { last: ((row) => (row === undefined ? null : toMessage(row)))(last.find((r) => r.other === id)), unread: unread.find((r) => r.from_id === id)?.n ?? 0 }]));
    });
  }

  // --- what is new -----------------------------------------------------------------------------------------------------

  /** Requests that wait for the learner, what friends wrote that they have not read (only with `chat`), and the newest friend who waits for them in a battle. */
  async bell(orgId: OrgId, me: string, options: { readonly chat: boolean; readonly invitedSince: Date; readonly hereSince: Date }): Promise<{ readonly asks: number; readonly unread: number; readonly battleId: string | null }> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ asks: number; unread: number; battle: string | null }>(
        `SELECT (SELECT count(*)::int FROM learn_friends WHERE org_id = $1 AND (a = $2 OR b = $2) AND since IS NULL AND asked_by <> $2
                   AND NOT EXISTS (SELECT 1 FROM learn_friend_blocks k WHERE k.org_id = $1 AND k.learner_id = $2 AND k.blocked_id = learn_friends.asked_by)) AS asks,
                (SELECT count(*)::int FROM learn_friend_messages m JOIN learn_friends f ON f.org_id = m.org_id AND f.a = least(m.from_id, m.to_id) AND f.b = greatest(m.from_id, m.to_id) AND f.since IS NOT NULL
                  WHERE $3 AND m.org_id = $1 AND m.to_id = $2 AND m.read_at IS NULL) AS unread,
                (SELECT b.id FROM prep_battles b JOIN prep_battle_players p ON p.org_id = b.org_id AND p.battle_id = b.id AND p.side = 1
                  WHERE b.org_id = $1 AND b.invited = $2 AND b.status = 'waiting' AND b.declined_at IS NULL AND b.created_at > $4 AND p.seen_at > $5
                  ORDER BY b.created_at DESC LIMIT 1) AS battle`,
        [orgId, me, options.chat, options.invitedSince, options.hereSince],
      );
      return { asks: row!.asks, unread: row!.unread, battleId: row!.battle };
    });
  }

  /** The learner a challenge was offered to says not now. */
  async decline(orgId: OrgId, battleId: string, learnerId: string, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`UPDATE prep_battles SET declined_at = coalesce(declined_at, $4) WHERE org_id = $1 AND id = $2 AND invited = $3 AND status = 'waiting' RETURNING id`, [orgId, battleId, learnerId, at])).length > 0);
  }

  /** To whom a battle that still waits was offered, and whether they said not now. Null once it waits no more. */
  async offered(orgId: OrgId, battleId: string): Promise<{ readonly learnerId: string; readonly declined: boolean } | null> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<{ invited: string | null; declined: boolean }>(`SELECT invited, declined_at IS NOT NULL AS declined FROM prep_battles WHERE org_id = $1 AND id = $2 AND status = 'waiting'`, [orgId, battleId]));
    return row?.invited == null ? null : { learnerId: row.invited, declined: row.declined };
  }

  // --- the leaderboard -------------------------------------------------------------------------------------------------

  /** A page of the standings, how many there are, and the learner's own; among `only`, or everyone. */
  async board(orgId: OrgId, me: string | null, only: readonly string[] | null, page: number, size: number): Promise<{ readonly rows: readonly BoardStanding[]; readonly total: number; readonly mine: BoardStanding | null }> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ learner_id: string; rank: number; rating: number; won: number; lost: number; drawn: number; total: number; mine: boolean }>(
        `WITH all_of AS (${STANDINGS}), numbered AS (SELECT *, row_number() OVER (ORDER BY rank, learner_id) AS n, count(*) OVER ()::int AS total FROM all_of)
         SELECT learner_id, rank, rating, won, lost, drawn, total, learner_id IS NOT DISTINCT FROM $3 AS mine, n FROM numbered WHERE (n > $4 AND n <= $5) OR learner_id = $3 ORDER BY n`,
        [orgId, only === null ? null : [...only], me, page * size, (page + 1) * size],
      );
      const toRow = (r: (typeof rows)[number]): BoardStanding => ({ learnerId: r.learner_id, rank: r.rank, rating: r.rating, won: r.won, lost: r.lost, drawn: r.drawn });
      const own = rows.find((r) => r.mine);
      const from = page * size;
      const shown = rows.filter((r) => Number((r as unknown as { n: number | string }).n) > from && Number((r as unknown as { n: number | string }).n) <= from + size);
      return { rows: shown.map(toRow), total: rows[0]?.total ?? 0, mine: own === undefined ? null : toRow(own) };
    });
  }

  /** The battle ratings of these learners now. */
  async ratings(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, number>> {
    if (learnerIds.length === 0) return new Map();
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ learner_id: string; rating: number }>(
        `SELECT DISTINCT ON (p.learner_id) p.learner_id, p.rating_after AS rating FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
          WHERE p.org_id = $1 AND p.learner_id = ANY($2::text[]) AND p.rating_after IS NOT NULL ORDER BY p.learner_id, b.finished_at DESC, b.id`,
        [orgId, [...learnerIds]],
      ),
    );
    return new Map(rows.map((r) => [r.learner_id, r.rating]));
  }

  // --- reports ---------------------------------------------------------------------------------------------------------

  /** Copies a message sent to the learner for the moderators. False: it is not theirs to report. */
  async report(orgId: OrgId, id: string, reporter: string, messageId: string, reason: FriendReportReason, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const [message] = await tx.query<MessageSql>(`SELECT ${MESSAGE} FROM learn_friend_messages WHERE org_id = $1 AND id = $2 AND to_id = $3`, [orgId, messageId, reporter]);
      if (message === undefined) return false;
      await tx.query(
        `INSERT INTO learn_friend_reports (org_id, id, message_id, reporter_id, against_id, body, sent_at, reason, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (org_id, message_id) DO NOTHING`,
        [orgId, id, messageId, reporter, message.from_id, message.body, message.created_at, reason, at],
      );
      return true;
    });
  }

  /** What was reported: what waits for a decision, the oldest first; or what was decided, the newest first. */
  async reports(orgId: OrgId, open: boolean, limit = 100): Promise<readonly FriendReportRow[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ id: string; reason: FriendReportReason; body: string; sent_at: Moment; created_at: Moment; reporter_id: string | null; reporter: string | null; against_id: string | null; against: string | null; stopped: boolean; decision: "fine" | "stopped" | null; decided_by: string | null }>(
        `SELECT r.id, r.reason, r.body, r.sent_at, r.created_at, r.reporter_id, l.name AS reporter, r.against_id, g.name AS against, coalesce(p.stopped_at IS NOT NULL, false) AS stopped, r.decision, r.decided_by
           FROM learn_friend_reports r
           LEFT JOIN learners l ON l.org_id = r.org_id AND l.id = r.reporter_id
           LEFT JOIN learners g ON g.org_id = r.org_id AND g.id = r.against_id
           LEFT JOIN learn_friend_people p ON p.org_id = r.org_id AND p.learner_id = r.against_id
          WHERE r.org_id = $1 AND (r.decided_at IS NULL) = $2 ORDER BY CASE WHEN $2 THEN r.created_at END, r.decided_at DESC LIMIT $3`,
        [orgId, open, limit],
      ),
    );
    return rows.map((r) => ({ id: r.id, reason: r.reason, body: r.body, sentAt: iso(r.sent_at), createdAt: iso(r.created_at), reporterId: r.reporter_id, reporterName: r.reporter, againstId: r.against_id, againstName: r.against, stopped: r.stopped, decision: r.decision, decidedBy: r.decided_by }));
  }

  /** A moderator's decision on a report, once: `stopped` closes writing for whoever sent it. */
  async decide(orgId: OrgId, id: string, decision: "fine" | "stopped", by: string, at: Date): Promise<{ readonly againstId: string | null } | null> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ against_id: string | null }>(`UPDATE learn_friend_reports SET decided_at = $3, decided_by = $4, decision = $5 WHERE org_id = $1 AND id = $2 AND decided_at IS NULL RETURNING against_id`, [orgId, id, at, by, decision]);
      if (row === undefined) return null;
      if (decision === "stopped" && row.against_id !== null) await tx.query(`UPDATE learn_friend_people SET stopped_at = coalesce(stopped_at, $3), stopped_by = coalesce(stopped_by, $4) WHERE org_id = $1 AND learner_id = $2`, [orgId, row.against_id, at, by]);
      return { againstId: row.against_id };
    });
  }

  /** Lets a learner write again. */
  async allow(orgId: OrgId, learnerId: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`UPDATE learn_friend_people SET stopped_at = NULL, stopped_by = NULL WHERE org_id = $1 AND learner_id = $2 AND stopped_at IS NOT NULL RETURNING learner_id`, [orgId, learnerId])).length > 0);
  }

  /** Hourly: old messages, and reports decided long ago, are deleted. */
  async sweep(at: Date): Promise<void> {
    const day = 86_400_000;
    for (const { id: orgId } of await this.#sql.query<{ id: OrgId }>(`SELECT id FROM organisations`))
      await this.#staff(orgId, async (tx) => {
        await tx.query(`DELETE FROM learn_friend_messages WHERE org_id = $1 AND created_at < $2`, [orgId, new Date(at.getTime() - FRIEND_LIMITS.keepDays * day)]);
        await tx.query(`DELETE FROM learn_friend_reports WHERE org_id = $1 AND decided_at < $2`, [orgId, new Date(at.getTime() - 180 * day)]);
      });
  }
}

/** What these tables keep of a learner: all of it goes with the account, but a report of what they wrote, which loses their name (learner-data.ts). */
export const LEARN_FRIENDS_DATA: LearnerDataPart = {
  key: "friends",
  erase: async (tx, orgId, learnerId) => {
    const own = [orgId, learnerId];
    await tx.query(`DELETE FROM learn_friend_messages WHERE org_id = $1 AND (from_id = $2 OR to_id = $2)`, own);
    await tx.query(`DELETE FROM learn_friends WHERE org_id = $1 AND (a = $2 OR b = $2)`, own);
    await tx.query(`DELETE FROM learn_friend_blocks WHERE org_id = $1 AND (learner_id = $2 OR blocked_id = $2)`, own);
    await tx.query(`UPDATE learn_friend_reports SET reporter_id = NULL WHERE org_id = $1 AND reporter_id = $2`, own);
    await tx.query(`UPDATE learn_friend_reports SET against_id = NULL WHERE org_id = $1 AND against_id = $2`, own);
    await tx.query(`UPDATE prep_battles SET invited = NULL WHERE org_id = $1 AND invited = $2`, own);
    await tx.query(`DELETE FROM learn_friend_people WHERE org_id = $1 AND learner_id = $2`, own);
  },
  read: async (tx, orgId, learnerId) => {
    const [me] = await tx.query<{ code: string; agreed_at: Moment | null }>(`SELECT code, agreed_at FROM learn_friend_people WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    const [blocks] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_friend_blocks WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    if (me === undefined) return null;
    const [ties] = await tx.query<{ friends: number; asked: number; asks: number }>(`SELECT count(since)::int AS friends, count(*) FILTER (WHERE since IS NULL AND asked_by = $2)::int AS asked, count(*) FILTER (WHERE since IS NULL AND asked_by <> $2)::int AS asks FROM learn_friends WHERE org_id = $1 AND (a = $2 OR b = $2)`, [orgId, learnerId]);
    const [reports] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_friend_reports WHERE org_id = $1 AND reporter_id = $2`, [orgId, learnerId]);
    // What I wrote. What others wrote to me is theirs.
    const written = await tx.query<{ body: string; created_at: Moment }>(`SELECT body, created_at FROM learn_friend_messages WHERE org_id = $1 AND from_id = $2 ORDER BY created_at LIMIT 20000`, [orgId, learnerId]);
    return { code: me.code, agreedAt: isoOrNull(me.agreed_at), ...ties, blocked: blocks?.n ?? 0, reported: reports?.n ?? 0, written: written.map((m) => ({ text: m.body, at: iso(m.created_at) })) };
  },
};
