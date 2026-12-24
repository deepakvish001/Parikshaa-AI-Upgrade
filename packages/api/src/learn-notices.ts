import { createHmac, timingSafeEqual } from "node:crypto";
import { firstLine, NOTICE_KINDS, isNoticeKind, REPORT_STATUS_WORDS, type LearnConfig, type LearnScreenId, type NoticeKind, type OrgId } from "@parikshaa/core";
import { LearnNoticeStore, type Learner, type News, type Notice, type NoticeFact, type OutboxItem, type PracticeSite } from "@parikshaa/store";
import { PermanentFailure, type ItemOutcome, type Mailer } from "./delivery.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { istDay, PracticeError } from "./practice.js";
import type { PushMessage } from "./push.js";

/**
 * Telling a learner that somebody answered (migration 0112). In Learn: the counts beside My reports and My posts, carried by
 * `GET /me`. Away from it: one message by e-mail and browser push, through the learner's mail queue, for what came in
 * the last few minutes. It says which report or page and the first line of the answer, read as they stand when it goes.
 *
 * A message counts as sent the moment it is tried, so a server that stops half way sends it once or not at all, never
 * twice; one the mail server refused for now is tried again.
 */

/** What takes a message out of the server: the reminder's own mailer and push (assemble.ts). */
export interface NoticeSenders {
  readonly mailer: Mailer | null;
  /** To every browser the learner allowed; how many got it. Null: this server sends none. */
  readonly push: ((learner: Learner, message: PushMessage) => Promise<number>) | null;
}

export interface NoticeChoice {
  readonly kind: NoticeKind;
  readonly on: boolean;
}

const LINES = 10;
/** A day's limit reached: what waits goes from this hour of the next day, in India. */
const NEXT_DAY_HOUR = 8;
const IST_MS = 330 * 60_000;
const DAY_MS = 86_400_000;

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const screenOn = (config: LearnConfig, id: LearnScreenId) => config.screens.some((s) => s.id === id && s.state === "on");
const plural = (n: number, one: string, many: string) => (n === 1 ? one : `${n} ${many}`);

/** Whether the site has the part of Learn a kind is about, and staff let it be told. */
function kindOn(config: LearnConfig, kind: NoticeKind): boolean {
  if (!config.notices[kind]) return false;
  switch (kind) {
    case "help":
      return screenOn(config, "reports");
    case "replies":
      return config.features.discussion;
    case "decisions":
      return config.features.discussion || config.peerSolutions === "on" || screenOn(config, "experiences") || screenOn(config, "posts");
    case "editorials":
      return screenOn(config, "contests");
  }
}

interface Line {
  readonly text: string;
  readonly quote: string | null;
  /** Under the site's address. */
  readonly to: string;
}

const OWN: Readonly<Record<"comment" | "experience" | "story" | "solution", string>> = { comment: "comment on @", experience: "interview write-up (@)", story: "placement story (@)", solution: "solution to @" };
const DECIDED: Readonly<Record<string, string>> = {
  hidden: "was hidden by our team",
  shown: "can be read by others again",
  published: "is published",
  rejected: "was not published",
  removed: "was taken down by our team",
};

/** Each report, discussion, post and contest once, in the order they first came. */
export function noticeLines(facts: readonly NoticeFact[], config: LearnConfig): readonly Line[] {
  const lines = new Map<string, () => Line>();
  for (const f of facts) {
    if (f.kind === "help") {
      const mine = facts.filter((x) => x.kind === "help" && x.reportId === f.reportId) as readonly Extract<NoticeFact, { kind: "help" }>[];
      const replies = mine.filter((x) => x.reply !== null);
      const status = mine.filter((x) => x.status !== null).at(-1)?.status ?? null;
      const about = f.title === null ? "your report" : `your report on ${f.title}`;
      const now = status === null ? null : REPORT_STATUS_WORDS[status];
      lines.set(`help:${f.reportId}`, () => ({
        text: replies.length === 0 ? `${about[0]!.toUpperCase()}${about.slice(1)} is now: ${now}` : `${plural(replies.length, "Our reply", "replies from us")} to ${about}${now === null ? "" : `, now: ${now}`}`,
        quote: replies.length === 0 ? null : firstLine(replies.at(-1)!.reply!),
        to: `reports/${f.reportId}`,
      }));
    } else if (f.kind === "replies") {
      const mine = facts.filter((x) => x.kind === "replies" && x.threadId === f.threadId) as readonly Extract<NoticeFact, { kind: "replies" }>[];
      const last = mine.at(-1)!;
      lines.set(`replies:${f.threadId}`, () => ({
        text: `${plural(mine.length, "A new reply", "new replies")} in a discussion on ${f.on.title}`,
        // A solution stays covered in Learn until the problem is solved or tried: so it does here.
        quote: last.spoiler ? null : firstLine(last.body),
        to: f.on.kind === "problem" ? `problems/${encodeURIComponent(f.on.slug)}?tab=discussion&post=${encodeURIComponent(last.postId)}` : `lessons/${encodeURIComponent(f.on.slug)}?post=${encodeURIComponent(last.postId)}`,
      }));
    } else if (f.kind === "decisions") {
      const said = DECIDED[f.outcome];
      if (said === undefined) continue;
      const why = f.reason === null ? null : firstLine(f.reason);
      lines.set(`decisions:${f.about}:${f.refId}`, () => ({ text: `Your ${OWN[f.about].replace("@", () => f.title)} ${said}${why === null ? "" : `: ${why}`}`, quote: null, to: screenOn(config, "posts") ? "posts" : "aaj" }));
    } else {
      lines.set(`editorials:${f.contest}:${f.slug}`, () => ({
        text: `The problems and editorials of ${f.title} are out`,
        quote: null,
        to: f.contest === "proctored" ? `contest/${encodeURIComponent(f.slug)}/practice` : `contest/practice/${encodeURIComponent(f.slug)}`,
      }));
    }
  }
  return [...lines.values()].map((line) => line());
}

export class LearnNotices implements LaneService {
  readonly name = "notices";
  readonly base: LaneBase;
  readonly store: LearnNoticeStore;
  #senders: NoticeSenders = { mailer: null, push: null };

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnNoticeStore(base.sql);
    base.practice.useNews((orgId, learnerId) => this.news(orgId, learnerId));
  }

  useSenders(senders: NoticeSenders): void {
    this.#senders = senders;
  }

  // --- in Learn --------------------------------------------------------------------------------------------------------

  /** What is new, for the counts in the side bar; a part of Learn that is off counts nothing and is not read. */
  async news(orgId: OrgId, learnerId: string): Promise<News> {
    const config = await this.base.settings(orgId);
    const want = { reports: screenOn(config, "reports"), posts: config.features.discussion && screenOn(config, "posts") };
    if (!want.reports && !want.posts) return { reports: 0, posts: 0 };
    // While a contest runs, its problems' discussions are shut: a reply there is counted once it can be read.
    const shut = want.posts ? [...(await this.base.practice.lockedProblems(orgId))] : [];
    return this.store.news(orgId, learnerId, want, shut);
  }

  async threadSeen(learner: Learner, threadId: string, upTo: string): Promise<void> {
    if (!(await this.store.threadSeen(learner.orgId, learner.id, threadId, upTo))) throw new PracticeError("not_found", "No such discussion of yours");
  }

  // --- a learner's choices -----------------------------------------------------------------------------------------------

  /** The kinds this site tells of, each as the learner has it. */
  async choices(orgId: OrgId, learnerId: string): Promise<readonly NoticeChoice[]> {
    const [config, mine] = await Promise.all([this.base.settings(orgId), this.store.choices(orgId, learnerId)]);
    return NOTICE_KINDS.filter((kind) => kindOn(config, kind)).map((kind) => ({ kind, on: mine[kind] }));
  }

  async choose(learner: Learner, choice: NoticeChoice): Promise<readonly NoticeChoice[]> {
    const offered = (await this.choices(learner.orgId, learner.id)).find((c) => c.kind === choice.kind);
    if (offered === undefined) throw new PracticeError("not_found", "This site does not send that");
    await this.store.choose(learner.orgId, learner.id, { [offered.kind]: choice.on });
    return this.choices(learner.orgId, learner.id);
  }

  /** What a message's "stop these" link holds: the learner and the kinds it was about; only this server can make it. */
  offToken(orgId: OrgId, learnerId: string, kinds: readonly NoticeKind[]): string {
    const what = `${learnerId}.${NOTICE_KINDS.filter((k) => kinds.includes(k)).join("-")}`;
    return `${what}.${createHmac("sha256", this.base.secret).update(`notices-off:${orgId}:${what}`).digest("base64url").slice(0, 32)}`;
  }

  /** Turns off the kinds a message's link names, without signing in. False: the token is another mail's (the daily reminder's). */
  async off(orgId: OrgId, token: string): Promise<boolean> {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const kinds = parts[1]!.split("-").filter(isNoticeKind);
    const [given, expected] = [Buffer.from(token), Buffer.from(this.offToken(orgId, parts[0]!, kinds))];
    if (kinds.length === 0 || given.length !== expected.length || !timingSafeEqual(given, expected)) throw new PracticeError("invalid", "That link is not valid");
    await this.store.choose(orgId, parts[0]!, Object.fromEntries(kinds.map((k) => [k, false])));
    return true;
  }

  // --- the message -------------------------------------------------------------------------------------------------------

  /** The outbox's handler: everything that waits for this learner, in one message. */
  readonly deliver = async (item: OutboxItem): Promise<ItemOutcome> => {
    const orgId = item.orgId as OrgId;
    const now = this.base.now();
    const learner = await this.base.practice.learnerById(orgId, String(item.subject["learnerId"] ?? ""));
    if (learner === null) return { skip: "The account is gone" };
    const [site, config, mine] = await Promise.all([this.base.practice.siteFor(orgId), this.base.settings(orgId), this.store.choices(orgId, learner.id)]);
    if (site === null) return { skip: "The site is gone" };
    const day = istDay(now);
    const taken = await this.store.take(orgId, learner.id, item.id, { now: new Date(now), day, perDay: config.notices.perDay });
    if (taken === "full") return { later: new Date(Date.parse(`${day}T00:00:00Z`) - IST_MS + DAY_MS + NEXT_DAY_HOUR * 3_600_000) };
    const nothing = async (why: string): Promise<ItemOutcome> => {
      await this.store.drop(orgId, item.id);
      return { skip: why };
    };
    const wanted = taken.filter((n: Notice) => mine[n.kind] && kindOn(config, n.kind));
    if (wanted.length === 0) return nothing(taken.length === 0 ? "Nothing new" : "Turned off");
    const facts = await this.#open(site, learner, await this.store.facts(orgId, learner.id, wanted));
    const lines = noticeLines(facts, config);
    if (lines.length === 0) return nothing("Read already, or gone");
    const { mailer, push } = this.#senders;
    // Never to an address nobody has confirmed: it may be somebody else's.
    const post = mailer !== null && learner.emailVerified ? mailer : null;
    if (post === null && push === null) return nothing(mailer === null ? "Email is not configured" : "The address is not confirmed");

    const at = new Date(now);
    const kinds = NOTICE_KINDS.filter((k) => facts.some((f) => f.kind === k));
    const base = `/practice/${site.slug}`;
    const subject = lines.length === 1 ? lines[0]!.text : `${lines.length} things are new for you on ${site.title}`;
    let pushed = 0;
    if (push !== null && (await this.store.begin(orgId, item.id, "pushed_at", at))) {
      try {
        pushed = await push(learner, {
          title: lines.length === 1 ? site.title : subject,
          body: lines.length === 1 ? [lines[0]!.text, ...(lines[0]!.quote === null ? [] : [lines[0]!.quote])].join("\n") : lines.slice(0, 3).map((l) => l.text).join("\n"),
          url: `${base}/${lines.length === 1 ? lines[0]!.to : kinds.length === 1 && kinds[0] === "help" ? "reports" : screenOn(config, "posts") && !kinds.includes("help") && !kinds.includes("editorials") ? "posts" : "aaj"}`,
          tag: `notices:${site.slug}`,
        });
      } catch (error) {
        // With an e-mail to come, a push service that is down costs nothing; alone, it is worth another try.
        if (post === null) {
          await this.store.undo(orgId, item.id, "pushed_at");
          throw error;
        }
        this.base.warn(`Learn notices: a push failed (${error instanceof Error ? error.name : typeof error})`);
      }
    }
    if (post === null) {
      if (pushed > 0) return "sent";
      await this.store.undo(orgId, item.id, "pushed_at");
      return nothing("No browser to notify");
    }
    if (!(await this.store.begin(orgId, item.id, "emailed_at", at))) return "sent";
    const off = `${this.#url}${base}/reminders?off=${encodeURIComponent(this.offToken(orgId, learner.id, kinds))}`;
    const hello = learner.name.trim() === "" ? "Hello," : `Hello ${learner.name},`;
    const shown = lines.slice(0, LINES);
    const more = lines.length > LINES ? `and ${lines.length - LINES} more in Learn` : null;
    try {
      await post.send({
        to: learner.email,
        subject,
        text: [hello, "", ...shown.flatMap((l) => [l.text, ...(l.quote === null ? [] : [`  "${l.quote}"`]), `  ${this.#url}${base}/${l.to}`, ""]), ...(more === null ? [] : [more, ""]), `Stop these emails: ${off}`].join("\n"),
        html: [
          `<p>${escape(hello)}</p>`,
          `<ul>${shown.map((l) => `<li><a href="${escape(`${this.#url}${base}/${l.to}`)}">${escape(l.text)}</a>${l.quote === null ? "" : `<br>&ldquo;${escape(l.quote)}&rdquo;`}</li>`).join("")}</ul>`,
          ...(more === null ? [] : [`<p>${escape(more)}</p>`]),
          `<p style="font-size:small"><a href="${escape(off)}">Stop these emails</a></p>`,
        ].join(""),
      });
    } catch (error) {
      if (!(error instanceof PermanentFailure)) await this.store.undo(orgId, item.id, "emailed_at");
      throw error;
    }
    return "sent";
  };

  /** Without the discussions this learner cannot open now: of a problem in a running contest, or a lesson they have not got. */
  async #open(site: PracticeSite, learner: Learner, facts: readonly NoticeFact[]): Promise<readonly NoticeFact[]> {
    const shut = new Set<string>();
    for (const { kind, id } of facts.flatMap((f) => (f.kind === "replies" ? [f.on] : []))) {
      const key = `${kind}:${id}`;
      if (!shut.has(key) && (kind === "problem" ? await this.base.practice.contestLocked(site.orgId, id) : await this.base.prep.lessonLocked(site, learner, id))) shut.add(key);
    }
    return facts.filter((f) => f.kind !== "replies" || !shut.has(`${f.on.kind}:${f.on.id}`));
  }

  get #url(): string {
    return this.base.publicUrl.replace(/\/$/, "");
  }

  readonly sweep = async (): Promise<void> => {
    for (const orgId of await this.base.identity.organisationIds()) await this.store.sweep(orgId as OrgId, new Date(this.base.now()));
  };
}
