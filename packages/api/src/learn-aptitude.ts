import {
  candidateQuestion,
  isTopicSet,
  markPaper,
  readToolSettings,
  RESERVED_TOPICS,
  SET_GRACE_MS,
  shufflePaper,
  TOOLS_LIMITS,
  topicTextProblems,
  type Answers,
  type AptitudeHub,
  type CandidateQuestion,
  type OrgId,
  type PaperItem,
  type Question,
  type SetCard,
  type SetIntro,
  type SetKind,
  type SetStanding,
  type TextLanguage,
  type ToolSettings,
  type TopicCard,
  type TopicPage,
} from "@parikshaa/core";
import {
  LearnAptitudeStore,
  LearnContestsStore,
  learnScoped,
  practiceLearner,
  practiceStaff,
  PracticeStore,
  ToolsChanged,
  type AttemptRow,
  type Learner,
  type MediaUse,
  type PracticeProblem,
  type PracticeSite,
  type QuestionPick,
  type SetDraft,
  type SetRow,
  type StandingRow,
  type TopicDraft,
  type TopicRow,
} from "@parikshaa/store";
import { localizeProblem, NO_EMBEDS, questionFigures, questionTexts, servedMarkdown, servedQuestion, type MediaAccess, type MediaView } from "./content-view.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { PracticeError } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import { refusalOf, type Actor, type Permission, type Refusal } from "./staff-auth.js";

/**
 * Aptitude sets and mocks, module and topic quizzes (TP7). Lane G's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-aptitude-routes.ts, its rows in store learn-aptitude-store.ts (migration 0108).
 *
 * The clock is this server's: an attempt has an end from the moment it starts, an answer after it (and a few seconds'
 * grace for one on its way) is not kept, and the first read after it hands the attempt in as it stood. A question's key
 * and its solution leave the server only with a finished attempt, and never while a contest with the question runs;
 * nor, while it runs, does whether the learner had it right, in the result, the best score or the list of attempts.
 */

/** A staff step this account may not take on something already shown to learners (or about to be). */
export class ToolsRefused extends Error {
  constructor(readonly refusal: Refusal) {
    super(refusal.message);
    this.name = "ToolsRefused";
  }
}

export interface AttemptQuestion {
  readonly title: string;
  readonly question: CandidateQuestion;
  readonly media: readonly MediaView[];
  readonly marks: number;
  readonly negative: number;
  readonly textLanguage: TextLanguage;
  readonly textLanguages: readonly TextLanguage[];
}
export interface QuestionResult {
  /** `held`: answered, and how it went waits for a contest with the question that runs now. */
  readonly outcome: "right" | "partly" | "wrong" | "skipped" | "void" | "held";
  readonly awarded: number | null;
  /** The right answer, as an answer is written; null while a contest with the question runs. */
  readonly key: string | null;
  /** Markdown; null: none, or not while a contest with it runs. */
  readonly solution: string | null;
  readonly closed: boolean;
}
export interface AttemptView {
  readonly id: string;
  readonly set: SetCard & { readonly passPercent: number | null };
  readonly state: "open" | "done";
  readonly startedAt: string;
  readonly endsAt: string | null;
  /** The server's clock now: the page counts down from it, not from the device's. */
  readonly now: string;
  readonly submittedAt: string | null;
  readonly answers: Answers;
  readonly flags: readonly number[];
  /** By place in the paper; null: the question was taken off the site. */
  readonly questions: readonly (AttemptQuestion | null)[];
  readonly result: {
    /** A contest with one of the questions runs now: the score and the counts would tell its answer, so they are null. */
    readonly held: boolean;
    readonly score: number | null;
    readonly maxScore: number;
    readonly percent: number | null;
    readonly passed: boolean | null;
    readonly right: number | null;
    readonly wrong: number | null;
    readonly skipped: number;
    readonly seconds: number;
    readonly items: readonly QuestionResult[];
  } | null;
}

export interface SetDetail {
  readonly set: SetRow;
  readonly items: readonly (PaperItem & { readonly question: QuestionPick | null })[];
}

/** The content kit's core CS sections (docs/content/schema/mcq.schema.json): a question's first tag. */
const CS_SECTIONS = ["cs-dbms", "cs-os", "cs-cn", "cs-oop", "sql-concept", "dsa-concept"];
const checkable = (kind: string) => kind === "mcq" || kind === "numeric";
/** A finished paper shows its pictures, its solutions' among them; a running one the statement's only. Never open addresses: the question may be one learners have not seen. */
const paperMedia = (done: boolean) => (use: MediaUse): MediaAccess => (use.hidden !== null || use.tier !== "public" || use.lockedWith === "lesson" || (use.lockedWith === "editorial" && !done) ? null : "signed");
const standingOf = (row: StandingRow | undefined): SetStanding => (row === undefined ? { open: false, taken: 0, best: null } : { open: row.open, taken: row.taken, best: row.best });
const keyOf = (q: Question): string => (q.kind === "mcq" ? (q.correctIndices !== undefined && q.correctIndices.length > 0 ? q.correctIndices : [q.correctIndex]).join(",") : q.kind === "numeric" ? String(q.expected) : "");

export class LearnAptitude implements LaneService {
  readonly name = "aptitude";
  readonly base: LaneBase;
  readonly store: LearnAptitudeStore;
  readonly #problems: PracticeStore;
  readonly #contests: LearnContestsStore;
  readonly #starts = new RateLimiter({ perSecond: 0.05, burst: 10 });
  /** Answers are kept as they are chosen: a fast reader changes one a second at most. */
  readonly #saves = new RateLimiter({ perSecond: 2, burst: 40 });

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnAptitudeStore(base.sql);
    this.#problems = new PracticeStore(base.sql);
    this.#contests = new LearnContestsStore(base.sql);
  }

  #limit(limiter: RateLimiter, key: string): void {
    const taken = limiter.take(key);
    if (!taken.ok) throw new PracticeError("busy", `Too many at once: try again in ${taken.retryAfterSeconds}s`);
  }

  /* ---- what a learner reads ---- */

  async settings(orgId: OrgId): Promise<ToolSettings> {
    return readToolSettings((await this.store.settings(orgId))?.config);
  }

  #card(set: SetRow, lang: TextLanguage | undefined, standing: SetStanding | null): SetCard {
    const text = lang === undefined ? undefined : set.translations[lang];
    return { id: set.id, kind: set.kind, number: set.number, title: text?.title ?? set.title, questions: set.questions, minutes: set.minutes, standing };
  }

  #topicCard(topic: TopicRow, sets: readonly SetRow[], lang: TextLanguage | undefined, standings: ReadonlyMap<string, StandingRow> | null): TopicCard {
    const text = topic.texts.find((t) => t.lang === lang) ?? topic.texts.find((t) => t.lang === topic.textLanguage) ?? topic.texts[0];
    const own = sets.filter((s) => s.topicId === topic.id && s.questions > 0).map((s) => this.#card(s, lang, standings === null ? null : standingOf(standings.get(s.id))));
    const practice = own.filter((s) => s.kind === "set");
    return {
      slug: topic.slug,
      section: topic.section,
      title: text?.title ?? topic.slug,
      summary: text?.summary ?? "",
      textLanguage: text?.lang ?? topic.textLanguage,
      theory: text?.theory ?? false,
      cheat: (text?.cheat ?? 0) > 0,
      sets: own,
      done: practice.length > 0 && practice.every((s) => (s.standing?.taken ?? 0) > 0),
    };
  }

  /** Where the learner stands; null when nobody is signed in. */
  async #standings(orgId: OrgId, learner: Learner | null, setIds?: readonly string[]): Promise<ReadonlyMap<string, StandingRow> | null> {
    return learner === null ? null : this.store.standings(orgId, learner.id, setIds, await this.#live(orgId));
  }

  async hub(site: PracticeSite, learner: Learner | null, lang?: TextLanguage): Promise<AptitudeHub> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    // Papers left behind with the page closed count from the moment their time ended, not from when they are opened again.
    if (learner !== null) for (const attempt of await this.store.overdue(site.orgId, learner.id, new Date(this.base.now() - SET_GRACE_MS))) await this.#settle(site, learner, attempt);
    const [{ aptitude }, topics, sets, standings] = await Promise.all([
      this.settings(site.orgId), this.store.topics(scope), this.store.sets(scope, { topicSets: true }), this.#standings(site.orgId, learner),
    ]);
    const sections = aptitude.sections.filter((s) => s.on);
    const shown = topics.filter((t) => sections.some((s) => s.id === t.section));
    return {
      title: aptitude.title,
      subtitle: aptitude.subtitle,
      sections: sections.filter((s) => shown.some((t) => t.section === s.id)).map(({ id, title }) => ({ id, title })),
      topics: shown.map((t) => this.#topicCard(t, sets, lang, standings)),
    };
  }

  async topic(site: PracticeSite, learner: Learner | null, slug: string, lang?: TextLanguage): Promise<TopicPage> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [{ aptitude }, topic] = await Promise.all([this.settings(site.orgId), this.store.topic(scope, { slug }, lang === undefined ? [] : [lang])]);
    if (topic === null || !aptitude.sections.some((s) => s.on && s.id === topic.section)) throw new PracticeError("not_found", "There is no such topic here");
    const sets = await this.store.sets(scope, { topicId: topic.id });
    const card = this.#topicCard(topic, sets, lang, await this.#standings(site.orgId, learner, sets.map((s) => s.id)));
    const words = topic.words[card.textLanguage];
    return { ...card, text: { theory: words?.theory ?? "", cheat: words?.cheat ?? [] }, videoUrl: topic.videoUrl === "" ? null : topic.videoUrl, textLanguages: topic.texts.map((t) => t.lang) };
  }

  /** Which of the catalog's hubs the Core CS screen shows, and the CS topics with questions of their own to practise. */
  async coreCs(orgId: OrgId) {
    const [{ coreCs }, topics] = await Promise.all([this.settings(orgId), this.store.taggedTopics(orgId, CS_SECTIONS)]);
    return { ...coreCs, topics };
  }

  /** A set open to learners, with what the switches of its kind say. */
  async #open(site: PracticeSite, learner: Learner | null, id: string): Promise<{ readonly set: SetRow; readonly items: readonly PaperItem[] }> {
    const found = await this.store.set(practiceLearner(site.orgId, learner?.id ?? null), id);
    if (found === null || found.items.length === 0) throw new PracticeError("not_found", "There is no such set here");
    if (!(await this.kindOn(site.orgId, found.set.kind))) throw new PracticeError("not_found", "There is no such set here");
    if (found.set.topicId !== null) {
      // A section switched off closes its topics' papers too. One under way is read by its own address, so it can be finished.
      const [{ aptitude }, topic] = await Promise.all([this.settings(site.orgId), this.store.topic(practiceLearner(site.orgId, learner?.id ?? null), { id: found.set.topicId }, [])]);
      if (topic === null || !aptitude.sections.some((s) => s.on && s.id === topic.section)) throw new PracticeError("not_found", "There is no such set here");
    }
    return found;
  }

  async kindOn(orgId: OrgId, kind: SetKind): Promise<boolean> {
    const config = await this.base.settings(orgId);
    return isTopicSet(kind) ? config.screens.some((s) => s.id === "aptitude" && s.state === "on") : config.features.moduleQuizzes;
  }

  async set(site: PracticeSite, learner: Learner | null, id: string, lang?: TextLanguage): Promise<SetIntro> {
    const { set } = await this.#open(site, learner, id);
    // A paper left open past its end is handed in before the page says how the learner stands.
    if (learner !== null) await this.#settle(site, learner, await this.store.openAttempt(site.orgId, learner.id, id));
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [settings, standings, attempts, topics] = await Promise.all([
      this.settings(site.orgId),
      this.#standings(site.orgId, learner, [id]),
      learner === null ? [] : this.store.attempts(site.orgId, learner.id, id, await this.#live(site.orgId)),
      set.topicId === null ? [] : this.store.topics(scope),
    ]);
    const topic = topics.find((t) => t.id === set.topicId);
    const text = lang === undefined ? undefined : set.translations[lang];
    return {
      ...this.#card(set, lang, standings === null ? null : standingOf(standings.get(id))),
      summary: text?.summary ?? set.summary,
      instructions: set.instructions ?? settings.aptitude.instructions,
      maxScore: set.maxScore,
      negative: set.negative,
      passPercent: set.passPercent,
      textLanguage: text?.title === undefined ? set.textLanguage : lang!,
      topic: topic === undefined ? null : { slug: topic.slug, title: (topic.texts.find((t) => t.lang === lang) ?? topic.texts.find((t) => t.lang === topic.textLanguage))?.title ?? topic.slug },
      attempts,
    };
  }

  /** The quizzes after a lesson: its module's, its topic's. Not for a lesson this learner may not read. */
  async lessonQuizzes(site: PracticeSite, learner: Learner | null, lesson: string, lang?: TextLanguage): Promise<readonly SetCard[]> {
    const sets = (await this.store.sets(practiceLearner(site.orgId, learner?.id ?? null), { afterLesson: lesson })).filter((s) => s.questions > 0);
    if (sets.length === 0) return [];
    const standings = await this.#standings(site.orgId, learner, sets.map((s) => s.id));
    return sets.map((s) => this.#card(s, lang, standings === null ? null : standingOf(standings.get(s.id))));
  }

  /* ---- an attempt ---- */

  /** Start a set, or go on with the one open. */
  async start(site: PracticeSite, learner: Learner, setId: string, lang?: TextLanguage): Promise<AttemptView> {
    const { set, items } = await this.#open(site, learner, setId);
    const open = await this.#settle(site, learner, await this.store.openAttempt(site.orgId, learner.id, setId));
    if (open !== null && open.submittedAt === null) return this.#view(site, learner, open, lang);
    if (set.afterLesson !== null && (await this.base.prep.lesson(site, set.afterLesson, learner)).locked) throw new PracticeError("plus_required", "This quiz comes with its lesson, which needs Plus");
    const live = await this.#live(site.orgId);
    if (items.some((i) => live.has(i.problemId))) throw new PracticeError("in_live_contest", "A question of this set is in a contest running now: start it once the contest ends");
    this.#limit(this.#starts, learner.id);
    const at = new Date(this.base.now());
    const attempt = await this.store.start(site.orgId, learner.id, setId, (id) => (set.shuffle ? shufflePaper(items, id) : items), at, set.minutes === null ? null : new Date(at.getTime() + set.minutes * 60_000));
    return this.#view(site, learner, attempt, lang);
  }

  async attempt(site: PracticeSite, learner: Learner, id: string, lang?: TextLanguage): Promise<AttemptView> {
    const found = await this.#settle(site, learner, await this.store.attempt(site.orgId, learner.id, id));
    if (found === null) throw new PracticeError("not_found", "There is no such attempt");
    return this.#view(site, learner, found, lang);
  }

  /** Keep answers. `false`: it is over (handed in, or its time is up), and nothing was kept. */
  async save(site: PracticeSite, learner: Learner, id: string, answers: Answers, flags: readonly number[] | null): Promise<boolean> {
    this.#limit(this.#saves, learner.id);
    const found = await this.store.attempt(site.orgId, learner.id, id);
    if (found === null) throw new PracticeError("not_found", "There is no such attempt");
    this.#inPaper(found, answers, flags);
    if (await this.store.saveAnswers(site.orgId, learner.id, id, answers, flags, new Date(this.base.now()), SET_GRACE_MS)) return true;
    await this.#settle(site, learner, found);
    return false;
  }

  async submit(site: PracticeSite, learner: Learner, id: string, answers: Answers, lang?: TextLanguage): Promise<AttemptView> {
    this.#limit(this.#saves, learner.id);
    const found = await this.store.attempt(site.orgId, learner.id, id);
    if (found === null) throw new PracticeError("not_found", "There is no such attempt");
    this.#inPaper(found, answers, null);
    return this.#view(site, learner, (await this.#mark(site, learner, found, answers))!, lang);
  }

  #inPaper(attempt: AttemptRow, answers: Answers, flags: readonly number[] | null): void {
    const n = attempt.paper.length;
    if (Object.keys(answers).some((k) => Number(k) >= n) || (flags ?? []).some((f) => f >= n)) throw new PracticeError("invalid", `This paper has ${n} questions`);
  }

  /** The problems on the learner's timed papers running now, or null: Sahayak is closed meanwhile (sahayak.ts). */
  runningPaper(site: PracticeSite, learner: Learner): Promise<ReadonlySet<string> | null> {
    return this.store.runningPaper(site.orgId, learner.id, new Date(this.base.now()));
  }

  /** An attempt past its end (and the grace) is handed in as it stands. */
  async #settle(site: PracticeSite, learner: Learner, attempt: AttemptRow | null): Promise<AttemptRow | null> {
    if (attempt === null || attempt.submittedAt !== null || attempt.endsAt === null || this.base.now() <= Date.parse(attempt.endsAt) + SET_GRACE_MS) return attempt;
    return this.#mark(site, learner, attempt);
  }

  async #mark(site: PracticeSite, learner: Learner, attempt: AttemptRow, answers: Answers = {}): Promise<AttemptRow | null> {
    if (attempt.submittedAt !== null) return attempt;
    // The keys, in the staff scope: a mock may ask questions learners do not see elsewhere.
    const problems = await this.#problems.problemsByIds(practiceStaff(site.orgId), attempt.paper.map((p) => p.problemId));
    const questions = new Map(problems.map((p) => [p.id, p.question]));
    return this.store.submit(site.orgId, learner.id, attempt.id, (all) => markPaper(attempt.paper, all, questions), new Date(this.base.now()), { answers, graceMs: SET_GRACE_MS });
  }

  async #live(orgId: OrgId): Promise<ReadonlySet<string>> {
    // Of either kind, proctored or practice: the same rule as a problem's own page (contestLocked).
    return this.base.practice.lockedProblems(orgId);
  }

  async #view(site: PracticeSite, learner: Learner, attempt: AttemptRow, lang?: TextLanguage): Promise<AttemptView> {
    const done = attempt.submittedAt !== null;
    const [found, problems, live] = await Promise.all([
      this.store.set(practiceStaff(site.orgId), attempt.setId),
      this.#problems.problemsByIds(practiceStaff(site.orgId), attempt.paper.map((p) => p.problemId), { withTranslations: true }),
      done ? this.#live(site.orgId) : new Set<string>(),
    ]);
    const byId = new Map(problems.map((p) => [p.id, p]));
    const pages = await Promise.all(
      attempt.paper.map(async (item) => {
        const own = byId.get(item.problemId);
        return own === undefined || !checkable(own.question.kind) ? null : this.#question(site, learner, own, item, done && !live.has(own.id), lang);
      }),
    );
    const set = found!.set;
    const marked = attempt.marked;
    const count = (outcome: string) => (marked ?? []).filter((m) => m.outcome === outcome).length;
    const closed = attempt.paper.map((item) => live.has(item.problemId));
    const held = closed.some((c) => c);
    const percent = attempt.maxScore === null || attempt.maxScore === 0 ? 0 : Math.floor((100 * attempt.score!) / attempt.maxScore);
    return {
      id: attempt.id,
      set: { ...this.#card(set, lang, null), questions: attempt.paper.length, passPercent: set.passPercent },
      state: done ? "done" : "open",
      startedAt: attempt.startedAt,
      endsAt: attempt.endsAt,
      now: new Date(this.base.now()).toISOString(),
      submittedAt: attempt.submittedAt,
      answers: attempt.answers,
      flags: attempt.flags,
      questions: pages.map((p) => p?.asked ?? null),
      result:
        marked === null
          ? null
          : {
              held, score: held ? null : attempt.score!, maxScore: attempt.maxScore!, percent: held ? null : percent, passed: held || set.passPercent === null ? null : percent >= set.passPercent,
              right: held ? null : count("right"), wrong: held ? null : count("wrong") + count("partly"), skipped: count("skipped"),
              seconds: Math.round((Date.parse(attempt.submittedAt!) - Date.parse(attempt.startedAt)) / 1000),
              items: marked.map((m, i) => ({ ...(closed[i] && m.outcome !== "skipped" && m.outcome !== "void" ? { outcome: "held" as const, awarded: null } : { outcome: m.outcome, awarded: m.awarded }), key: pages[i]?.key ?? null, solution: pages[i]?.solution ?? null, closed: closed[i]! })),
            },
    };
  }

  /** A question as asked, and with `open` its key and solution; in the reading language where it has one. */
  async #question(site: PracticeSite, learner: Learner, own: PracticeProblem, item: PaperItem, open: boolean, lang?: TextLanguage) {
    const text = localizeProblem(own, lang ?? own.textLanguage ?? "en");
    const problem = text.value;
    const question = candidateQuestion(problem.question);
    const texts = [...questionTexts(question), ...(open ? [problem.editorial] : [])];
    const media = this.base.practice.media === null ? NO_EMBEDS.media : await this.base.practice.media.page(site.orgId, { kind: "problem", id: own.id }, texts, paperMedia(open), learner.id, text.served, questionFigures(question));
    const served = (md: string) => servedMarkdown(md, { visuals: [], media }, text.served, true);
    const asked: AttemptQuestion = { title: problem.title, question: servedQuestion(question, served), media: media.list, marks: item.marks, negative: item.negative, textLanguage: text.served, textLanguages: text.available };
    return { asked, key: open ? keyOf(problem.question) : null, solution: open && problem.editorial.trim() !== "" ? served(problem.editorial) : null };
  }

  /* ---- the console ---- */

  /** This lane with every step of `fn` in one transaction, all of it or none. For staff steps: a learner's scope cannot run inside. */
  atOnce<T>(orgId: OrgId, fn: (lane: LearnAptitude) => Promise<T>): Promise<T> {
    return learnScoped(this.base.sql, practiceStaff(orgId), (tx) => fn(new LearnAptitude({ ...this.base, sql: tx })));
  }

  /** Why this account may not change something learners see; null when it may. */
  mayShow(actor: Actor): Refusal | null {
    return refusalOf(actor, "content:publish");
  }

  #may(actor: Actor, shown: boolean): void {
    const refusal = refusalOf(actor, (shown ? "content:publish" : "content:edit") satisfies Permission);
    if (refusal !== null) throw new ToolsRefused(refusal);
  }

  async overview(orgId: OrgId) {
    const scope = practiceStaff(orgId);
    const [stored, topics, sets] = await Promise.all([this.store.settings(orgId), this.store.topics(scope), this.store.sets(scope)]);
    return { settings: readToolSettings(stored?.config), settingsVersion: stored?.version ?? 0, topics, sets };
  }

  async saveSettings(actor: Actor, value: unknown, version: number) {
    // Read as it will be served: what is wrong would silently become the default, so it is refused instead.
    const settings = readToolSettings(value);
    const given = value as ToolSettings;
    const lost = given.aptitude.sections.length !== settings.aptitude.sections.length || given.ide.languages.length !== settings.ide.languages.length;
    if (lost) throw new PracticeError("invalid", "Each section needs an address of its own (lower case letters, digits and dashes), and there is at least one section and one language");
    const topics = await this.store.topics(practiceStaff(actor.orgId));
    const gone = topics.find((t) => !settings.aptitude.sections.some((s) => s.id === t.section));
    if (gone !== undefined) throw new PracticeError("invalid", `"${gone.slug}" is in the section "${gone.section}": move it first, or switch the section off instead`);
    return { settings, settingsVersion: await this.store.saveSettings(actor.orgId, settings, version, actor.name) };
  }

  async staffTopic(orgId: OrgId, id: string) {
    const topic = await this.store.topic(practiceStaff(orgId), { id });
    if (topic === null) throw new PracticeError("not_found", "There is no such topic");
    return topic;
  }

  async topicProblems(orgId: OrgId, draft: TopicDraft): Promise<readonly string[]> {
    const settings = await this.settings(orgId);
    return [
      ...(RESERVED_TOPICS.includes(draft.slug) ? [`slug: "${draft.slug}" is a page of its own under Aptitude; choose another address`] : []),
      ...(settings.aptitude.sections.some((s) => s.id === draft.section) ? [] : [`section: one of ${settings.aptitude.sections.map((s) => s.id).join(", ")}`]),
      ...(draft.words[draft.textLanguage] === undefined ? [`words: the topic's own language (${draft.textLanguage}) is missing`] : []),
      ...Object.entries(draft.words).flatMap(([lang, text]) => topicTextProblems(text, `${lang}: `)),
    ];
  }

  async saveTopic(actor: Actor, id: string | null, draft: TopicDraft, version: number) {
    const problems = await this.topicProblems(actor.orgId, draft);
    if (problems.length > 0) throw new PracticeError("invalid", problems.slice(0, 8).join("; "));
    return this.store.saveTopic(actor.orgId, id, draft, version, actor.name, (was) => this.#may(actor, draft.published || was?.published === true)).catch(missing);
  }

  async orderTopics(actor: Actor, ids: readonly string[]): Promise<void> {
    const topics = await this.store.topics(practiceStaff(actor.orgId));
    this.#may(actor, topics.some((t) => t.published));
    if (!(await this.store.orderTopics(actor.orgId, ids, actor.name))) throw new ToolsChanged(0);
  }

  async removeTopic(orgId: OrgId, id: string): Promise<void> {
    if (!(await this.store.removeTopic(orgId, id))) throw new PracticeError("not_found", "There is no such topic");
  }

  async staffSet(orgId: OrgId, id: string): Promise<SetDetail> {
    const found = await this.store.set(practiceStaff(orgId), id);
    if (found === null) throw new PracticeError("not_found", "There is no such set");
    return this.#detail(orgId, found);
  }

  async #detail(orgId: OrgId, found: { readonly set: SetRow; readonly items: readonly PaperItem[] }): Promise<SetDetail> {
    const picks = new Map((await this.store.questions(orgId, { ids: found.items.map((i) => i.problemId) })).map((q) => [q.id, q]));
    return { set: found.set, items: found.items.map((i) => ({ ...i, question: picks.get(i.problemId) ?? null })) };
  }

  async setProblems(orgId: OrgId, draft: SetDraft): Promise<readonly string[]> {
    const out: string[] = [];
    const most = draft.kind === "set" ? TOOLS_LIMITS.sets : TOOLS_LIMITS.mocks;
    if (isTopicSet(draft.kind)) {
      if (draft.topicId === null || (await this.store.topic(practiceStaff(orgId), { id: draft.topicId }, [])) === null) out.push("topic: choose the topic it belongs to");
      if (draft.number === null || draft.number > most) out.push(`number: 1 to ${most}`);
      if (draft.minutes === null) out.push("minutes: a set and a mock are timed");
    } else {
      if (draft.afterLesson === null || !(await this.store.lessonTitles(orgId, [draft.afterLesson])).has(draft.afterLesson)) out.push("lesson: choose the lesson it follows");
    }
    const ids = draft.items.map((i) => i.problemId);
    if (new Set(ids).size !== ids.length) out.push("questions: each one once");
    if (draft.items.some((i) => i.negative > i.marks)) out.push("questions: a wrong answer takes away at most the question's marks");
    if (draft.published && ids.length === 0) out.push("questions: at least one, before learners see it");
    const picks = await this.store.questions(orgId, { ids });
    if (picks.length !== new Set(ids).size) out.push("questions: one of them is not on the site any more");
    for (const q of picks) if (!checkable(q.kind)) out.push(`questions: "${q.title}" is a code problem; a set asks choice and number questions`);
    if (draft.published) out.push(...(await this.#heldByContests(orgId, picks)));
    return out;
  }

  /**
   * The questions that wait for a contest still to come: a set shows its key once it is handed in. Only those learners
   * could not have met yet, neither published nor asked in a set (contest-mcq.ts asks the same as it copies one).
   */
  async #heldByContests(orgId: OrgId, picks: readonly { readonly id: string; readonly title: string; readonly published: boolean }[]): Promise<readonly string[]> {
    const met = await this.#problems.askedInSets(practiceStaff(orgId), picks.map((q) => q.id));
    const now = new Date(this.base.now());
    const out: string[] = [];
    for (const q of picks) {
      if (q.published || met.has(q.id)) continue;
      const contests = await this.#contests.inUse(orgId, [q.id], now);
      if (contests.length > 0) out.push(`questions: "${q.title}" is in a contest still to come (${contests.join(", ")}): learners would see its answer before it`);
    }
    return out;
  }

  async saveSet(actor: Actor, id: string | null, draft: SetDraft, version: number): Promise<SetDetail> {
    // A set has a topic and a number, a quiz a lesson: what the other kind has is left out rather than refused.
    const whole: SetDraft = isTopicSet(draft.kind) ? { ...draft, afterLesson: null } : { ...draft, topicId: null, number: null };
    const problems = await this.setProblems(actor.orgId, whole);
    if (problems.length > 0) throw new PracticeError("invalid", problems.slice(0, 8).join("; "));
    const saved = await this.store.saveSet(actor.orgId, id, whole, version, actor.name, (was) => this.#may(actor, draft.published || was?.published === true)).catch(missing);
    return this.#detail(actor.orgId, saved);
  }

  async removeSet(orgId: OrgId, id: string): Promise<void> {
    if (!(await this.store.removeSet(orgId, id))) throw new PracticeError("not_found", "There is no such set");
  }
}

/** A save of a row that is gone is a 404, not a version. */
const missing = (error: unknown): never => {
  if (error instanceof ToolsChanged && error.version === 0) throw new PracticeError("not_found", "It is not there any more");
  throw error;
};
