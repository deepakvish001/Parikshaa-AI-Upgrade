import { deviceFamily, HELP_LIMITS, HELP_SLUG, OUTAGE_FIXED_SHOWN_MS, OUTAGE_LIMITS, REPORT_LIMITS, searchWords, type HelpKind, type HelpIcon, type LiveOutage, type OrgId, type ReportKind, type ReportStatus, type ReportTopic, type TextLanguage } from "@parikshaa/core";
import { LearnHelpStore, practiceLearner, practiceStaff, type HelpArticle, type HelpArticleDraft, type HelpCategory, type HelpCategoryDraft, type Learner, type Outage, type OutageDraft } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { STARTER_ARTICLES, STARTER_CATEGORIES } from "./learn-help-starter.js";
import { PracticeError } from "./practice.js";
import type { Actor } from "./staff-auth.js";

/**
 * Reports, help and the status notice (TP5). Lane E's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-help-routes.ts, its rows in store learn-help-store.ts (migration 0105).
 *
 * A report's text is the learner's own: it goes to the desk and into their download, never into a log. The status
 * notice is read by every page of Learn, so it is kept in memory a short while per organisation.
 */

export const OUTAGE_CACHE_MS = 30_000;
const SEARCH_RESULTS = 20;

export interface HelpEntry {
  readonly slug: string;
  readonly title: string;
  readonly kind: HelpKind;
  readonly category: string;
}
export interface HelpIndex {
  readonly categories: readonly { readonly slug: string; readonly title: string; readonly icon: HelpIcon; readonly count: number }[];
  readonly articles: readonly HelpEntry[];
}

const said = (words: { readonly en: string; readonly hg: string }, lang: TextLanguage) => (lang === "hi-Latn" && words.hg.trim() !== "" ? words.hg : words.en);

export class LearnHelp implements LaneService {
  readonly name = "help";
  readonly base: LaneBase;
  readonly store: LearnHelpStore;
  readonly #outages = new Map<string, { readonly at: number; readonly recent: Promise<readonly Outage[]> }>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnHelpStore(base.sql);
  }

  #now(): Date {
    return new Date(this.base.now());
  }

  /* ---------------- a learner's reports ---------------- */

  async report(learner: Learner, input: { readonly key: string; readonly kind: ReportKind; readonly slug?: string | undefined; readonly topic: ReportTopic; readonly body: string; readonly device: boolean }, userAgent: string | undefined): Promise<{ readonly id: string; readonly fresh: boolean }> {
    const body = input.body.trim();
    if (body.length < REPORT_LIMITS.minBody) throw new PracticeError("invalid", `Say a little more: at least ${REPORT_LIMITS.minBody} characters`);
    let ref = null;
    if (input.kind !== "other") {
      if (input.slug === undefined) throw new PracticeError("invalid", "Which problem or lesson?");
      ref = await this.store.target(learner.orgId, input.kind, input.slug);
      if (ref === null) throw new PracticeError("not_found", `There is no ${input.kind} at this address`);
    }
    const kept = await this.store.addReport(learner.orgId, learner.id, { clientKey: input.key, kind: input.kind, ref, topic: input.topic, body, device: input.device ? deviceFamily(userAgent) : null }, this.#now());
    if (kept === null) throw new PracticeError("limit_reached", `You have ${REPORT_LIMITS.pendingPerLearner} reports waiting already; we will answer those first`);
    return kept;
  }

  async myReports(learner: Learner) {
    return this.store.reports(learner.orgId, learner.id);
  }

  async myReport(learner: Learner, id: string) {
    const found = await this.store.report(learner.orgId, learner.id, id);
    if (found === null) throw new PracticeError("not_found", "No such report");
    return found;
  }

  /** `upTo`: the report's `updatedAt` on the page that was read, so an answer that came after it stays new; without it, all there is now. */
  async seen(learner: Learner, id: string, upTo?: string): Promise<void> {
    const now = this.#now();
    const at = upTo === undefined ? now : new Date(Math.min(now.getTime(), Date.parse(upTo)));
    if (!(await this.store.markSeen(learner.orgId, learner.id, id, at))) throw new PracticeError("not_found", "No such report");
  }

  async reply(learner: Learner, id: string, text: string) {
    const body = text.trim();
    if (body === "") throw new PracticeError("invalid", "Write something first");
    const done = await this.store.learnerReply(learner.orgId, learner.id, id, body, this.#now());
    if (done === "missing") throw new PracticeError("not_found", "No such report");
    if (done === "full") throw new PracticeError("limit_reached", "This report has a lot of messages; start a new one");
    return this.myReport(learner, id);
  }

  /* ---------------- help pages ---------------- */

  /** What is there, or what a search finds, in the reading language where a page has it. */
  async help(orgId: OrgId, lang: TextLanguage, q: string): Promise<HelpIndex> {
    const words = searchWords(q);
    const [{ categories, articles }, found] = await Promise.all([this.store.help(practiceLearner(orgId, null)), q.trim() === "" ? null : this.store.searchHelp(orgId, words, SEARCH_RESULTS)]);
    const slugOf = new Map(categories.map((c) => [c.id, c.slug]));
    const entry = (a: (typeof articles)[number]): HelpEntry => ({ slug: a.slug, title: said(a.title, lang), kind: a.kind, category: slugOf.get(a.categoryId) ?? "" });
    const byId = new Map(articles.map((a) => [a.id, a]));
    return {
      // A category with no page out yet is not shown.
      categories: categories.map((c) => ({ slug: c.slug, title: said(c.title, lang), icon: c.icon, count: articles.filter((a) => a.categoryId === c.id).length })).filter((c) => c.count > 0),
      articles: found === null ? articles.map(entry) : found.flatMap((id) => (byId.has(id) ? [entry(byId.get(id)!)] : [])),
    };
  }

  async helpPage(orgId: OrgId, slug: string, lang: TextLanguage) {
    const scope = practiceLearner(orgId, null);
    const [article, { categories, articles }] = await Promise.all([this.store.article(scope, { slug }), this.store.help(scope)]);
    if (article === null) throw new PracticeError("not_found", "No such help page");
    const category = categories.find((c) => c.id === article.categoryId);
    const inHinglish = lang === "hi-Latn" && article.body.hg.trim() !== "";
    return {
      slug: article.slug,
      kind: article.kind,
      title: said(article.title, lang),
      body: said(article.body, lang),
      textLanguage: inHinglish ? ("hi-Latn" as const) : ("en" as const),
      textLanguages: article.body.hg.trim() === "" ? (["en"] as const) : (["en", "hi-Latn"] as const),
      category: { slug: category?.slug ?? "", title: category === undefined ? "" : said(category.title, lang) },
      updatedAt: article.updatedAt,
      more: articles.filter((a) => a.categoryId === article.categoryId && a.id !== article.id).slice(0, 5).map((a) => ({ slug: a.slug, title: said(a.title, lang) })),
    };
  }

  /* ---------------- the status notice ---------------- */

  #recent(orgId: OrgId): Promise<readonly Outage[]> {
    const hit = this.#outages.get(orgId);
    if (hit !== undefined && this.base.now() - hit.at < OUTAGE_CACHE_MS) return hit.recent;
    const recent = this.store.outages(practiceLearner(orgId, null), 5);
    this.#outages.set(orgId, { at: this.base.now(), recent });
    recent.catch(() => {
      if (this.#outages.get(orgId)?.recent === recent) this.#outages.delete(orgId);
    });
    return recent;
  }

  /** What is not working now, the worst first; one fixed in the last hour stays, as fixed. */
  async outages(orgId: OrgId): Promise<readonly LiveOutage[]> {
    const now = this.base.now();
    const weight = { down: 0, slow: 1, notice: 2 } as const;
    return (await this.#recent(orgId))
      .filter((o) => o.fixedAt === null || now - Date.parse(o.fixedAt) < OUTAGE_FIXED_SHOWN_MS)
      .map((o): LiveOutage => ({ id: o.id, level: o.level, title: o.title, body: o.body, startedAt: o.startedAt, updatedAt: o.updatedAt, fixedAt: o.fixedAt }))
      .sort((a, b) => Number(a.fixedAt !== null) - Number(b.fixedAt !== null) || weight[a.level] - weight[b.level]);
  }

  /* ---------------- the desk ---------------- */

  async queue(actor: Actor, filter: { readonly status: ReportStatus | "waiting" | "done"; readonly kind?: ReportKind | undefined; readonly mine: boolean; readonly ref?: string | undefined; readonly q: string; readonly after?: string | undefined }, limit: number) {
    const statuses: readonly ReportStatus[] = filter.status === "waiting" ? ["open", "in_progress"] : filter.status === "done" ? ["fixed", "closed"] : [filter.status];
    const [at, id] = (filter.after ?? "").split("~");
    // Only a time this wrote itself: Date reads more than Postgres does. Anything else is the first page.
    const cursor = at !== undefined && id !== undefined && !Number.isNaN(Date.parse(at)) && new Date(at).toISOString() === at ? { at, id } : undefined;
    const words = filter.q.toLowerCase().split(/\s+/).filter((w) => w !== "").slice(0, 6);
    const [counts, rows] = await Promise.all([
      this.store.queueCounts(actor.orgId),
      this.store.queue(actor.orgId, { statuses, kind: filter.kind, assignedTo: filter.mine ? actor.id : undefined, refId: filter.ref, words, after: cursor, limit: limit + 1 }),
    ]);
    const reports = rows.slice(0, limit);
    const last = reports.at(-1);
    return { counts, reports, next: rows.length > limit && last !== undefined ? `${last.createdAt}~${last.id}` : null };
  }

  async staffReport(orgId: OrgId, id: string) {
    const found = await this.store.staffReport(orgId, id);
    if (found === null) throw new PracticeError("not_found", "No such report");
    return found;
  }

  async updateReport(actor: Actor, id: string, change: { readonly version: number; readonly status?: ReportStatus | undefined; readonly assigned?: "me" | null | undefined }) {
    const assigned = change.assigned === undefined ? undefined : change.assigned === null ? null : { id: actor.id, name: actor.name };
    const saved = await this.store.updateReport(actor.orgId, id, change.version, { status: change.status, assigned }, this.#now());
    if (saved === null) throw new PracticeError("not_found", "No such report");
    const { before, ...view } = saved;
    await this.base.service.recordAudit(actor, "learn.report_updated", id, { from: before, to: view.report.status, ...(assigned === undefined ? {} : { assigned: assigned?.name ?? "no one" }) });
    return view;
  }

  async staffReply(actor: Actor, id: string, text: string, internal: boolean) {
    const body = text.trim();
    if (body === "") throw new PracticeError("invalid", "Write something first");
    const view = await this.store.staffReply(actor.orgId, id, { id: actor.id, name: actor.name }, body, internal, this.#now());
    if (view === null) throw new PracticeError("not_found", "No such report");
    // The words are on the report; the log says only that there were some.
    await this.base.service.recordAudit(actor, internal ? "learn.report_noted" : "learn.report_replied", id);
    return view;
  }

  staffHelp(orgId: OrgId) {
    return this.store.help(practiceStaff(orgId));
  }

  async staffArticle(orgId: OrgId, id: string): Promise<HelpArticle> {
    const found = await this.store.article(practiceStaff(orgId), { id });
    if (found === null) throw new PracticeError("not_found", "No such help page");
    return found;
  }

  async saveCategory(actor: Actor, id: string | null, version: number, draft: HelpCategoryDraft): Promise<HelpCategory> {
    checkSlug(draft.slug);
    const saved = await this.store.saveCategory(actor.orgId, id, version, { ...draft, title: { en: draft.title.en.trim(), hg: draft.title.hg.trim() } }, HELP_LIMITS.categories);
    if (saved === null) throw id === null ? new PracticeError("limit_reached", `At most ${HELP_LIMITS.categories} topics`) : new PracticeError("not_found", "No such topic");
    await this.base.service.recordAudit(actor, "learn.help_category_saved", saved.id, { slug: saved.slug, version: saved.version });
    return saved;
  }

  async deleteCategory(actor: Actor, id: string): Promise<void> {
    const done = await this.store.deleteCategory(actor.orgId, id);
    if (done === "missing") throw new PracticeError("not_found", "No such topic");
    if (done === "not_empty") throw new PracticeError("limit_reached", "Move or delete its pages first");
    await this.base.service.recordAudit(actor, "learn.help_category_deleted", id);
  }

  async saveArticle(actor: Actor, id: string | null, version: number, draft: HelpArticleDraft): Promise<HelpArticle> {
    checkSlug(draft.slug);
    const trimmed = (w: { readonly en: string; readonly hg: string }) => ({ en: w.en.trim(), hg: w.hg.trim() });
    const saved = await this.store.saveArticle(actor.orgId, id, version, { ...draft, title: trimmed(draft.title), body: trimmed(draft.body), keywords: draft.keywords.trim() }, actor.name, HELP_LIMITS.articles);
    if (saved === "full") throw new PracticeError("limit_reached", `At most ${HELP_LIMITS.articles} help pages`);
    if (saved === "missing") throw new PracticeError("not_found", "No such help page or topic");
    await this.base.service.recordAudit(actor, "learn.help_article_saved", saved.id, { slug: saved.slug, published: saved.published, version: saved.version });
    return saved;
  }

  async deleteArticle(actor: Actor, id: string): Promise<void> {
    if (!(await this.store.deleteArticle(actor.orgId, id))) throw new PracticeError("not_found", "No such help page");
    await this.base.service.recordAudit(actor, "learn.help_article_deleted", id);
  }

  async addStarter(actor: Actor): Promise<number> {
    const added = await this.store.addStarter(actor.orgId, STARTER_CATEGORIES, STARTER_ARTICLES, actor.name);
    await this.base.service.recordAudit(actor, "learn.help_starter_added", actor.orgId, { added });
    return added;
  }

  staffOutages(orgId: OrgId) {
    return this.store.outages(practiceStaff(orgId), OUTAGE_LIMITS.kept);
  }

  /** `fixed` stamps the time it was first marked so; open again clears it. */
  async saveOutage(actor: Actor, id: string | null, version: number, input: Omit<OutageDraft, "fixedAt"> & { readonly fixed: boolean }): Promise<Outage> {
    const before = id === null ? null : ((await this.staffOutages(actor.orgId)).find((o) => o.id === id)?.fixedAt ?? null);
    const draft: OutageDraft = { level: input.level, title: input.title.trim(), body: input.body.trim(), fixedAt: input.fixed ? (before ?? this.#now().toISOString()) : null };
    const saved = await this.store.saveOutage(actor.orgId, id, version, draft, actor.name, this.#now());
    if (saved === null) throw new PracticeError("not_found", "No such notice");
    this.#outages.delete(actor.orgId);
    await this.base.service.recordAudit(actor, "learn.outage_saved", saved.id, { level: saved.level, title: saved.title, fixed: saved.fixedAt !== null });
    return saved;
  }

  async deleteOutage(actor: Actor, id: string): Promise<void> {
    if (!(await this.store.deleteOutage(actor.orgId, id))) throw new PracticeError("not_found", "No such notice");
    this.#outages.delete(actor.orgId);
    await this.base.service.recordAudit(actor, "learn.outage_deleted", id);
  }
}

function checkSlug(slug: string): void {
  if (!HELP_SLUG.test(slug)) throw new PracticeError("invalid", "An address is 3 to 80 small letters, digits and hyphens");
}
