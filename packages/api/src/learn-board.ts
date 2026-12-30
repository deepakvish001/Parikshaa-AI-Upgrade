import {
  BOARD_NOTICE_VERSION,
  BOARD_PROJECT_NOTICE,
  BOARD_RATING_NOTICE,
  BOARD_RENAME_DAYS,
  boardDay,
  boardNameKey,
  boardNameProblem,
  boardPoints,
  boardRange,
  boardStart,
  nextBand,
  normalBoardName,
  RATING_BANDS,
  type BoardMe,
  type BoardMemberRow,
  type BoardPage,
  type BoardPeriod,
  type OrgId,
  type RatingBoard,
  type RatingRow,
  type SocialSettings,
} from "@parikshaa/core";
import { BOARD_PLACES, type BoardPlace, type Learner, type LearnSocialStore, type PracticeSite, type RatingPlace } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import { SocialError } from "./learn-social-error.js";
import { titleOf } from "./prep-community.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * The leaderboard (TP2-PLAN §8): only learners who joined it, under a name typed for it. Nobody else is counted,
 * worked out or named, and one who leaves is gone at once. Ranked by the points of a week or a month (core
 * `boardPoints`), worked out again from the day's own work after each step, so nothing is added up twice.
 */

/** How long a period's places are kept. Joining, leaving, a new name and a moderator's hide drop them at once on this server. */
export const BOARD_KEEP_MS = 60_000;
export const BOARD_PAGE = 25;
/** Members the hourly sweep reads at a time. */
const SWEEP_PAGE = 200;

interface Kept {
  readonly at: number;
  readonly board: Promise<{ readonly members: number; readonly places: readonly BoardPlace[] }>;
}

export class LearnBoard {
  readonly #base: LaneBase;
  readonly #store: LearnSocialStore;
  readonly #settings: (orgId: OrgId) => Promise<SocialSettings>;
  readonly #kept = new Map<string, Kept>();
  readonly #rated = new Map<string, { readonly at: number; readonly board: Promise<{ readonly people: number; readonly places: readonly RatingPlace[] }> }>();
  readonly #reads: RateLimiter;
  readonly #joins: RateLimiter;

  constructor(base: LaneBase, store: LearnSocialStore, settings: (orgId: OrgId) => Promise<SocialSettings>) {
    this.#base = base;
    this.#store = store;
    this.#settings = settings;
    this.#reads = new RateLimiter({ perSecond: 2, burst: 120 }, base.now);
    // A name is typed, not tried out: ten at once, then one in half a minute.
    this.#joins = new RateLimiter({ perSecond: 1 / 30, burst: 10 }, base.now);
  }

  #today(): string {
    return boardDay(this.#base.now());
  }

  #places(orgId: OrgId, from: string, to: string): Kept["board"] {
    const key = `${orgId}|${from}|${to}`;
    const kept = this.#kept.get(key);
    const now = this.#base.now();
    if (kept !== undefined && now >= kept.at && now - kept.at < BOARD_KEEP_MS) return kept.board;
    const board = this.#store.places(orgId, from, to);
    if (this.#kept.size > 300) this.#kept.clear();
    this.#kept.set(key, { at: now, board });
    board.catch(() => {
      if (this.#kept.get(key)?.board === board) this.#kept.delete(key);
    });
    return board;
  }

  /** Forgets an organisation's kept places: someone joined, left, changed their name or was hidden. */
  drop(orgId: OrgId): void {
    this.#rated.delete(orgId);
    for (const key of this.#kept.keys()) if (key.startsWith(`${orgId}|`)) this.#kept.delete(key);
  }

  #limit(limiter: RateLimiter, learner: Learner): void {
    if (!limiter.take(learner.id).ok) throw new SocialError("too_many", "Slow down a little and try again in a moment.");
  }

  async page(site: PracticeSite, learner: Learner, period: BoardPeriod, page: number): Promise<BoardPage> {
    this.#limit(this.#reads, learner);
    const { from, to } = boardRange(period, this.#today());
    const [{ members, places }, settings, me] = await Promise.all([this.#places(site.orgId, from, to), this.#settings(site.orgId), this.#me(site.orgId, learner.id, from, to)]);
    const open = members >= settings.minMembers;
    const pages = open ? Math.max(1, Math.ceil(places.length / BOARD_PAGE)) : 1;
    const at = Math.min(Math.max(1, page), pages);
    // The kept places may be a minute old: one who is hidden or has left is told so by their own row, never ranked.
    const ranked = me.joined && me.hiddenReason === null && !me.ageLocked && open;
    const mine = ranked ? places.find((p) => p.learnerId === learner.id) : undefined;
    const last = places.length < BOARD_PLACES ? undefined : places.at(-1);
    return {
      period,
      from,
      to,
      open,
      rows: open ? places.slice((at - 1) * BOARD_PAGE, at * BOARD_PAGE).map(({ learnerId, ...row }) => ({ ...row, you: learnerId === learner.id })) : [],
      page: at,
      pages,
      me: { ...me, rank: mine?.rank ?? null, pastEnd: ranked && mine === undefined && last !== undefined && (me.points ?? 0) > 0 && (me.points ?? 0) <= last.points },
      noticeVersion: BOARD_NOTICE_VERSION,
    };
  }

  #ratings(orgId: OrgId) {
    const now = this.#base.now();
    const kept = this.#rated.get(orgId);
    if (kept !== undefined && now >= kept.at && now - kept.at < BOARD_KEEP_MS) return kept.board;
    const board = this.#store.ratingPlaces(orgId, BOARD_RATING_NOTICE);
    if (this.#rated.size > 100) this.#rated.clear();
    this.#rated.set(orgId, { at: now, board });
    board.catch(() => {
      if (this.#rated.get(orgId)?.board === board) this.#rated.delete(orgId);
    });
    return board;
  }

  /** The board by contest rating: a page of it, by a name and a title when they are given, and where the learner stands. */
  async rating(site: PracticeSite, learner: Learner, asked: { readonly page: number; readonly q?: string | undefined; readonly title?: string | undefined }): Promise<RatingBoard> {
    this.#limit(this.#reads, learner);
    const [{ people, places }, settings, member, own] = await Promise.all([this.#ratings(site.orgId), this.#settings(site.orgId), this.#store.member(site.orgId, learner.id), this.#store.ownRating(site.orgId, learner.id)]);
    const open = people >= settings.minMembers;
    const rating = own?.rating ?? null;
    const q = boardNameKey(asked.q ?? "");
    const row = ({ learnerId, ...p }: RatingPlace): RatingRow => ({ ...p, title: titleOf(p.rating), you: learnerId === learner.id });
    const found = !open ? [] : places.filter((p) => (q === "" || boardNameKey(p.name).includes(q)) && (asked.title === undefined || titleOf(p.rating) === asked.title));
    const pages = Math.max(1, Math.ceil(found.length / BOARD_PAGE));
    const page = Math.min(Math.max(1, asked.page), pages);
    const shown = member !== null && !member.left && member.hiddenReason === null && member.noticeVersion >= BOARD_RATING_NOTICE;
    const at = open && shown ? places.findIndex((p) => p.learnerId === learner.id) : -1;
    return {
      open,
      people: open ? people : 0,
      top: open ? places.slice(0, 3).map(row) : [],
      rows: found.slice((page - 1) * BOARD_PAGE, page * BOARD_PAGE).map(row),
      found: found.length,
      page,
      pages,
      titles: [...RATING_BANDS].reverse().map((b) => ({ ...b, learners: open ? places.filter((p) => titleOf(p.rating) === b.name).length : 0 })),
      me: {
        joined: member !== null && !member.left,
        shown,
        rating,
        title: titleOf(rating),
        contests: own?.contests ?? 0,
        rank: at === -1 ? null : places[at]!.rank,
        page: at === -1 ? null : Math.floor(at / BOARD_PAGE) + 1,
        from: rating === null ? 0 : RATING_BANDS.filter((b) => b.from <= rating).at(-1)!.from,
        next: nextBand(rating),
      },
    };
  }

  async #me(orgId: OrgId, learnerId: string, from: string, to: string): Promise<BoardMe> {
    const [member, ageLocked] = await Promise.all([this.#store.member(orgId, learnerId), this.#store.underAge(orgId, learnerId)]);
    const none = { joined: false, name: null, points: null, days: null, rank: null, pastEnd: false, hiddenReason: null, ageLocked, renameFrom: null, ratingShown: false, projectsShown: false } as const;
    if (member === null) return none;
    const renameAt = Date.parse(member.nameChangedAt) + BOARD_RENAME_DAYS * 86_400_000;
    const renameFrom = member.renameAsked || renameAt <= this.#base.now() ? null : new Date(renameAt).toISOString();
    // One who was hidden may come back under a better name at once.
    if (member.left) return { ...none, renameFrom: member.hiddenReason === null ? renameFrom : null };
    const { points, days } = await this.#store.ownPoints(orgId, learnerId, from, to);
    return {
      joined: true,
      name: member.name,
      points,
      days,
      rank: null,
      pastEnd: false,
      hiddenReason: member.hiddenReason,
      ageLocked,
      renameFrom,
      ratingShown: member.noticeVersion >= BOARD_RATING_NOTICE,
      projectsShown: member.noticeVersion >= BOARD_PROJECT_NOTICE,
    };
  }

  /** Joins the board, or changes the name on it. */
  async join(site: PracticeSite, learner: Learner, input: { readonly name: string; readonly noticeVersion: number }): Promise<void> {
    this.#limit(this.#joins, learner);
    if (!learner.emailVerified) throw new SocialError("email_not_verified", "Confirm your email address first: open the link we sent you.");
    if (input.noticeVersion !== BOARD_NOTICE_VERSION) throw new SocialError("stale", "What others see here has changed. Reload the page and read it again.");
    const name = normalBoardName(input.name);
    const wrong = boardNameProblem(name, { email: learner.email, siteTitle: site.title });
    if (wrong !== null) throw new SocialError("invalid_name", wrong);
    const done = await this.#store.join(site.orgId, learner.id, name, boardNameKey(name), BOARD_NOTICE_VERSION, new Date(this.#base.now()), BOARD_RENAME_DAYS);
    if (done === "age_locked") throw new SocialError("age_locked", "Learners under 18 cannot join the leaderboard.");
    if (done === "name_taken") throw new SocialError("name_taken", "Someone on the board has that name. Choose another.");
    if (done === "too_soon") throw new SocialError("too_soon", `A name can change once in ${BOARD_RENAME_DAYS} days.`);
    if (done === "other_name") throw new SocialError("too_soon", `You left with another name less than ${BOARD_RENAME_DAYS} days after choosing it. Until those days end you can come back only under that name.`);
    // "same": an earlier press may have joined and not got as far as the points.
    if (done !== "renamed") await this.workOut(site.orgId, learner.id, boardStart(this.#today()));
    this.drop(site.orgId);
  }

  async leave(orgId: OrgId, learnerId: string): Promise<void> {
    await this.#store.leave(orgId, learnerId, new Date(this.#base.now()), BOARD_RENAME_DAYS);
    this.drop(orgId);
  }

  /** Works out a member's points again, from a day to today. */
  async workOut(orgId: OrgId, learnerId: string, from: string): Promise<void> {
    const to = this.#today();
    await this.#store.workOut(orgId, learnerId, from, to, (work) => boardPoints(work, from, to));
  }

  /** After a step: yesterday too, for an answer sent before midnight and judged after it. Nothing for one who has not joined. */
  async stepped(orgId: OrgId, learnerId: string): Promise<void> {
    if (await this.#store.joined(orgId, learnerId)) await this.workOut(orgId, learnerId, boardDay(this.#base.now() - 86_400_000));
  }

  /**
   * Hourly: every member active in the last two days, for what a failed step missed, and from the first day shown for
   * one who joined in them; and what no period shows. One member who fails does not keep the rest from their turn.
   */
  async sweep(orgId: OrgId): Promise<void> {
    const now = this.#base.now();
    const start = boardStart(this.#today());
    await this.#store.tidy(orgId, start, new Date(now), BOARD_RENAME_DAYS);
    const failed: unknown[] = [];
    for (let after: string | null = null; ; ) {
      const members: Awaited<ReturnType<LearnSocialStore["activeMembers"]>> = await this.#store.activeMembers(orgId, new Date(now - 2 * 86_400_000), after, SWEEP_PAGE);
      for (const m of members) await this.workOut(orgId, m.learnerId, m.joined ? start : boardDay(now - 86_400_000)).catch((error: unknown) => failed.push(error));
      if (members.length < SWEEP_PAGE) break;
      after = members.at(-1)!.learnerId;
    }
    if (failed.length > 0) throw new AggregateError(failed, `The leaderboard's sweep failed for ${failed.length} members`);
  }

  // --- staff --------------------------------------------------------------------------------------------------------

  members(orgId: OrgId, q: string | undefined, after: string | undefined): Promise<{ readonly members: readonly BoardMemberRow[]; readonly next: string | null }> {
    const { from, to } = boardRange("week", this.#today());
    return this.#store.members(orgId, { ...(q === undefined || q.trim() === "" ? {} : { q: q.trim() }), ...(after === undefined ? {} : { after }), limit: 50, from, to });
  }

  async hide(orgId: OrgId, learnerId: string, by: { readonly by: string; readonly reason: string } | null): Promise<void> {
    if (!(await this.#store.setHidden(orgId, learnerId, by))) throw new SocialError("not_found", "They are not on the board");
    this.drop(orgId);
  }

  async askRename(orgId: OrgId, learnerId: string): Promise<void> {
    if (!(await this.#store.askRename(orgId, learnerId))) throw new SocialError("not_found", "They are not on the board");
  }
}
