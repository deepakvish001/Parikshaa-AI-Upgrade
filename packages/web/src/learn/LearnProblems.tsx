import { memo, startTransition, useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMutation, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { Empty, Seg, Skel } from "@parikshaa/brand/kit";
import { DEFAULT_PATTERNS, FAMILY_SCREEN, familyOf, patternsOfTags, tagSlug, type LevelNames, type PatternSetting } from "@parikshaa/core/browser";
import { sqlTopicOf, topicNames, topicsOf } from "@parikshaa/core/topics";
import type { CompanyCard, CoursePart, Difficulty, ListStart, ProblemList, ProblemSet, ProblemSummary, Standing, TrackSummary } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useCompanies, useLearnData, useLists, useOnline, useProblemSet, useTracks, waitingForNetwork } from "./data.tsx";
import { continueAt, coursePath, courseProblems, type CourseProblem } from "./course-order.ts";
import { ArrowRight, Bookmark, Building2, icon, ListChecks } from "./icons.tsx";
import { art, PageHead } from "./page-head.tsx";
import { FamilyPath, stageAt, stagesOfParts, type PathStage } from "./family-path.tsx";
import { ChevronDown, ChevronUp, Choose, count, Finder, Level as LevelWord, Pager } from "./page-kit.tsx";
import { PC, PlanArrows, PlanRow, usePlanCards } from "./plan-cards.tsx";
import { LatelyBox, PotdBox, PrepBox, ProgressBox, StageTests } from "./problems-rail.tsx";
import { pickUnsolved } from "./sequence.ts";
import { screenOn, useShownConfig } from "./screen-on.ts";
import { screenById, type Tone, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import { langOf, servedIn, shownIn, useTextLang, type TextLang } from "./text-lang.ts";
import { TopicTag } from "./topic-tag.tsx";
import { TopicTiles } from "./topic-tiles.tsx";
import "./learn-problems.css";

/**
 * Problems: the site's bank (tracker row 140, K2-4; TUF-PARITY-PLAN §2 items 51-53, TP1 L5b), laid out as the approved
 * mock's page (docs/learn/mock-v6, `vProblems`), on what the practice site's API does: `GET /problems` for every
 * published problem with its topics (tags), patterns, languages, the companies that asked it lately (as far as this
 * learner may see: the API decides) and how often (`asked`), how many solved it, its acceptance and the learner's
 * standing; `GET /tracks` for the sheets; `GET /progress` and `GET /home` for the rail (problems-rail.tsx);
 * `GET /companies` for the company panel; `GET /lists` for bookmarks.
 *
 * Four views of one filtered list: All (the course's order, or the site's), By company and By pattern (a section per
 * company or pattern, most problems first), Most asked (by how often companies were reported asking, most first).
 * Search by title; filter by topic, language, level, standing (signed in), pattern and company; sort by acceptance. The
 * view and the filters are in the address (`?view=&topic=&company=&pattern=&level=&lang=`), so a link (the dashboard's
 * topics, search's results) opens the page filtered, and back and forward move through them. 10, 25 or 50 to a page.
 *
 * The page works all of that out from the whole list. Until that is here it stands on the list's start (`usePageProblems`):
 * the first pages, the counts and the topics are there; a search, a filter or a later page waits for the rest.
 *
 * In the course's order a strip has its stages, each as wide as its problems: press one and the list goes there; the last
 * piece is the problems outside the course.
 *
 * The patterns are staff's (Learn settings `patterns`); the level names too (`levelNames`). The company panel (a card of
 * the rail on a wide screen, a section that opens on a narrower one) lists the companies most asked lately, Global or
 * India (staff set each company's region), each a filter; it shows while the Companies screen is on in Learn's settings,
 * so staff decide.
 *
 * Titles come in the learner's reading language (tracker row 142q; data.tsx): the search finds them in it, and each
 * title says which language it is in.
 *
 * The SQL screen (`sql`, K2-7) is the same list with only the SQL problems (the API names a code problem's
 * languages): no sheets, problem of the day, views or company panel there; the filters and the address are the same.
 *
 * ML Problems (`ml`), Web Problems (`web`), FDE Problems (`fde`), LLD Problems (`lld`) and HLD Problems (`hld`) are this page on their own problems (core problem-families.ts; the API gives
 * each page its own alone): the path of stages with their chapters stands above the list (family-path.tsx) in place of
 * the plans, and picks what the list shows (`?stage=m4&chapter=2`).
 */

/** Which of the pages on this list: DSA Problems, its SQL ones, ML Problems, Web Problems, FDE Problems, LLD Problems, HLD Problems. */
export type ProblemsPage = "dsa" | "sql" | "ml" | "web" | "fde" | "lld" | "hld";
const FAMILY = { dsa: "dsa", sql: "dsa", ml: "ml", web: "web", fde: "fde", lld: "lld", hld: "hld" } as const satisfies Record<ProblemsPage, string>;
const SCREEN = { ...FAMILY_SCREEN, sql: "sql" } as const satisfies Record<ProblemsPage, string>;
const HEAD_TONE = { dsa: "blue", sql: "orange", ml: "violet", web: "teal", fde: "orange", lld: "navy", hld: "gold" } as const satisfies Record<ProblemsPage, Tone>;

export const PB = {
  random: ["A random problem"],
  problems: ["Problems"],
  search: ["Search problems"],
  searchIn: ["Search {n} problems"],
  level: ["Difficulty"],
  status: ["Status"],
  todo: ["To do"],
  tried: ["Tried"],
  solved: ["Solved"],
  pattern: ["Pattern"],
  company: ["Company"],
  clear: ["Clear filters"],
  count: ["{shown} of {n} problems"],
  colTitle: ["Problem"],
  colTopic: ["Topic"],
  colAcceptance: ["Acceptance"],
  solvedBy: ["solved by {n}"],
  companiesAsked: ["Asked at {names}"],
  noMatch: ["No problem matches these filters."],
  unwritten: ["These problems are still being written. Open another stage or chapter."],
  noneTitle: ["No problems here yet"],
  noneBody: ["When the site's team publishes problems, they show here."],
  allSolved: ["You have solved every problem here."],
  // The SQL screen (K2-7)
  sqlSub: ["{n} queries to write. Each problem gives you its tables, and the judge runs your query on every test's own tables."],
  sqlNoneTitle: ["No SQL problems here yet"],
  sqlNoneBody: ["When the site's team adds SQL problems (the SQL starter pack, for one), they show here. Problems has every other one."],
  toPractice: ["Open DSA Problems"],
  // ML Problems and Web Problems
  mlSub: ["Machine learning and AI, built by hand: from your first array to research papers. {n} problems so far."],
  mlSubNone: ["Machine learning and AI, built by hand: from your first array to research papers."],
  webSub: ["Pages, components, servers and whole sites to build and mend. {n} problems so far."],
  webSubNone: ["Pages, components, servers and whole sites to build and mend."],
  fdeSub: ["The engineer who sits with the customer: messy data, APIs, AI apps, and the case rounds of the interview. {n} problems so far."],
  fdeSubNone: ["The engineer who sits with the customer: messy data, APIs, AI apps, and the case rounds of the interview."],
  fdeNoneTitle: ["The first FDE problems are being checked"],
  fdeNoneBody: ["Above is the whole path, stage by stage. Each stage opens here once its problems have been checked."],
  lldSub: ["Low-level design: classes that work together, SOLID, the design patterns, and whole small systems to build. {n} problems so far."],
  lldSubNone: ["Low-level design: classes that work together, SOLID, the design patterns, and whole small systems to build."],
  lldNoneTitle: ["The first LLD problems are being checked"],
  lldNoneBody: ["Above is the whole path, stage by stage. Each stage opens here once its problems have been checked."],
  hldSub: ["System design, from the first question to whole interview rounds: scope, numbers, data, cache, queues, failure, and designs a simulator checks. {n} problems so far."],
  hldSubNone: ["System design, from the first question to whole interview rounds: scope, numbers, data, cache, queues, failure, and designs a simulator checks."],
  hldNoneTitle: ["The first HLD problems are being checked"],
  hldNoneBody: ["Above is the whole path, stage by stage. Each stage opens here once its problems have been checked."],
  mlNoneTitle: ["The first ML problems are being written"],
  mlNoneBody: ["Above is the whole path, stage by stage. Each stage opens here once its problems have been checked."],
  webNoneTitle: ["No web problems yet"],
  webNoneBody: ["We are still building these. Until they are here, JavaScript problems are a good way to get ready: the language is the same."],
  toJavaScript: ["Practise JavaScript"],
} as const satisfies Record<string, Tri>;

/** The practice page's words for TP1's parts (English only, owner 16 Dec). */
export const PV = {
  beside: "Beside the problems",
  view: "View",
  lang: "Language",
  anyLang: "All",
  sort: "Order",
  sortOrder: "Course order",
  sortSite: "In order",
  sortHigh: "Acceptance, high first",
  sortLow: "Acceptance, low first",
  moreFilters: "More filters",
  fewerFilters: "Fewer filters",
  views: { all: "All", company: "By company", pattern: "By pattern", asked: "Most asked" },
  colAsked: "Asked",
  colChapter: "Chapter",
  colSave: "Bookmark",
  save: "Bookmark {title}",
  more: "+{n} more",
  askedTimes: "asked {n} times lately",
  noCompanyReports: "No company has been reported asking these problems lately.",
  noPatterns: "None of these problems has a pattern yet.",
  withoutCompany: "{n} of these problems have no company reports, so they are not in a section.",
  withoutPattern: "{n} of these problems have no pattern, so they are not in a section.",
  groupLine: "{n} problems · {done} solved",
  perPage: "Per page",
  aPage: "{n} a page",
  panel: "Top companies",
  panelSearch: "Search companies",
  region: "Region",
  global: "Global",
  india: "India",
  panelNone: "No company matches.",
  panelFailed: "Companies could not load.",
  showAll: "Show all {n}",
  showFewer: "Show fewer",
  companyProblems: "problems asked lately",
  stages: "Jump to a stage",
  stageAt: "You are in {stage}",
  stage: "Stage {i}: {name}, {n} problems, {done} solved",
  other: "Other practice",
  course: "the course",
  otherStage: "Other practice: {n} problems outside the course",
  number: "Number",
  start: "Start: #{no} {title}",
  goOn: "Continue: #{no} {title}",
  elsewhere: "{n} more in {list}",
  courseShort: "the course",
  otherShort: "Other practice",
  retry: "Try again",
  bookmarkFailed: "That bookmark could not be saved. Try again.",
} as const;

const PAGE_SIZES = [10, 25, 50] as const;
type PageSize = (typeof PAGE_SIZES)[number];
const DEFAULT_PAGE: PageSize = 50;
/** Companies the panel lists before "Show all". */
const PANEL_FIRST = 12;
/** Companies a row names before "+N more". */
const ROW_NAMES = 3;
const BOOKMARKS = "Bookmarks";

export const VIEWS = ["all", "company", "pattern", "asked"] as const;
export type View = (typeof VIEWS)[number];
type Level = "all" | Difficulty;
type StatusFilter = "all" | "todo" | "attempted" | "solved";
type Sort = "order" | "high" | "low";

/** The languages a pill can keep, in the mock's order: the API's id, its name and its picture in `/art/`. */
const LANGS: readonly (readonly [id: string, name: string, picture: string | null])[] = [
  ["cpp", "C++", "cpp"],
  ["java", "Java", "java"],
  ["python", "Python", "python"],
  ["javascript", "JavaScript", "js"],
  ["typescript", "TypeScript", null],
  ["c", "C", "c"],
  ["sql", "SQL", "sql"],
];
/** The strip's colours, stage by stage, as the mock's. */
const STAGE_TONES: readonly Tone[] = ["slate", "slate", "green", "green", "green", "teal", "teal", "blue", "blue", "blue", "violet", "pink", "red", "gold"];

/** The page's place in its address: the view and the filters a link may carry. */
export interface PracticeParams {
  readonly view: View;
  readonly topic: string | null;
  readonly company: string;
  readonly pattern: string;
  readonly level: Level;
  /** The second list: the problems outside the course. Left out: the course's, from 1 to the last. */
  readonly list?: "other";
  /** A code problem's language. Left out: any. */
  readonly lang?: string;
  /** On ML and Web Problems, the stage by its short name (`m4`), and in it the chapter by its place, from 1. Left out: all. */
  readonly stage?: string;
  readonly chapter?: number;
}

const DEFAULT_PARAMS: PracticeParams = { view: "all", topic: null, company: "", pattern: "", level: "all" };
const STAGE_PARAM = /^[a-z0-9]{1,12}$/;
const CHAPTER_PARAM = /^[1-9]\d?$/;
const PARAM = /^[^\u0000-\u001f]{1,80}$/;

/** The view and filters an address carries (`?view=&topic=&company=&pattern=&level=&lang=`); anything else is left at its default. */
export function readParams(search: string): PracticeParams {
  const q = new URLSearchParams(search);
  const text = (name: string) => {
    const v = q.get(name);
    return v !== null && PARAM.test(v) ? v : null;
  };
  const view = q.get("view");
  const level = q.get("level");
  const company = text("company");
  return {
    view: (VIEWS as readonly string[]).includes(view ?? "") ? (view as View) : "all",
    topic: text("topic"),
    company: company !== null && /^[a-z0-9][a-z0-9-]*$/.test(company) ? company : "",
    pattern: text("pattern") ?? "",
    level: level === "easy" || level === "medium" || level === "hard" ? level : "all",
    ...(q.get("list") === "other" ? { list: "other" as const } : {}),
    ...(LANGS.some(([id]) => id === q.get("lang")) ? { lang: q.get("lang")! } : {}),
    ...(STAGE_PARAM.test(q.get("stage") ?? "") ? { stage: q.get("stage")!, ...(CHAPTER_PARAM.test(q.get("chapter") ?? "") ? { chapter: Number(q.get("chapter")) } : {}) } : {}),
  };
}

/** `search` with the page's params written in (defaults left out), every other part of it kept. */
export function writeParams(search: string, params: PracticeParams): string {
  const q = new URLSearchParams(search);
  const set = (name: string, value: string | null, fallback: string | null) => (value === null || value === fallback ? q.delete(name) : q.set(name, value));
  set("view", params.view, "all");
  set("topic", params.topic, null);
  set("company", params.company, "");
  set("pattern", params.pattern, "");
  set("level", params.level, "all");
  set("list", params.list ?? null, null);
  set("lang", params.lang ?? null, null);
  set("stage", params.stage ?? null, null);
  set("chapter", params.stage === undefined || params.chapter === undefined ? null : String(params.chapter), null);
  const out = q.toString();
  return out === "" ? "" : `?${out}`;
}

// Drawn here: today's practice pages import these from lucide-react (icons.tsx says why).
const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const CircleDot = icon(
  "circle-dot",
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="1" />
  </>,
);
const Shuffle = icon(
  "shuffle",
  <>
    <path d="m18 14 4 4-4 4" />
    <path d="m18 2 4 4-4 4" />
    <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-7.6a4 4 0 0 1 3.3-1.7H22" />
    <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
    <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
  </>,
);

const problemPath = (slug: string) => `problems/${encodeURIComponent(slug)}`;
const percent = (value: number) => `${Math.round(value * 100)}%`;
/** A stage's name without what it adds after a colon. */
const short = (title: string) => title.split(":")[0]!;

function StandingIcon({ status }: { readonly status: Standing }) {
  const { t } = useLearn();
  return (
    <span className={`lp-st lp-st-${status ?? "todo"}`}>
      {status === "solved" ? <CircleCheck aria-hidden="true" /> : status === "attempted" ? <CircleDot aria-hidden="true" /> : null}
      <span className="ln-sr">{t(status === "solved" ? PB.solved : status === "attempted" ? PB.tried : PB.todo)}</span>
    </span>
  );
}

/** The page's head; Problems' has the ways to the plans under it. */
function Head({ page, sub, children }: { readonly page: ProblemsPage; readonly sub?: string | undefined; readonly children?: ReactNode }) {
  const { t } = useLearn();
  return (
    <PageHead title={t(screenById(SCREEN[page])!.title)} sub={sub} tone={HEAD_TONE[page]}>
      {children}
    </PageHead>
  );
}

function Frame({ children, page }: { readonly children: ReactNode; readonly page: ProblemsPage }) {
  return (
    <div className="vk-stack lp-page">
      <Head page={page} />
      {children}
    </div>
  );
}

/** An SQL problem, as the list names it. */
export const isSqlProblem = (p: ProblemSummary): boolean => p.languages?.includes("sql") === true;

/** The problems among what is published: code. The other kinds (an MCQ, a number to work out) are quiz questions, and stand in Aptitude (those of FDE, LLD and HLD Problems stand on their own pages); a site that has nothing else lists them here. */
export function problemsOnly(all: readonly ProblemSummary[]): readonly ProblemSummary[] {
  const code = all.filter((p) => p.kind === "code");
  return code.length > 0 ? code : all;
}

/** Each problem's patterns by staff's list: the API's (the default list's) while staff keep the default. */
export function withPatterns(all: readonly ProblemSummary[], patterns: readonly PatternSetting[]): readonly ProblemSummary[] {
  if (patterns === DEFAULT_PATTERNS || JSON.stringify(patterns) === JSON.stringify(DEFAULT_PATTERNS)) return all;
  return all.map((p) => ({ ...p, patterns: patternsOfTags(p.tags, patterns) }));
}

const NO_PARTS: readonly CoursePart[] = [];
const NO_TRACKS: readonly TrackSummary[] = [];

/**
 * The page's problems. DSA's list is thousands long, 300 KB on the way: its start (the first page of it and the totals,
 * 3 KB) is asked for first and drawn, and the rest after it, so a phone on a slow line has problems to open while that
 * comes. `start` is there while only the start is; `failed`, when the rest could not be read.
 */
function usePageProblems(page: ProblemsPage) {
  const dsa = page === "dsa";
  const [go, setGo] = useState(false);
  const whole = useProblemSet(FAMILY[page], !dsa || go, dsa ? "code" : page === "sql" ? "sql" : undefined);
  const start = useProblemSet("dsa", dsa && whole.data === undefined, "start");
  // On a small site the start is all there is; and an API from before the pieces answers with the whole list, and no
  // totals. There is no rest to ask for then.
  const totals = start.data?.start;
  const part = totals !== undefined && totals.total > start.data!.problems.length ? totals : undefined;
  // The rest goes once the start is in, or cannot come; at once when the list was read before.
  const settled = whole.data !== undefined || part !== undefined || start.isError || start.fetchStatus === "paused";
  useEffect(() => {
    if (settled) setGo(true);
  }, [settled]);
  if (whole.data !== undefined || start.data === undefined) return { problems: whole, start: undefined, failed: null };
  return { problems: start, start: part, failed: whole.isError ? whole : null };
}

export function Problems({ page = "dsa" }: { readonly page?: ProblemsPage }) {
  const { textLang } = useTextLang();
  const { problems, start, failed } = usePageProblems(page);
  const tracks = useTracks(page === "dsa").data;
  // The same list while the answer is the same: the page works out its topics, companies and sections from it once.
  const listed = useMemo(() => (problems.data === undefined ? [] : page === "sql" ? problems.data.problems.filter(isSqlProblem) : page === "fde" || page === "lld" || page === "hld" ? problems.data.problems : problemsOnly(problems.data.problems)), [problems.data, page]);
  // The sheets of DSA alone: ML's tracks are ML Problems' stages.
  const sheets = useMemo(() => (tracks ?? NO_TRACKS).filter((x) => familyOf(x.slug) === "dsa"), [tracks]);
  if (waitingForNetwork(problems)) {
    return (
      <Frame page={page}>
        <Offline waiting />
      </Frame>
    );
  }
  if (problems.isPending) {
    return (
      <Frame page={page}>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (problems.isError) {
    return (
      <Frame page={page}>
        <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} />
      </Frame>
    );
  }
  // The language the list on show was read in: while a switch waits for the other, still the one it came in.
  const listIn = shownIn(textLang, problems.isPlaceholderData);
  return <Bank all={listed} start={start} failed={failed} parts={page === "ml" || page === "web" || page === "fde" || page === "lld" || page === "hld" ? problems.data.parts : NO_PARTS} listIn={listIn} tracks={page === "dsa" ? sheets : NO_TRACKS} page={page} />;
}

/** Whether a problem's tag is the `?topic=`: the tag itself, or its slug (the dashboard's popular topics link by slug, and count the tag). A topic's name is another thing: `Math` has more problems than the tag `math`. */
export const sameTopic = (tag: string, topic: string): boolean => tag === topic || tagSlug(tag) === topic;

export interface Filters {
  readonly text: string;
  readonly level: Level;
  readonly status: StatusFilter;
  readonly topic: string | null;
  readonly pattern: string;
  readonly company: string;
  readonly lang?: string | undefined;
}

/** The chapter an ML or a web problem stands in: its title is a story, so its row and its search say it. Null for any other. */
const chapterOf = (p: ProblemSummary): string | null => (p.part?.id === undefined ? null : p.part.title);
/** A topic of fewer problems than this has no chip on ML and Web Problems: the writers' words there are free, hundreds of them. */
const CHIP_LEAST = 8;

/** The problems a filter keeps, in the site's order. The words are looked for in the title, and for ML and web problems in the chapter and the topics too. */
export function filterProblems(
  all: readonly ProblemSummary[],
  { text, level, status, topic, pattern, company, lang }: Filters,
): readonly ProblemSummary[] {
  const words = text.trim().toLowerCase();
  return all.filter(
    (p) =>
      (words === "" || p.title.toLowerCase().includes(words) || (chapterOf(p) !== null && [chapterOf(p)!, ...topicNames(p)].some((name) => name.toLowerCase().includes(words)))) &&
      (level === "all" || p.difficulty === level) &&
      (status === "all" || (status === "todo" ? p.status === null : p.status === status)) &&
      (topic === null || p.tags.some((tag) => sameTopic(tag, topic)) || topicNames(p).includes(topic)) &&
      (pattern === "" || p.patterns.includes(pattern)) &&
      (company === "" || p.companies.some((c) => c.slug === company)) &&
      (lang === undefined || p.languages?.includes(lang) === true),
  );
}

/** A section of the By company or By pattern view. */
export interface ProblemGroup {
  readonly key: string;
  readonly name: string;
  readonly problems: readonly ProblemSummary[];
}

/** The problems in a section per company or per pattern, most problems first (then by name); a problem in each it has. */
export function groupProblems(shown: readonly ProblemSummary[], by: "company" | "pattern"): { readonly groups: readonly ProblemGroup[]; readonly without: number } {
  const groups = new Map<string, { key: string; name: string; problems: ProblemSummary[] }>();
  let without = 0;
  for (const p of shown) {
    const keys = by === "company" ? p.companies.map((c) => [c.slug, c.name] as const) : p.patterns.map((name) => [name, name] as const);
    if (keys.length === 0) without++;
    for (const [key, name] of keys) {
      const group = groups.get(key) ?? { key, name, problems: [] };
      group.problems.push(p);
      groups.set(key, group);
    }
  }
  return { groups: [...groups.values()].sort((a, b) => b.problems.length - a.problems.length || a.name.localeCompare(b.name)), without };
}

/** Most asked first (by how often companies were reported asking it lately); only those asked at all. */
export const mostAsked = (shown: readonly ProblemSummary[]): readonly ProblemSummary[] =>
  shown
    .map((p, i) => [p, i] as const)
    .filter(([p]) => (p.asked ?? 0) > 0)
    .sort((a, b) => (b[0].asked ?? 0) - (a[0].asked ?? 0) || a[1] - b[1])
    .map(([p]) => p);

/** By acceptance, one way or the other; a problem nobody has tried has none and comes last. */
export const byAcceptance = (shown: readonly ProblemSummary[], sort: "high" | "low"): readonly ProblemSummary[] =>
  [...shown].sort((a, b) => (a.acceptance === null || b.acceptance === null ? Number(a.acceptance === null) - Number(b.acceptance === null) : (a.acceptance - b.acceptance) * (sort === "low" ? 1 : -1)));

/** A stage of the course as the strip draws it: its title (null for modules outside the stages), its problems, and how many of them the learner solved. */
export interface CourseStage {
  readonly title: string | null;
  readonly n: number;
  readonly done: number;
}

/** The course's stages in its order. */
export function stagesOf(course: readonly CourseProblem[]): readonly CourseStage[] {
  const out: { title: string | null; n: number; done: number }[] = [];
  for (const p of course) {
    const title = p.part?.stage ?? null;
    let last = out.at(-1);
    if (last === undefined || last.title !== title) out.push((last = { title, n: 0, done: 0 }));
    last.n++;
    if (p.status === "solved") last.done++;
  }
  return out;
}

/** Names in the reader's order, as `localeCompare` puts them (one collator: a bank has many companies). */
const byName = new Intl.Collator().compare;

/** Names after the first `n` as "+N more", the rest in its title. */
function Names({ names, lead = "" }: { readonly names: readonly string[]; readonly lead?: string }) {
  if (names.length === 0) return null;
  const first = names.slice(0, ROW_NAMES);
  const rest = names.length - first.length;
  return (
    <>
      {lead}
      {first.join(" · ")}
      {rest > 0 ? (
        <span className="lp-more-n" title={names.slice(ROW_NAMES).join(", ")}>
          {" "}
          {fill(PV.more, { n: rest })}
          <span className="ln-sr">: {names.slice(ROW_NAMES).join(", ")}</span>
        </span>
      ) : null}
    </>
  );
}

function Bank({ all: served, start, failed, parts, listIn, tracks, page }: { readonly all: readonly ProblemSummary[]; /** What the whole list comes to, while `all` is only its start. */ readonly start: ListStart | undefined; /** The read of the rest, when it failed. */ readonly failed: UseQueryResult<ProblemSet> | null; /** The chapters of ML and Web Problems' path; none on the other pages. */ readonly parts: readonly CoursePart[]; readonly listIn: TextLang; readonly tracks: readonly TrackSummary[]; readonly page: ProblemsPage }) {
  const sql = page === "sql";
  const dsa = page === "dsa";
  const { t, go } = useLearn();
  const { signedIn } = useLearnData();
  const config = useShownConfig();
  const online = useOnline();
  const id = useId();
  const levels = config.levelNames;
  const all = useMemo(() => withPatterns(served, config.patterns), [served, config.patterns]);
  const [params, setParams] = useState<PracticeParams>(() => readParams(window.location.search));
  const [text, setText] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<Sort>("order");
  const [at0, setPage] = useState(0);
  const [size, setSize] = useState<PageSize>(DEFAULT_PAGE);
  // An address from before the SQL topics had names says a tag (`?topic=left-join`): the topic it belongs to.
  const { view, topic: asked, company, pattern, level, lang } = sql ? { ...params, topic: params.topic === null ? null : (sqlTopicOf(params.topic) ?? params.topic), view: "all" as const, lang: undefined } : params;

  // Back and forward (and a search result for this page) carry other params: read them again.
  useEffect(() => {
    const read = () => {
      setParams(readParams(window.location.search));
      setPage(0);
    };
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const update = (patch: { readonly [K in keyof PracticeParams]?: PracticeParams[K] | undefined }) => {
    const next = { ...params, ...patch } as PracticeParams;
    setParams(next);
    setPage(0);
    const search = writeParams(window.location.search, next);
    if (search !== window.location.search) window.history.replaceState(window.history.state, "", `${window.location.pathname}${search}`);
  };

  // What the filters offer is read from the whole bank (thousands of problems and topics) once a list, not on each key.
  // On ML and Web Problems, the stage and the chapter chosen on the path.
  const path = useMemo(() => stagesOfParts(parts, all), [parts, all]);
  const stageOn = path.find((s) => s.key === params.stage) ?? null;
  const chapterOn = stageOn === null || params.chapter === undefined ? null : (stageOn.chapters[params.chapter - 1] ?? null);
  const within = useMemo(() => (stageOn === null ? null : new Set(chapterOn === null ? stageOn.chapters.map((c) => c.index) : [chapterOn.index])), [stageOn, chapterOn]);
  const kept = useCallback((list: readonly ProblemSummary[]) => (within === null ? list : list.filter((p) => p.part !== undefined && within.has(p.part.index))), [within]);
  const topics = useMemo(() => (start === undefined ? topicsOf(kept(all)).filter(([, n]) => parts.length === 0 || n >= CHIP_LEAST) : start.topics.map((x) => [x.name, x.problems] as const)), [all, kept, parts, start]);
  // A link names a topic by its tag (`linear-algebra`): of ML and Web Problems that is the chip of the same name.
  const topic = useMemo(() => (asked === null || parts.length === 0 ? asked : (topics.find(([name]) => tagSlug(name) === tagSlug(asked))?.[0] ?? asked)), [asked, parts, topics]);
  const patterns = useMemo(() => [...new Set(all.flatMap((p) => p.patterns))].sort(byName), [all]);
  const companies = useMemo(() => [...new Map(all.flatMap((p) => p.companies).map((c) => [c.slug, c.name])).entries()].sort((a, b) => byName(a[1], b[1])), [all]);
  const langs = useMemo(() => LANGS.filter(([lang]) => (start === undefined ? all.some((p) => p.languages?.includes(lang) === true) : start.languages.includes(lang))), [all, start]);
  // The course from 1 to the last, and the rest: two lists of the "All" view (the other views sort every problem).
  const course = useMemo(() => courseProblems(all), [all]);
  const others = useMemo(() => all.filter((p) => p.no === undefined), [all]);
  const stages = useMemo(() => stagesOf(course), [course]);
  const inCourse = view === "all" && course.length > 0;
  const inOther = inCourse && within === null && params.list === "other" && others.length > 0;
  const scope = useMemo(() => (inOther ? others : kept(inCourse ? course : all)), [inOther, inCourse, others, course, all, kept]);
  // Where a learner is on the way is told by the whole of it.
  const goOn = useMemo(() => (start !== undefined && signedIn ? null : continueAt(course)), [course, start, signedIn]);
  const filters = useMemo<Filters>(() => ({ text, level, status, topic, pattern, company, lang }), [text, level, status, topic, pattern, company, lang]);
  const shown = useMemo(() => filterProblems(scope, filters), [scope, filters]);
  // What the same filters keep in the list that is not on show: said, so that a search never seems to miss a problem.
  const elsewhere = useMemo(() => (inCourse && within === null && others.length > 0 ? filterProblems(inOther ? course : others, filters).length : 0), [inCourse, inOther, within, course, others, filters]);
  const filtered = text.trim() !== "" || level !== "all" || status !== "all" || topic !== null || pattern !== "" || company !== "" || lang !== undefined || within !== null;
  const unsolved = all.filter((p) => p.status !== "solved");
  // The tiles are drawn again only when the topic changes: the newest `update`, behind a callback that stays the same.
  const change = useRef(update);
  change.current = update;
  const chooseTopic = useCallback((next: string | null) => change.current({ topic: next }), []);
  const none = { topic: null, company: "", pattern: "", level: "all", lang: undefined, stage: undefined, chapter: undefined } as const;
  const clear = () => {
    setText("");
    setStatus("all");
    update(none);
  };

  // What the view lists, a page at a time: rows, or sections.
  const grouped = useMemo(() => (view === "company" || view === "pattern" ? groupProblems(shown, view) : null), [shown, view]);
  const sorted = view === "all" && sort !== "order";
  const rows = useMemo(() => (view === "asked" ? mostAsked(shown) : view === "all" && sort !== "order" ? byAcceptance(shown, sort) : shown), [shown, view, sort]);
  // Only the start of the list is here: enough for its first pages, not to look through.
  const partly = start !== undefined && (filtered || view !== "all" || sorted || params.list === "other");
  const inAll = start?.total ?? all.length;
  const inScope = start === undefined ? scope.length : start.numbered > 0 ? start.numbered : start.total;
  const total = partly ? 0 : start !== undefined ? inScope : grouped === null ? rows.length : grouped.groups.length;
  const at = Math.min(at0, Math.max(1, Math.ceil(total / size)) - 1);
  const listed = useMemo(() => rows.slice(at * size, at * size + size), [rows, at, size]);
  const coming = partly || (start !== undefined && Math.min(total, (at + 1) * size) > rows.length);
  const groups = useMemo(() => grouped?.groups.slice(at * size, at * size + size) ?? [], [grouped, at, size]);

  // A page or a stage from the strip: the list goes on from its top, or from that stage's heading.
  const list = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState<{ readonly stage: string | null } | null>(null);
  useEffect(() => {
    if (moved === null) return;
    const heading = moved.stage === null ? null : [...(list.current?.querySelectorAll<HTMLElement>("[data-stage]") ?? [])].find((row) => row.dataset["stage"] === moved.stage);
    (heading ?? list.current)?.scrollIntoView?.({ block: "start" });
  }, [moved]);
  const toPage = (next: number) => {
    setPage(next);
    setMoved({ stage: null });
  };
  const toStage = (stage: CourseStage) => {
    const there = (p: ProblemSummary) => (p.part?.stage ?? null) === stage.title;
    let to = (inOther ? filterProblems(course, filters) : shown).findIndex(there);
    const kept = to !== -1;
    if (!kept) {
      setText("");
      setStatus("all");
      to = course.findIndex(there);
    }
    update({ list: undefined, ...(kept ? {} : none) });
    setPage(Math.floor(to / size));
    setMoved({ stage: stage.title });
  };
  const here = moved !== null && moved.stage !== null && listed.some((p) => p.part?.stage === moved.stage) ? moved.stage : (listed[0]?.part?.stage ?? null);

  const panelOn = useCompanyPanel(dsa && screenOn(config, "companies"));
  const plans = usePlanCards(config, tracks);
  const row = useRef<HTMLUListElement | null>(null);
  // Open from the start for an address that already uses what is in it.
  const [more, setMore] = useState(view !== "all" || pattern !== "" || company !== "" || params.list === "other");
  const subs = { dsa: null, sql: all.length > 0 ? PB.sqlSub : null, ml: all.length > 0 ? PB.mlSub : PB.mlSubNone, web: all.length > 0 ? PB.webSub : PB.webSubNone, fde: all.length > 0 ? PB.fdeSub : PB.fdeSubNone, lld: all.length > 0 ? PB.lldSub : PB.lldSubNone, hld: all.length > 0 ? PB.hldSub : PB.hldSubNone }[page];
  const head = (
    <Head page={page} sub={subs === null ? undefined : fill(t(subs), { n: count(all.length) })}>
      {!dsa || plans.length === 0 ? null : (
        <>
          {screenOn(config, "study-plans") ? (
            <ScreenLink to="study-plans" className="ln-btn ln-btn-sm">
              {PC.all}
            </ScreenLink>
          ) : null}
          <PlanArrows row={row} />
        </>
      )}
    </Head>
  );
  const choosePath = (stage: PathStage | null, chapter: number | null) => update({ stage: stage?.key, chapter: chapter ?? undefined, topic: null, list: undefined });
  const pathBox = path.length === 0 ? null : <FamilyPath stages={path} here={stageAt(path, goOn)} on={stageOn} chapterOn={params.chapter ?? null} choose={choosePath} />;
  if (all.length === 0) {
    return (
      <div className="vk-stack lp-page">
        {online ? null : <Offline />}
        {head}
        {dsa ? (
          <div className="pk-bar">
            <StageTests config={config} />
          </div>
        ) : null}
        {pathBox}
        {sql ? (
          <Empty
            title={t(PB.sqlNoneTitle)}
            body={t(PB.sqlNoneBody)}
            headingLevel={2}
            action={
              <ScreenLink to="practice" className="ln-btn ln-btn-pri">
                {t(PB.toPractice)}
              </ScreenLink>
            }
          />
        ) : page === "ml" ? (
          <Empty title={t(PB.mlNoneTitle)} body={t(PB.mlNoneBody)} headingLevel={2} />
        ) : page === "fde" ? (
          <Empty title={t(PB.fdeNoneTitle)} body={t(PB.fdeNoneBody)} headingLevel={2} />
        ) : page === "lld" ? (
          <Empty title={t(PB.lldNoneTitle)} body={t(PB.lldNoneBody)} headingLevel={2} />
        ) : page === "hld" ? (
          <Empty title={t(PB.hldNoneTitle)} body={t(PB.hldNoneBody)} headingLevel={2} />
        ) : page === "web" ? (
          <Empty
            title={t(PB.webNoneTitle)}
            body={t(PB.webNoneBody)}
            headingLevel={2}
            action={
              screenOn(config, "practice") ? (
                <ScreenLink to="practice?lang=javascript" className="ln-btn ln-btn-pri">
                  {t(PB.toJavaScript)}
                </ScreenLink>
              ) : undefined
            }
          />
        ) : (
          <Empty title={t(PB.noneTitle)} body={t(PB.noneBody)} headingLevel={2} />
        )}
      </div>
    );
  }
  // ML and Web Problems offer the views their problems can fill.
  const views = dsa ? VIEWS : VIEWS.filter((v) => v === "all" || v === view || (v === "pattern" ? patterns.length > 0 : companies.length > 0));
  const moreToAsk = dsa || (!sql && views.length > 1);
  const strip = dsa && inCourse && !sorted && stages.length + (others.length > 0 ? 1 : 0) >= 2;
  return (
    <div className="vk-stack lp-page">
      {online ? null : <Offline />}
      <div className="vk-two">
        <section className="vk-stack" aria-labelledby={`${id}-bank`}>
          {head}
          {!dsa || plans.length === 0 ? null : <PlanRow plans={plans} row={row} />}
          {pathBox}
          <h2 className="ln-sr" id={`${id}-bank`}>
            {t(PB.problems)}
          </h2>
          <TopicTiles topics={topics} all={start?.allTopics} on={topic} choose={chooseTopic} />
          {sql || langs.length < 2 ? null : (
            <div className="pk-pills" role="group" aria-label={PV.lang}>
              <button type="button" className="pk-pill" aria-pressed={lang === undefined} onClick={() => update({ lang: undefined })}>
                {PV.anyLang}
              </button>
              {langs.map(([key, name, picture]) => (
                <button key={key} type="button" className="pk-pill" aria-pressed={lang === key} onClick={() => update({ lang: lang === key ? undefined : key })}>
                  {picture === null ? null : <img src={art(picture)} alt="" width="18" height="18" />}
                  {name}
                </button>
              ))}
            </div>
          )}
          <div className="pk-bar" role="search">
            <Finder
              label={t(PB.search)}
              placeholder={within !== null && scope.length === 0 ? t(PB.search) : fill(t(PB.searchIn), { n: count(within === null ? inAll : inScope) })}
              value={text}
              onChange={(next) => {
                setText(next);
                setPage(0);
              }}
            />
            {signedIn ? (
              <Choose<StatusFilter>
                label={t(PB.status)}
                value={status}
                none="all"
                onChange={(next) => {
                  setStatus(next);
                  setPage(0);
                }}
                options={[
                  ["all", t(PB.status)],
                  ["todo", t(PB.todo)],
                  ["attempted", t(PB.tried)],
                  ["solved", t(PB.solved)],
                ]}
              />
            ) : null}
            <Choose<Level>
              label={t(PB.level)}
              value={level}
              none="all"
              onChange={(next) => update({ level: next })}
              options={[
                ["all", t(PB.level)],
                ["easy", levels.easy],
                ["medium", levels.medium],
                ["hard", levels.hard],
              ]}
            />
            {view !== "all" ? null : (
              <Choose<Sort>
                label={PV.sort}
                value={sort}
                none="order"
                onChange={(next) => {
                  setSort(next);
                  setPage(0);
                }}
                options={[
                  ["order", dsa && inCourse && !inOther ? PV.sortOrder : PV.sortSite],
                  ["high", PV.sortHigh],
                  ["low", PV.sortLow],
                ]}
              />
            )}
            {!moreToAsk ? null : (
              <button type="button" className="ln-btn" aria-expanded={more} aria-controls={`${id}-more`} onClick={() => setMore((m) => !m)}>
                {more ? PV.fewerFilters : PV.moreFilters}
                {more ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
              </button>
            )}
            {start === undefined && unsolved.length === 0 ? null : (
              <button
                type="button"
                disabled={start !== undefined}
                className="ln-icon-btn pc-arrow"
                aria-label={t(PB.random)}
                title={t(PB.random)}
                onClick={() => {
                  const pick = pickUnsolved(all);
                  if (pick !== null) go(problemPath(pick.slug));
                }}
              >
                <Shuffle aria-hidden="true" />
              </button>
            )}
          </div>
          {!more || !moreToAsk ? null : (
            <div className="vk-box vk-bb lp-more-box" id={`${id}-more`}>
              <div className="pk-bar">
                <Seg<View> className="lp-views" label={PV.view} value={view} onChange={(next) => update({ view: next })} items={views.map((v) => ({ id: v, label: PV.views[v] }))} />
                {patterns.length === 0 ? null : <Choose label={t(PB.pattern)} value={pattern} none="" onChange={(next) => update({ pattern: next })} options={[["", t(PB.pattern)], ...patterns.map((name) => [name, name] as const)]} />}
                {companies.length === 0 ? null : <Choose label={t(PB.company)} value={company} none="" onChange={(next) => update({ company: next })} options={[["", t(PB.company)], ...companies]} />}
              </div>
              {strip && start === undefined ? <StageStrip stages={stages} others={others.length} here={inOther ? "other" : here} choose={toStage} other={() => update({ list: "other" })} /> : null}
              {panelOn ? <CompanyPanel chosen={company} choose={(slug) => update({ company: slug === company ? "" : slug, view: view === "company" ? "all" : view })} /> : null}
            </div>
          )}
          {/* Said to a reader always; on the page once a filter makes it news (the pages' line has the rest). */}
          <div className={filtered ? "lp-count" : "ln-sr"}>
            <p role="status">{coming || (within !== null && scope.length === 0) ? null : fill(t(PB.count), { shown: start === undefined ? shown.length : inScope, n: inScope })}</p>
            {filtered ? (
              <button type="button" className="ln-btn ln-btn-sm" onClick={clear}>
                {t(PB.clear)}
              </button>
            ) : null}
            {filtered && !partly && elsewhere > 0 ? (
              <button type="button" className="ln-btn ln-btn-sm" onClick={() => update({ list: inOther ? undefined : "other" })}>
                {fill(PV.elsewhere, { n: elsewhere, list: inOther ? PV.courseShort : PV.otherShort })}
              </button>
            ) : null}
          </div>
          <div ref={list} className="lp-list">
            {coming ? (
              failed === null ? <Loading shape="list" /> : <Failed error={failed.error} onRetry={() => void failed.refetch()} retrying={failed.isFetching} />
            ) : shown.length === 0 ? (
              <p className="pk-none">{t(within !== null && scope.length === 0 ? PB.unwritten : PB.noMatch)}</p>
            ) : grouped !== null ? (
              <Groups groups={groups} without={grouped.without} by={view as "company" | "pattern"} listIn={listIn} levels={levels} first={at === 0} />
            ) : rows.length === 0 ? (
              <p className="pk-none">{PV.noCompanyReports}</p>
            ) : (
              <ProblemTable problems={listed} listIn={listIn} levels={levels} asked={view === "asked"} course={inCourse && !inOther} chapters={parts.length > 0} />
            )}
          </div>
          {total > PAGE_SIZES[0] ? (
            <Pager at={at} size={size} total={total} setAt={toPage}>
              <Choose<`${PageSize}`>
                label={PV.perPage}
                value={`${size}`}
                none={`${size}`}
                onChange={(next) => {
                  setSize(Number(next) as PageSize);
                  setPage(0);
                }}
                options={PAGE_SIZES.map((n) => [`${n}`, fill(PV.aPage, { n })] as const)}
              />
            </Pager>
          ) : null}
          {signedIn && start === undefined && unsolved.length === 0 ? <p className="ln-notice ln-notice-ok lp-all">{t(PB.allSolved)}</p> : null}
        </section>
        <aside className="vk-stack lp-side" aria-label={PV.beside}>
          {dsa ? <PrepBox config={config} /> : null}
          <ProgressBox levels={levels} config={config} next={SCREEN[page]}>
            {goOn === null || sql ? null : (
              <ScreenLink to={coursePath(goOn.slug)} className="ln-btn">
                <span lang={langOf(servedIn(listIn, goOn.textLanguages))}>{fill(course.some((p) => p.status === "solved") ? PV.goOn : PV.start, { no: goOn.no, title: goOn.title })}</span>
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            )}
          </ProgressBox>
          {start === undefined ? <LatelyBox config={config} of={all} /> : null}
          {dsa ? <PotdBox config={config} /> : null}
        </aside>
      </div>
    </div>
  );
}

/** The whole way in one strip: a piece a stage, as wide as its problems, with the learner's share along its foot. */
function StageStrip({ stages, others, here, choose, other }: { readonly stages: readonly CourseStage[]; readonly others: number; readonly here: string | null; readonly choose: (stage: CourseStage) => void; readonly other: () => void }) {
  const id = useId();
  const share = (n: number, done = 0) => ({ "--n": Math.max(n, 130), "--p": `${n === 0 ? 0 : Math.round((100 * done) / n)}%` }) as CSSProperties;
  return (
    <section className="lp-strip" aria-labelledby={id}>
      <div className="lp-strip-h">
        <h2 id={id}>{PV.stages}</h2>
        {here === null ? null : <p>{fill(PV.stageAt, { stage: here === "other" ? PV.other : short(here) })}</p>}
      </div>
      <div className="lp-strip-b">
        {stages.map((s, i) => {
          const name = fill(PV.stage, { i, name: s.title === null ? PV.course : short(s.title), n: count(s.n), done: count(s.done) });
          return (
            <button key={i} type="button" className={`ln-tone ln-t-${STAGE_TONES[i % STAGE_TONES.length]!}`} style={share(s.n, s.done)} aria-current={s.title !== null && s.title === here ? "true" : undefined} aria-label={name} title={name} onClick={() => choose(s)}>
              {i}
            </button>
          );
        })}
        {others === 0 ? null : (
          <button type="button" className="ln-tone ln-t-slate" style={share(others)} aria-current={here === "other" ? "true" : undefined} aria-label={fill(PV.otherStage, { n: count(others) })} title={fill(PV.otherStage, { n: count(others) })} onClick={other}>
            +
          </button>
        )}
      </div>
    </section>
  );
}

const ProblemTable = memo(function ProblemTable({
  problems,
  listIn,
  levels,
  asked,
  course = false,
  chapters = false,
}: {
  readonly problems: readonly ProblemSummary[];
  readonly listIn: TextLang;
  readonly levels: LevelNames;
  readonly asked: boolean;
  /** Problems of the course: each opens with its order beside it. */
  readonly course?: boolean;
  /** ML and Web Problems: a row says its chapter in the topic's place. */
  readonly chapters?: boolean;
}) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const saved = useBookmarks(signedIn);
  const row = (p: ProblemSummary, i: number) => {
    const chapter = chapters ? chapterOf(p) : null;
    const topics = chapter === null ? topicNames(p) : [chapter, ...topicNames(p)];
    // The first of a stage on this page, for the strip to bring the list to.
    const stage = p.part?.stage ?? null;
    return (
      <tr key={p.slug} data-stage={course && stage !== null && problems[i - 1]?.part?.stage !== stage ? stage : undefined}>
        <td>
          <StandingIcon status={p.status} />
        </td>
        <td>
          <ScreenLink to={course ? coursePath(p.slug) : problemPath(p.slug)} className="pk-row-link">
            {p.no === undefined ? null : (
              <span className="lp-no">
                <span className="ln-sr">{PV.number} </span>
                {p.no}.{" "}
              </span>
            )}
            <span lang={langOf(servedIn(listIn, p.textLanguages))}>{p.title}</span>
          </ScreenLink>
          {chapter === null ? null : (
            <span className="lp-co lp-chapter" aria-hidden="true">
              {chapter}
            </span>
          )}
          {p.companies.length === 0 ? null : (
            <span className="lp-co">
              <Names names={p.companies.map((c) => c.name)} lead={fill(t(PB.companiesAsked), { names: "" })} />
            </span>
          )}
        </td>
        <td className="pk-c-topic" title={topics.join(" · ")}>
          {topics[0] === undefined ? null : <TopicTag name={topics[0]} />}
          {topics.length < 2 ? null : <span className="ln-sr"> {topics.slice(1).join(", ")}</span>}
        </td>
        <td className="pk-c-rate" title={fill(t(PB.solvedBy), { n: count(p.solvedBy) })}>
          {p.acceptance === null ? (
            "–"
          ) : (
            <span className="pk-rate">
              <i aria-hidden="true" style={{ "--p": percent(p.acceptance) } as CSSProperties} />
              {percent(p.acceptance)}
            </span>
          )}
          <span className="ln-sr">, {fill(t(PB.solvedBy), { n: count(p.solvedBy) })}</span>
        </td>
        {asked ? <td className="lp-num">{p.asked ?? 0}</td> : null}
        <td className="pk-end">
          <LevelWord of={p.difficulty} name={levels[p.difficulty]} />
        </td>
        {saved === null ? null : (
          <td className="pk-c-act">
            <button type="button" className="ln-icon-btn ln-sm lp-save" aria-pressed={saved.has(p.slug)} aria-label={fill(PV.save, { title: p.title })} title={fill(PV.save, { title: p.title })} onClick={() => saved.toggle(p.slug)}>
              <Bookmark aria-hidden="true" />
            </button>
          </td>
        )}
      </tr>
    );
  };
  return (
    <div className="pk-rows-box">
      <table className="pk-rows">
        <thead>
          <tr>
            <th scope="col" className="pk-c-st">
              <span className="ln-sr">{t(PB.status)}</span>
            </th>
            <th scope="col">{t(PB.colTitle)}</th>
            <th scope="col" className="pk-c-topic">
              {chapters ? PV.colChapter : t(PB.colTopic)}
            </th>
            <th scope="col" className="pk-c-rate">
              {t(PB.colAcceptance)}
            </th>
            {asked ? (
              <th scope="col" className="lp-c-asked">
                {PV.colAsked}
              </th>
            ) : null}
            <th scope="col" className="pk-c-lvl pk-end">
              {t(PB.level)}
            </th>
            {saved === null ? null : (
              <th scope="col" className="pk-c-act">
                <span className="ln-sr">{PV.colSave}</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>{problems.map(row)}</tbody>
      </table>
    </div>
  );
});

/** The learner's bookmarks (the list "Bookmarks", GET /lists) and a way to add or take one away; null signed out. */
function useBookmarks(signedIn: boolean): { has: (slug: string) => boolean; toggle: (slug: string) => void } | null {
  const { site, client } = useLearnData();
  const { notify } = useLearn();
  const lists = useLists();
  const queryClient = useQueryClient();
  // Shown at once, before the API says so; put back if it refuses.
  const [mine, setMine] = useState<ReadonlyMap<string, boolean>>(new Map());
  const save = useMutation({
    mutationFn: ({ slug, on }: { slug: string; on: boolean }) => (on ? client.saveTo(BOOKMARKS, slug) : client.removeFrom(BOOKMARKS, slug)),
    onError: (_error, { slug }) => {
      setMine((m) => {
        const next = new Map(m);
        next.delete(slug);
        return next;
      });
      notify({ tone: "error", text: PV.bookmarkFailed });
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: learnKey(site, "lists") }),
  });
  if (!signedIn) return null;
  const listed = new Set((lists.data ?? ([] as readonly ProblemList[])).find((l) => l.name === BOOKMARKS)?.problems.map((p) => p.slug) ?? []);
  const has = (slug: string) => mine.get(slug) ?? listed.has(slug);
  return {
    has,
    toggle: (slug) => {
      const on = !has(slug);
      setMine((m) => new Map(m).set(slug, on));
      save.mutate({ slug, on });
    },
  };
}

function Groups({
  groups,
  without,
  by,
  listIn,
  levels,
  first,
}: {
  readonly groups: readonly ProblemGroup[];
  readonly without: number;
  readonly by: "company" | "pattern";
  readonly listIn: TextLang;
  readonly levels: LevelNames;
  readonly first: boolean;
}) {
  // A closed section's rows (hundreds a pattern) are drawn after the page, one section at a time while the browser is
  // idle, so choosing the view or typing in the search never waits for them; they are drawn all the same, so that the
  // browser's find in page opens the section it finds a problem in.
  const [drawn, setDrawn] = useState<{ readonly of: readonly ProblemGroup[]; readonly n: number }>({ of: groups, n: 0 });
  const n = drawn.of === groups ? drawn.n : 0;
  useEffect(() => (n >= groups.length ? undefined : whenIdle(() => startTransition(() => setDrawn({ of: groups, n: n + 1 })))), [n, groups]);
  if (groups.length === 0) return <p className="pk-none">{by === "company" ? PV.noCompanyReports : PV.noPatterns}</p>;
  return (
    <div className="lp-groups">
      {groups.map((g, i) => (
        <Group key={g.key} group={g} by={by} start={first && i === 0} draw={i < n} listIn={listIn} levels={levels} />
      ))}
      {without === 0 ? null : <p className="lp-without">{fill(by === "company" ? PV.withoutCompany : PV.withoutPattern, { n: without })}</p>}
    </div>
  );
}

/** Run once the browser has nothing better to do (soon, where it cannot say); the way to call it off. */
function whenIdle(run: () => void): () => void {
  if (typeof window.requestIdleCallback !== "function") {
    const timer = setTimeout(run, 0);
    return () => clearTimeout(timer);
  }
  const id = window.requestIdleCallback(run, { timeout: 500 });
  return () => window.cancelIdleCallback(id);
}

/** One section; `draw`: its rows, though it is closed. */
function Group({ group: g, by, start, draw, listIn, levels }: { readonly group: ProblemGroup; readonly by: "company" | "pattern"; readonly start: boolean; readonly draw: boolean; readonly listIn: TextLang; readonly levels: LevelNames }) {
  const [open, setOpen] = useState(start);
  return (
    <details className="lp-group" open={start} onToggle={(event) => setOpen(event.currentTarget.open)}>
      {/* Pressed: its rows are here before it opens. */}
      <summary onClick={() => setOpen(true)}>
        <span className="lp-group-name">
          {by === "company" ? <Building2 aria-hidden="true" /> : <ListChecks aria-hidden="true" />}
          <b>{g.name}</b>
        </span>
        <span className="lp-num">{fill(PV.groupLine, { n: g.problems.length, done: g.problems.filter((p) => p.status === "solved").length })}</span>
      </summary>
      {open || draw ? <ProblemTable problems={g.problems} listIn={listIn} levels={levels} asked={false} /> : null}
    </details>
  );
}

/** Whether the company panel has its place: not once the site is known to have no company with a problem. */
function useCompanyPanel(on: boolean): boolean {
  const companies = useCompanies(on);
  return on && !(companies.isSuccess && !companies.data.some((c) => c.problems > 0));
}

/** The companies most asked lately, Global or India, each a filter (a rail on a wide screen, a section that opens on a narrow one). */
function CompanyPanel({ chosen, choose }: { readonly chosen: string; readonly choose: (slug: string) => void }) {
  const companies = useCompanies();
  const id = useId();
  const [find, setFind] = useState("");
  const [region, setRegion] = useState<"global" | "india">("global");
  const [whole, setWhole] = useState(false);
  const listed = (companies.data ?? ([] as readonly CompanyCard[])).filter((c) => c.problems > 0);
  const india = listed.some((c) => c.region === "india");
  const inRegion = listed.filter((c) => !india || (c.region ?? "global") === region);
  const words = find.trim().toLowerCase();
  const found = inRegion.filter((c) => words === "" || c.name.toLowerCase().includes(words)).sort((a, b) => b.problems - a.problems || a.name.localeCompare(b.name));
  const visible = whole || words !== "" ? found : found.slice(0, PANEL_FIRST);
  const heading = companies.isSuccess ? `${PV.panel} (${listed.length})` : PV.panel;

  const body = companies.isPending ? (
    <div className="lp-panel-skel" aria-busy="true">
      <Skel width="100%" height={30} />
      <Skel width="80%" />
      <Skel width="60%" />
    </div>
  ) : companies.isError ? (
    <p className="lp-panel-failed">
      {PV.panelFailed}{" "}
      <button type="button" className="ln-btn ln-btn-sm" onClick={() => void companies.refetch()}>
        {PV.retry}
      </button>
    </p>
  ) : (
    <>
      <Finder className="lp-panel-search" label={PV.panelSearch} value={find} onChange={setFind} />
      {india ? (
        <Seg<"global" | "india">
          label={PV.region}
          value={region}
          onChange={setRegion}
          items={[
            { id: "global", label: PV.global },
            { id: "india", label: PV.india },
          ]}
        />
      ) : null}
      {visible.length === 0 ? (
        <p className="lp-none">{PV.panelNone}</p>
      ) : (
        <ul className="lp-co-chips">
          {visible.map((c) => (
            <li key={c.slug}>
              <button type="button" className="lp-co-chip" aria-pressed={chosen === c.slug} onClick={() => choose(c.slug)}>
                {c.logo === null || c.logo === undefined ? (
                  <span className="lp-co-logo" aria-hidden="true">
                    {c.name.slice(0, 1).toUpperCase()}
                  </span>
                ) : (
                  <img className="lp-co-logo" src={c.logo} alt="" width={20} height={20} loading="lazy" />
                )}
                <span className="lp-co-name">{c.name}</span>{" "}
                <span className="lp-chip-n" aria-hidden="true">
                  {c.problems}
                </span>
                <span className="ln-sr">{`${c.problems} ${PV.companyProblems}`}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {words === "" && found.length > PANEL_FIRST ? (
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={() => setWhole((w) => !w)}>
          {whole ? PV.showFewer : fill(PV.showAll, { n: found.length })}
        </button>
      ) : null}
    </>
  );

  return (
    <section className="lp-panel" aria-labelledby={`${id}-panel`}>
      <h3 id={`${id}-panel`}>{heading}</h3>
      {body}
    </section>
  );
}
