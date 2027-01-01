import { createHash, createHmac } from "node:crypto";
import {
  activityTotals,
  DEFAULT_RECIPES,
  EMPTY_PROFILE,
  normalizeProfile,
  normalizeSmartRule,
  normalizeSpaceSettings,
  PROFILE_NOTICE_VERSION,
  PROFILE_PAGE_NOTICE,
  usernameChosenOk,
  usernameReserved,
  smartPick,
  type CompanyWindow,
  type LearnConfig,
  type OrgId,
  type ProfileBody,
  type ProfileSectionId,
  type Proof,
  type SmartRule,
  patternsOfTags,
  topicsToRead,
  type SpaceSettings,
  familyOf,
} from "@parikshaa/core";
import {
  askedIn,
  LearnSpaceStore,
  ListNameTaken,
  practiceLearner,
  PracticeStore,
  recipesMark,
  type ExperienceFilter,
  type Learner,
  type PostKind,
  type PracticeSite,
  type ProblemBrief,
  type ReportRow,
  type StoredProfile,
  type StoredRecipe,
  type ProjectDone,
} from "@parikshaa/store";
import type { LearnBadges } from "./learn-badges.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { PracticeError } from "./practice.js";
import { FREE_COMPANY_PROBLEMS } from "./prep-community.js";

/**
 * My Space, profile, companies and experiences (TP4). Lane D's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-space-routes.ts, its rows in store learn-space-store.ts (migration 0110).
 */

/** How long a server keeps the site's published problems (names, levels and topics alone) and staff's settings. */
const KEEP_MS = 30_000;
const DAY_MS = 86_400_000;
const LIST_NAME = /^[\p{L}\p{N} _\-'&()]{1,60}$/u;
/** The API's own list, in every learner's lists (prep.ts). */
const BOOKMARKS = "Bookmarks";
/** As many as `PrepService.save` allows with saved problems; smart lists count too. */
export const MAX_LISTS = 30;
/** The most a company's page puts in a list at once. */
const COMPANY_LIST = 100;
/**
 * What a learner has shown they can do (learn-proof.ts `proofOf`), as much of it as others may see: never why the score
 * moved, nor what they said of companies. Null: nothing to show, and the part is not there.
 */
export type ShownProof = { readonly score: Proof["score"]; readonly verified: Pick<Proof["verified"], "total">; readonly graph: Proof["graph"] };
export type ProofOf = (orgId: OrgId, learnerId: string) => Promise<ShownProof | null>;
export type BuiltOf = (orgId: OrgId, learnerId: string) => Promise<readonly ProjectDone[]>;

/** What the profile's own page tells apart: DSA, SQL, web, ML, FDE, LLD and HLD problems. */
export type SolvedKind = "dsa" | "sql" | "web" | "ml" | "fde" | "lld" | "hld";
type Levels = Readonly<Record<"easy" | "medium" | "hard", { solved: number; of: number }>>;
const noLevels = (): Levels => ({ easy: { solved: 0, of: 0 }, medium: { solved: 0, of: 0 }, hard: { solved: 0, of: 0 } });
const kindOf = (p: ProblemBrief): SolvedKind => {
  const family = familyOf(p.slug);
  return family === "dsa" && (p.languages.includes("sql") || p.language === "sql") ? "sql" : family;
};

/** The site's one source of streaks and badges (lane A's, learn-badges.ts), as the profile reads it. */
export type ProfileBadges = Pick<LearnBadges, "earned"> & { readonly streak: Pick<LearnBadges["streak"], "shown"> };

/**
 * A list's address: made from its name, so an older list, which has no id, has one too. From the exact name: the older
 * route lets two lists differ only in capitals, and each keeps its own address.
 */
export const listId = (name: string): string => createHash("sha256").update(name).digest("hex").slice(0, 20);

interface Pool {
  /** Published code problems, in the site's order: the only ones called problems. */
  readonly code: readonly ProblemBrief[];
  /** Those of DSA Problems, without ML and web ones: what a smart list is drawn from. */
  readonly dsa: readonly ProblemBrief[];
  readonly codeById: ReadonlyMap<string, ProblemBrief>;
  /** Every published problem (a list may hold a quiz question saved from the older pages). */
  readonly byId: ReadonlyMap<string, ProblemBrief>;
  readonly bySlug: ReadonlyMap<string, ProblemBrief>;
}

/** The code problems a company was reported asking in a window, most asked first, then the latest, then by name. */
function mostAsked(pool: Pool, reports: readonly ReportRow[], window: CompanyWindow) {
  return reports
    .flatMap((r) => {
      const problem = pool.codeById.get(r.problemId);
      const times = askedIn(r, window);
      return problem === undefined || times === 0 ? [] : [{ problem, times, last: r.last }];
    })
    .sort((a, b) => b.times - a.times || b.last.localeCompare(a.last) || a.problem.title.localeCompare(b.problem.title));
}

class Kept<T> {
  readonly #kept = new Map<string, { readonly at: number; readonly value: Promise<T> }>();
  constructor(
    private readonly now: () => number,
    private readonly read: (orgId: OrgId) => Promise<T>,
  ) {}
  get(orgId: OrgId): Promise<T> {
    const hit = this.#kept.get(orgId);
    if (hit !== undefined && this.now() - hit.at < KEEP_MS) return hit.value;
    const value = this.read(orgId);
    this.#kept.set(orgId, { at: this.now(), value });
    value.catch(() => this.forget(orgId));
    return value;
  }
  forget(orgId: OrgId): void {
    this.#kept.delete(orgId);
  }
}

export class LearnSpace implements LaneService {
  readonly name = "space";
  readonly base: LaneBase;
  readonly store: LearnSpaceStore;
  readonly #pool: Kept<Pool>;
  readonly #settings: Kept<SpaceSettings>;
  /** Who was counted as a profile's reader today: a keyed hash, kept in memory for the day and nowhere else. */
  #seen: { day: string; keys: Set<string> } = { day: "", keys: new Set() };

  readonly #badges: ProfileBadges;
  #proofOf: ProofOf = () => Promise.resolve(null);
  #builtOf: BuiltOf = () => Promise.resolve([]);

  constructor(base: LaneBase, badges: ProfileBadges) {
    this.base = base;
    this.#badges = badges;
    this.store = new LearnSpaceStore(base.sql);
    const problems = new PracticeStore(base.sql);
    this.#pool = new Kept(base.now, async (orgId) => {
      const all = (await problems.problemBriefs(practiceLearner(orgId, null))).filter((p) => p.published);
      const code = all.filter((p) => p.kind === "code");
      return { code, dsa: code.filter((p) => familyOf(p.slug) === "dsa"), codeById: new Map(code.map((p) => [p.id, p])), byId: new Map(all.map((p) => [p.id, p])), bySlug: new Map(all.map((p) => [p.slug, p])) };
    });
    this.#settings = new Kept(base.now, async (orgId) => normalizeSpaceSettings((await this.store.settings(orgId))?.config));
  }

  settings(orgId: OrgId): Promise<SpaceSettings> {
    return this.#settings.get(orgId);
  }
  /** India's date now. */
  #today(): string {
    return new Date(this.base.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);
  }
  async #floor(orgId: OrgId, n: number): Promise<number | null> {
    return n >= (await this.base.settings(orgId)).socialProofFloor ? n : null;
  }
  #logo(site: PracticeSite, slug: string, at: string | null): string | null {
    return at === null ? null : `/api/practice/${site.slug}/companies/${slug}/logo?v=${Date.parse(at)}`;
  }

  // --- lists -------------------------------------------------------------------------------------------

  /** The recipes learners may start a smart list from: staff's, or the ones every site starts with. */
  async recipes(orgId: OrgId): Promise<readonly (Omit<StoredRecipe, "rule"> & { readonly rule: SmartRule })[]> {
    // The staff read, for whether any exist: a site that hid them all offers none.
    const stored = await this.store.recipes(orgId, true);
    const rows = stored.length === 0 ? DEFAULT_RECIPES.map((r) => ({ ...r, shown: true })) : stored;
    return rows.map((r) => ({ ...r, rule: normalizeSmartRule(r.rule) }));
  }

  async lists(site: PracticeSite, learner: Learner) {
    const smartOn = (await this.base.settings(site.orgId)).features.smartLists;
    const [{ lists, saved }, pool, standing, settings] = await Promise.all([this.store.lists(site.orgId, learner.id), this.#pool.get(site.orgId), this.store.standing(site.orgId, learner.id), this.settings(site.orgId)]);
    const solved = new Set(standing.flatMap((s) => (s.solved ? [s.problemId] : [])));
    // The older route may save under a smart list's name; the smart list keeps the name.
    const smartNames = new Set(lists.filter((l) => l.rule !== null).map((l) => l.name));
    const names = [...new Set([BOOKMARKS, ...lists.map((l) => l.name), ...saved.map((s) => s.list)])].filter((name) => !smartNames.has(name));
    const own = names.map((name) => {
      const all = saved.filter((s) => s.list === name && pool.byId.has(s.problemId)).map((s) => s.problemId);
      const ids = all.filter((id) => pool.codeById.has(id));
      const row = lists.find((l) => l.name === name);
      return { id: listId(name), name, note: row?.note ?? "", smart: false, problems: ids.length, quizzes: all.length - ids.length, solved: ids.filter((id) => solved.has(id)).length, at: saved.find((s) => s.list === name)?.addedAt ?? row?.updatedAt ?? null };
    });
    const smart = smartOn
      ? await Promise.all(
          lists
            .filter((l) => l.rule !== null)
            .map(async (l) => {
              const { picked } = await this.#pick(site, learner, normalizeSmartRule(l.rule), standing, saved.map((s) => s.problemId));
              return { id: listId(l.name), name: l.name, note: l.note, smart: true, problems: picked.length, quizzes: 0, solved: picked.filter((p) => solved.has(p.id)).length, at: l.updatedAt };
            }),
        )
      : [];
    return { intro: settings.lists.intro, lists: [...own, ...smart], recipes: smartOn ? (await this.recipes(site.orgId)).filter((r) => r.shown).map(({ id, title, what, rule }) => ({ id, title, what, rule })) : null };
  }

  /**
   * The problems a rule means for this learner, now. A rule that names a company sees of it what its page shows them:
   * without the paid access a site may ask for, the few most asked; `locked` is how many more the rule would hold.
   */
  async #pick(site: PracticeSite, learner: Learner, rule: SmartRule, standing: Awaited<ReturnType<LearnSpaceStore["standing"]>>, saved: readonly string[]): Promise<{ readonly picked: readonly ProblemBrief[]; readonly locked: number }> {
    const pool = await this.#pool.get(site.orgId);
    const state = {
      solved: new Set(standing.flatMap((s) => (s.solved ? [s.problemId] : []))),
      tried: new Set(standing.map((s) => s.problemId)),
      saved: new Set(saved),
      lastAt: new Map(standing.map((s) => [s.problemId, Date.parse(s.lastAt)])),
      asked: null,
      now: this.base.now(),
    };
    if (rule.company === null) return { picked: smartPick(rule, pool.dsa, state), locked: 0 };
    const [company, access] = await Promise.all([this.store.companies(site.orgId, null, rule.company), this.base.plus.companyAccess(site, learner)]);
    const reports = company[0] === undefined ? [] : await this.store.reports(site.orgId, this.#today(), company[0].id);
    const asked = mostAsked(pool, reports, rule.window);
    const of = (rows: typeof asked) => smartPick(rule, pool.dsa, { ...state, asked: new Map(rows.map((r) => [r.problem.id, r.times])) });
    if (access.active) return { picked: of(asked), locked: 0 };
    // How many more, of the company's list as its page tells it, never of this rule: counted after the learner's own
    // filters it would say, problem by problem, which of theirs are on the list they have not paid for.
    const anyone = (rows: typeof asked) => smartPick({ ...rule, status: "any", levels: [], topics: [], daysAgo: 0 }, pool.dsa, { ...state, asked: new Map(rows.map((r) => [r.problem.id, r.times])) }).length;
    const free = asked.slice(0, FREE_COMPANY_PROBLEMS);
    return { picked: of(free), locked: anyone(asked) - anyone(free) };
  }

  #rows(problems: readonly ProblemBrief[], standing: Awaited<ReturnType<LearnSpaceStore["standing"]>>) {
    const byId = new Map(standing.map((s) => [s.problemId, s]));
    return problems.map((p) => {
      const s = byId.get(p.id);
      return { slug: p.slug, title: p.title, difficulty: p.difficulty, tags: p.tags.slice(0, 6), status: s === undefined ? ("new" as const) : s.solved ? ("solved" as const) : ("tried" as const), lastAt: s?.lastAt ?? null };
    });
  }

  async #find(site: PracticeSite, learner: Learner, id: string) {
    const { lists, saved } = await this.store.lists(site.orgId, learner.id);
    const names = new Set([BOOKMARKS, ...lists.map((l) => l.name), ...saved.map((s) => s.list)]);
    const name = [...names].find((n) => listId(n) === id);
    if (name === undefined) throw new PracticeError("not_found", "No such list");
    const row = lists.find((l) => l.name === name);
    return { name, note: row?.note ?? "", rule: row === undefined || row.rule === null ? null : normalizeSmartRule(row.rule), saved, names };
  }

  async list(site: PracticeSite, learner: Learner, id: string) {
    const [found, pool, standing] = await Promise.all([this.#find(site, learner, id), this.#pool.get(site.orgId), this.store.standing(site.orgId, learner.id)]);
    const kept = found.rule === null ? found.saved.filter((s) => s.list === found.name).flatMap((s) => pool.byId.get(s.problemId) ?? []) : [];
    const { picked, locked } =
      found.rule === null ? { picked: kept.filter((p) => p.kind === "code"), locked: 0 } : await this.#pick(site, learner, found.rule, standing, found.saved.map((s) => s.problemId));
    return { id, name: found.name, note: found.note, fixed: found.name === BOOKMARKS, rule: found.rule, problems: this.#rows(picked, standing), quizzes: this.#rows(kept.filter((p) => p.kind !== "code"), standing), locked };
  }

  /** What a rule would hold now, before the learner keeps it. */
  async preview(site: PracticeSite, learner: Learner, rule: SmartRule) {
    const [{ saved }, standing] = await Promise.all([this.store.lists(site.orgId, learner.id), this.store.standing(site.orgId, learner.id)]);
    const { picked, locked } = await this.#pick(site, learner, normalizeSmartRule(rule), standing, saved.map((s) => s.problemId));
    return { total: picked.length, problems: this.#rows(picked.slice(0, 5), standing), locked };
  }

  #name(name: string): string {
    const clean = name.normalize("NFC").trim().replace(/\s+/g, " ");
    if (!LIST_NAME.test(clean)) throw new PracticeError("invalid", "A list's name is 1 to 60 letters, digits and spaces");
    return clean;
  }

  async createList(site: PracticeSite, learner: Learner, input: { readonly name: string; readonly note: string; readonly rule: SmartRule | null }) {
    const name = this.#name(input.name);
    if (name.toLowerCase() === BOOKMARKS.toLowerCase()) throw new PracticeError("slug_taken", "You have a list by this name");
    const { lists, saved } = await this.store.lists(site.orgId, learner.id);
    if (new Set([...lists.map((l) => l.name), ...saved.map((s) => s.list)]).size >= MAX_LISTS) throw new PracticeError("limit_reached", `Keep ${MAX_LISTS} lists at most`);
    await this.#saving(() => this.store.createList(site.orgId, learner.id, { name, note: input.note.trim(), rule: input.rule === null ? null : normalizeSmartRule(input.rule) }));
    return { id: listId(name), name };
  }

  async changeList(site: PracticeSite, learner: Learner, id: string, input: { readonly name: string; readonly note: string; readonly rule?: SmartRule | undefined }) {
    const found = await this.#find(site, learner, id);
    const name = this.#name(input.name);
    if (found.name === BOOKMARKS && name !== BOOKMARKS) throw new PracticeError("invalid", "Bookmarks keeps its name");
    if (name !== found.name && name.toLowerCase() === BOOKMARKS.toLowerCase()) throw new PracticeError("slug_taken", "You have a list by this name");
    // An ordinary list stays one, and a smart one smart: what each holds is kept in different places.
    const rule = found.rule === null ? null : normalizeSmartRule(input.rule ?? found.rule);
    await this.#saving(() => this.store.changeList(site.orgId, learner.id, found.name, { name, note: input.note.trim(), rule }));
    return { id: listId(name), name };
  }

  async deleteList(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    const found = await this.#find(site, learner, id);
    if (found.name === BOOKMARKS) throw new PracticeError("invalid", "Bookmarks stays; take its problems out one by one");
    await this.store.deleteList(site.orgId, learner.id, found.name);
  }

  async #saving<T>(save: () => Promise<T>): Promise<T> {
    try {
      return await save();
    } catch (error) {
      if (error instanceof ListNameTaken) throw new PracticeError("slug_taken", error.message);
      throw error;
    }
  }

  // --- companies ---------------------------------------------------------------------------------------

  async companies(site: PracticeSite, learner: Learner | null) {
    const [rows, reports, pool, settings] = await Promise.all([this.store.companies(site.orgId, learner?.id ?? null), this.store.reports(site.orgId, this.#today()), this.#pool.get(site.orgId), this.settings(site.orgId)]);
    const by = new Map<string, ReportRow[]>();
    for (const r of reports) if (pool.codeById.has(r.problemId)) by.set(r.companyId, [...(by.get(r.companyId) ?? []), r]);
    const windows = settings.companies.windows;
    return {
      title: settings.companies.title,
      intro: settings.companies.intro,
      windows,
      first: settings.companies.first,
      companies: rows.map((c) => ({
        slug: c.slug,
        name: c.name,
        region: c.region,
        logo: this.#logo(site, c.slug, c.logoAt),
        target: c.target,
        experiences: c.experiences,
        problems: Object.fromEntries(windows.map((w) => [w, (by.get(c.id) ?? []).filter((r) => askedIn(r, w) > 0).length])),
      })),
    };
  }

  /** A company's problems in a window, most reported first; without the paid access a site may ask for, the first few. */
  async company(site: PracticeSite, learner: Learner | null, slug: string, asked: CompanyWindow | undefined) {
    const company = (await this.store.companies(site.orgId, learner?.id ?? null, slug))[0];
    if (company === undefined) throw new PracticeError("not_found", "No such company");
    const [{ patterns }, reports, pool, standing, settings, plus, experiences] = await Promise.all([
      this.base.settings(site.orgId),
      this.store.reports(site.orgId, this.#today(), company.id),
      this.#pool.get(site.orgId),
      learner === null ? [] : this.store.standing(site.orgId, learner.id),
      this.settings(site.orgId),
      this.base.plus.companyAccess(site, learner),
      this.store.experiences(site.orgId, learner?.id ?? null, { company: slug, sort: "recent", limit: 3, offset: 0 }),
    ]);
    const windows = settings.companies.windows;
    const window = asked !== undefined && windows.includes(asked) ? asked : settings.companies.first;
    const rows = mostAsked(pool, reports, window);
    const topics = new Map<string, number>();
    const levels = { easy: 0, medium: 0, hard: 0 };
    for (const { problem } of rows) {
      levels[problem.difficulty]++;
      for (const name of topicsToRead(problem, patternsOfTags(problem.tags, patterns))) topics.set(name, (topics.get(name) ?? 0) + 1);
    }
    const shown = plus.active ? rows : rows.slice(0, FREE_COMPANY_PROBLEMS);
    const status = this.#rows(shown.map((r) => r.problem), standing);
    const solved = new Set(standing.flatMap((s) => (s.solved ? [s.problemId] : [])));
    return {
      slug: company.slug,
      name: company.name,
      about: company.about,
      region: company.region,
      logo: this.#logo(site, company.slug, company.logoAt),
      target: company.target,
      window,
      counts: Object.fromEntries(windows.map((w) => [w, mostAsked(pool, reports, w).length])),
      windows,
      solved: rows.filter((r) => solved.has(r.problem.id)).length,
      problems: shown.map((r, i) => ({ ...status[i]!, times: r.times, lastAsked: r.last })),
      locked: rows.length - shown.length,
      levels,
      topics: [...topics].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12).map(([tag, problems]) => ({ tag, problems })),
      experiences,
    };
  }

  /** Keeps what a company's page shows this learner in a window as a list of its name; what the list had stays. */
  async saveCompany(site: PracticeSite, learner: Learner, slug: string, window: CompanyWindow | undefined) {
    const page = await this.company(site, learner, slug, window);
    if (page.problems.length === 0) throw new PracticeError("invalid", "Nothing was reported in this window");
    const name = page.name.normalize("NFC").replace(/[^\p{L}\p{N} _\-'&()]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60).trim() || "Company";
    const bySlug = (await this.#pool.get(site.orgId)).bySlug;
    const ids = page.problems.slice(0, COMPANY_LIST).map((p) => bySlug.get(p.slug)!.id);
    const saved = await this.#saving(() => this.store.addToList(site.orgId, learner.id, name, ids, MAX_LISTS));
    if (saved === null) throw new PracticeError("limit_reached", `Keep ${MAX_LISTS} lists at most`);
    return { id: listId(saved.name), name: saved.name, added: saved.added, problems: ids.length };
  }

  // --- experiences -------------------------------------------------------------------------------------

  async experiences(site: PracticeSite, learner: Learner | null, filter: ExperienceFilter) {
    const [page, counts, settings] = await Promise.all([this.store.experiences(site.orgId, learner?.id ?? null, filter), this.store.experienceCounts(site.orgId), this.settings(site.orgId)]);
    const { title, intro, rounds, guide } = settings.experiences;
    return { ...page, title, intro, rounds, guide, companies: counts.companies, counts: { experiences: await this.#floor(site.orgId, counts.experiences), companies: await this.#floor(site.orgId, counts.companies.length) } };
  }

  /** The home page's card; `card: false` when staff turned it off or there is nothing to read. */
  async experiencesCard(site: PracticeSite) {
    const settings = (await this.settings(site.orgId)).experiences;
    const counts = settings.card ? await this.store.experienceCounts(site.orgId) : null;
    if (counts === null || counts.experiences === 0) return { card: false, title: settings.title, counts: { experiences: null, companies: null }, latest: [] };
    const latest = settings.cardCount === 0 ? [] : (await this.store.experiences(site.orgId, null, { sort: "recent", limit: settings.cardCount, offset: 0 })).items;
    return {
      card: true,
      title: settings.title,
      counts: { experiences: await this.#floor(site.orgId, counts.experiences), companies: await this.#floor(site.orgId, counts.companies.length) },
      latest: latest.map(({ id, company, role, verdict, rounds }) => ({ id, company, role, verdict, rounds: rounds.length })),
    };
  }

  async experience(site: PracticeSite, learner: Learner | null, id: string) {
    const [found, pool] = await Promise.all([this.store.experience(site.orgId, learner?.id ?? null, id), this.#pool.get(site.orgId)]);
    if (found === null) throw new PracticeError("not_found", "No such write-up");
    const { parts, excerpt: _, ...rest } = found;
    return {
      ...rest,
      parts: parts.map((p) => ({ kind: p.kind, asked: p.asked, problems: p.problemSlugs.flatMap((slug) => { const b = pool.bySlug.get(slug); return b === undefined ? [] : [{ slug, title: b.title, difficulty: b.difficulty }]; }) })),
    };
  }

  async posts(site: PracticeSite, learner: Learner, kind: PostKind | null, page: number, size: number) {
    const [found, settings] = await Promise.all([this.store.posts(site.orgId, learner.id, kind, size, page * size), this.settings(site.orgId)]);
    return { intro: settings.posts.intro, ...found };
  }

  /** Where the proof on a profile comes from, once there is a service that has it. */
  useProof(proofOf: ProofOf): void {
    this.#proofOf = proofOf;
  }
  /** Who knows the projects a learner did here (learn-projects.ts). */
  useBuilt(builtOf: BuiltOf): void {
    this.#builtOf = builtOf;
  }

  async deleteExperience(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    if (!(await this.store.deleteExperience(site.orgId, learner.id, id))) throw new PracticeError("not_found", "Only a write-up of yours that is not published can be deleted; on a published one, take your name off");
  }
  async unnameExperience(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    if (!(await this.store.unnameExperience(site.orgId, learner.id, id))) throw new PracticeError("not_found", "No write-up of yours by that id");
  }

  // --- the profile -------------------------------------------------------------------------------------

  /**
   * The year's activity and what was solved: read for the owner, and for a visitor of an open profile. A visitor's
   * badges leave out one that only an anonymous write-up earned: it would tell who wrote it.
   */
  async #record(orgId: OrgId, learnerId: string, visitor = false) {
    const today = this.#today();
    // Whole India days, back to the same date a year ago.
    const from = new Date(Date.parse(`${today}T00:00:00+05:30`) - 364 * DAY_MS);
    const [{ patterns }, days, years, standing, pool, posts, badges] = await Promise.all([
      this.base.settings(orgId),
      this.store.activity(orgId, learnerId, from),
      this.store.activeYears(orgId, learnerId),
      this.store.standing(orgId, learnerId),
      this.#pool.get(orgId),
      this.store.posts(orgId, learnerId, "experience", 100, 0),
      this.#badgesOf(orgId, learnerId),
    ]);
    const totals = { ...activityTotals(days), bestRun: badges.longest, currentRun: badges.current };
    const solvedIds = new Set(standing.flatMap((s) => (s.solved ? [s.problemId] : [])));
    const levels = noLevels();
    const kinds: Record<SolvedKind, Levels> = { dsa: noLevels(), sql: noLevels(), web: noLevels(), ml: noLevels(), fde: noLevels(), lld: noLevels(), hld: noLevels() };
    const topics = new Map<string, { solved: number; of: number }>();
    for (const p of pool.code) {
      const has = solvedIds.has(p.id);
      levels[p.difficulty].of++;
      if (has) levels[p.difficulty].solved++;
      const kind = kinds[kindOf(p)][p.difficulty];
      kind.of++;
      if (has) kind.solved++;
      for (const tag of topicsToRead(p, patternsOfTags(p.tags, patterns))) {
        const t = topics.get(tag) ?? { solved: 0, of: 0 };
        topics.set(tag, { solved: t.solved + (has ? 1 : 0), of: t.of + 1 });
      }
    }
    const named = posts.posts.filter((p) => p.status === "published" && !p.anonymous).length;
    return {
      today,
      days,
      years: [...years],
      totals,
      levels,
      kinds,
      topics: [...topics].map(([tag, t]) => ({ tag, ...t })).sort((a, b) => b.solved - a.solved || b.of - a.of || a.tag.localeCompare(b.tag)).slice(0, 40),
      badges: badges.earned.filter((b) => !visitor || b.writeUps === null || b.writeUps <= named).map(({ id, title, line, art, tone }) => ({ id, title, line, art, tone })),
    };
  }

  /** One calendar year of the learner's activity, India's days: what the year's drop-down shows of a past year. */
  async activityOf(site: PracticeSite, learnerId: string, year: number) {
    const start = (y: number) => new Date(Date.parse(`${y}-01-01T00:00:00+05:30`));
    return { year, days: await this.store.activity(site.orgId, learnerId, start(year), start(year + 1)) };
  }

  /** The same of an open profile, for anyone, while its owner shows the year. */
  async publicActivity(site: PracticeSite, username: string, year: number) {
    const stored = await this.store.openProfile(site.orgId, username.toLowerCase());
    const [settings, config] = await Promise.all([this.settings(site.orgId), this.base.settings(site.orgId)]);
    if (stored === null || !this.#shown(settings, config).includes("consistency") || normalizeProfile(stored.body).keptBack.includes("consistency")) throw new PracticeError("not_found", "No such profile");
    return this.activityOf(site, stored.learnerId, year);
  }

  /** The streak first: it works out a learner nobody has yet, and the badges with it. */
  async #badgesOf(orgId: OrgId, learnerId: string) {
    const { current, longest } = await this.#badges.streak.shown(orgId, learnerId);
    return { current, longest, earned: await this.#badges.earned(orgId, learnerId) };
  }

  /** The sections staff show, without the badges while Achievements is off, and what only the profile's own page has while that is off. */
  #shown(settings: SpaceSettings, config: LearnConfig): ProfileSectionId[] {
    const badges = config.screens.some((s) => s.id === "achievements" && s.state === "on");
    return settings.profile.sections.filter((s) => s.on && (s.id !== "badges" || badges) && (config.features.profilePage || PROFILE_PAGE_NOTICE[s.id] === undefined) && (config.features.verified || s.id !== "proof") && (config.features.projects || s.id !== "built")).map((s) => s.id);
  }

  async profile(site: PracticeSite, learner: Learner) {
    const [name, under18, stored, record, settings, account, config] = await Promise.all([this.base.community.usernameState(site.orgId, learner.id), this.store.saidUnder18(site.orgId, learner.id), this.store.profile(site.orgId, learner.id), this.#record(site.orgId, learner.id), this.settings(site.orgId), this.base.community.myProfile(site, learner), this.base.settings(site.orgId)]);
    return {
      name: learner.name,
      joinedAt: learner.createdAt,
      intro: settings.profile.intro,
      sections: this.#shown(settings, config),
      body: stored === null ? EMPTY_PROFILE : normalizeProfile(stored.body),
      ...record,
      open: this.#open(stored, account.username, config, under18, name),
    };
  }

  #open(stored: StoredProfile | null, username: string | null, config: LearnConfig, under18: boolean, name: { readonly changesFrom: string | null; readonly was: string | null }) {
    const { publicProfile: allowed, profilePage } = config.features;
    return {
      ...name,
      /** The profile's own page, where the site has them; else its address is Learn's. */
      page: allowed && profilePage && username !== null ? `/u/${username}` : null,
      /** Staff let learners open their profiles on this site. */
      allowed,
      on: (stored?.public ?? false) && !under18,
      /** They told a contest they are under 18, before or after opening it: nobody else sees it, and it cannot be opened. */
      under18,
      username,
      views: stored?.views ?? 0,
      closedByStaff: stored === null || stored.hiddenAt === null ? null : stored.hiddenReason || "Hidden by the site's team",
      /** The words were changed since the learner agreed. */
      noticeOld: profilePage && stored !== null && stored.public && stored.noticeVersion < (config.features.projects ? PROFILE_NOTICE_VERSION : 2),
    };
  }

  async saveProfile(site: PracticeSite, learner: Learner, input: unknown): Promise<ProfileBody> {
    return normalizeProfile((await this.store.saveProfileBody(site.orgId, learner.id, normalizeProfile(input))).body);
  }

  /** Opens the profile to anyone with its address, or closes it. Closing also closes the older pages' one. */
  async setOpen(site: PracticeSite, learner: Learner, input: { readonly on: false } | { readonly on: true; readonly username: string; readonly adult: true; /** The version of the words the learner read; a client from before the second sends none. */ readonly notice?: number | undefined }) {
    const account = await this.base.community.myProfile(site, learner);
    if (!input.on) {
      const stored = await this.store.setOpen(site.orgId, learner.id, null, new Date(this.base.now()));
      if (account.username !== null && account.public) await this.base.community.saveProfile(site, learner, { username: account.username, public: false, bio: account.bio });
      return this.#open(stored, account.username, await this.base.settings(site.orgId), await this.store.saidUnder18(site.orgId, learner.id), await this.base.community.usernameState(site.orgId, learner.id));
    }
    const username = input.username.trim().toLowerCase();
    if (!usernameChosenOk(username)) throw new PracticeError("invalid", "A username is 3 to 30 small letters, digits and -, starting with a letter or digit");
    if (usernameReserved(username) && username !== account.username) throw new PracticeError("slug_taken", "That username is taken");
    if (await this.store.saidUnder18(site.orgId, learner.id)) throw new PracticeError("invalid", "You told a contest that you are under 18, so your profile stays private");
    // The name first: if it is taken, nothing is opened.
    await this.base.community.saveProfile(site, learner, { username, public: account.public, bio: account.bio });
    const stored = await this.store.setOpen(site.orgId, learner.id, { notice: Math.min(input.notice ?? 1, PROFILE_NOTICE_VERSION) }, new Date(this.base.now()));
    return this.#open(stored, username, await this.base.settings(site.orgId), false, await this.base.community.usernameState(site.orgId, learner.id));
  }

  /** An open profile, as anyone with its address sees it: only the sections the site shows and its owner did not keep back. */
  async publicProfile(site: PracticeSite, username: string, reader: { readonly learner: Learner | null; readonly ip: string }) {
    const stored = await this.store.openProfile(site.orgId, username.toLowerCase());
    if (stored === null) throw new PracticeError("not_found", "No such profile");
    const view = await this.view(site.orgId, stored);
    if (reader.learner?.id !== stored.learnerId && this.#firstToday(stored.learnerId, reader.learner?.id ?? reader.ip)) await this.store.addView(site.orgId, stored.learnerId);
    return { username: username.toLowerCase(), ...view };
  }

  /** What an open profile shows, on any page of it: what its owner keeps back, and what staff do not show, is left out here. */
  async view(orgId: OrgId, stored: StoredProfile & { readonly name: string; readonly joinedAt: string }, record?: Awaited<ReturnType<LearnSpace["recordOf"]>>) {
    const [got, settings, config] = await Promise.all([record ?? this.recordOf(orgId, stored.learnerId), this.settings(orgId), this.base.settings(orgId)]);
    record = got;
    const body = normalizeProfile(stored.body);
    // What the notice they agreed to did not name waits until they agree to a later one.
    const sections = this.#shown(settings, config).filter((id) => !body.keptBack.includes(id) && stored.noticeVersion >= (PROFILE_PAGE_NOTICE[id] ?? 1));
    const shows = (id: ProfileSectionId) => sections.includes(id);
    return {
      name: stored.name,
      joinedAt: stored.joinedAt,
      sections,
      today: record.today,
      // What is kept back is left out here, not only on the page.
      days: shows("consistency") ? record.days : [],
      years: shows("consistency") ? record.years : [],
      totals: shows("consistency") ? record.totals : null,
      levels: shows("progress") ? record.levels : null,
      kinds: shows("progress") ? record.kinds : null,
      topics: shows("topics") ? record.topics : [],
      badges: shows("badges") ? record.badges : [],
      body: {
        headline: body.headline,
        about: body.about,
        cover: body.cover,
        skills: shows("skills") ? body.skills : [],
        projects: shows("projects") ? body.projects : [],
        work: shows("work") ? body.work : [],
        education: shows("education") ? body.education : [],
        coding: shows("coding") ? body.coding : [],
        social: shows("social") ? body.social : [],
        other: shows("other") ? body.other : [],
        keptBack: [],
        listed: body.listed,
      } satisfies ProfileBody,
    };
  }

  /** An open profile's numbers, as others may see them. */
  recordOf(orgId: OrgId, learnerId: string) {
    return this.#record(orgId, learnerId, true);
  }
  /** What only the profile's own page has: the contests, the proof and the projects done here, of a learner who shows them. */
  async pageParts(orgId: OrgId, learnerId: string) {
    const other = <T>(what: string, nothing: T) => (error: unknown): T => {
      this.base.warn(`Learn space: a profile's ${what} was not read (${error instanceof Error ? error.name : typeof error})`);
      return nothing;
    };
    const [contests, proof, built] = await Promise.all([
      this.base.community.contestsOf(orgId, learnerId),
      // These are other services': without one the page still opens, without that part.
      this.#proofOf(orgId, learnerId).catch(other("proof", null)),
      this.#builtOf(orgId, learnerId).catch(other("projects", [])),
    ]);
    return { contests, proof, built };
  }
  /** Counts a reader once a day. */
  async countView(orgId: OrgId, learnerId: string, reader: string): Promise<void> {
    if (this.#firstToday(learnerId, reader)) await this.store.addView(orgId, learnerId);
  }

  /** Whether this reader is new to the profile today, on this server. */
  #firstToday(profile: string, reader: string): boolean {
    const day = this.#today();
    if (this.#seen.day !== day) this.#seen = { day, keys: new Set() };
    const key = createHmac("sha256", `${this.base.secret}:profile-views:${day}`).update(`${profile}\n${reader}`).digest("base64url").slice(0, 22);
    if (this.#seen.keys.has(key) || this.#seen.keys.size >= 100_000) return false;
    this.#seen.keys.add(key);
    return true;
  }

  // --- staff -------------------------------------------------------------------------------------------

  async staffSettings(orgId: OrgId) {
    const stored = await this.store.settings(orgId);
    return { config: normalizeSpaceSettings(stored?.config), version: stored?.version ?? 0, updatedBy: stored?.updatedBy ?? null, updatedAt: stored?.updatedAt ?? null, recipes: await this.recipes(orgId), recipesMark: recipesMark(await this.store.recipes(orgId, true)) };
  }
  async saveSettings(orgId: OrgId, config: unknown, version: number, by: string) {
    await this.store.saveSettings(orgId, normalizeSpaceSettings(config), by, version);
    this.#settings.forget(orgId);
    return this.staffSettings(orgId);
  }
  async saveRecipes(orgId: OrgId, recipes: readonly { readonly id?: string | undefined; readonly title: string; readonly what: string; readonly rule: unknown; readonly shown: boolean }[], expected: string) {
    const ids = new Set<string>();
    await this.store.saveRecipes(
      orgId,
      recipes.map((r) => {
        const id = r.id !== undefined && !ids.has(r.id) ? r.id : this.store.newId();
        ids.add(id);
        return { id, title: r.title.trim(), what: r.what.trim(), rule: normalizeSmartRule(r.rule), shown: r.shown };
      }),
      expected,
    );
    return { recipes: await this.recipes(orgId), recipesMark: recipesMark(await this.store.recipes(orgId, true)) };
  }
}
