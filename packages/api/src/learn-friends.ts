import { randomUUID } from "node:crypto";
import {
  BATTLE_LINK_HOURS,
  BATTLE_RATING,
  CHAT_NOTICE_VERSION,
  FRIEND_LIMITS,
  FRIEND_ONLINE_S,
  messageText,
  type BattleBoard,
  type BattleBoardRow,
  type BattleView,
  type Friend,
  type FriendMessage,
  type FriendPerson,
  type FriendReport,
  type FriendReportReason,
  type FriendsBell,
  type FriendsPage,
  type FriendState,
  type FriendTalk,
  type OrgId,
} from "@parikshaa/core";
import { LearnFriendsStore, type FriendRow, type Learner, type MessageRow, type PracticeSite, type TieRow } from "@parikshaa/store";
import { newCode, type BattleInput, type LearnBattles } from "./learn-battles.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { PracticeError } from "./practice.js";
import type { PushMessage } from "./push.js";

/**
 * Friends in Battles (docs/learn/BATTLES.md, "Dost"): the leaderboard, who asks whom, what friends write to each other
 * and a battle offered to one of them. Its routes in learn-friends-routes.ts, its rows in store learn-friends-store.ts
 * (migration 0171), its rules in core learn-friends.ts. Off with the site's screen `battles`; writing also needs the
 * feature `battleChat`.
 *
 * - **Nobody is named by an account.** A person is their battle name and a code; no id, name or address of theirs goes out.
 * - **Friends only.** Nothing can be sent to somebody who has not said yes, and a block undoes that and hides each from
 *   the other. Who blocked whom is never said: a request simply waits, and its asker sees it wait.
 * - **Writing is for adults.** Each says once that they are 18 or older (`agree`), which one who told a contest otherwise cannot; a message is plain text, kept 90 days.
 *   A message can be reported; a moderator reads that message alone, and may stop its writer.
 * - **In a battle** a learner writes only to the one they play, so nobody hands them the answer; in a timed test, and
 *   while a proctored contest runs, to nobody.
 * - **Telling them:** every page of Learn asks `bell`; a request, a message and a challenge also go to the browsers a
 *   learner allowed (push), unless they are in Learn just then.
 */
const SEEN_EVERY_MS = 30_000;
/** Somebody who offered a battle is there while their page asked this lately (learn-battles.ts takes the same). */
const HOST_HERE_MS = 75_000;
const PAGE = 25;

type Push = (learner: Learner, message: PushMessage) => Promise<unknown>;

export class LearnFriends implements LaneService {
  readonly name = "friends";
  readonly base: LaneBase;
  readonly store: LearnFriendsStore;
  readonly #battles: LearnBattles;
  #push: Push | null = null;
  readonly #testing: (site: PracticeSite, learner: Learner) => Promise<boolean>;

  /** `testing`: a timed test of the learner's runs (a stage test, an aptitude set). */
  constructor(base: LaneBase, battles: LearnBattles, testing: (site: PracticeSite, learner: Learner) => Promise<boolean>) {
    this.base = base;
    this.#testing = testing;
    this.#battles = battles;
    this.store = new LearnFriendsStore(base.sql);
  }

  usePush(push: Push): void {
    this.#push = push;
  }

  #at = (): Date => new Date(this.base.now());
  #chatOn = async (orgId: OrgId): Promise<boolean> => (await this.base.settings(orgId)).features.battleChat;

  // --- who somebody is -----------------------------------------------------------------------------------------------------

  async #me(orgId: OrgId, learnerId: string): Promise<FriendRow> {
    return (await this.store.people(orgId, [learnerId], newCode)).get(learnerId)!;
  }

  /** The person a code names, or 404. */
  async #person(orgId: OrgId, code: string): Promise<FriendRow> {
    const row = await this.store.byCode(orgId, code);
    if (row === null) throw nobody();
    return row;
  }

  async #shown(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, FriendPerson & { readonly row: FriendRow }>> {
    const [rows, names, ratings] = await Promise.all([this.store.people(orgId, ids, newCode), this.#battles.names(orgId, ids), this.store.ratings(orgId, ids)]);
    return new Map(ids.map((id) => [id, { person: rows.get(id)!.code, name: names.get(id)!, rating: ratings.get(id) ?? BATTLE_RATING, row: rows.get(id)! }]));
  }

  #friend(shown: FriendPerson & { readonly row: FriendRow }, me: FriendRow, chat: boolean, head: { readonly last: MessageRow | null; readonly unread: number } | undefined): Friend {
    const { row } = shown;
    const last = chat ? (head?.last ?? null) : null;
    return {
      person: shown.person,
      name: shown.name,
      rating: shown.rating,
      online: row.seenAt !== null && this.base.now() - Date.parse(row.seenAt) <= FRIEND_ONLINE_S * 1000,
      unread: chat ? (head?.unread ?? 0) : 0,
      last: last === null ? null : { text: last.body.split("\n")[0]!.slice(0, 80), mine: last.fromId === me.learnerId, at: last.at },
      chat: chat && me.agreed && !me.stopped && row.agreed && !row.stopped,
    };
  }

  // --- the page ------------------------------------------------------------------------------------------------------------

  async page(site: PracticeSite, learner: Learner): Promise<FriendsPage> {
    const { orgId } = site;
    const [me, ties, blocks, chat] = await Promise.all([this.#me(orgId, learner.id), this.store.ties(orgId, learner.id), this.store.blocks(orgId, learner.id), this.#chatOn(orgId)]);
    const friends = ties.filter((t) => t.since !== null).map((t) => t.other);
    const [shown, heads] = await Promise.all([this.#shown(orgId, [...new Set([learner.id, ...ties.map((t) => t.other), ...blocks.mine])]), chat ? this.store.heads(orgId, learner.id, friends) : new Map()]);
    const plain = (id: string): FriendPerson => ((p) => ({ person: p.person, name: p.name, rating: p.rating }))(shown.get(id)!);
    const waiting = (mine: boolean) => ties.filter((t) => t.since === null && t.mine === mine && !blocks.mine.has(t.other)).map((t) => plain(t.other));
    // Messages that are closed to me now are closed here too: that there are some is said, not what they say.
    const shut = chat && friends.length > 0 ? await this.#shut(site, learner) : () => null;
    return {
      me: plain(learner.id),
      // Whoever wrote last first, then who is here.
      friends: friends
        .map((id) => this.#friend(shown.get(id)!, me, chat, shut(id) === null ? heads.get(id) : { last: null, unread: heads.get(id)?.unread ?? 0 }))
        .sort((x, y) => Number(y.unread > 0) - Number(x.unread > 0) || Number(y.online) - Number(x.online) || Date.parse(y.last?.at ?? "1970-01-01") - Date.parse(x.last?.at ?? "1970-01-01") || x.name.localeCompare(y.name)),
      asks: waiting(false),
      asked: waiting(true),
      blocked: [...blocks.mine].map(plain),
      chat: !chat ? "off" : me.stopped ? "stopped" : me.agreed ? "on" : "agree",
    };
  }

  #stateOf(me: string, other: string, ties: readonly TieRow[], blocked: ReadonlySet<string>): FriendState {
    if (me === other) return "me";
    if (blocked.has(other)) return "blocked";
    const tie = ties.find((t) => t.other === other);
    return tie === undefined ? "none" : tie.since !== null ? "friends" : tie.mine ? "asked" : "asks";
  }

  /** What a code names, for a friend's link: open to a visitor. */
  async person(site: PracticeSite, learner: Learner | null, code: string): Promise<FriendPerson & { readonly state: FriendState }> {
    const { learnerId } = await this.#person(site.orgId, code);
    const { person, name, rating } = (await this.#shown(site.orgId, [learnerId])).get(learnerId)!;
    if (learner === null) return { person, name, rating, state: "none" };
    const [ties, blocks] = await Promise.all([this.store.ties(site.orgId, learner.id), this.store.blocks(site.orgId, learner.id)]);
    return { person, name, rating, state: this.#stateOf(learner.id, learnerId, ties, blocks.mine) };
  }

  /** The learner on the other side of my battle; null against the computer, while I wait, and once their account is gone. */
  async opponent(site: PracticeSite, learner: Learner, battleId: string): Promise<{ readonly them: (FriendPerson & { readonly state: FriendState; readonly chat: boolean }) | null }> {
    const battle = await this.#battles.store.battle(site.orgId, battleId);
    if (battle === null || !battle.players.some((p) => p.learnerId === learner.id)) throw new PracticeError("not_found", "There is no such battle");
    const other = battle.players.find((p) => p.learnerId !== learner.id)?.learnerId ?? null;
    if (other === null) return { them: null };
    const { code } = await this.#me(site.orgId, other);
    const [them, me, theirs, chat] = await Promise.all([this.person(site, learner, code), this.#me(site.orgId, learner.id), this.#me(site.orgId, other), this.#chatOn(site.orgId)]);
    return { them: { ...them, chat: chat && them.state === "friends" && me.agreed && !me.stopped && theirs.agreed && !theirs.stopped } };
  }

  // --- asking --------------------------------------------------------------------------------------------------------------

  /** Asks somebody to be friends, or says yes to whoever asked me. */
  async ask(site: PracticeSite, learner: Learner, code: string): Promise<{ readonly state: FriendState }> {
    const { orgId } = site;
    const [me, them] = await Promise.all([this.#me(orgId, learner.id), this.#person(orgId, code)]);
    if (them.learnerId === learner.id) throw new PracticeError("invalid", "That is your own code");
    const before = (await this.store.ties(orgId, learner.id)).find((t) => t.other === them.learnerId);
    const said = await this.store.ask(orgId, learner.id, them.learnerId, this.#at());
    if (said === "full") throw new PracticeError("too_many_friends", `You have ${FRIEND_LIMITS.friends} friends, which is as many as fit`);
    if (said === "theirs_full") throw new PracticeError("too_many_friends", "They have as many friends as fit");
    if (said === "waiting") throw new PracticeError("too_many_friends", `${FRIEND_LIMITS.asksOut} of your requests still wait. Take one back first`);
    if (said === "blocked") throw new PracticeError("not_friends", "You blocked them. Unblock them first");
    // They blocked me: not said, and they are told nothing.
    if (said === "unseen") return { state: "asked" };
    if (before === undefined || (said === "friends" && before.since === null)) {
      const name = (await this.#battles.nameOf(orgId, learner.id)).name;
      this.#tell(site, them, said === "friends" ? `${name} said yes: you are friends now` : `${name} wants to be friends`, "battles/friends", `friends:${me.code}`);
    }
    return { state: said };
  }

  /** Takes a request back, turns one down, or ends a friendship. */
  async remove(site: PracticeSite, learner: Learner, code: string): Promise<void> {
    const them = await this.#person(site.orgId, code);
    await this.store.untie(site.orgId, learner.id, them.learnerId);
  }

  async block(site: PracticeSite, learner: Learner, code: string, on: boolean): Promise<void> {
    const them = await this.#person(site.orgId, code);
    if (them.learnerId === learner.id) throw new PracticeError("invalid", "That is your own code");
    await this.store.block(site.orgId, learner.id, them.learnerId, on, this.#at());
  }

  /** My friend by their code; 409 `not_friends` for anyone else. */
  async #mine(orgId: OrgId, learnerId: string, code: string): Promise<FriendRow> {
    const them = await this.#person(orgId, code);
    if (!(await this.store.ties(orgId, learnerId)).some((t) => t.other === them.learnerId && t.since !== null)) throw new PracticeError("not_friends", "You are not friends");
    return them;
  }

  // --- a battle offered to a friend ------------------------------------------------------------------------------------------

  /** Starts a friend's battle that is offered to one friend, who is told at once. */
  async challenge(site: PracticeSite, learner: Learner, code: string, input: BattleInput): Promise<{ readonly fresh: boolean; readonly battle: BattleView }> {
    const them = await this.#mine(site.orgId, learner.id, code);
    const started = await this.#battles.start(site, learner, { ...input, invited: them.learnerId });
    const { battle } = started;
    if (started.fresh && battle.state === "waiting" && battle.code !== null)
      this.#tell(site, them, `${battle.me.name} wants a battle: ${battle.topic ?? "any topic"}, ${battle.minutes} min`, `battles/join/${battle.code}`, `battle:${battle.id}`, true);
    return started;
  }

  /** Not now: the one who asked sees it. */
  async decline(site: PracticeSite, learner: Learner, battleId: string): Promise<void> {
    if (!(await this.store.decline(site.orgId, battleId, learner.id, this.#at()))) throw new PracticeError("not_found", "There is no such challenge");
  }

  /** Whom my battle that waits was offered to, and whether they said not now. Null when it waits no more, or we are not friends any more: who is here is for friends. */
  async offered(site: PracticeSite, learner: Learner, battleId: string): Promise<{ readonly to: { readonly name: string; readonly online: boolean; readonly declined: boolean } | null }> {
    const battle = await this.#battles.store.battle(site.orgId, battleId);
    if (battle === null || !battle.players.some((p) => p.learnerId === learner.id)) throw new PracticeError("not_found", "There is no such battle");
    const to = await this.store.offered(site.orgId, battleId);
    if (to === null || !(await this.store.ties(site.orgId, learner.id)).some((t) => t.other === to.learnerId && t.since !== null)) return { to: null };
    const shown = (await this.#shown(site.orgId, [to.learnerId])).get(to.learnerId)!;
    return { to: { name: shown.name, online: shown.row.seenAt !== null && this.base.now() - Date.parse(shown.row.seenAt) <= FRIEND_ONLINE_S * 1000, declined: to.declined } };
  }

  // --- what is new -----------------------------------------------------------------------------------------------------------

  /** Asked by every page of Learn: it says I am here, and what is new for me. */
  async bell(site: PracticeSite, learner: Learner): Promise<FriendsBell> {
    const { orgId } = site;
    const at = this.#at();
    await this.#me(orgId, learner.id);
    await this.store.seen(orgId, learner.id, at, SEEN_EVERY_MS);
    const { asks, unread, battleId } = await this.store.bell(orgId, learner.id, { chat: await this.#chatOn(orgId), invitedSince: new Date(at.getTime() - BATTLE_LINK_HOURS * 3_600_000), hereSince: new Date(at.getTime() - HOST_HERE_MS) });
    const battle = battleId === null ? null : await this.#battles.store.battle(orgId, battleId);
    return { asks, unread, invite: battle?.code == null ? null : { id: battle.id, code: battle.code, from: battle.players[0]!.name, topic: battle.topic, level: battle.level, minutes: battle.minutes } };
  }

  /** To the browsers they allowed, unless they are in Learn now and will see it there. `always`: a battle waits for them, wherever they are. Never fails what it is about. */
  #tell(site: PracticeSite, them: FriendRow, body: string, to: string, tag: string, always = false): void {
    const push = this.#push;
    if (push === null || (!always && them.seenAt !== null && this.base.now() - Date.parse(them.seenAt) <= FRIEND_ONLINE_S * 1000)) return;
    void (async () => {
      const learner = await this.base.practice.learnerById(site.orgId, them.learnerId);
      if (learner !== null) await push(learner, { title: site.title, body, url: `/practice/${site.slug}/${to}`, tag });
    })().catch((error: unknown) => this.base.warn(`Learn friends: a push failed (${error instanceof Error ? error.name : typeof error})`));
  }

  // --- writing -----------------------------------------------------------------------------------------------------------------

  /** "I am 18 or older", and the words beside it. */
  async agree(site: PracticeSite, learner: Learner, version: number): Promise<void> {
    if (!(await this.#chatOn(site.orgId))) throw closed();
    if (version !== CHAT_NOTICE_VERSION) throw new PracticeError("changed_elsewhere", "These words have changed. Read them again");
    await this.#me(site.orgId, learner.id);
    if (!(await this.store.agree(site.orgId, learner.id, version, this.#at()))) throw new PracticeError("chat_closed", "You told a contest that you are under 18, so messages stay closed");
  }

  /** Nobody writes while a proctored contest runs, nor in a timed test of their own; and while my battle runs, only to the one I play. */
  async #free(site: PracticeSite, learner: Learner, other: string): Promise<void> {
    const refusal = (await this.#shut(site, learner))(other);
    if (refusal !== null) throw refusal;
  }

  /** The same rule asked once for many: why messages with a learner are closed to me now, or null. */
  async #shut(site: PracticeSite, learner: Learner): Promise<(other: string) => PracticeError | null> {
    if (await this.#battles.closed(site.orgId)) return () => new PracticeError("chat_closed", "Messages are closed while a contest runs. They open again when it is over");
    if (await this.#testing(site, learner)) return () => new PracticeError("in_battle", "Your timed test is running. Messages open when it is over");
    const battle = await this.#battles.running(site.orgId, learner.id);
    return (other) => (battle !== null && !battle.players.some((p) => p.learnerId === other) ? new PracticeError("in_battle", "Your battle is running. Messages from others open when it is over") : null);
  }

  /** What a friend and I wrote; reading it marks theirs as read. */
  async talk(site: PracticeSite, learner: Learner, code: string, before: string | null): Promise<FriendTalk> {
    const { orgId } = site;
    if (!(await this.#chatOn(orgId))) throw closed();
    const them = await this.#mine(orgId, learner.id, code);
    await this.#free(site, learner, them.learnerId);
    const me = await this.#me(orgId, learner.id);
    const rows = await this.store.talk(orgId, learner.id, them.learnerId, before, FRIEND_LIMITS.page + 1, this.#at());
    const messages = rows.slice(-FRIEND_LIMITS.page);
    const shown = (await this.#shown(orgId, [them.learnerId])).get(them.learnerId)!;
    return { with: this.#friend(shown, me, true, { last: messages.at(-1) ?? null, unread: 0 }), messages: messages.map((m) => toMessage(m, learner.id)), more: rows.length > messages.length };
  }

  async send(site: PracticeSite, learner: Learner, code: string, typed: string, clientKey: string): Promise<FriendMessage> {
    const { orgId } = site;
    if (!(await this.#chatOn(orgId))) throw closed();
    const [me, them] = [await this.#me(orgId, learner.id), await this.#mine(orgId, learner.id, code)];
    if (me.stopped) throw new PracticeError("chat_closed", "Our team has stopped your messages after a report");
    if (!me.agreed) throw new PracticeError("chat_agree", "Say that you are 18 or older first");
    if (!them.agreed || them.stopped) throw new PracticeError("chat_closed", "They have not opened messages yet");
    await this.#free(site, learner, them.learnerId);
    const body = messageText(typed);
    if (body === null) throw new PracticeError("invalid", `A message is 1 to ${FRIEND_LIMITS.message} characters`);
    const row = await this.store.send(orgId, { id: randomUUID(), from: learner.id, to: them.learnerId, body, clientKey }, this.#at());
    // Who wrote, never what: a locked phone shows it to whoever holds it.
    this.#tell(site, them, `${(await this.#battles.nameOf(orgId, learner.id)).name} sent you a message`, `battles/friends/${me.code}`, `chat:${me.code}`);
    return toMessage(row, learner.id);
  }

  async report(site: PracticeSite, learner: Learner, messageId: string, reason: FriendReportReason): Promise<void> {
    if (!(await this.store.report(site.orgId, randomUUID(), learner.id, messageId, reason, this.#at()))) throw new PracticeError("not_found", "There is no such message");
  }

  // --- the leaderboard ---------------------------------------------------------------------------------------------------------

  /** Everyone who finished a battle against another learner, by battle rating; or my friends and I among ourselves. */
  async board(site: PracticeSite, learner: Learner | null, of: "all" | "friends", page: number): Promise<BattleBoard> {
    const { orgId } = site;
    const ties = learner === null ? [] : await this.store.ties(orgId, learner.id);
    const blocked = learner === null ? new Set<string>() : (await this.store.blocks(orgId, learner.id)).mine;
    const only = of === "friends" && learner !== null ? [learner.id, ...ties.filter((t) => t.since !== null).map((t) => t.other)] : null;
    const { rows, total, mine } = await this.store.board(orgId, learner?.id ?? null, only, page - 1, PAGE);
    const all = [...rows, ...(mine === null ? [] : [mine])];
    const shown = await this.#shown(orgId, [...new Set(all.map((r) => r.learnerId))]);
    const row = (r: (typeof rows)[number]): BattleBoardRow => {
      const { person, name } = shown.get(r.learnerId)!;
      return { person, name, rating: r.rating, rank: r.rank, won: r.won, lost: r.lost, drawn: r.drawn, state: learner === null ? "none" : this.#stateOf(learner.id, r.learnerId, ties, blocked) };
    };
    return { rows: rows.map(row), total, page, pages: Math.max(1, Math.ceil(total / PAGE)), me: mine === null ? null : row(mine) };
  }

  // --- moderators ----------------------------------------------------------------------------------------------------------------

  async reports(orgId: OrgId, open: boolean): Promise<readonly FriendReport[]> {
    return (await this.store.reports(orgId, open)).map((r) => ({
      id: r.id,
      reason: r.reason,
      text: r.body,
      sentAt: r.sentAt,
      reportedAt: r.createdAt,
      against: r.againstId === null ? null : { id: r.againstId, name: r.againstName ?? "", stopped: r.stopped },
      reporter: r.reporterId === null ? null : { id: r.reporterId, name: r.reporterName ?? "" },
      decision: r.decision,
      decidedBy: r.decidedBy,
    }));
  }

  async decide(orgId: OrgId, id: string, decision: "fine" | "stopped", by: string): Promise<{ readonly againstId: string | null }> {
    const done = await this.store.decide(orgId, id, decision, by, this.#at());
    if (done === null) throw new PracticeError("not_found", "That report is not there, or somebody has decided it");
    return done;
  }

  async allow(orgId: OrgId, learnerId: string): Promise<void> {
    if (!(await this.store.allow(orgId, learnerId))) throw new PracticeError("not_found", "They are not stopped");
  }

  sweep = (): Promise<void> => this.store.sweep(this.#at());
}

const toMessage = (m: MessageRow, me: string): FriendMessage => ({ id: m.id, mine: m.fromId === me, text: m.body, at: m.at, read: m.readAt !== null });
const nobody = () => new PracticeError("not_found", "Nobody has this code");
const closed = () => new PracticeError("chat_closed", "Messages are not open on this site");
