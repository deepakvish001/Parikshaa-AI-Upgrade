import { familyOf, USERNAME_CHANGE_DAYS, usernameReserved, type OrgId, type ProfileSectionId } from "@parikshaa/core";
import {
  CommunitySlugTaken,
  RATINGS_MAX,
  UsernameTaken,
  UsernameTooSoon,
  type UsernameOwner,
  practiceLearner,
  practiceStaff,
  type Company,
  type CompanyRegion,
  type Experience,
  type ExperienceRound,
  type Learner,
  type ProblemBrief,
  type PracticeSite,
  type PracticeStore,
  type PrepCommunityStore,
  type PrepStore,
  type StoreOrder,
  type FlagReason,
  StoreItemChanged,
  type StoreItemDraft,
} from "@parikshaa/store";
import { achievementCard, type CardFormat, type CardLanguage } from "./achievement-card.js";
import { patternCounts } from "./patterns.js";
import { PracticeError, istDay, refuseReserved, scoreboard, slugOf, streaks, type ProblemCompanyEntry } from "./practice.js";
import { addDays } from "./prep-plan.js";
import type { PrepPlus } from "./prep-plus.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * Prep, together (ROADMAP §16): which companies ask what, what learners say
 * their interviews were like, a store to spend coins in, and a rating from
 * contests.
 *
 * A company's page is counted from reports — staff's, and each published
 * experience's — so "asked 4 times in 60 days" is a count, not a claim typed
 * in. With Plus on, a learner without it sees a company's five most asked
 * problems; the rest are Plus.
 *
 * Ratings are made lazily: the first read after a contest ends rates it, once,
 * in the order contests ended.
 */

export const START_RATING = 1500;
/** How far one contest moves a rating, at most, against a field of equals. */
const K = 64;
/** A company page's free share when the site sells Plus. */
export const FREE_COMPANY_PROBLEMS = 5;
/** Readiness for a company: of its this many most asked problems (the last 180 days), how many are solved. */
export const READINESS_TOP = 50;
/** Problems from target companies a study plan puts in its last days, at most. */
export const PLAN_COMPANY_PROBLEMS = 10;
export const EXPERIENCE_COINS = 100;
/** Companies one learner may aim for. */
const MOST_TARGETS = 10;
/** A learner's orders on the store's page: the newest. */
const ORDERS_SHOWN = 100;
const orderView = ({ id, title, priceCoins, status, note, courier, tracking, createdAt, closedAt }: StoreOrder) => ({ id, title, priceCoins, status, note, courier, tracking, createdAt, closedAt });
/** Coins for a contest's first ten, in prize order (see `prizeOrder`), once it has ended. Only for those who solved something. */
/** How long after a practice contest's end its ranks are settled: longer than an answer sent in its last second waits for the judge and runs. */
export const CONTEST_SETTLES_MS = 5 * 60_000;
export const CONTEST_RANK_COINS: readonly number[] = [100, 75, 50, 30, 30, 20, 20, 20, 20, 20];

/**
 * The order a contest's prizes go in: the scoreboard's, with a tie (same
 * problems, same penalty minutes) broken by whoever made their last accepted
 * solve sooner, to the millisecond. A short contest ties many on the board;
 * prizes still go to ten. Only those who solved something.
 */
export function prizeOrder<R extends { readonly learnerId: string; readonly rank: number; readonly solved: number; readonly name: string }>(
  contest: { readonly startsAt: string; readonly endsAt: string; readonly problemIds: readonly string[] },
  board: readonly R[],
  submissions: readonly { readonly learnerId: string; readonly problemId: string; readonly status: string; readonly createdAt: string }[],
): R[] {
  const start = Date.parse(contest.startsAt);
  const end = Date.parse(contest.endsAt);
  const firstSolve = new Map<string, number>();
  for (const s of submissions) {
    const at = Date.parse(s.createdAt);
    if (s.status !== "passed" || at < start || at >= end || !contest.problemIds.includes(s.problemId)) continue;
    const key = `${s.learnerId}\u0000${s.problemId}`;
    if (!firstSolve.has(key) || at < firstSolve.get(key)!) firstSolve.set(key, at);
  }
  const lastSolve = new Map<string, number>();
  for (const [key, at] of firstSolve) {
    const learnerId = key.split("\u0000")[0]!;
    lastSolve.set(learnerId, Math.max(lastSolve.get(learnerId) ?? 0, at));
  }
  return board
    .filter((r) => r.solved > 0)
    .sort((a, b) => a.rank - b.rank || (lastSolve.get(a.learnerId) ?? end) - (lastSolve.get(b.learnerId) ?? end) || a.name.localeCompare(b.name));
}
/** How old an account must be before it spends coins: coins farmed by a new account wait. */
export const STORE_MIN_AGE_DAYS = 14;
export const WINDOWS = [30, 60, 180] as const;
export type Window = (typeof WINDOWS)[number] | "all";

/**
 * Elo against every other contestant: each pairing scores 1, ½ or 0 by rank,
 * against what the ratings expected. The changes sum to about nothing.
 */
export function rateContest<T extends { readonly learnerId: string; readonly rank: number; readonly before: number }>(rows: readonly T[]): (T & { readonly after: number })[] {
  if (rows.length < 2) return rows.map((r) => ({ ...r, after: r.before }));
  return rows.map((a) => {
    let expected = 0;
    let actual = 0;
    for (const b of rows) {
      if (b === a) continue;
      expected += 1 / (1 + 10 ** ((b.before - a.before) / 400));
      actual += a.rank < b.rank ? 1 : a.rank === b.rank ? 0.5 : 0;
    }
    return { ...a, after: Math.max(0, a.before + Math.round((K * (actual - expected)) / (rows.length - 1))) };
  });
}

/** A rating's name. */
export function titleOf(rating: number | null): string {
  if (rating === null) return "Unrated";
  if (rating >= 2200) return "Grandmaster";
  if (rating >= 1900) return "Master";
  if (rating >= 1600) return "Expert";
  if (rating >= 1400) return "Coder";
  if (rating >= 1200) return "Learner";
  return "Newbie";
}

export interface Achievement {
  readonly id: string;
  readonly have: number;
  readonly need: number;
  readonly earned: boolean;
}

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const CHANGE_MS = USERNAME_CHANGE_DAYS * 86_400_000;
const dayWords = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const USERNAME = /^[a-z0-9][a-z0-9_-]{2,29}$/;
/** Stories one learner may have waiting for staff at once. */
const MAX_PENDING_STORIES = 2;
/** A logo is at most this many bytes: small enough to keep in the database. */
export const LOGO_MAX_BYTES = 100 * 1024;
const LOGO_TYPES = {
  "image/png": (b: Uint8Array) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  "image/jpeg": (b: Uint8Array) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/webp": (b: Uint8Array) => String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP",
} as const;
/** Write-ups one learner may have waiting for staff at once. */
const MAX_PENDING = 5;

export class PrepCommunity {
  readonly #practice: PracticeStore;
  readonly #prep: PrepStore;
  readonly #store: PrepCommunityStore;
  readonly #plus: PrepPlus | null;
  readonly #now: () => number;
  readonly #publicUrl: string;
  readonly #profilesOpen: (orgId: OrgId) => Promise<boolean>;
  #streakOf = async (orgId: OrgId, learnerId: string): Promise<{ readonly current: number; readonly longest: number }> =>
    streaks((await this.#practice.progress(practiceLearner(orgId, learnerId))).days, this.#today());

  constructor(options: { practice: PracticeStore; prep: PrepStore; store: PrepCommunityStore; plus?: PrepPlus | null; now?: () => number; publicUrl?: string; /** Whether the site lets profiles open at all (Learn's feature `publicProfile`). Not given: none opens. */ profilesOpen?: (orgId: OrgId) => Promise<boolean> }) {
    this.#practice = options.practice;
    this.#prep = options.prep;
    this.#store = options.store;
    this.#plus = options.plus ?? null;
    this.#now = options.now ?? (() => Date.now());
    this.#publicUrl = (options.publicUrl ?? "").replace(/\/$/, "");
    this.#profilesOpen = options.profilesOpen ?? (async () => false);
  }

  readonly clock = (): number => this.#now();

  #today(): string {
    return istDay(this.#now());
  }

  /** Plus, or a Company Pass, opens every company's full list. */
  async #holdsPlus(site: PracticeSite, learner: Learner | null): Promise<boolean> {
    return this.#plus === null ? true : (await this.#plus.companyAccess(site, learner)).active;
  }

  /** A company's published problems, most asked in the last 180 days first. */
  async #ranked(site: PracticeSite, companyId: string): Promise<readonly ProblemBrief[]> {
    const scope = practiceLearner(site.orgId, null);
    const reports = await this.#store.reports(scope, companyId);
    const problems = await this.#practice.problemBriefsByIds(scope, reports.map((r) => r.problemId));
    const byId = new Map(problems.filter((p) => p.published).map((p) => [p.id, p]));
    const since = addDays(this.#today(), -180);
    const asked = new Map<string, { times: number; last: string }>();
    for (const r of reports) {
      if (!byId.has(r.problemId) || r.reportedOn < since) continue;
      const seen = asked.get(r.problemId) ?? { times: 0, last: r.reportedOn };
      asked.set(r.problemId, { times: seen.times + 1, last: seen.last > r.reportedOn ? seen.last : r.reportedOn });
    }
    return [...asked.entries()]
      .sort((a, b) => b[1].times - a[1].times || b[1].last.localeCompare(a[1].last) || byId.get(a[0])!.title.localeCompare(byId.get(b[0])!.title))
      .map(([id]) => byId.get(id)!);
  }

  /** Of a company's most asked problems, how many this learner has solved. */
  /**
   * For the problem list's company filter and its "most asked" view: each problem's companies, as this learner may
   * see them — a company's top five in the last 180 days without Plus or a Company Pass, all of them with one — and
   * `asked`, how many times those companies were reported asking it in the 180 days (a company the learner may not
   * see adds nothing, so nothing locked leaks through the number). The filter shows nothing the company page would not.
   */
  async problemCompanies(site: PracticeSite, learner: Learner | null): Promise<ReadonlyMap<string, ProblemCompanyEntry>> {
    const scope = practiceLearner(site.orgId, null);
    const [companies, reports, plus] = await Promise.all([this.#store.companies(scope), this.#store.reports(scope), this.#holdsPlus(site, learner)]);
    // Only which reported problems are shown: their briefs by id (the learner's scope reads the published ones alone).
    const problems = await this.#practice.problemBriefsByIds(scope, reports.map((r) => r.problemId));
    const published = new Set(problems.filter((p) => p.published && familyOf(p.slug) === "dsa").map((p) => p.id));
    const since = addDays(this.#today(), -180);
    const out = new Map<string, { companies: { slug: string; name: string }[]; asked: number }>();
    for (const company of companies) {
      const asked = new Map<string, { times: number; last: string }>();
      for (const r of reports) {
        if (r.companyId !== company.id || !published.has(r.problemId) || r.reportedOn < since) continue;
        const seen = asked.get(r.problemId) ?? { times: 0, last: r.reportedOn };
        asked.set(r.problemId, { times: seen.times + 1, last: seen.last > r.reportedOn ? seen.last : r.reportedOn });
      }
      const ranked = [...asked.entries()].sort((a, b) => b[1].times - a[1].times || b[1].last.localeCompare(a[1].last)).map(([id]) => id);
      for (const id of plus ? ranked : ranked.slice(0, FREE_COMPANY_PROBLEMS)) {
        const entry = out.get(id) ?? { companies: [], asked: 0 };
        entry.companies.push({ slug: company.slug, name: company.name });
        entry.asked += asked.get(id)!.times;
        out.set(id, entry);
      }
    }
    return out;
  }

  async #readiness(site: PracticeSite, companyId: string, solved: ReadonlySet<string>) {
    const top = (await this.#ranked(site, companyId)).slice(0, READINESS_TOP);
    const done = top.filter((p) => solved.has(p.id)).length;
    return { solved: done, of: top.length, percent: top.length === 0 ? 0 : Math.round((done / top.length) * 100) };
  }

  // --- the companies a learner aims for -----------------------------------------------------

  async targets(site: PracticeSite, learner: Learner) {
    const scope = practiceLearner(site.orgId, learner.id);
    const [ids, companies, progress] = await Promise.all([this.#store.targets(scope), this.#store.companies(scope), this.#practice.progress(scope)]);
    const solved = new Set(progress.solved.map((s) => s.problemId));
    const byId = new Map(companies.map((c) => [c.id, c]));
    const out = [];
    for (const id of ids) {
      const c = byId.get(id);
      if (c !== undefined) out.push({ slug: c.slug, name: c.name, readiness: await this.#readiness(site, c.id, solved) });
    }
    return out;
  }

  async setTarget(site: PracticeSite, learner: Learner, slug: string, on: boolean): Promise<void> {
    const company = await this.#company(site, slug);
    const scope = practiceLearner(site.orgId, learner.id);
    if (on && !(await this.#store.targets(scope)).includes(company.id) && (await this.#store.targets(scope)).length >= MOST_TARGETS) {
      throw new PracticeError("limit_reached", `Aim for ${MOST_TARGETS} companies at most`);
    }
    await this.#store.setTarget({ ...scope, learnerId: learner.id }, company.id, on);
  }

  /**
   * "Start this company's list": aim for the company, and save its most asked
   * problems to a list of its name — all of them with Plus or a Company Pass,
   * the free few without.
   */
  async startList(site: PracticeSite, learner: Learner, slug: string) {
    const company = await this.#company(site, slug);
    await this.setTarget(site, learner, slug, true);
    const ranked = (await this.#ranked(site, company.id)).slice(0, READINESS_TOP);
    const open = await this.#holdsPlus(site, learner);
    const shown = open ? ranked : ranked.slice(0, FREE_COMPANY_PROBLEMS);
    const name = company.name.replace(/[^\p{L}\p{N} _\-'&()]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "Company";
    const scope = practiceLearner(site.orgId, learner.id);
    for (const p of shown) await this.#prep.save(scope, name, p.id);
    return { list: name, added: shown.length, locked: ranked.length - shown.length };
  }

  /**
   * What the learner's target companies ask and they have not solved, for a plan: from each company in turn, its most
   * asked first, each problem once with the companies it was asked at. Published ones only, and without Plus or a
   * Company Pass only the share a company page shows free. `also`: companies about to join the targets, by address (the
   * plan page's preview, for a visitor too).
   */
  async targetQuestions(site: PracticeSite, learner: Learner | null, also: readonly string[] = []): Promise<readonly { readonly problem: ProblemBrief; readonly askedBy: readonly string[] }[]> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const targets = await this.#store.targets(scope);
    if (targets.length === 0 && also.length === 0) return [];
    const [progress, open, companies] = await Promise.all([this.#practice.progress(scope), this.#holdsPlus(site, learner), this.#store.companies(scope)]);
    const ids = [...new Set([...targets, ...also.flatMap((slug) => companies.find((c) => c.slug === slug)?.id ?? [])])].slice(0, MOST_TARGETS);
    const solved = new Set(progress.solved.map((s) => s.problemId));
    const names = new Map(companies.map((c) => [c.id, c.name]));
    const lists = await Promise.all(ids.map(async (id) => ({ name: names.get(id) ?? "", problems: (await this.#ranked(site, id)).slice(0, open ? undefined : FREE_COMPANY_PROBLEMS) })));
    const out = new Map<string, { readonly problem: ProblemBrief; readonly askedBy: string[] }>();
    // Take from each company in turn, so every target is in the plan.
    for (let i = 0; lists.some((l) => l.problems.length > i); i++) {
      for (const { problems } of lists) {
        const p = problems[i];
        if (p !== undefined && familyOf(p.slug) === "dsa" && !solved.has(p.id) && !out.has(p.id)) out.set(p.id, { problem: p, askedBy: lists.filter((l) => l.name !== "" && l.problems.some((x) => x.id === p.id)).map((l) => l.name) });
      }
    }
    return [...out.values()];
  }

  /** For a new study plan of one track: the first of the target companies' problems. */
  async targetProblems(site: PracticeSite, learner: Learner): Promise<readonly string[]> {
    return (await this.targetQuestions(site, learner)).slice(0, PLAN_COMPANY_PROBLEMS).map((q) => q.problem.id);
  }

  // --- companies ------------------------------------------------------------------------------

  async companies(site: PracticeSite) {
    const scope = practiceLearner(site.orgId, null);
    // Counted as its filter on DSA Problems lists them, by the database: nothing of a report or a write-up is read for its number.
    const [companies, counts, logos] = await Promise.all([this.#store.companies(scope), this.#store.companyCounts(site.orgId, addDays(this.#today(), -180)), this.#store.logoVersions(scope)]);
    return companies.map((c) => ({
      slug: c.slug,
      name: c.name,
      problems: counts.get(c.id)?.problems ?? 0,
      experiences: counts.get(c.id)?.experiences ?? 0,
      logo: this.#logoUrl(site, c.slug, logos.get(c.id)),
      // Staff's (prep_companies.region, 0100): the practice page's Global / India panel.
      region: c.region,
    }));
  }

  /** A company's logo's address, versioned so a new one is fetched; null without one. */
  #logoUrl(site: PracticeSite, slug: string, version: string | undefined): string | null {
    return version === undefined ? null : `/api/practice/${site.slug}/companies/${slug}/logo?v=${Date.parse(version)}`;
  }

  async logo(site: PracticeSite, slug: string) {
    const company = await this.#company(site, slug);
    const logo = await this.#store.logo(practiceLearner(site.orgId, null), company.id);
    if (logo === null) throw new PracticeError("not_found", "This company has no logo");
    return logo;
  }

  /** Staff give a company its logo (PNG, JPEG or WebP, checked by its bytes, at most 100 KB), or take it away. */
  async setLogo(orgId: OrgId, companyId: string, logo: { mime: string; data: string } | null): Promise<void> {
    if (!(await this.#store.companies(practiceStaff(orgId))).some((c) => c.id === companyId)) throw new PracticeError("not_found", "No such company");
    if (logo === null) return this.#store.setLogo(orgId, companyId, null, new Date(this.#now()));
    const check = Object.hasOwn(LOGO_TYPES, logo.mime) ? LOGO_TYPES[logo.mime as keyof typeof LOGO_TYPES] : undefined;
    if (check === undefined) throw new PracticeError("invalid", "A logo is a PNG, JPEG or WebP image");
    const bytes = Uint8Array.from(Buffer.from(logo.data, "base64"));
    if (bytes.length === 0 || bytes.length > LOGO_MAX_BYTES) throw new PracticeError("invalid", "A logo is at most 100 KB");
    if (!check(bytes)) throw new PracticeError("invalid", "That file is not the image it says it is");
    await this.#store.setLogo(orgId, companyId, { mime: logo.mime as keyof typeof LOGO_TYPES, bytes }, new Date(this.#now()));
  }

  async #company(site: PracticeSite, slug: string): Promise<Company> {
    const found = (await this.#store.companies(practiceLearner(site.orgId, null))).find((c) => c.slug === slug);
    if (found === undefined) throw new PracticeError("not_found", "No such company");
    return found;
  }

  /** A company's questions in a window, most asked first, with the topics and difficulties they cover. */
  async company(site: PracticeSite, slug: string, learner: Learner | null, window: Window) {
    const company = await this.#company(site, slug);
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [reports, progress, plus, experiences, logos] = await Promise.all([
      this.#store.reports(scope, company.id),
      learner === null ? null : this.#practice.progress(scope),
      this.#holdsPlus(site, learner),
      this.experiences(site, learner, slug),
      this.#store.logoVersions(practiceLearner(site.orgId, null)),
    ]);
    const problems = await this.#practice.problemBriefsByIds(practiceLearner(site.orgId, null), reports.map((r) => r.problemId));
    const byId = new Map(problems.filter((p) => p.published).map((p) => [p.id, p]));
    const today = this.#today();
    const inWindow = (w: Window) => (w === "all" ? () => true : (day: string) => day >= addDays(today, -w));
    const counts = Object.fromEntries(
      [...WINDOWS, "all" as const].map((w) => [String(w), new Set(reports.filter((r) => byId.has(r.problemId) && inWindow(w)(r.reportedOn)).map((r) => r.problemId)).size]),
    );
    const asked = new Map<string, { times: number; last: string }>();
    for (const r of reports) {
      if (!byId.has(r.problemId) || !inWindow(window)(r.reportedOn)) continue;
      const seen = asked.get(r.problemId) ?? { times: 0, last: r.reportedOn };
      asked.set(r.problemId, { times: seen.times + 1, last: seen.last > r.reportedOn ? seen.last : r.reportedOn });
    }
    const solved = new Set(progress?.solved.map((s) => s.problemId) ?? []);
    const rows = [...asked.entries()]
      .map(([id, a]) => ({ problem: byId.get(id)!, ...a }))
      .sort((a, b) => b.times - a.times || b.last.localeCompare(a.last) || a.problem.title.localeCompare(b.problem.title));
    const topics = new Map<string, number>();
    const difficulty = { easy: 0, medium: 0, hard: 0 };
    for (const { problem } of rows) {
      difficulty[problem.difficulty]++;
      for (const tag of problem.tags) topics.set(tag, (topics.get(tag) ?? 0) + 1);
    }
    const shown = plus ? rows : rows.slice(0, FREE_COMPANY_PROBLEMS);
    const target = learner === null ? false : (await this.#store.targets(practiceLearner(site.orgId, learner.id))).includes(company.id);
    return {
      slug: company.slug,
      name: company.name,
      about: company.about,
      readiness: learner === null ? null : await this.#readiness(site, company.id, solved),
      target,
      window: String(window),
      counts,
      problems: shown.map(({ problem, times, last }) => ({
        slug: problem.slug,
        title: problem.title,
        difficulty: problem.difficulty,
        tags: problem.tags,
        times,
        lastAsked: last,
        solved: solved.has(problem.id),
      })),
      locked: rows.length - shown.length,
      topics: [...topics.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag, problems]) => ({ tag, problems })),
      // The ideas behind the tags, with how many of each the learner has solved: where they are weak.
      patterns: patternCounts(
        rows.map((r) => r.problem),
        solved,
      ),
      difficulty,
      experiences,
      logo: this.#logoUrl(site, company.slug, logos.get(company.id)),
    };
  }

  // --- experiences ---------------------------------------------------------------------------------

  async experiences(site: PracticeSite, learner: Learner | null, companySlug?: string) {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const company = companySlug === undefined ? undefined : await this.#company(site, companySlug);
    const [list, voted, flagged, companies] = await Promise.all([
      this.#store.experiences(scope, company === undefined ? {} : { companyId: company.id }),
      this.#store.myVotes(scope),
      this.#store.myFlags(scope),
      this.#store.companies(scope),
    ]);
    const titles = await this.#titles(site.orgId, list);
    const names = new Map(companies.map((c) => [c.id, c]));
    // No name of one who told a contest that they are under 18.
    const young = await this.#store.under18(site.orgId, list.map((e) => e.learnerId));
    // Published ones, and the learner's own whatever their state.
    return list
      .filter((e) => e.status === "published" || (learner !== null && e.learnerId === learner.id))
      .map((e) => ({ ...this.#view(e, names.get(e.companyId), learner, voted.has(e.id), titles), ...(young.has(e.learnerId) ? { author: "Anonymous" } : {}), flagged: flagged.has(e.id) }));
  }

  /** The titles of the published problems these write-ups name, by address, so a round names its problems in words. */
  #titles(orgId: OrgId, of: readonly { readonly rounds: readonly ExperienceRound[] }[]): Promise<ReadonlyMap<string, string>> {
    // A learner's scope reads no other than the published ones.
    return this.#practice.titlesAt(practiceLearner(orgId, null), of.flatMap((e) => e.rounds.flatMap((r) => r.problemSlugs)));
  }

  #view(e: Experience, company: Company | undefined, learner: Learner | null, voted: boolean, titles: ReadonlyMap<string, string>) {
    return {
      id: e.id,
      company: { slug: company?.slug ?? "", name: company?.name ?? "" },
      role: e.role,
      interviewed: e.interviewed,
      verdict: e.verdict,
      rounds: e.rounds.map((r) => ({ ...r, problems: r.problemSlugs.filter((slug) => titles.has(slug)).map((slug) => ({ slug, title: titles.get(slug)! })) })),
      tips: e.tips,
      author: e.authorName,
      status: e.status,
      votes: e.votes,
      voted,
      mine: learner !== null && e.learnerId === learner.id,
      at: e.publishedAt ?? e.createdAt,
    };
  }

  async submitExperience(
    site: PracticeSite,
    learner: Learner,
    input: { company: string; role: string; interviewed: string; verdict: Experience["verdict"]; rounds: readonly ExperienceRound[]; tips: string; anonymous: boolean },
  ) {
    const company = await this.#company(site, input.company);
    if (!MONTH.test(input.interviewed) || input.interviewed > this.#today().slice(0, 7)) throw new PracticeError("invalid", "When was the interview? A month, not in the future.");
    if (input.rounds.length === 0) throw new PracticeError("invalid", "Say what at least one round was like");
    const published = await this.#titles(site.orgId, [input]);
    const unknown = input.rounds.flatMap((r) => r.problemSlugs).filter((s) => !published.has(s));
    if (unknown.length > 0) throw new PracticeError("invalid", `Not a problem on this site: ${unknown.join(", ")}`);
    const saved = await this.#store.addExperience(practiceLearner(site.orgId, learner.id), {
      companyId: company.id,
      role: input.role.trim(),
      interviewed: input.interviewed,
      verdict: input.verdict,
      rounds: input.rounds.map((r) => ({ kind: r.kind.trim(), asked: r.asked.trim(), problemSlugs: [...new Set(r.problemSlugs)] })),
      tips: input.tips.trim(),
      authorName: input.anonymous ? "Anonymous" : learner.name,
    }, MAX_PENDING);
    if (saved === null) throw new PracticeError("too_many_runs", `You have ${MAX_PENDING} write-ups waiting to be read. Send more once those are.`);
    return this.#view(saved, company, learner, false, published);
  }

  /** Flag a published write-up as fake, rude or about the wrong company: once each; three holds it for staff. */
  async flag(site: PracticeSite, learner: Learner, id: string, reason: FlagReason, note: string) {
    const text = note.trim();
    if (text.length > 500) throw new PracticeError("invalid", "A note is at most 500 characters");
    // Three flags take a write-up down until staff look: each is a person's, by an address shown to be theirs.
    if (!learner.emailVerified) throw new PracticeError("email_not_verified", "Verify your email address first: open the link we sent you.");
    if (!this.#flags.take(learner.id).ok) throw new PracticeError("too_many_runs", "You have flagged a lot today. Flag more tomorrow");
    const result = await this.#store.flagExperience(site.orgId, id, learner.id, { reason, note: text }, new Date(this.#now()));
    if (!result.added) {
      if ((await this.#store.myFlags(practiceLearner(site.orgId, learner.id))).has(id)) throw new PracticeError("limit_reached", "You have flagged this already");
      throw new PracticeError("not_found", "No such write-up to flag");
    }
    return { flagged: true as const, held: result.held };
  }

  // --- success stories -------------------------------------------------------------------------------

  async stories(site: PracticeSite, learner: Learner | null) {
    const list = await this.#store.stories(practiceLearner(site.orgId, learner?.id ?? null));
    const young = await this.#store.under18(site.orgId, list.map((s) => s.learnerId));
    return list
      .filter((s) => s.status === "published" || (learner !== null && s.learnerId === learner.id))
      .map(({ id, company, role, story, authorName, status, createdAt, publishedAt, learnerId }) => ({
        id,
        company,
        role,
        story,
        author: young.has(learnerId) ? "Anonymous" : authorName,
        status,
        mine: learner !== null && learnerId === learner.id,
        at: publishedAt ?? createdAt,
      }));
  }

  async submitStory(site: PracticeSite, learner: Learner, input: { company: string; role: string; story: string; anonymous: boolean }) {
    const company = input.company.trim();
    const role = input.role.trim();
    const story = input.story.trim();
    if (company.length < 1 || company.length > 120 || role.length < 1 || role.length > 120) throw new PracticeError("invalid", "Name the company and the role, each in 1 to 120 characters");
    if (story.length < 50 || story.length > 3000) throw new PracticeError("invalid", "Tell the story in 50 to 3,000 characters");
    const saved = await this.#store.addStory(site.orgId, learner.id, { company, role, story, authorName: input.anonymous ? "Anonymous" : learner.name }, MAX_PENDING_STORIES);
    if (saved === null) throw new PracticeError("too_many_runs", `You have ${MAX_PENDING_STORIES} stories waiting to be read. Send more once those are.`);
    return { id: saved.id, company, role, story, author: saved.authorName, status: saved.status, mine: true, at: saved.createdAt };
  }

  async vote(site: PracticeSite, learner: Learner, id: string, on: boolean): Promise<void> {
    const scope = practiceLearner(site.orgId, learner.id);
    const [found] = await this.#store.experiences(scope, { status: "published", ids: [id] });
    if (found === undefined) throw new PracticeError("not_found", "No such experience");
    if (found.learnerId === learner.id) throw new PracticeError("invalid", "Your own experience is not yours to vote for");
    await this.#store.vote(scope, id, on);
  }

  // --- the store -------------------------------------------------------------------------------------

  /** A learner flags what is wrong in a day's reading; three flags hold a write-up, so nobody's go to everything at once. */
  readonly #flags = new RateLimiter({ perSecond: 10 / 86_400, burst: 10 });
  /** A purchase, or its taking back, writes a handful of rows. */
  readonly #buys = new RateLimiter({ perSecond: 0.1, burst: 10 });

  #mayShopFrom(learner: Learner): string {
    return new Date(Date.parse(learner.createdAt) + STORE_MIN_AGE_DAYS * 86_400_000).toISOString();
  }

  /** `textLang`: the items' words in that reading language where they have them. */
  async store(site: PracticeSite, learner: Learner | null, textLang?: string) {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [items, coins, orders] = await Promise.all([this.#store.items(scope), this.#prep.coins(scope, 0), this.#store.storeOrders(scope)]);
    const from = learner === null ? null : this.#mayShopFrom(learner);
    return {
      balance: coins.balance,
      opensAt: from !== null && Date.parse(from) > this.#now() ? from : null,
      items: items.map(({ id, title, description, kind, plusDays, couponPercent, perMonth, priceCoins, stock, perLearner, translations }) => ({
        id,
        title: (textLang === "hi-Latn" && translations["hi-Latn"]?.title) || title,
        description: (textLang === "hi-Latn" && translations["hi-Latn"]?.line) || description,
        kind,
        plusDays,
        couponPercent,
        perMonth,
        priceCoins,
        soldOut: stock !== null && stock <= 0,
        left: stock,
        bought: orders.filter((o) => o.itemId === id && o.status !== "cancelled").length,
        perLearner,
      })),
      textLanguages: ["en" as const, ...(items.some((i) => i.active && i.translations["hi-Latn"] !== undefined) ? ["hi-Latn" as const] : [])],
      orders: orders.slice(0, ORDERS_SHOWN).map(orderView),
    };
  }

  async redeem(site: PracticeSite, learner: Learner, itemId: string, address: string, asked: { readonly key: string | null; readonly price: number | null } = { key: null, price: null }) {
    const from = this.#mayShopFrom(learner);
    if (Date.parse(from) > this.#now()) throw new PracticeError("too_new", `The store opens to new accounts after ${STORE_MIN_AGE_DAYS} days: from ${from.slice(0, 10)}`);
    const item = (await this.#store.items(practiceLearner(site.orgId, learner.id))).find((i) => i.id === itemId);
    if (item === undefined) throw new PracticeError("not_found", "No such item");
    if (item.kind === "physical" && address.trim().length < 10) throw new PracticeError("invalid", "Where should it go? Give a full postal address.");
    const taken = this.#buys.take(learner.id);
    if (!taken.ok) throw new PracticeError("busy", `Too many at once: try again in ${taken.retryAfterSeconds}s`);
    const result = await this.#store.redeem(site.orgId, learner.id, itemId, item.kind === "physical" ? address.trim() : "", new Date(this.#now()), asked);
    if (result === "price") throw new PracticeError("price_changed", "The price changed since you opened this. Nothing was spent");
    if (result === "no_item") throw new PracticeError("not_found", "No such item");
    if (result === "sold_out") throw new PracticeError("sold_out", "That is all gone");
    if (result === "limit") throw new PracticeError("limit_reached", "You have bought as many of these as one learner may");
    if (result === "month_limit") throw new PracticeError("limit_reached", `You may buy ${item.perMonth === 1 ? "one of these" : `${item.perMonth} of these`} a month; try again next month`);
    if (result === "coins") throw new PracticeError("no_coins", "Not enough coins for that yet");
    return { order: orderView(result), balance: (await this.#prep.coins(practiceLearner(site.orgId, learner.id), 0)).balance };
  }

  // --- ratings -------------------------------------------------------------------------------------------

  /** Rate every practice contest that is due, before a proctored one takes its place in the same rating (learn-contests.ts). */
  settleRatings(orgId: OrgId): Promise<void> {
    return this.#rateDue(orgId);
  }

  /** A rating under way for a site, which everyone who asks meanwhile waits for. */
  readonly #rating = new Map<OrgId, Promise<void>>();
  /** Contests over for an hour that nobody entered: there is nothing of theirs to rate, now or later. */
  readonly #unentered = new Set<string>();

  #rateEnded(orgId: OrgId): Promise<void> {
    const running = this.#rating.get(orgId);
    if (running !== undefined) return running;
    const mine = this.#rateDue(orgId).finally(() => this.#rating.delete(orgId));
    this.#rating.set(orgId, mine);
    return mine;
  }

  /** Rate every contest that is over ({@link CONTEST_SETTLES_MS}) and is not rated yet, in the order they ended. */
  async #rateDue(orgId: OrgId): Promise<void> {
    const scope = practiceStaff(orgId);
    const now = this.#now();
    // Not the moment it ends: an answer that came in on time may still be with the judge, and ranks are settled once.
    const ended = (await this.#practice.contests(scope)).filter((c) => Date.parse(c.endsAt) + CONTEST_SETTLES_MS <= now && !this.#unentered.has(`${c.id}|${c.endsAt}`));
    const rated = await this.#store.ratedIn(orgId, ended.map((c) => c.id));
    const pending = ended.filter((c) => !rated.has(c.id)).sort((a, b) => a.endsAt.localeCompare(b.endsAt));
    if (pending.length === 0) return;
    const ratings = await this.#store.ratings(scope);
    const current = new Map<string, number>();
    for (const r of ratings) current.set(r.learnerId, r.after);
    let seen = ratings.length;
    for (const contest of pending) {
      const submissions = await this.#practice.contestSubmissions(orgId, contest.id);
      const board = scoreboard(contest, submissions);
      if (board.length === 0) {
        if (Date.parse(contest.endsAt) <= now - 3_600_000) this.#unentered.add(`${contest.id}|${contest.endsAt}`);
        continue;
      }
      // Coins before the rating: both are once a contest, and paying first means a crash in between never skips them.
      const winners = prizeOrder(contest, board, submissions).slice(0, CONTEST_RANK_COINS.length);
      for (const [i, row] of winners.entries()) {
        await this.#prep.award(orgId, row.learnerId, { rule: "contest_rank", amount: CONTEST_RANK_COINS[i]!, key: `contest_rank:${contest.id}` }, new Date(contest.endsAt));
      }
      const changes = rateContest(board.map((row) => ({ learnerId: row.learnerId, rank: row.rank, before: current.get(row.learnerId) ?? START_RATING })));
      if (await this.#store.rate(orgId, contest.id, changes.map(({ learnerId, rank, before, after }) => ({ learnerId, rank, before, after })), new Date(contest.endsAt), seen < RATINGS_MAX ? seen : undefined)) {
        seen += changes.length;
        for (const c of changes) current.set(c.learnerId, c.after);
      } else {
        // Someone else rated it at the same time: start again from what they wrote.
        return this.#rateDue(orgId);
      }
    }
  }

  /** The learner's own rating, history, title and achievements. The table of everyone's is closed: it named learners who were never asked. */
  async rating(site: PracticeSite, learner: Learner | null) {
    const closedBoard = { board: [], closed: true };
    if (learner === null) return { ...closedBoard, me: null };
    await this.#rateEnded(site.orgId);
    const me = await this.contestsOf(site.orgId, learner.id, true);
    return { ...closedBoard, me: { ...me, achievements: await this.#achievements(site, learner.id, me.history) } };
  }

  /**
   * A learner's rating, title and contest history. Unless it is for the learner (`own`), a proctored contest that is not
   * open to all and listed goes without its name: outsiders do not learn of it.
   */
  async contestsOf(orgId: OrgId, learnerId: string, own = false) {
    const scope = practiceStaff(orgId);
    const [mine, contests] = await Promise.all([this.#store.ratings(scope, { learnerId }), this.#practice.contests(scope)]);
    const field = await this.#store.ratedIn(orgId, mine.map((r) => r.contestId));
    const byContest = new Map(contests.map((c) => [c.id, c]));
    const rating = mine.at(-1)?.after ?? null;
    const named = (p: (typeof mine)[number]["proctored"]) => (p === undefined || own || p.open ? p : { title: "Contest", slug: "" });
    const history = mine.map((r) => ({
      contest: byContest.get(r.contestId)?.title ?? named(r.proctored)?.title ?? "",
      // Its page is `contests/<slug>`, a proctored one's `contest/<slug>`.
      kind: r.proctored === undefined ? ("practice" as const) : ("proctored" as const),
      slug: byContest.get(r.contestId)?.slug ?? named(r.proctored)?.slug ?? "",
      rank: r.rank,
      field: field.get(r.contestId) ?? 0,
      before: r.before,
      after: r.after,
      at: r.ratedAt,
    }));
    return { rating, title: titleOf(rating), contests: mine.length, history };
  }

  /**
   * What others may see of each learner who made their profile public: the username, and the title by their latest rating;
   * `open`, whether the site has the profile's page to link to. Nobody else is in the answer.
   */
  async people(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, { readonly title: string | null; readonly username: string | null; readonly open: boolean }>> {
    const ids = [...new Set(learnerIds)];
    if (ids.length === 0) return new Map();
    const usernames = await this.#store.publicUsernames(orgId, ids);
    if (usernames.size === 0) return new Map();
    const [latest, open] = await Promise.all([this.#store.latestRatings(orgId, [...usernames.keys()]), this.#profilesOpen(orgId)]);
    return new Map([...usernames].map(([id, username]) => [id, { title: latest.has(id) ? titleOf(latest.get(id)!) : null, username, open }]));
  }

  // --- profiles and cards -----------------------------------------------------------------

  /** A learner's own profile settings: private, with no username, until they choose. */
  async myProfile(site: PracticeSite, learner: Learner) {
    const [profile, allowed] = await Promise.all([this.#store.profile(site.orgId, { learnerId: learner.id }), this.#profilesOpen(site.orgId)]);
    return { username: profile?.username ?? null, public: profile?.public ?? false, bio: profile?.bio ?? "", allowed };
  }

  async saveProfile(site: PracticeSite, learner: Learner, input: { username: string; public: boolean; bio?: string | undefined }) {
    const username = input.username.trim().toLowerCase();
    if (!USERNAME.test(username)) throw new PracticeError("invalid", "A username is 3 to 30 small letters, digits, - and _, starting with a letter or digit");
    // The name they have stays theirs, whatever it is.
    if (usernameReserved(username) && (await this.#store.profile(site.orgId, { learnerId: learner.id }))?.username !== username) throw new PracticeError("slug_taken", "That username is taken");
    const bio = (input.bio ?? "").trim();
    if (bio.length > 200) throw new PracticeError("invalid", "A bio is at most 200 characters");
    if (input.public && (await this.#store.saidUnder18(site.orgId, learner.id))) throw new PracticeError("invalid", "You told a contest that you are under 18, so your profile stays private");
    if (input.public && (await this.#store.profileHidden(site.orgId, learner.id))) throw new PracticeError("invalid", "Our team hid your profile, so it cannot be opened. Write to us if you think that is wrong");
    try {
      await this.#store.saveProfile(site.orgId, { learnerId: learner.id, username, public: input.public, bio }, { at: new Date(this.#now()), waitMs: CHANGE_MS });
    } catch (error) {
      if (error instanceof UsernameTaken) throw new PracticeError("slug_taken", "That username is taken");
      if (error instanceof UsernameTooSoon) throw new PracticeError("invalid", `A username changes once in ${USERNAME_CHANGE_DAYS} days. Yours can change again on ${dayWords(error.until)}`);
      throw error;
    }
    return { username, public: input.public, bio, allowed: await this.#profilesOpen(site.orgId) };
  }

  /** When a learner's username may change next, and the name the migration took from them (0125). */
  usernameState(orgId: OrgId, learnerId: string) {
    return this.#store.usernameState(orgId, learnerId, CHANGE_MS, new Date(this.#now()));
  }
  /** Whose a username is or was, on any site; at `orgId`'s own older address when it is given. Not whether their profile is open. */
  usernameOwner(username: string, orgId?: OrgId): Promise<UsernameOwner | null> {
    return orgId === undefined ? this.#store.usernameOwner(username) : this.#store.usernameHere(orgId, username);
  }

  /** Where every page's streak comes from (TP2's ledger, learn-streak.ts); without it, the last 400 days' answers. */
  useStreaks(shown: (orgId: OrgId, learnerId: string) => Promise<{ readonly current: number; readonly longest: number }>): void {
    this.#streakOf = shown;
  }

  /** Where a public profile is, for a card or a link. */
  #profileUrl(site: PracticeSite, username: string): string {
    return `${this.#publicUrl}/practice/${site.slug}/u/${username}`;
  }

  /** A public profile, as anyone may see it: name, title, rating, what was solved, achievements. Never the email. None where the site keeps profiles closed. */
  async publicProfile(site: PracticeSite, username: string) {
    if (!(await this.#profilesOpen(site.orgId))) throw new PracticeError("not_found", "No such profile");
    const profile = await this.#store.profile(site.orgId, { username: username.toLowerCase() });
    if (profile === null || !profile.public) throw new PracticeError("not_found", "No such profile");
    const learner = await this.#practice.learnerById(site.orgId, profile.learnerId);
    if (learner === null) throw new PracticeError("not_found", "No such profile");
    await this.#rateEnded(site.orgId);
    const [standing, progress] = await Promise.all([this.contestsOf(site.orgId, learner.id), this.#practice.progress(practiceLearner(site.orgId, learner.id))]);
    const problems = await this.#practice.problemBriefsByIds(practiceLearner(site.orgId, null), progress.solved.map((s) => s.problemId));
    const difficulty = new Map(problems.map((p) => [p.id, p.difficulty]));
    const solved = { easy: 0, medium: 0, hard: 0 };
    for (const s of progress.solved) {
      const d = difficulty.get(s.problemId);
      if (d !== undefined) solved[d] += 1;
    }
    const [streak, kept, achievements] = await Promise.all([this.#streakOf(site.orgId, learner.id), this.#store.keptBack(site.orgId, learner.id), this.#achievements(site, learner.id, standing.history, true)]);
    // What they keep back on Learn's own page of them is kept back here too: said as nothing.
    const shown = (section: ProfileSectionId) => !kept.includes(section);
    const contests = shown("contests");
    return {
      username: profile.username,
      name: learner.name,
      bio: profile.bio,
      joinedAt: learner.createdAt,
      title: contests ? standing.title : titleOf(null),
      rating: contests ? standing.rating : null,
      contests: contests ? standing.history.slice(-10).reverse() : [],
      solved: shown("progress") ? solved : { easy: 0, medium: 0, hard: 0 },
      streak: shown("consistency") ? { current: streak.current, longest: streak.longest } : { current: 0, longest: 0 },
      achievements: shown("badges") ? achievements.filter((a) => a.earned).map((a) => a.id) : [],
      url: this.#profileUrl(site, profile.username),
    };
  }

  /**
   * An achievement card for the learner: an SVG image, only for an
   * achievement they have earned. Their public profile's address is on it
   * when the profile is public and the site has its page.
   */
  async card(site: PracticeSite, learner: Learner, achievement: string, format: CardFormat, lang: CardLanguage): Promise<string> {
    await this.#rateEnded(site.orgId);
    const [standing, profile, open] = await Promise.all([this.contestsOf(site.orgId, learner.id, true), this.#store.profile(site.orgId, { learnerId: learner.id }), this.#profilesOpen(site.orgId)]);
    const earned = (await this.#achievements(site, learner.id, standing.history)).find((a) => a.id === achievement);
    if (earned === undefined || !earned.earned) throw new PracticeError("not_found", "That achievement is not earned yet");
    return achievementCard({
      format,
      lang,
      achievement,
      name: learner.name,
      site: site.title,
      title: standing.title,
      rating: standing.rating,
      profileUrl: open && profile !== null && profile.public ? this.#profileUrl(site, profile.username) : null,
    });
  }

  /** `visitor`: for others to see, so an anonymous write-up counts for nothing: it would say who wrote it. */
  async #achievements(site: PracticeSite, learnerId: string, history: readonly { rank: number; field: number; after: number }[], visitor = false): Promise<Achievement[]> {
    const scope = practiceLearner(site.orgId, learnerId);
    const [progress, experiences] = await Promise.all([this.#practice.progress(scope), this.#store.experiences(scope, { status: "published", learnerId })]);
    const problems = await this.#practice.problemBriefsByIds(practiceLearner(site.orgId, null), progress.solved.map((s) => s.problemId));
    const solved = progress.solved.length;
    const hard = new Set(problems.filter((p) => p.difficulty === "hard").map((p) => p.id));
    const { longest } = await this.#streakOf(site.orgId, learnerId);
    const best = Math.max(0, ...history.map((h) => h.after));
    const podium = history.some((h) => h.rank <= 3 && h.field >= 3) ? 1 : 0;
    const wrote = experiences.filter((e) => !(visitor && e.authorName === "Anonymous")).length;
    const badge = (id: string, have: number, need: number): Achievement => ({ id, have: Math.min(have, need), need, earned: have >= need });
    return [
      badge("first_solve", solved, 1),
      badge("solved_10", solved, 10),
      badge("solved_50", solved, 50),
      badge("solved_100", solved, 100),
      badge("solved_250", solved, 250),
      badge("first_hard", progress.solved.filter((s) => hard.has(s.problemId)).length, 1),
      badge("streak_7", longest, 7),
      badge("streak_30", longest, 30),
      badge("streak_100", longest, 100),
      badge("first_contest", history.length, 1),
      badge("podium", podium, 1),
      badge("rating_1600", best, 1600),
      badge("storyteller", wrote, 1),
    ];
  }

  // --- staff -----------------------------------------------------------------------------------------------

  async staffCompanies(orgId: OrgId) {
    const scope = practiceStaff(orgId);
    const [companies, reports] = await Promise.all([this.#store.companies(scope), this.#store.reports(scope)]);
    const titles = new Map((await this.#practice.problemBriefsByIds(scope, reports.map((r) => r.problemId))).map((p) => [p.id, p.title]));
    return companies.map((c) => ({
      ...c,
      reports: reports.filter((r) => r.companyId === c.id).map((r) => ({ ...r, problemTitle: titles.get(r.problemId) ?? "" })),
    }));
  }

  async saveCompany(orgId: OrgId, id: string | null, input: { name: string; about: string; slug?: string | undefined; region?: CompanyRegion | undefined }): Promise<Company> {
    const name = input.name.trim();
    if (name.length === 0) throw new PracticeError("invalid", "A company needs a name");
    try {
      const saved = await this.#store.saveCompany(orgId, id, { slug: input.slug ?? slugOf(name), name, about: input.about, ...(input.region === undefined ? {} : { region: input.region }) });
      if (saved === null) throw new PracticeError("not_found", "No such company");
      return saved;
    } catch (error) {
      if (error instanceof CommunitySlugTaken) throw new PracticeError("slug_taken", error.message);
      throw error;
    }
  }

  async addReports(orgId: OrgId, companyId: string, input: { problemIds: readonly string[]; reportedOn: string }): Promise<number> {
    const scope = practiceStaff(orgId);
    if (!(await this.#store.companies(scope)).some((c) => c.id === companyId)) throw new PracticeError("not_found", "No such company");
    const chosen = await this.#practice.problemBriefsByIds(scope, input.problemIds);
    refuseReserved(chosen);
    const known = new Set(chosen.map((p) => p.id));
    if (input.problemIds.some((id) => !known.has(id))) throw new PracticeError("invalid", "Not a problem on this site");
    if (input.reportedOn > this.#today()) throw new PracticeError("invalid", "Reports are of interviews that happened: not a future day");
    for (const problemId of new Set(input.problemIds)) {
      await this.#store.addReport(orgId, { companyId, problemId, reportedOn: input.reportedOn, source: "staff", experienceId: null });
    }
    return new Set(input.problemIds).size;
  }

  async deleteReport(orgId: OrgId, id: string): Promise<void> {
    if (!(await this.#store.deleteReport(orgId, id))) throw new PracticeError("not_found", "No such report");
  }

  async staffExperiences(orgId: OrgId, status?: Experience["status"]) {
    const scope = practiceStaff(orgId);
    const [list, companies] = await Promise.all([this.#store.experiences(scope, status === undefined ? {} : { status }), this.#store.companies(scope)]);
    const titles = await this.#titles(orgId, list);
    const names = new Map(companies.map((c) => [c.id, c]));
    return list.map((e) => ({ ...this.#view(e, names.get(e.companyId), null, false, titles), learnerId: e.learnerId }));
  }

  /**
   * Publish or reject a pending experience. Publishing pays its author, once,
   * and reports each problem its rounds name against the company.
   */
  async decideExperience(orgId: OrgId, id: string, status: "published" | "rejected", by: string) {
    const at = new Date(this.#now());
    const decided = await this.#store.decideExperience(orgId, id, status, by, at);
    if (decided === null) throw new PracticeError("not_found", "No pending experience by that id");
    if (status === "published") {
      await this.#prep.award(orgId, decided.learnerId, { rule: "experience", amount: EXPERIENCE_COINS, key: `exp:${decided.id}` }, at);
      const bySlug = new Map((await this.#practice.problemKeys(practiceStaff(orgId))).map((p) => [p.slug, p.id]));
      const named = new Set(decided.rounds.flatMap((r) => r.problemSlugs).map((s) => bySlug.get(s)).filter((x): x is string => x !== undefined));
      for (const problemId of named) {
        await this.#store.addReport(orgId, { companyId: decided.companyId, problemId, reportedOn: `${decided.interviewed}-01`, source: "experience", experienceId: decided.id });
      }
    }
    return decided;
  }

  /** Write-ups learners have flagged, with the reasons, for staff to keep or remove. */
  async flagQueue(orgId: OrgId) {
    const queue = await this.#store.flagQueue(orgId);
    const [list, companies] = await Promise.all([this.#store.experiences(practiceStaff(orgId), { ids: queue.map((q) => q.experienceId) }), this.#store.companies(practiceStaff(orgId))]);
    const titles = await this.#titles(orgId, list);
    const byId = new Map(list.map((e) => [e.id, e]));
    const names = new Map(companies.map((c) => [c.id, c]));
    return queue.flatMap((q) => {
      const e = byId.get(q.experienceId);
      return e === undefined ? [] : [{ experience: { ...this.#view(e, names.get(e.companyId), null, false, titles), learnerId: e.learnerId }, flags: q.flags }];
    });
  }

  async resolveFlags(orgId: OrgId, id: string, keep: boolean, by: string): Promise<void> {
    if (!(await this.#store.resolveFlags(orgId, id, keep, by, new Date(this.#now())))) throw new PracticeError("not_found", "No open flags on that write-up");
  }

  async staffStories(orgId: OrgId, status?: "pending" | "published" | "rejected") {
    return this.#store.stories(practiceStaff(orgId), status);
  }

  async decideStory(orgId: OrgId, id: string, status: "published" | "rejected", by: string) {
    const decided = await this.#store.decideStory(orgId, id, status, by, new Date(this.#now()));
    if (decided === null) throw new PracticeError("not_found", "No pending story by that id");
    return decided;
  }

  async staffItems(orgId: OrgId) {
    return this.#store.items(practiceStaff(orgId));
  }

  async saveItem(orgId: OrgId, id: string | null, draft: StoreItemDraft, version: number | null = null) {
    if (draft.kind === "plus" && draft.plusDays <= 0) throw new PracticeError("invalid", "A Plus item gives at least a day of Plus");
    if (draft.kind === "coupon" && (draft.couponPercent < 1 || draft.couponPercent > 90)) throw new PracticeError("invalid", "A coupon item takes 1% to 90% off");
    const saved = await this.#store.saveItem(orgId, id, {
      ...draft,
      plusDays: draft.kind === "plus" ? draft.plusDays : 0,
      couponPercent: draft.kind === "coupon" ? draft.couponPercent : 0,
    }, version).catch((error: unknown) => {
      throw error instanceof StoreItemChanged ? new PracticeError("limit_reached", "Someone else saved this item since you opened it. Reload to see their changes") : error;
    });
    if (saved === null) throw new PracticeError("not_found", "No such item");
    return saved;
  }

  async orderItems(orgId: OrgId, ids: readonly string[]): Promise<void> {
    if (!(await this.#store.orderItems(orgId, ids))) throw new PracticeError("limit_reached", "The items changed since you opened them. Reload and order them again");
  }
}
