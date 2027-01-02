import { createHmac, randomBytes, randomInt } from "node:crypto";
import {
  BATTLE_AWAY_S,
  BATTLE_COUNTDOWN_S,
  BATTLE_LINK_HOURS,
  BATTLE_WAIT_S,
  battleDelta,
  battleOutcome,
  battleReach,
  computerTries,
  familyOf,
  patternsOfTags,
  PLAIN_TOPICS,
  type BattleInvite,
  type BattleKind,
  type BattleLevel,
  type BattleLobby,
  type BattlePace,
  type BattleRow,
  type BattleSideView,
  type BattleStanding,
  type BattleTry,
  type BattleView,
  type CodeAnswer,
  type OrgId,
} from "@parikshaa/core";
import {
  BATTLE_PENDING,
  LearnBattlesStore,
  PracticeStore,
  practiceLearner,
  practiceStaff,
  type Battle,
  type BattleAsk,
  type BattlePlayer,
  type BattleProblem,
  type BattleQueue,
  type BattleSeat,
  type BattleStart,
  type BattleSubmission,
  type Learner,
  type PracticeProblem,
  type PracticeSite,
  type Submission,
} from "@parikshaa/store";
import type { VisualAnswer } from "./content-view.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { assertMayContribute, PracticeError, type JudgedAnswer, type ProblemView, type ReadingOptions, type Verdict } from "./practice.js";
import type { Reward } from "./prep.js";

/**
 * Battles (docs/learn/BATTLES.md): two sides, one problem, one clock. Built once in learn-lanes.ts, its routes in
 * learn-battles-routes.ts, its rows in store learn-battles-store.ts (migration 0170), its rules in core
 * learn-battles.ts. Off with the site's screen `battles` (the routes).
 *
 * - **Nothing pushes.** Each page asks every two seconds; asking says its learner is there, finds an opponent while one
 *   is looked for, and ends the battle once it has an end. A battle both have left is ended by the hourly sweep.
 * - **The clock is the server's**, and a try counts by when it came in, not by when the judge was done with it.
 * - **The problem** is a published one neither has met, opened for both at the same moment. While the battle runs its
 *   help is shut, here and on its own page (`practice.heldProblem`).
 * - **Solved in a battle is solved:** what passes is written among the learner's practice submissions, with the coins,
 *   streak and revision card any first solve has. A battle itself pays nothing.
 * - **The computer** is always called that, and never stands in for a person. Its tries come from the battle's id.
 * - What each side may know of the other: the name, the rating, the tries by number and time, and the words said. The
 *   code only once the battle is over and both would swap.
 */

/** A page that waits is taken for open when it asked this lately; it asks every two seconds. */
const HERE_MS = 12_000;
/** A friend's page may be behind another one, where it asks once a minute. */
const FRIEND_HERE_MS = 75_000;
/** How often "I am here" is written down. */
const SEEN_EVERY_MS = 4_000;
/** Not heard from for this long, the other side is told how long is left. */
const QUIET_MS = 15_000;
/** Words are shown for this long. */
const SAID_MS = 8_000;
/** A try the judge has had for longer than this has no verdict coming (its longest wait and run are under two minutes). */
const JUDGE_LOST_MS = 150_000;
/** How long the list of problems is kept. */
const PROBLEMS_KEEP_MS = 5 * 60_000;

export interface BattleInput extends BattleAsk {
  readonly kind: BattleKind;
  readonly pace: BattlePace | null;
  /** A friend's learner id: the battle is offered to them (learn-friends.ts), beside its link. */
  readonly invited?: string;
}

interface Choice {
  readonly problems: readonly (BattleProblem & { readonly topics: readonly string[] })[];
  readonly topics: BattleLobby["topics"];
}

type Pool = Choice["problems"];

export class LearnBattles implements LaneService {
  readonly name = "battles";
  readonly base: LaneBase;
  readonly store: LearnBattlesStore;
  readonly #practice: PracticeStore;
  readonly #choices = new Map<OrgId, { readonly at: number; readonly choice: Promise<Choice> }>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnBattlesStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
    // The problem of a battle under way gives no help on its own page either.
    base.practice.heldProblem = async (orgId, learnerId, problemId) => (await this.#running(orgId, learnerId))?.problemId === problemId;
  }

  #at = (): Date => new Date(this.base.now());

  // --- names and problems --------------------------------------------------------------------------------------------------

  /** What others read: the public username, or, for a learner whose profile is not public, a name of numbers that is always the same. */
  async nameOf(orgId: OrgId, learnerId: string): Promise<{ readonly name: string; readonly named: boolean }> {
    const username = (await this.base.community.people(orgId, [learnerId])).get(learnerId)?.username ?? null;
    if (username !== null) return { name: username, named: true };
    return { name: this.#numbered(orgId, learnerId), named: false };
  }
  #numbered = (orgId: OrgId, learnerId: string): string => `Player ${10_000 + (createHmac("sha256", this.base.secret).update(`battle-name:${orgId}:${learnerId}`).digest().readUInt32BE(0) % 90_000)}`;

  /** The names others read, by learner. */
  async names(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, string>> {
    const people = await this.base.community.people(orgId, learnerIds);
    return new Map(learnerIds.map((id) => [id, people.get(id)?.username ?? this.#numbered(orgId, id)]));
  }

  async #seat(site: PracticeSite, learner: Learner): Promise<BattleSeat> {
    const [{ name }, rating] = await Promise.all([this.nameOf(site.orgId, learner.id), this.store.rating(site.orgId, learner.id)]);
    return { learnerId: learner.id, name, rating };
  }

  /** The problems a battle may be on, with the site's topics (its patterns, Learn's settings, and "Arrays"). Kept a few minutes. */
  #choice(orgId: OrgId): Promise<Choice> {
    const now = this.base.now();
    const kept = this.#choices.get(orgId);
    if (kept !== undefined && now >= kept.at && now - kept.at < PROBLEMS_KEEP_MS) return kept.choice;
    const choice = (async (): Promise<Choice> => {
      const [all, { patterns }] = await Promise.all([this.store.problems(orgId), this.base.settings(orgId)]);
      const topics = [...PLAIN_TOPICS.filter((t) => t.name === "Arrays" && !patterns.some((p) => p.name === t.name)), ...patterns];
      const problems = all.filter((p) => familyOf(p.slug) === "dsa").map((p) => ({ ...p, topics: patternsOfTags(p.tags, topics) }));
      const count = (name: string | null) => {
        const of = problems.filter((p) => name === null || p.topics.includes(name));
        const at = (level: BattleLevel) => of.filter((p) => p.level === level).length;
        return { name, easy: at("easy"), medium: at("medium"), hard: at("hard") };
      };
      return { problems, topics: [count(null), ...topics.map((t) => count(t.name)).filter((t) => t.easy + t.medium + t.hard > 0)] };
    })();
    if (this.#choices.size > 100) this.#choices.clear();
    this.#choices.set(orgId, { at: now, choice });
    choice.catch(() => this.#choices.delete(orgId));
    return choice;
  }

  /** What choosing a problem needs, read before the site's lock is taken: nothing inside it waits for another connection. */
  async #pool(orgId: OrgId): Promise<Pool> {
    const [{ problems }, locked] = await Promise.all([this.#choice(orgId), this.base.practice.lockedProblems(orgId)]);
    return problems.filter((p) => !locked.has(p.id));
  }

  /** Picks a problem that none of them has met and no contest keeps, and sets the clock; null when there is none left. */
  async #startFor(queue: BattleQueue, pool: Pool, ask: BattleAsk, learnerIds: readonly string[], at: Date): Promise<BattleStart | null> {
    const met = await queue.met(learnerIds);
    const left = pool.filter((p) => p.level === ask.level && (ask.topic === null || p.topics.includes(ask.topic)) && !met.has(p.id));
    if (left.length === 0) return null;
    const problem = left[randomInt(left.length)]!;
    const startsAt = new Date(at.getTime() + BATTLE_COUNTDOWN_S * 1000);
    return { problemId: problem.id, tests: problem.tests, startsAt, endsAt: new Date(startsAt.getTime() + ask.minutes * 60_000) };
  }

  /** A proctored contest runs: the judge is its own until it is over. */
  closed = (orgId: OrgId): Promise<boolean> => this.#closed(orgId);
  #closed(orgId: OrgId): Promise<boolean> {
    return this.base.practice.contestLive(orgId);
  }

  async #mayPlay(site: PracticeSite, learner: Learner): Promise<void> {
    await assertMayContribute(this.#practice, site.orgId, learner);
    if (await this.#closed(site.orgId)) throw new PracticeError("battles_closed", "Battles are closed while a contest runs. They open again when it is over.");
  }

  // --- the lobby -----------------------------------------------------------------------------------------------------------

  async lobby(site: PracticeSite, learner: Learner | null): Promise<BattleLobby> {
    const { orgId } = site;
    const at = this.#at();
    const [{ topics }, closed] = await Promise.all([this.#choice(orgId), this.#closed(orgId)]);
    if (learner === null) return { me: null, topics, mine: null, waiting: [], recent: [], closed };
    const open = await this.#fresh(orgId, await this.store.open(orgId, learner.id), at);
    const [{ name, named }, record, waiting, recent] = await Promise.all([
      this.nameOf(orgId, learner.id),
      this.store.record(orgId, learner.id),
      this.store.waiting(orgId, new Date(at.getTime() - HERE_MS)),
      this.store.recent(orgId, learner.id),
    ]);
    const mine = open !== null && (open.status === "running" || (open.status === "waiting" && !this.#old(open, at))) ? open : null;
    return {
      me: { name, named, rating: record.ratings[0] ?? (await this.store.rating(orgId, learner.id)), rated: record.rated, won: record.won, lost: record.lost, drawn: record.drawn, history: [...record.ratings].reverse() },
      topics,
      mine: mine === null ? null : { id: mine.id, state: stateOf(mine, at) as "waiting" | "ready" | "running", them: other(mine, learner.id)?.name ?? (mine.kind === "computer" ? COMPUTER : null) },
      waiting: waiting
        .filter((b) => b.players[0]!.learnerId !== learner.id)
        .slice(0, 6)
        .map((b) => ({ id: b.id, name: b.players[0]!.name, rating: b.players[0]!.rating, topic: b.topic, level: b.level, minutes: b.minutes })),
      recent: recent.map((b) => rowOf(b, learner.id)),
      closed,
    };
  }

  #old = (battle: Battle, at: Date): boolean => battle.kind === "friend" && at.getTime() - Date.parse(battle.createdAt) > BATTLE_LINK_HOURS * 3_600_000;

  // --- starting ------------------------------------------------------------------------------------------------------------

  /**
   * Starts a battle, or answers the one the learner is in. A quick one joins somebody who waits for the same, the
   * longest first, and else waits itself. One of theirs that still waits is called off for it.
   */
  async start(site: PracticeSite, learner: Learner, input: BattleInput): Promise<{ readonly fresh: boolean; readonly battle: BattleView }> {
    const { orgId } = site;
    await this.#mayPlay(site, learner);
    const { topics } = await this.#choice(orgId);
    if (!topics.some((t) => t.name === input.topic)) throw new PracticeError("invalid", "There is no such topic");
    await this.#fresh(orgId, await this.store.open(orgId, learner.id), this.#at());
    const [seat, pool] = await Promise.all([this.#seat(site, learner), this.#pool(orgId)]);
    const ask: BattleAsk = { topic: input.topic, level: input.level, minutes: input.minutes };
    const { fresh, battle } = await this.store.alone(orgId, async (queue) => {
      const at = this.#at();
      const under = await queue.open(learner.id);
      if (under !== null) {
        if (under.status === "running" || (input.kind === "quick" && same(under, ask) && under.kind === "quick")) return { fresh: false, battle: under };
        await queue.cancel(under.id);
      }
      if (input.kind === "quick") {
        const found = await this.#find(queue, pool, ask, seat, at, null);
        if (found !== null) return { fresh: true, battle: found };
        if ((await this.#startFor(queue, pool, ask, [learner.id], at)) === null) throw noProblem();
        return { fresh: true, battle: await queue.add(ask, seat, at, { kind: "quick" }) };
      }
      const start = await this.#startFor(queue, pool, ask, [learner.id], at);
      if (start === null) throw noProblem();
      if (input.kind === "computer") return { fresh: true, battle: await queue.add(ask, seat, at, { kind: "computer", pace: input.pace ?? "steady", start }) };
      return { fresh: true, battle: await queue.add(ask, seat, at, { kind: "friend", code: newCode(), ...(input.invited === undefined ? {} : { invited: input.invited }) }) };
    });
    return { fresh, battle: await this.#view(site, learner, battle) };
  }

  /**
   * Joins the first that waits for what `ask` says, near enough in rating for how long the one who has waited longer has.
   * `mine`: the learner waits in a battle of their own, which is then called off.
   */
  async #find(queue: BattleQueue, pool: Pool, ask: BattleAsk, seat: BattleSeat, at: Date, mine: Battle | null): Promise<Battle | null> {
    for (const battle of await queue.waiting(new Date(at.getTime() - HERE_MS))) {
      const host = battle.players[0]!;
      if (battle.id === mine?.id || host.learnerId === null || host.learnerId === seat.learnerId || !fits(battle, ask)) continue;
      const since = Math.min(Date.parse(battle.createdAt), mine === null ? at.getTime() : Date.parse(mine.createdAt));
      if (Math.abs(host.rating - seat.rating) > battleReach((at.getTime() - since) / 1000)) continue;
      const start = await this.#startFor(queue, pool, { ...ask, topic: battle.topic ?? ask.topic }, [host.learnerId, seat.learnerId], at);
      if (start === null) continue;
      if (mine !== null) await queue.cancel(mine.id, battle.id);
      return queue.join(battle.id, seat, start, at);
    }
    return null;
  }

  /** Joins somebody who waits, from the lobby's list, whatever the ratings. */
  async join(site: PracticeSite, learner: Learner, id: string): Promise<BattleView> {
    await this.#mayPlay(site, learner);
    const [seat, pool] = await Promise.all([this.#seat(site, learner), this.#pool(site.orgId)]);
    const battle = await this.store.alone(site.orgId, async (queue) => {
      const at = this.#at();
      const there = await queue.battle(id);
      const host = there?.players[0];
      if (there === null || there.kind !== "quick" || there.status !== "waiting" || host?.learnerId == null || at.getTime() - Date.parse(host.seenAt) > HERE_MS) throw gone();
      return this.#sit(queue, pool, there, host.learnerId, seat, at);
    });
    return this.#view(site, learner, battle);
  }

  async #sit(queue: BattleQueue, pool: Pool, there: Battle, hostId: string, seat: BattleSeat, at: Date): Promise<Battle> {
    if (hostId === seat.learnerId) return there;
    const under = await queue.open(seat.learnerId);
    if (under?.status === "running") throw new PracticeError("battle_running", "You are in another battle. Finish it first.");
    const start = await this.#startFor(queue, pool, there, [hostId, seat.learnerId], at);
    if (start === null) throw noProblem();
    if (under !== null) await queue.cancel(under.id);
    return queue.join(there.id, seat, start, at);
  }

  /** What a friend's link opens on. */
  async invite(site: PracticeSite, learner: Learner | null, code: string): Promise<BattleInvite & { readonly here: boolean }> {
    const battle = await this.store.byCode(site.orgId, code);
    const host = battle?.players[0];
    if (battle === null || host === undefined) throw new PracticeError("not_found", "There is no such challenge");
    const at = this.#at();
    const inIt = learner !== null && battle.players.some((p) => p.learnerId === learner.id);
    const open = battle.status === "waiting" && host.learnerId !== null && !this.#old(battle, at);
    return {
      from: host.name,
      topic: battle.topic,
      level: battle.level,
      minutes: battle.minutes,
      state: open ? (inIt ? "mine" : "open") : "gone",
      id: inIt ? battle.id : null,
      here: open && at.getTime() - Date.parse(host.seenAt) <= FRIEND_HERE_MS,
    };
  }

  /** Takes a friend's challenge. It starts at once, so only while the friend is there: else 409 `friend_away`, and the page asks again. */
  async accept(site: PracticeSite, learner: Learner, code: string): Promise<BattleView> {
    await this.#mayPlay(site, learner);
    const [seat, pool] = await Promise.all([this.#seat(site, learner), this.#pool(site.orgId)]);
    const battle = await this.store.alone(site.orgId, async (queue) => {
      const at = this.#at();
      const there = await queue.byCode(code);
      if (there === null) throw new PracticeError("not_found", "There is no such challenge");
      if (there.players.some((p) => p.learnerId === learner.id)) return there;
      const host = there.players[0]!;
      if (there.status !== "waiting" || host.learnerId === null || this.#old(there, at)) throw gone();
      if (at.getTime() - Date.parse(host.seenAt) > FRIEND_HERE_MS) throw new PracticeError("friend_away", `${host.name} is not on the page now. It starts as soon as they are back.`);
      return this.#sit(queue, pool, there, host.learnerId, seat, at);
    });
    return this.#view(site, learner, battle);
  }

  /** Calls off my battle that waits. One that runs is given up instead. */
  async cancel(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    await this.store.alone(site.orgId, async (queue) => {
      const battle = await queue.battle(id);
      if (battle === null || side(battle, learner.id) === null) throw noBattle();
      if (battle.status === "waiting") await queue.cancel(id);
    });
  }

  /**
   * Again, after a battle that is over: against the computer, one starts; against a learner, a challenge like a friend's
   * link, that the other one's result page shows. Theirs that waits already is taken.
   */
  async rematch(site: PracticeSite, learner: Learner, id: string): Promise<BattleView> {
    const battle = await this.#own(site, learner, id);
    const ask: BattleAsk = { topic: battle.topic, level: battle.level, minutes: battle.minutes };
    if (battle.status !== "over") throw new PracticeError("not_yet", "This battle is not over yet");
    if (battle.kind === "computer") return (await this.start(site, learner, { ...ask, kind: "computer", pace: battle.pace })).battle;
    const waits = await this.store.rematch(site.orgId, id);
    if (waits !== null) return waits.players[0]?.learnerId === learner.id ? this.#view(site, learner, waits) : this.accept(site, learner, waits.code!);
    await this.#mayPlay(site, learner);
    const seat = await this.#seat(site, learner);
    const made = await this.store.alone(site.orgId, async (queue) => {
      const under = await queue.open(learner.id);
      if (under?.status === "running") return under;
      if (under !== null) await queue.cancel(under.id);
      return queue.add(ask, seat, this.#at(), { kind: "friend", code: newCode(), rematchOf: id });
    });
    return this.#view(site, learner, made);
  }

  // --- a battle ------------------------------------------------------------------------------------------------------------

  /** My battle; another's is not found, as one that never was. */
  async #own(site: PracticeSite, learner: Learner, id: string): Promise<Battle> {
    const battle = await this.store.battle(site.orgId, id);
    if (battle === null || side(battle, learner.id) === null) throw noBattle();
    return battle;
  }

  /** The battle as my page asks for it: that says I am here, looks on for an opponent, and ends it if it has an end. */
  async battle(site: PracticeSite, learner: Learner, id: string): Promise<BattleView> {
    let battle = await this.#own(site, learner, id);
    const at = this.#at();
    const me = battle.players.find((p) => p.learnerId === learner.id)!;
    if (me.open && at.getTime() - Date.parse(me.seenAt) >= SEEN_EVERY_MS) {
      // Before it is settled: whoever asks is there, however long their page was quiet, unless it is over already.
      const ended = await this.#fresh(site.orgId, battle, at);
      if (ended !== null) battle = ended;
      if (battle.status === "waiting" || battle.status === "running") {
        await this.store.seen(site.orgId, id, me.side, at);
        battle = { ...battle, players: battle.players.map((p) => (p.side === me.side ? { ...p, seenAt: at.toISOString() } : p)) };
      }
    }
    if (battle.status === "waiting" && battle.kind === "quick") battle = await this.#look(site, learner, battle, at);
    return this.#view(site, learner, (await this.#fresh(site.orgId, battle, at)) ?? battle);
  }

  /** Two who wait for the same, each in a battle of their own (they were too far apart at first): the later joins the earlier. */
  async #look(site: PracticeSite, learner: Learner, battle: Battle, at: Date): Promise<Battle> {
    const others = (await this.store.waiting(site.orgId, new Date(at.getTime() - HERE_MS))).filter((b) => b.id !== battle.id && fits(b, battle));
    if (others.length === 0) return battle;
    if (await this.#closed(site.orgId)) return battle;
    const [seat, pool] = await Promise.all([this.#seat(site, learner), this.#pool(site.orgId)]);
    return this.store.alone(site.orgId, async (queue) => {
      const mine = await queue.battle(battle.id);
      if (mine === null || mine.status !== "waiting") return mine ?? battle;
      return (await this.#find(queue, pool, mine, seat, at, mine)) ?? mine;
    });
  }

  /** The battle, ended if it has an end by now. */
  async #fresh(orgId: OrgId, battle: Battle | null, at: Date): Promise<Battle | null> {
    if (battle === null || battle.status !== "running") return battle;
    const tries = await this.store.tries(orgId, battle.id);
    if (this.#outcome(battle, tries, at) === null) return battle;
    return this.store.settle(orgId, battle.id, (b, now) => this.#outcome(b, now, at), battleDelta);
  }

  #outcome(battle: Battle, tries: readonly BattleSubmission[], at: Date) {
    const now = at.getTime();
    const starts = Date.parse(battle.startsAt!);
    const of = (n: 1 | 2): BattleStanding => {
      const player = battle.players.find((p) => p.side === n);
      if (player === undefined) {
        const done = computerOf(battle, at);
        const last = done.at(-1);
        return { solvedAt: last !== undefined && last.passed >= battle.tests! ? starts + last.at * 1000 : null, best: last?.passed ?? 0, pendingAt: null, quitAt: null, seenAt: null };
      }
      const mine = tries.filter((s) => s.side === n);
      const solved = mine.find((s) => s.status === "passed");
      const pending = mine.find((s) => s.status === BATTLE_PENDING && now - Date.parse(s.createdAt) < JUDGE_LOST_MS);
      return {
        solvedAt: solved === undefined ? null : Date.parse(solved.createdAt),
        best: Math.max(0, ...mine.map((s) => s.passed)),
        pendingAt: pending === undefined ? null : Date.parse(pending.createdAt),
        quitAt: player.quitAt === null ? null : Date.parse(player.quitAt),
        seenAt: Date.parse(player.seenAt),
      };
    };
    const end = battleOutcome([of(1), of(2)], { startsAt: starts, endsAt: Date.parse(battle.endsAt!) }, now);
    return end === null ? null : { winner: end.winner, by: end.by, at: new Date(end.at) };
  }

  async #view(site: PracticeSite, learner: Learner, battle: Battle): Promise<BattleView> {
    const { orgId } = site;
    const at = this.#at();
    const mySide = side(battle, learner.id)!;
    const me = battle.players.find((p) => p.side === mySide)!;
    const them = battle.players.find((p) => p.side !== mySide);
    const state = stateOf(battle, at);
    const opened = state === "running" || state === "over";
    const over = state === "over";
    const [tries, problem, rematch] = await Promise.all([
      opened ? this.store.tries(orgId, battle.id) : [],
      opened && battle.problemId !== null ? this.#practice.problemsByIds(practiceStaff(orgId), [battle.problemId]) : [],
      over && battle.kind !== "computer" ? this.store.rematch(orgId, battle.id) : null,
    ]);
    const mine = tries.filter((s) => s.side === mySide);
    const last = mine.at(-1);
    const opensAt = !over && last !== undefined && last.status !== "passed" && last.status !== BATTLE_PENDING ? Date.parse(last.createdAt) + BATTLE_WAIT_S * 1000 : null;
    const starts = battle.startsAt === null ? 0 : Date.parse(battle.startsAt);
    const player = (p: BattlePlayer): BattleSideView => {
      const own = tries.filter((s) => s.side === p.side);
      const judged = own.filter((s) => s.status !== BATTLE_PENDING);
      const quiet = at.getTime() - Math.max(Date.parse(p.seenAt), starts);
      return {
        name: p.name,
        computer: false,
        rating: p.rating,
        change: p.ratingAfter === null ? null : p.ratingAfter - p.rating,
        tries: judged.map((s) => ({ at: Math.max(0, Math.round((Date.parse(s.createdAt) - starts) / 1000)), passed: s.passed })),
        best: Math.max(0, ...judged.map((s) => s.passed)),
        checking: !over && own.some((s) => s.status === BATTLE_PENDING && at.getTime() - Date.parse(s.createdAt) < JUDGE_LOST_MS),
        awayFor: state === "running" && quiet > QUIET_MS ? Math.max(0, Math.ceil((BATTLE_AWAY_S * 1000 - quiet) / 1000)) : null,
        said: p.said !== null && p.saidAt !== null && at.getTime() - Date.parse(p.saidAt) < SAID_MS ? { words: p.said, at: p.saidAt } : null,
      };
    };
    const computer = (): BattleSideView => {
      const done = opened ? computerOf(battle, over ? new Date(battle.finishedAt!) : at) : [];
      return { name: COMPUTER, computer: true, rating: null, change: null, tries: done, best: done.at(-1)?.passed ?? 0, checking: false, awayFor: null, said: null };
    };
    let swap: BattleView["swap"] = null;
    if (over && them !== undefined) {
      // Another learner's solution, as everywhere: shut while a contest with the problem runs.
      const both = me.swap && them.swap && them.learnerId !== null && battle.problemId !== null && !(await this.base.practice.contestLocked(orgId, battle.problemId));
      const best = both ? [...(await this.store.codes(orgId, battle.id, them.side))].sort((a, b) => b.passed - a.passed || Number(b.status === "passed") - Number(a.status === "passed"))[0] : undefined;
      swap = { mine: me.swap, theirs: them.swap, code: best === undefined ? null : { language: best.language, answer: best.answer } };
    }
    const [p] = problem;
    return {
      id: battle.id,
      kind: battle.kind,
      state,
      movedTo: battle.movedTo,
      topic: battle.topic,
      level: battle.level,
      minutes: battle.minutes,
      pace: battle.pace,
      code: battle.status === "waiting" && mySide === 1 ? battle.code : null,
      createdAt: battle.createdAt,
      startsAt: battle.startsAt,
      endsAt: battle.endsAt,
      now: at.toISOString(),
      problem: p === undefined ? null : { slug: p.slug, title: p.title },
      total: battle.tests ?? 0,
      me: player(me),
      them: them !== undefined ? player(them) : battle.kind === "computer" ? computer() : null,
      submitOpensAt: opensAt !== null && opensAt > at.getTime() ? new Date(opensAt).toISOString() : null,
      result:
        battle.winner === null || battle.endedBy === null
          ? null
          : { outcome: battle.winner === 0 ? "draw" : battle.winner === mySide ? "won" : "lost", by: battle.endedBy, seconds: Math.max(0, Math.round((Date.parse(battle.finishedAt!) - starts) / 1000)) },
      swap,
      rematch: rematch === null || rematch.code === null || this.#old(rematch, at) ? null : { code: rematch.code, id: rematch.id, mine: rematch.players[0]?.learnerId === learner.id },
    };
  }

  /** Gives up a battle under way; before its problem opened too. Doing it again changes nothing. */
  async quit(site: PracticeSite, learner: Learner, id: string): Promise<BattleView> {
    const battle = await this.#own(site, learner, id);
    const at = this.#at();
    if (battle.status === "running") await this.store.quit(site.orgId, id, side(battle, learner.id)!, at);
    return this.battle(site, learner, id);
  }

  async say(site: PracticeSite, learner: Learner, id: string, words: number): Promise<BattleView> {
    const battle = await this.#own(site, learner, id);
    if (battle.kind !== "computer" && battle.status !== "waiting") await this.store.say(site.orgId, id, side(battle, learner.id)!, words, this.#at());
    return this.battle(site, learner, id);
  }

  /** I would swap codes; both are shown once the other one would too. */
  async swap(site: PracticeSite, learner: Learner, id: string): Promise<BattleView> {
    const battle = await this.#own(site, learner, id);
    if (battle.status !== "over") throw new PracticeError("not_yet", "This battle is not over yet");
    if (battle.kind !== "computer") await this.store.swap(site.orgId, id, side(battle, learner.id)!);
    return this.battle(site, learner, id);
  }

  // --- its problem -----------------------------------------------------------------------------------------------------------

  /** The battle's problem, from the moment it opens. */
  async #problem(site: PracticeSite, learner: Learner, id: string, read: { readonly withTranslations?: boolean; readonly withExtras?: boolean } = {}): Promise<{ readonly battle: Battle; readonly mySide: 1 | 2; readonly problem: PracticeProblem }> {
    const battle = await this.#own(site, learner, id);
    const at = this.#at();
    const state = stateOf(battle, at);
    if (state !== "running" && state !== "over") throw new PracticeError("not_yet", "The problem opens when the battle starts");
    const [brief] = battle.problemId === null ? [] : await this.#practice.problemsByIds(practiceStaff(site.orgId), [battle.problemId]);
    const problem = brief === undefined ? null : await this.#practice.problemBySlug(practiceStaff(site.orgId), brief.slug, read);
    if (problem === null) throw noBattle();
    return { battle, mySide: side(battle, learner.id)!, problem };
  }

  /** Whether the editorial is open: once the battle is over, unless a contest with the problem runs now, as on the problem's own page. */
  #opened = async (site: PracticeSite, battle: Battle, problem: PracticeProblem): Promise<boolean> =>
    battle.status === "over" && !(await this.base.practice.contestLocked(site.orgId, problem.id));

  /** The problem's page: the workspace's own view, with no help while the battle runs and the editorial once it is over. */
  async problem(site: PracticeSite, learner: Learner, id: string, reading: ReadingOptions = {}): Promise<ProblemView> {
    const { battle, mySide, problem } = await this.#problem(site, learner, id, { withTranslations: reading.textLang !== undefined, withExtras: true });
    const mine = await this.store.codes(site.orgId, id, mySide);
    return this.base.practice.testProblem(site, learner, problem, { over: await this.#opened(site, battle, problem), mine: judgedOnly(mine).map((s) => asSubmission(learner, problem.id, s)) }, reading);
  }

  async visual(site: PracticeSite, learner: Learner, id: string, key: string, ifNoneMatch?: string): Promise<VisualAnswer> {
    const { battle, problem } = await this.#problem(site, learner, id);
    return this.base.practice.visualOf(site.orgId, problem.id, key, await this.#opened(site, battle, problem), ifNoneMatch);
  }

  /** My judged tries, newest first, with their code. */
  async submissions(site: PracticeSite, learner: Learner, id: string): Promise<readonly BattleSubmission[]> {
    const battle = await this.#own(site, learner, id);
    return judgedOnly(await this.store.codes(site.orgId, id, side(battle, learner.id)!));
  }

  /** Run on the examples or on my own input, as practice's Run, while the battle runs. */
  async run(site: PracticeSite, learner: Learner, id: string, answer: CodeAnswer, input?: string) {
    const { battle, problem } = await this.#problem(site, learner, id);
    if (battle.status !== "running" || this.#at().getTime() >= Date.parse(battle.endsAt!)) throw over();
    await this.base.practice.refuseInLiveContest(site.orgId, problem.id);
    return this.base.practice.runOn(learner, problem, answer, input, "practice");
  }

  /**
   * Submit, judged as practice judges. It counts from when it came in. One at a time, and after one that did not pass
   * the next waits BATTLE_WAIT_S. One the judge has no room for was never a try: it costs no wait.
   */
  async submit(site: PracticeSite, learner: Learner, id: string, answer: string, language: string | null): Promise<Verdict & { readonly reward?: Reward }> {
    const at = this.#at();
    const { battle, mySide, problem } = await this.#problem(site, learner, id);
    const { orgId } = site;
    if (battle.status !== "running") throw over();
    await this.base.practice.refuseInLiveContest(orgId, problem.id);
    await this.base.practice.refuseWhileAsked(learner);
    let refusal: PracticeError | null = null;
    const row = await this.store.receive(orgId, id, mySide, { language, answer }, at, (now, mine) => {
      const me = now.players.find((p) => p.side === mySide)!;
      const last = mine.at(-1);
      if (now.status !== "running" || me.quitAt !== null || at.getTime() < Date.parse(now.startsAt!) || at.getTime() >= Date.parse(now.endsAt!) || last?.status === "passed") refusal = over();
      else if (last !== undefined) {
        const since = at.getTime() - Date.parse(last.createdAt);
        if (last.status === BATTLE_PENDING ? since < JUDGE_LOST_MS : since < BATTLE_WAIT_S * 1000) refusal = new PracticeError("submit_closed", last.status === BATTLE_PENDING ? "Your last submit is still being checked" : "Submit opens again soon. Run is open.");
      }
      return refusal === null;
    });
    if (row === null) throw refusal ?? noBattle();
    let judged: JudgedAnswer;
    try {
      judged = await this.base.practice.judgeOn(learner, problem, answer, language);
    } catch (error) {
      await this.store.drop(orgId, row.id);
      throw error;
    }
    await this.store.judged(orgId, row.id, judged.given);
    const passed = judged.verdict.status === "passed";
    const solve = passed ? await this.#solved(site, learner, problem, judged, at) : null;
    // Ends it if this was what it waited for.
    await this.#fresh(orgId, await this.store.battle(orgId, id), this.#at());
    return { ...judged.verdict, submissionId: row.id, firstSolve: solve?.first === true, ...(solve?.reward === undefined ? {} : { reward: solve.reward }) };
  }

  /** What passed is a solved problem like any other: among my submissions, with what a solve pays. Its own failure leaves the battle's as it stands. */
  async #solved(site: PracticeSite, learner: Learner, problem: PracticeProblem, judged: JudgedAnswer, at: Date): Promise<{ readonly first: boolean; readonly reward?: Reward } | null> {
    try {
      const scope = practiceLearner(site.orgId, learner.id);
      const first = !(await this.#practice.submissions(scope, { problemId: problem.id, limit: 500, bare: true })).some((s) => s.status === "passed");
      await this.#practice.addSubmission(scope, { problemId: problem.id, contestId: null, ...judged.given }, at);
      return { first, reward: await this.base.prep.afterSubmit(site, learner, problem.slug, { status: "passed", firstSolve: first }) };
    } catch (error) {
      this.#warn("a solve was not counted in practice", error);
      return null;
    }
  }

  // --- the rest of Learn -------------------------------------------------------------------------------------------------------

  async #running(orgId: OrgId, learnerId: string): Promise<Battle | null> {
    const battle = await this.store.open(orgId, learnerId);
    return battle !== null && battle.status === "running" && this.base.now() < Date.parse(battle.endsAt!) ? battle : null;
  }

  /** The learner's battle under way, or null. */
  running = (orgId: OrgId, learnerId: string): Promise<Battle | null> => this.#running(orgId, learnerId);

  /** The problem of my battle under way, or null: the tutor is closed meanwhile. */
  async runningPaper(site: PracticeSite, learner: Learner): Promise<ReadonlySet<string> | null> {
    const battle = await this.#running(site.orgId, learner.id);
    return battle?.problemId == null ? null : new Set([battle.problemId]);
  }

  /** Hourly: battles both sides have left are ended by their clock. */
  async sweep(): Promise<void> {
    const at = this.#at();
    for (const { orgId, id } of await this.store.overdue(new Date(at.getTime() - JUDGE_LOST_MS))) {
      try {
        await this.#fresh(orgId, await this.store.battle(orgId, id), at);
      } catch (error) {
        this.#warn("an old battle was not ended", error);
      }
    }
  }

  #warn(what: string, error: unknown): void {
    this.base.warn(`Learn battles: ${what} (${error instanceof Error ? error.name : typeof error})`);
  }
}

const COMPUTER = "Computer";
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
/** Ten letters and digits nobody can guess (about 49 bits), none that look alike. */
export const newCode = (): string => {
  let code = "";
  while (code.length < 10) for (const byte of randomBytes(16)) if (byte < 248 && code.length < 10) code += ALPHABET[byte % 31];
  return code;
};

const noBattle = () => new PracticeError("not_found", "There is no such battle");
const gone = () => new PracticeError("battle_gone", "They are not waiting any more");
const over = () => new PracticeError("test_over", "This battle is over: nothing more is judged in it");
const noProblem = () => new PracticeError("no_battle_problem", "There is no problem left here that you have not met. Pick another topic or level.");

const same = (a: BattleAsk, b: BattleAsk): boolean => a.topic === b.topic && a.level === b.level && a.minutes === b.minutes;
/** Two who ask for the same: any topic goes with every topic. */
const fits = (a: BattleAsk, b: BattleAsk): boolean => a.level === b.level && a.minutes === b.minutes && (a.topic === null || b.topic === null || a.topic === b.topic);
const side = (battle: Battle, learnerId: string): 1 | 2 | null => battle.players.find((p) => p.learnerId === learnerId)?.side ?? null;
const other = (battle: Battle, learnerId: string): BattlePlayer | undefined => battle.players.find((p) => p.learnerId !== learnerId);
const judgedOnly = (tries: readonly BattleSubmission[]) => tries.filter((s) => s.status !== BATTLE_PENDING);
const asSubmission = (learner: Learner, problemId: string, s: BattleSubmission): Submission => ({ ...s, problemId, learnerId: learner.id, contestId: null });

const stateOf = (battle: Battle, at: Date): BattleView["state"] => (battle.status !== "running" ? battle.status : at.getTime() < Date.parse(battle.startsAt!) ? "ready" : "running");

/** The computer's tries so far. */
function computerOf(battle: Battle, at: Date): readonly BattleTry[] {
  if (battle.pace === null || battle.startsAt === null) return [];
  const since = (at.getTime() - Date.parse(battle.startsAt)) / 1000;
  return computerTries(battle.id, battle.pace, battle.minutes, battle.tests!).filter((t) => t.at <= since);
}

function rowOf(battle: Battle & { readonly title: string; readonly best: readonly [number, number] }, learnerId: string): BattleRow {
  const mine = side(battle, learnerId)!;
  const them = battle.players.find((p) => p.side !== mine);
  const me = battle.players.find((p) => p.side === mine)!;
  return {
    id: battle.id,
    kind: battle.kind,
    them: them?.name ?? COMPUTER,
    problem: battle.title,
    level: battle.level,
    outcome: battle.winner === 0 ? "draw" : battle.winner === mine ? "won" : "lost",
    change: me.ratingAfter === null ? null : me.ratingAfter - me.rating,
    mine: battle.best[mine - 1]!,
    theirs: them === undefined ? (computerOf(battle, new Date(battle.finishedAt!)).at(-1)?.passed ?? 0) : battle.best[them.side - 1]!,
    total: battle.tests ?? 0,
    at: battle.finishedAt!,
  };
}
