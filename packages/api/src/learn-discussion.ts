import { randomBytes } from "node:crypto";
import {
  cleanPost,
  hasCodeBlock,
  POST_LIMITS,
  postProblem,
  threadNumbers,
  type CannotPost,
  type DiscussionPage,
  type ModeratedPost,
  type ModerationPage,
  type ModerationView,
  type OrgId,
  type Post,
  type PostSort,
  type PostTarget,
  type ReportReason,
  type SocialSettings,
  type Thread,
} from "@parikshaa/core";
import type { Learner, LearnDiscussionStore, PracticeSite, StoredPost, TalkTarget } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import { SocialError } from "./learn-social-error.js";
import { EDITORIAL_AFTER_FAILURES } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * Discussion on a code problem or a lesson (TP2-PLAN §9): threads and one level of replies, for signed-in learners.
 *
 * What this file keeps true: nobody is named unless they chose it for that post and their profile is still public; a
 * solution marked as a spoiler leaves the server only for one who has solved the problem or tried it three times; and
 * nothing is read or written about a problem while a contest with it runs.
 */

type Cursor = StoredPost["cursor"];
const cursorOf = (c: Pick<Cursor, "at" | "id"> & { readonly likes?: number }): string => Buffer.from(JSON.stringify([c.at, c.id, c.likes ?? 0])).toString("base64url");
/** `YYYY-MM-DD HH:MM:SS` of the calendar: not 31 February, which a date reader would take for March. */
const isMoment = (text: string): boolean => {
  const ms = Date.parse(`${text.replace(" ", "T")}Z`);
  return ms > 0 && new Date(ms).toISOString().slice(0, 19) === text.replace(" ", "T");
};
function readCursor(text: string | undefined): Cursor | null {
  if (text === undefined) return null;
  try {
    const [at, id, likes] = JSON.parse(Buffer.from(text, "base64url").toString("utf8")) as unknown[];
    // Only what the database can compare with: a day and a time that exist, an id's letters, a count that fits.
    if (typeof at === "string" && /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d(\.\d{1,6})?$/.test(at) && isMoment(at.slice(0, 19)) && typeof id === "string" && /^[\w-]{1,64}$/.test(id) && Number.isInteger(likes) && (likes as number) >= 0 && (likes as number) <= 2_147_483_647) {
      return { at, id, likes: likes as number };
    }
  } catch {
    // Said below.
  }
  throw new SocialError("invalid", "That page is not there. Start again from the first.");
}
const day = (at: string) => new Date(at).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
const mutedError = (m: { readonly until: string; readonly reason: string }) => new SocialError("muted", `You cannot post until ${day(m.until)}: ${m.reason}`);
const newId = () => randomBytes(9).toString("base64url");

export interface PostInput {
  readonly body: string;
  readonly spoiler: boolean;
  readonly parentId: string | null;
  readonly clientKey: string;
  readonly asProfile: boolean;
}

export class LearnDiscussion {
  readonly #base: LaneBase;
  readonly #store: LearnDiscussionStore;
  readonly #settings: (orgId: OrgId) => Promise<SocialSettings>;
  readonly #reads: RateLimiter;
  readonly #writes: RateLimiter;
  readonly #taps: RateLimiter;

  constructor(base: LaneBase, store: LearnDiscussionStore, settings: (orgId: OrgId) => Promise<SocialSettings>) {
    this.#base = base;
    this.#store = store;
    this.#settings = settings;
    this.#reads = new RateLimiter({ perSecond: 2, burst: 120 }, base.now);
    this.#writes = new RateLimiter({ perSecond: 0.05, burst: 5 }, base.now);
    this.#taps = new RateLimiter({ perSecond: 0.5, burst: 30 }, base.now);
  }

  #limit(limiter: RateLimiter, learner: Learner): void {
    if (!limiter.take(learner.id).ok) throw new SocialError("too_many", "Slow down a little and try again in a moment.");
  }

  // --- where it is open ----------------------------------------------------------------------------------------------

  /** Refuses while a contest that includes the problem runs, and on a lesson this learner has not got. */
  async #open(site: PracticeSite, learner: Learner, target: Pick<TalkTarget, "kind" | "id">): Promise<void> {
    if (target.kind === "problem") await this.#noContest(site.orgId, target.id);
    else if (await this.#base.prep.lessonLocked(site, learner, target.id)) throw new SocialError("plus_required", "This lesson comes with Plus.");
  }

  async #noContest(orgId: OrgId, problemId: string): Promise<void> {
    if (await this.#base.practice.contestLocked(orgId, problemId)) throw new SocialError("contest_running", "Discussion opens again when the contest ends.");
  }

  async #target(site: PracticeSite, learner: Learner, kind: PostTarget, slug: string): Promise<TalkTarget> {
    const target = await this.#store.target(site.orgId, kind, slug);
    if (target === null) throw new SocialError("not_found", kind === "problem" ? "No such problem" : "No such lesson");
    await this.#open(site, learner, target);
    return target;
  }

  /** A post, and where it is, once that is open to the learner. */
  async #postAt(site: PracticeSite, learner: Learner, id: string): Promise<{ readonly post: StoredPost; readonly target: TalkTarget }> {
    const post = await this.#store.post(site.orgId, id, learner.id);
    const target = post === null ? null : await this.#store.targetOf(site.orgId, post);
    if (post === null || target === null || !target.published) throw new SocialError("not_found", "No such post");
    await this.#open(site, learner, target);
    return { post, target };
  }

  async #mayWrite(site: PracticeSite, learner: Learner): Promise<void> {
    if ((await this.#settings(site.orgId)).readOnly) throw new SocialError("read_only", "New posts are closed for now.");
    if (!learner.emailVerified) throw new SocialError("email_not_verified", "Confirm your email address to post: open the link we sent you.");
  }

  async #usernames(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, string>> {
    return learnerIds.length === 0 ? new Map() : this.#store.usernames(orgId, learnerIds, (await this.#base.settings(orgId)).features.publicProfile);
  }

  // --- what a reader sees ----------------------------------------------------------------------------------------------

  /** The posts of some threads as `me` may read them. `solutions`: whether spoilers are open to them here. */
  async #views(orgId: OrgId, me: string, posts: readonly StoredPost[], authors: ReadonlyMap<string, readonly string[]>, target: Pick<TalkTarget, "kind" | "id">, team: string): Promise<ReadonlyMap<string, Post>> {
    const named = posts.flatMap((p) => (p.asProfile && p.learnerId !== null ? [p.learnerId] : []));
    const [people, solutions] = await Promise.all([
      this.#usernames(orgId, named),
      target.kind === "lesson" || !posts.some((p) => p.spoiler) ? true : this.#store.tries(orgId, me, target.id).then((t) => t.solved || t.failed >= EDITORIAL_AFTER_FAILURES),
    ]);
    const numbers = new Map([...authors].map(([thread, ids]) => [thread, threadNumbers(ids)]));
    return new Map(
      posts.map((p) => {
        const mine = p.learnerId === me;
        const shown = p.state === "up" || (mine && p.state !== "deleted");
        const locked = shown && p.spoiler && !solutions && !mine;
        const username = p.asProfile && p.learnerId !== null ? (people.get(p.learnerId) ?? null) : null;
        // A post made under a name has no number, even once the profile is private: it was read as theirs before.
        const number = p.learnerId === null || p.asProfile ? undefined : numbers.get(p.parentId ?? p.id)?.get(p.learnerId);
        const post: Post = {
          id: p.id,
          author: !shown ? { name: "Learner", username: null, team: false } : p.learnerId === null ? { name: `${team} team`, username: null, team: true } : { name: username ?? (number === undefined ? "Learner" : `Learner ${number}`), username, team: false },
          mine,
          body: shown && !locked ? p.body : null,
          state: shown ? p.state : p.state === "deleted" ? "deleted" : "gone",
          hiddenReason: mine && p.state === "hidden" ? p.hiddenReason : null,
          spoiler: shown && p.spoiler,
          locked,
          likes: shown ? p.likes : 0,
          liked: shown && p.liked,
          createdAt: p.createdAt,
          editedAt: shown ? p.editedAt : null,
          canEdit: mine && p.state === "up" && !p.reported,
        };
        return [p.id, post];
      }),
    );
  }

  async list(site: PracticeSite, learner: Learner, kind: PostTarget, slug: string, options: { readonly sort: PostSort; readonly cursor?: string | undefined }): Promise<DiscussionPage> {
    this.#limit(this.#reads, learner);
    const after = readCursor(options.cursor);
    const target = await this.#target(site, learner, kind, slug);
    const [settings, usernames, mute, page] = await Promise.all([
      this.#settings(site.orgId),
      this.#usernames(site.orgId, [learner.id]),
      this.#store.mute(site.orgId, learner.id, new Date(this.#base.now())),
      this.#store.threads(site.orgId, target, learner.id, { sort: options.sort, after, limit: POST_LIMITS.threads, preview: POST_LIMITS.preview }),
    ]);
    const views = await this.#views(site.orgId, learner.id, [...page.threads, ...page.replies], page.authors, target, site.title);
    const cannotPost: CannotPost | null = settings.readOnly ? { why: "read_only" } : !learner.emailVerified ? { why: "email_not_verified" } : mute === null ? null : { why: "muted", ...mute };
    const last = page.threads.at(-1);
    return {
      houseRules: settings.houseRules,
      username: usernames.get(learner.id) ?? null,
      cannotPost,
      total: page.total,
      threads: page.threads.map((t) => {
        const replies = page.replies.filter((r) => r.parentId === t.id).map((r) => views.get(r.id)!);
        return { ...views.get(t.id)!, replies, moreReplies: Math.max(0, (page.replyCounts.get(t.id) ?? 0) - replies.length), news: page.news.has(t.id) };
      }),
      next: page.more && last !== undefined ? cursorOf(last.cursor) : null,
    };
  }

  /** The thread a post is in, with every reply, and the page it is on. */
  async thread(site: PracticeSite, learner: Learner, id: string): Promise<{ readonly kind: PostTarget; readonly slug: string; readonly title: string; readonly thread: Thread }> {
    this.#limit(this.#reads, learner);
    const { target } = await this.#postAt(site, learner, id);
    const found = await this.#store.thread(site.orgId, id, learner.id);
    if (found === null) throw new SocialError("not_found", "No such post");
    const views = await this.#views(site.orgId, learner.id, [found.thread, ...found.replies], new Map([[found.thread.id, found.authors]]), target, site.title);
    return { kind: target.kind, slug: target.slug, title: target.title, thread: { ...views.get(found.thread.id)!, replies: found.replies.map((r) => views.get(r.id)!), moreReplies: 0, news: found.news } };
  }

  async #one(site: PracticeSite, learner: Learner, id: string): Promise<Post> {
    const { thread } = await this.thread(site, learner, id);
    const post = thread.id === id ? thread : thread.replies.find((r) => r.id === id);
    if (post === undefined) throw new SocialError("not_found", "No such post");
    const { replies: _, moreReplies: __, news: ___, ...rest } = post as Thread;
    return rest;
  }

  // --- what a learner writes ---------------------------------------------------------------------------------------------

  /** An account of its first day posts less, and no links. */
  #isNew(learner: Learner): boolean {
    return this.#base.now() - Date.parse(learner.createdAt) < 86_400_000;
  }

  #body(learner: Learner, body: string): string {
    const text = cleanPost(body);
    const wrong = postProblem(text, { links: !this.#isNew(learner) });
    if (wrong !== null) throw new SocialError(wrong.code, wrong.message);
    return text;
  }

  async post(site: PracticeSite, learner: Learner, kind: PostTarget, slug: string, input: PostInput): Promise<Post> {
    const target = await this.#target(site, learner, kind, slug);
    await this.#mayWrite(site, learner);
    const body = this.#body(learner, input.body);
    this.#limit(this.#writes, learner);
    // Named only while there is a public profile to name: a wish made without one is not kept for a later one.
    const asProfile = input.asProfile && (await this.#usernames(site.orgId, [learner.id])).has(learner.id);
    const added = await this.#store.add(site.orgId, learner.id, { ...input, asProfile, id: newId(), target, body }, { now: new Date(this.#base.now()), aDay: this.#isNew(learner) ? POST_LIMITS.aDayNew : POST_LIMITS.aDay, replies: POST_LIMITS.replies });
    switch (added.kind) {
      case "posted":
        return this.#one(site, learner, added.id);
      case "muted":
        throw mutedError(added);
      case "too_many":
        throw new SocialError("too_many", `You can post ${added.max} times a day. Come back tomorrow.`);
      case "same_again":
        throw new SocialError("same_again", "You just posted that.");
      case "thread_full":
        throw new SocialError("thread_full", "This thread is full. Start a new one.");
      default:
        throw new SocialError("thread_closed", "That thread is not open any more.");
    }
  }

  async edit(site: PracticeSite, learner: Learner, id: string, input: { readonly body: string; readonly spoiler: boolean; readonly unname?: boolean }): Promise<Post> {
    const { post } = await this.#postAt(site, learner, id);
    if (post.learnerId !== learner.id) throw new SocialError("not_found", "No such post");
    await this.#mayWrite(site, learner);
    const body = this.#body(learner, input.body);
    this.#limit(this.#taps, learner);
    const done = await this.#store.edit(site.orgId, learner.id, id, { body, spoiler: input.spoiler, unname: input.unname === true }, new Date(this.#base.now()));
    if (done === "not_found") throw new SocialError("not_found", "No such post");
    if (done === "reported") throw new SocialError("reported", "Someone reported this post, so it cannot be changed. You can delete it.");
    if (done !== "edited") throw mutedError(done);
    return this.#one(site, learner, id);
  }

  /** Always theirs to take back, whatever is closed. */
  async remove(orgId: OrgId, learner: Learner, id: string): Promise<void> {
    if (!(await this.#store.remove(orgId, learner.id, id))) throw new SocialError("not_found", "No such post");
  }

  async like(site: PracticeSite, learner: Learner, id: string, on: boolean): Promise<{ readonly likes: number; readonly liked: boolean }> {
    this.#limit(this.#taps, learner);
    await this.#postAt(site, learner, id);
    const done = await this.#store.like(site.orgId, learner.id, id, on);
    if (done === "not_found") throw new SocialError("not_found", "No such post");
    if (done === "own") throw new SocialError("own", "This post is yours.");
    return { likes: done.likes, liked: on };
  }

  async report(site: PracticeSite, learner: Learner, id: string, reason: ReportReason, note: string): Promise<void> {
    this.#limit(this.#taps, learner);
    await this.#postAt(site, learner, id);
    const done = await this.#store.report(site.orgId, learner.id, id, reason, cleanPost(note).slice(0, 300), { now: new Date(this.#base.now()), aDay: POST_LIMITS.reportsADay, hold: POST_LIMITS.hold });
    if (done === "not_found") throw new SocialError("not_found", "No such post");
    if (done === "own") throw new SocialError("own", "This post is yours: you can delete it.");
    if (done === "team") throw new SocialError("own", "This post is from the site's team.");
    if (done === "too_many") throw new SocialError("too_many", `You can report ${POST_LIMITS.reportsADay} posts a day.`);
  }

  /** A learner's own posts for their pages (lane D), newest first. */
  async postsOf(orgId: OrgId, learnerId: string, cursor?: string) {
    const rows = await this.#store.postsOf(orgId, learnerId, readCursor(cursor), 21);
    const page = rows.slice(0, 20);
    const last = page.at(-1);
    return {
      posts: page.map((p) => ({ id: p.id, kind: p.on.kind, slug: p.on.slug, title: p.on.title, isReply: p.parentId !== null, body: p.body, state: p.state, hiddenReason: p.hiddenReason, likes: p.likes, replies: p.replies, createdAt: p.createdAt, editedAt: p.editedAt })),
      next: rows.length > 20 && last !== undefined ? cursorOf(last.cursor) : null,
    };
  }

  // --- the older site's flat list ------------------------------------------------------------------------------------------

  /** Every post of a problem in one list, oldest first, as the older pages draw it: a solution only says where to read it. */
  async flat(site: PracticeSite, learner: Learner, slug: string) {
    this.#limit(this.#reads, learner);
    const target = await this.#target(site, learner, "problem", slug);
    const page = await this.#store.threads(site.orgId, target, learner.id, { sort: "new", after: null, limit: 100, preview: POST_LIMITS.replies });
    const posts = [...page.threads, ...page.replies];
    const [views, settings] = await Promise.all([this.#views(site.orgId, learner.id, posts, page.authors, target, site.title), this.#base.settings(site.orgId)]);
    const open = settings.features.publicProfile;
    return [...views.values()].filter((v) => v.state === "up").sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((v) => this.#old(v, open));
  }

  /** `open`: the site has profiles' pages, so a name is a link to one. */
  #old(v: Post, open: boolean) {
    return { id: v.id, authorName: v.author.name, title: null, username: open ? v.author.username : null, fromStaff: v.author.team, body: v.spoiler ? "This post has a solution. Open the new site to read it." : (v.body ?? ""), createdAt: v.createdAt };
  }

  async postFlat(site: PracticeSite, learner: Learner, slug: string, body: string) {
    return this.#old(await this.post(site, learner, "problem", slug, { body, spoiler: hasCodeBlock(body), parentId: null, clientKey: newId(), asProfile: false }), false);
  }

  // --- moderation ------------------------------------------------------------------------------------------------------------

  summary(orgId: OrgId) {
    return this.#store.summary(orgId);
  }

  async queue(orgId: OrgId, view: ModerationView, options: { readonly q?: string | undefined; readonly cursor?: string | undefined }): Promise<ModerationPage> {
    const q = options.q?.trim() ?? "";
    const after = view === "all" ? readCursor(options.cursor) : null;
    const { posts, next } = await this.#store.queue(orgId, view, { ...(q === "" ? {} : { q }), after, limit: view === "all" ? 50 : 100 });
    return { posts, next: next === null ? null : cursorOf(next) };
  }

  /** A post with its thread, and its author's mutes in force. */
  async about(orgId: OrgId, id: string) {
    const thread = await this.#store.moderatedThread(orgId, id);
    const post = thread.find((p) => p.id === id);
    if (post === undefined) throw new SocialError("not_found", "No such post");
    return { post, thread, mutes: post.author.learnerId === null ? [] : await this.mutes(orgId, post.author.learnerId) };
  }

  async decide(orgId: OrgId, id: string, by: string, decision: Parameters<LearnDiscussionStore["decide"]>[3]): Promise<ModeratedPost> {
    if (!(await this.#store.decide(orgId, id, by, decision, new Date(this.#base.now())))) throw new SocialError("not_found", "No such post");
    return (await this.about(orgId, id)).post;
  }

  async reply(orgId: OrgId, staff: { readonly id: string; readonly name: string }, to: string, input: { readonly body: string; readonly spoiler: boolean }): Promise<string> {
    const { post } = await this.about(orgId, to);
    if (post.kind === "problem") {
      const stored = await this.#store.post(orgId, to, "");
      await this.#noContest(orgId, stored!.problemId!);
    }
    const body = cleanPost(input.body);
    if (body.length < POST_LIMITS.min || body.length > POST_LIMITS.max) throw new SocialError("invalid", `A reply is ${POST_LIMITS.min} to ${POST_LIMITS.max} characters.`);
    const id = await this.#store.addAsStaff(orgId, { id: newId(), to, staffUserId: staff.id, name: staff.name, body, spoiler: input.spoiler }, new Date(this.#base.now()));
    if (id === null) throw new SocialError("thread_closed", "That thread is not open: show it again before you reply.");
    return id;
  }

  mutes(orgId: OrgId, learnerId?: string) {
    return this.#store.mutes(orgId, new Date(this.#base.now()), learnerId);
  }

  async mute(orgId: OrgId, by: string, input: { readonly learnerId: string; readonly days: number; readonly reason: string }): Promise<string> {
    const from = new Date(this.#base.now());
    const id = newId();
    if (!(await this.#store.addMute(orgId, { id, learnerId: input.learnerId, reason: input.reason, from, until: new Date(from.getTime() + input.days * 86_400_000), by }))) throw new SocialError("not_found", "No such learner");
    return id;
  }

  async lift(orgId: OrgId, id: string, by: string): Promise<string> {
    const learnerId = await this.#store.liftMute(orgId, id, by);
    if (learnerId === null) throw new SocialError("not_found", "That mute is over");
    return learnerId;
  }
}
