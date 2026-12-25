import { memo, startTransition, Suspense, useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Donut, Empty, Meter, Seg, Skel, useMedia } from "@parikshaa/brand/kit";
import { DEFAULT_PATTERNS, patternsOfTags, readableTags, tagSlug, topicsToRead, type LevelNames, type PatternSetting } from "@parikshaa/core/browser";
import { progressOf, type CompanyCard, type Difficulty, type ProblemList, type ProblemSummary, type Standing } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useCompanies, useLearnData, useLists, useOnline, useProblems, useProgress, useTracks, waitingForNetwork } from "./data.tsx";
import { continueAt, coursePath, courseProblems, sectionsOf } from "./course-order.ts";
import { ArrowRight, Bookmark, Building2, icon, ListChecks, Search, Target } from "./icons.tsx";
import { optional } from "./optional.ts";
import { pickUnsolved } from "./sequence.ts";
import { screenOn, useShownConfig } from "./screen-on.ts";
import { screenById, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import { langOf, servedIn, shownIn, useTextLang, type TextLang } from "./text-lang.ts";
import "./learn-problems.css";

/**
 * Abhyas: the problems bank (tracker row 140, K2-4; TUF-PARITY-PLAN §2 items 51-53, TP1 L5b; the mock's
 * `PracticeBody`, docs/learn/mock-v3/app/src/screens/practice.tsx) on what the practice site's API does: `GET /tracks`
 * for the sheets with the learner's progress, `GET /problems` for every published problem with its topics (tags),
 * patterns, the companies that asked it lately (as far as this learner may see: the API decides) and how often
 * (`asked`), how many solved it, its acceptance and the learner's standing; `GET /progress` for the learner's ring by
 * level; `GET /companies` for the company panel; `GET /lists` for bookmarks.
 *
 * Four views of one filtered list: All (the site's order), By company and By pattern (a section per company or
 * pattern, most problems first), Most asked (by how often companies were reported asking, most first). Search by
 * title; filter by topic, level, standing (signed in), pattern and company. The view and the filters are in the
 * address (`?view=&topic=&company=&pattern=&level=`), so a link (the dashboard's topics, search's results) opens the
 * page filtered, and back and forward move through them. 10, 25 or 50 to a page.
 *
 * The patterns are staff's (Learn settings `patterns`); the level names too (`levelNames`). The company panel (a
 * rail beside the list on a wide screen, a section that opens on a narrower one) lists the companies most asked
 * lately, Global or India (staff set each company's region), each a filter; it shows while the Companies screen is on
 * in Learn's settings, so staff decide.
 *
 * Titles come in the learner's reading language (tracker row 142q; data.tsx): the search finds them in it, and each
 * title says which language it is in.
 *
 * The SQL screen (`sql`, K2-7) is the same list with only the SQL problems (the API names a code problem's
 * languages): no sheets, problem of the day, views, ring or company panel there; the filters and the address are
 * the same.
 */

export const PB = {
  eyebrow: ["Practice"],
  title: ["Every problem, one place."],
  sub: ["Search, filter by topic, level and company, and pick up where you left off. Every test is checked by our runner."],
  random: ["A random problem"],
  potd: ["Problem of the day"],
  sheets: ["Sheets"],
  studyPlans: ["All study plans"],
  sheetProgress: ["{title}: {done} of {items} done"],
  problems: ["Problems"],
  search: ["Search problems"],
  level: ["Level"],
  all: ["All"],
  status: ["Your standing"],
  anyStatus: ["Any standing"],
  todo: ["Not tried"],
  tried: ["Tried, not solved"],
  solved: ["Solved"],
  pattern: ["Pattern"],
  anyPattern: ["Any pattern"],
  company: ["Company"],
  anyCompany: ["Any company"],
  topics: ["Topics"],
  clear: ["Clear the filters"],
  count: ["{shown} of {n} problems"],
  colStatus: ["Standing"],
  colTitle: ["Problem"],
  colLevel: ["Level"],
  colAcceptance: ["Acceptance"],
  colSolvedBy: ["Solved by"],
  companiesAsked: ["Asked at {names}"],
  noMatch: ["No problem matches these filters."],
  noneTitle: ["No problems here yet"],
  noneBody: ["When the site's team publishes problems, they show here."],
  signedOut: ["You are not signed in, so the list shows without what you solved."],
  signIn: ["Sign in"],
  allSolved: ["You have solved every problem here."],
  // The SQL screen (K2-7)
  sqlTitle: ["Queries on real tables."],
  sqlSub: ["Each problem gives you its tables. Write one query; the judge runs it on every test's own tables, on SQLite."],
  sqlNoneTitle: ["No SQL problems here yet"],
  sqlNoneBody: ["When the site's team adds SQL problems (the SQL starter pack, for one), they show here. Practice has every other problem."],
  toPractice: ["Open Practice"],
} as const satisfies Record<string, Tri>;

/** The practice page's words for TP1's parts (English only, owner 16 Dec). */
export const PV = {
  view: "View",
  views: { all: "All", company: "By company", pattern: "By pattern", asked: "Most asked" },
  colAsked: "Asked",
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
  page: "Page {at} of {of}",
  previous: "Previous page",
  next: "Next page",
  ring: "Problems solved by level",
  ringLine: "{solved} of {total} solved",
  ringFirst: "Solve your first problem to start the ring.",
  ringFailed: "Your progress could not load; the list is all here.",
  retry: "Try again",
  panel: "Top companies",
  panelSearch: "Search companies",
  moreTopics: "More topics ({n})",
  fewerTopics: "Fewer topics",
  region: "Region",
  global: "Global",
  india: "India",
  panelNone: "No company matches.",
  panelFailed: "Companies could not load.",
  showAll: "Show all {n}",
  showFewer: "Show fewer",
  companyProblems: "problems asked lately",
  lists: "Which problems",
  course: "The course (1 to {n})",
  other: "Other practice ({n})",
  number: "Number",
  start: "Start: #{no} {title}",
  goOn: "Continue: #{no} {title}",
  courseLine: "Start at 1 and go on to {n}, one step after another.",
  otherLine: "Problems outside the course: language practice, SQL and more.",
  elsewhere: "{n} more in {list}",
  courseShort: "the course",
  otherShort: "Other practice",
  bookmarkFailed: "That bookmark could not be saved. Try again.",
} as const;

const PAGE_SIZES = [10, 25, 50] as const;
type PageSize = (typeof PAGE_SIZES)[number];
const DEFAULT_PAGE: PageSize = 50;
/** Companies the panel lists before "Show all". */
const PANEL_FIRST = 12;
/** Tags and companies a row names before "+N more". */
const ROW_NAMES = 3;
const BOOKMARKS = "Bookmarks";

export const VIEWS = ["all", "company", "pattern", "asked"] as const;
export type View = (typeof VIEWS)[number];
type Level = "all" | Difficulty;
type StatusFilter = "all" | "todo" | "attempted" | "solved";

/** The page's place in its address: the view and the filters a link may carry. */
export interface PracticeParams {
  readonly view: View;
  readonly topic: string | null;
  readonly company: string;
  readonly pattern: string;
  readonly level: Level;
  /** The second list: the problems outside the course. Left out: the course's, from 1 to the last. */
  readonly list?: "other";
}

const DEFAULT_PARAMS: PracticeParams = { view: "all", topic: null, company: "", pattern: "", level: "all" };
const PARAM = /^[^\u0000-\u001f]{1,80}$/;

/** The view and filters an address carries (`?view=&topic=&company=&pattern=&level=`); anything else is left at its default. */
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
const Circle = icon("circle", <circle cx="12" cy="12" r="10" />);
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
const percent = (value: number | null) => (value === null ? "—" : `${Math.round(value * 100)}%`);

function StandingIcon({ status }: { readonly status: Standing }) {
  const { t } = useLearn();
  const [Icon, tone, word] = status === "solved" ? [CircleCheck, "lp-st-done", PB.solved] : status === "attempted" ? [CircleDot, "lp-st-tried", PB.tried] : [Circle, "lp-st-open", PB.todo];
  return (
    <span className={`lp-st ${tone}`}>
      <Icon aria-hidden="true" />
      <span className="ln-sr">{t(word)}</span>
    </span>
  );
}

function Frame({ children, sql = false }: { readonly children: ReactNode; readonly sql?: boolean }) {
  const { t } = useLearn();
  return (
    <div className="ln-stack">
      <h1 className="ln-page-h1">{t(screenById(sql ? "sql" : "practice")?.title ?? PB.eyebrow)}</h1>
      {children}
    </div>
  );
}

/** An SQL problem, as the list names it. */
export const isSqlProblem = (p: ProblemSummary): boolean => p.languages?.includes("sql") === true;

/** The problems among what is published: code. The other kinds (an MCQ, a number to work out) are quiz questions, and stand in Aptitude; a site that has nothing else lists them here. */
export function problemsOnly(all: readonly ProblemSummary[]): readonly ProblemSummary[] {
  const code = all.filter((p) => p.kind === "code");
  return code.length > 0 ? code : all;
}

/** Each problem's patterns by staff's list: the API's (the default list's) while staff keep the default. */
export function withPatterns(all: readonly ProblemSummary[], patterns: readonly PatternSetting[]): readonly ProblemSummary[] {
  if (patterns === DEFAULT_PATTERNS || JSON.stringify(patterns) === JSON.stringify(DEFAULT_PATTERNS)) return all;
  return all.map((p) => ({ ...p, patterns: patternsOfTags(p.tags, patterns) }));
}

export function Problems({ sql = false }: { readonly sql?: boolean }) {
  const { textLang } = useTextLang();
  const problems = useProblems();
  const tracks = useTracks();
  // The same list while the answer is the same: the page works out its topics, companies and sections from it once.
  const listed = useMemo(() => (problems.data === undefined ? [] : sql ? problems.data.filter(isSqlProblem) : problemsOnly(problems.data)), [problems.data, sql]);
  if (waitingForNetwork(problems)) {
    return (
      <Frame sql={sql}>
        <Offline waiting />
      </Frame>
    );
  }
  if (problems.isPending) {
    return (
      <Frame sql={sql}>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (problems.isError) {
    return (
      <Frame sql={sql}>
        <Failed error={problems.error} onRetry={() => void problems.refetch()} retrying={problems.isFetching} />
      </Frame>
    );
  }
  // The language the list on show was read in: while a switch waits for the other, still the one it came in.
  const listIn = shownIn(textLang, problems.isPlaceholderData);
  return sql ? <Bank all={listed} listIn={listIn} tracks={[]} sql /> : <Bank all={listed} listIn={listIn} tracks={tracks.data ?? []} />;
}

/** Whether a problem's tag is the `?topic=`: the tag itself, or its slug (the dashboard's popular topics link by slug, and count the tag). A topic's name is another thing: `Math` has more problems than the tag `math`. */
export const sameTopic = (tag: string, topic: string): boolean => tag === topic || tagSlug(tag) === topic;

/** The problems a filter keeps, in the site's order. */
export function filterProblems(
  all: readonly ProblemSummary[],
  { text, level, status, topic, pattern, company }: { readonly text: string; readonly level: Level; readonly status: StatusFilter; readonly topic: string | null; readonly pattern: string; readonly company: string },
): readonly ProblemSummary[] {
  const words = text.trim().toLowerCase();
  return all.filter(
    (p) =>
      (words === "" || p.title.toLowerCase().includes(words)) &&
      (level === "all" || p.difficulty === level) &&
      (status === "all" || (status === "todo" ? p.status === null : p.status === status)) &&
      (topic === null || p.tags.some((tag) => sameTopic(tag, topic)) || topicNames(p).includes(topic)) &&
      (pattern === "" || p.patterns.includes(pattern)) &&
      (company === "" || p.companies.some((c) => c.slug === company)),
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

/** Names in the reader's order, as `localeCompare` puts them (one collator: a bank has thousands of topics). */
const byName = new Intl.Collator().compare;

/** What a problem is about, as a learner reads it: its topics by name, else its tags without those that name none. */
export const topicNames = (p: Pick<ProblemSummary, "patterns" | "tags" | "languages">): readonly string[] => {
  const topics = topicsToRead(p, p.patterns);
  return topics.length > 0 ? topics : readableTags(p.tags);
};

/**
 * The chips: the topics by name (of a bank without any, its tags), each with how many problems its filter keeps. The ones
 * most problems are about come first; a problem that only carries a chip's name as a tag is counted, as the filter keeps
 * it, and moves no chip up.
 */
export function topicsOf(all: readonly ProblemSummary[]): readonly (readonly [name: string, problems: number])[] {
  const tally = (names: (p: ProblemSummary) => readonly string[]) => {
    const count = new Map<string, number>();
    for (const p of all) for (const name of new Set(names(p))) count.set(name, (count.get(name) ?? 0) + 1);
    return count;
  };
  let about = tally((p) => topicsToRead(p, p.patterns));
  if (about.size === 0) about = tally((p) => readableTags(p.tags));
  // As filterProblems: a tag, its slug, or the topics the row names.
  const kept = tally((p) => [...topicNames(p), ...p.tags.flatMap((tag) => [tag, tagSlug(tag)])]);
  return [...about].sort((a, b) => b[1] - a[1] || byName(a[0], b[0])).map(([name]) => [name, kept.get(name)!] as const);
}

const CHIPS = 12;

/** The way to the main course's timed tests (P44), on a site that has any: their own chunk. */
const StageTestsLink = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestsLink })));

/**
 * The topics, each a filter that is on or off; the one an address asked for is there whatever its place. One that was on
 * stays while the page is open: switched off, it is still there for the keyboard's focus, and to switch on again.
 */
const TopicChips = memo(function TopicChips({ topics, on, choose }: { readonly topics: ReturnType<typeof topicsOf>; readonly on: string | null; readonly choose: (topic: string | null) => void }) {
  const { t } = useLearn();
  const [whole, setWhole] = useState(false);
  const [been, setBeen] = useState<readonly string[]>([]);
  if (on !== null && !been.includes(on)) setBeen([...been, on]);
  if (topics.length === 0) return null;
  const first = topics.filter(([name], i) => i < CHIPS || been.includes(name));
  const hidden = topics.length - first.length;
  const chip = (name: string, n?: number) => (
    <button key={name} type="button" className="lp-chip" aria-pressed={name === on} onClick={() => choose(name === on ? null : name)}>
      {name}
      {n === undefined ? null : <span className="lp-chip-n">{n}</span>}
    </button>
  );
  return (
    <div className="lp-topics" role="group" aria-label={t(PB.topics)}>
      {been.filter((name) => !topics.some(([topic]) => topic === name)).map((name) => chip(name))}
      {(whole ? topics : first).map(([name, n]) => chip(name, n))}
      {hidden > 0 ? (
        <button type="button" className="lp-chip" aria-expanded={whole} onClick={() => setWhole((w) => !w)}>
          {whole ? PV.fewerTopics : fill(PV.moreTopics, { n: hidden })}
        </button>
      ) : null}
    </div>
  );
});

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

function Bank({
  all: served,
  listIn,
  tracks,
  sql = false,
}: {
  readonly all: readonly ProblemSummary[];
  readonly listIn: TextLang;
  readonly tracks: readonly { readonly slug: string; readonly title: string; readonly items: number; readonly done: number; readonly textLanguage?: TextLang }[];
  readonly sql?: boolean;
}) {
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
  const [page, setPage] = useState(0);
  const [size, setSize] = useState<PageSize>(DEFAULT_PAGE);
  const { view, topic, company, pattern, level } = sql ? { ...params, view: "all" as const } : params;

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
  const topics = useMemo(() => topicsOf(all), [all]);
  const patterns = useMemo(() => [...new Set(all.flatMap((p) => p.patterns))].sort(byName), [all]);
  const companies = useMemo(() => [...new Map(all.flatMap((p) => p.companies).map((c) => [c.slug, c.name])).entries()].sort((a, b) => byName(a[1], b[1])), [all]);
  // The course from 1 to the last, and the rest: two lists of the "All" view (the other views sort every problem).
  const course = useMemo(() => courseProblems(all), [all]);
  const others = useMemo(() => all.filter((p) => p.no === undefined), [all]);
  const ordered = view === "all" && course.length > 0;
  const inOther = ordered && params.list === "other" && others.length > 0;
  const scope = !ordered ? all : inOther ? others : course;
  const goOn = useMemo(() => continueAt(course), [course]);
  const shown = useMemo(() => filterProblems(scope, { text, level, status, topic, pattern, company }), [scope, text, level, status, topic, pattern, company]);
  // What the same filters keep in the list that is not on show: said, so that a search never seems to miss a problem.
  const elsewhere = useMemo(
    () => (ordered && others.length > 0 ? filterProblems(inOther ? course : others, { text, level, status, topic, pattern, company }).length : 0),
    [ordered, inOther, course, others, text, level, status, topic, pattern, company],
  );
  const filtered = text.trim() !== "" || level !== "all" || status !== "all" || topic !== null || pattern !== "" || company !== "";
  const unsolved = all.filter((p) => p.status !== "solved");
  // The chips are drawn again only when the topic changes: the newest `update`, behind a callback that stays the same.
  const change = useRef(update);
  change.current = update;
  const chooseTopic = useCallback((next: string | null) => change.current({ topic: next }), []);
  const clear = () => {
    setText("");
    setStatus("all");
    update({ topic: null, company: "", pattern: "", level: "all" });
  };

  // What the view lists, a page at a time: rows, or sections.
  const grouped = useMemo(() => (view === "company" || view === "pattern" ? groupProblems(shown, view) : null), [shown, view]);
  const rows = useMemo(() => (view === "asked" ? mostAsked(shown) : shown), [shown, view]);
  const total = grouped === null ? rows.length : grouped.groups.length;
  const pages = Math.max(1, Math.ceil(total / size));
  const at = Math.min(page, pages - 1);
  const listed = useMemo(() => rows.slice(at * size, at * size + size), [rows, at, size]);
  const groups = useMemo(() => grouped?.groups.slice(at * size, at * size + size) ?? [], [grouped, at, size]);

  const panelOn = useCompanyPanel(!sql && screenOn(config, "companies"));
  return (
    <div className="ln-stack lp-page">
      {online ? null : <Offline />}
      <header className="lp-head">
        <div className="lp-head-text">
          <p className="ln-eyebrow">{sql ? "SQL" : t(PB.eyebrow)}</p>
          <h1 className="ln-page-h1">{t(sql ? PB.sqlTitle : PB.title)}</h1>
          <p className="lp-sub">{t(sql ? PB.sqlSub : PB.sub)}</p>
        </div>
        <div className="lp-acts">
          {goOn === null || sql ? null : (
            <ScreenLink to={coursePath(goOn.slug)} className="ln-btn ln-btn-pri lp-go-on">
              <span lang={langOf(servedIn(listIn, goOn.textLanguages))}>{fill(course.some((p) => p.status === "solved") ? PV.goOn : PV.start, { no: goOn.no, title: goOn.title })}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
          {unsolved.length === 0 ? null : (
            <button type="button" className="ln-btn" onClick={() => {
                const pick = pickUnsolved(all);
                if (pick !== null) go(problemPath(pick.slug));
              }}>
              <Shuffle aria-hidden="true" />
              {t(PB.random)}
            </button>
          )}
          {sql ? null : (
            <ScreenLink to="potd" className={goOn === null ? "ln-btn ln-btn-pri" : "ln-btn"}>
              <Target aria-hidden="true" />
              {t(PB.potd)}
            </ScreenLink>
          )}
          {sql || !config.features.stageTests ? null : (
            <Suspense fallback={null}>
              <StageTestsLink />
            </Suspense>
          )}
        </div>
      </header>

      {tracks.length === 0 ? null : (
        <section aria-labelledby={`${id}-sheets`} className="lp-sheets-wrap">
          <div className="lp-sheets-h">
            <h2 className="ln-h3" id={`${id}-sheets`}>
              {t(PB.sheets)}
            </h2>
            {screenOn(config, "study-plans") ? <ScreenLink to="study-plans">{t(PB.studyPlans)}</ScreenLink> : null}
          </div>
          <ul className="lp-sheets">
            {tracks.map((x) => {
              const { done, total } = progressOf(x);
              return (
                <li key={x.slug}>
                  <ScreenLink to={`sheet/${encodeURIComponent(x.slug)}`} className="ln-card lp-sheet">
                    <span className="lp-sheet-ic" aria-hidden="true">
                      <ListChecks />
                    </span>
                    <b lang={langOf(x.textLanguage)}>{x.title}</b>
                    {/* As its own page counts it; a sheet of quizzes alone has nothing to count. */}
                    {total === 0 ? null : (
                      <>
                        <span className="lp-num ln-faint">{`${done} / ${total}`}</span>
                        <Meter label={fill(t(PB.sheetProgress), { title: x.title, done, items: total })} value={done} max={total} size="thin" />
                      </>
                    )}
                  </ScreenLink>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {signedIn ? null : (
        <p className="ln-notice ln-notice-info lp-signed-out">
          <span className="ln-grow">{t(PB.signedOut)}</span>
          <ScreenLink to={sql ? "signin?next=sql" : "signin?next=practice"} className="ln-btn ln-btn-sm ln-btn-pri">
            {t(PB.signIn)}
          </ScreenLink>
        </p>
      )}

      {all.length === 0 ? (
        sql ? (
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
        ) : (
          <Empty title={t(PB.noneTitle)} body={t(PB.noneBody)} headingLevel={2} />
        )
      ) : (
        <div className={panelOn ? "lp-body lp-with-panel" : "lp-body"}>
          <div className="lp-main ln-stack">
            {sql || !signedIn ? null : <ProgressCard levels={levels} />}
            <section className="ln-card lp-bank" aria-labelledby={`${id}-bank`}>
              <h2 className="ln-sr" id={`${id}-bank`}>
                {t(PB.problems)}
              </h2>
              {sql ? null : (
                <Seg<View>
                  className="lp-views"
                  label={PV.view}
                  value={view}
                  onChange={(next) => update({ view: next })}
                  items={VIEWS.map((v) => ({ id: v, label: PV.views[v] }))}
                />
              )}
              {!ordered || others.length === 0 ? null : (
                <div className="lp-lists">
                  <Seg<"course" | "other">
                    label={PV.lists}
                    value={inOther ? "other" : "course"}
                    onChange={(next) => update(next === "other" ? { list: "other" } : { list: undefined })}
                    items={[
                      { id: "course", label: fill(PV.course, { n: course.length }) },
                      { id: "other", label: fill(PV.other, { n: others.length }) },
                    ]}
                  />
                  <p className="ln-faint">{inOther ? PV.otherLine : fill(PV.courseLine, { n: course.length })}</p>
                </div>
              )}
              <div className="lp-filters" role="search">
                <label className="lp-search">
                  <Search aria-hidden="true" />
                  <span className="ln-sr">{t(PB.search)}</span>
                  <input
                    type="search"
                    className="ln-input"
                    placeholder={t(PB.search)}
                    value={text}
                    onChange={(event) => {
                      setText(event.target.value);
                      setPage(0);
                    }}
                  />
                </label>
                <Seg<Level>
                  label={t(PB.level)}
                  value={level}
                  onChange={(next) => update({ level: next })}
                  items={[
                    { id: "all", label: t(PB.all) },
                    { id: "easy", label: levels.easy },
                    { id: "medium", label: levels.medium },
                    { id: "hard", label: levels.hard },
                  ]}
                />
                {signedIn ? (
                  <label className="lp-select">
                    <span className="ln-sr">{t(PB.status)}</span>
                    <select
                      className="ln-input"
                      value={status}
                      onChange={(event) => {
                        setStatus(event.target.value as StatusFilter);
                        setPage(0);
                      }}
                    >
                      <option value="all">{t(PB.anyStatus)}</option>
                      <option value="todo">{t(PB.todo)}</option>
                      <option value="attempted">{t(PB.tried)}</option>
                      <option value="solved">{t(PB.solved)}</option>
                    </select>
                  </label>
                ) : null}
                {patterns.length === 0 ? null : (
                  <label className="lp-select">
                    <span className="ln-sr">{t(PB.pattern)}</span>
                    <select className="ln-input" value={pattern} onChange={(event) => update({ pattern: event.target.value })}>
                      <option value="">{t(PB.anyPattern)}</option>
                      {patterns.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {companies.length === 0 ? null : (
                  <label className="lp-select">
                    <span className="ln-sr">{t(PB.company)}</span>
                    <select className="ln-input" value={company} onChange={(event) => update({ company: event.target.value })}>
                      <option value="">{t(PB.anyCompany)}</option>
                      {companies.map(([slug, name]) => (
                        <option key={slug} value={slug}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
              <TopicChips topics={topics} on={topic} choose={chooseTopic} />
              <div className="lp-count">
                <p className="ln-faint" role="status">
                  {fill(t(PB.count), { shown: shown.length, n: scope.length })}
                </p>
                {filtered ? (
                  <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={clear}>
                    {t(PB.clear)}
                  </button>
                ) : null}
                {filtered && elsewhere > 0 ? (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={() => update({ list: inOther ? undefined : "other" })}>
                    {fill(PV.elsewhere, { n: elsewhere, list: inOther ? PV.courseShort : PV.otherShort })}
                  </button>
                ) : null}
              </div>
              {shown.length === 0 ? (
                <p className="lp-none">{t(PB.noMatch)}</p>
              ) : grouped !== null ? (
                <Groups groups={groups} without={grouped.without} by={view as "company" | "pattern"} listIn={listIn} levels={levels} first={at === 0} />
              ) : rows.length === 0 ? (
                <p className="lp-none">{PV.noCompanyReports}</p>
              ) : (
                <ProblemTable problems={listed} listIn={listIn} levels={levels} asked={view === "asked"} course={ordered && !inOther} labelledBy={`${id}-bank`} />
              )}
              {total > PAGE_SIZES[0] ? <Pager at={at} pages={pages} size={size} setAt={setPage} setSize={(n) => (setSize(n), setPage(0))} /> : null}
              {signedIn && unsolved.length === 0 ? <p className="ln-notice ln-notice-ok">{t(PB.allSolved)}</p> : null}
            </section>
          </div>
          {panelOn ? <CompanyPanel chosen={company} choose={(slug) => update({ company: slug === company ? "" : slug, view: view === "company" ? "all" : view })} /> : null}
        </div>
      )}
    </div>
  );
}

/**
 * The learner's DSA (code) problems by level: a ring with each level's share in words (the progress API, by subject).
 * MCQs and SQL never count (owner, 17 Dec). A site with no DSA problem has no ring at all: that is meant, not a gap.
 */
function ProgressCard({ levels }: { readonly levels: LevelNames }) {
  const progress = useProgress();
  const id = useId();
  if (progress.isPending) {
    return (
      <section className="ln-card lp-ring" aria-busy="true" aria-label={PV.ring}>
        <Skel width={96} height={96} radius={48} />
        <span className="lp-ring-text">
          <Skel width={160} />
          <Skel width={120} />
        </span>
      </section>
    );
  }
  if (progress.isError) {
    return (
      <p className="ln-notice ln-notice-info lp-ring-failed">
        <span className="ln-grow">{PV.ringFailed}</span>
        <button type="button" className="ln-btn ln-btn-sm" onClick={() => void progress.refetch()}>
          {PV.retry}
        </button>
      </p>
    );
  }
  const dsa = progress.data.bySubject?.dsa;
  if (dsa === undefined || dsa.available.total === 0) return null;
  const { solved, available } = dsa;
  const label = PV.ring;
  return (
    <section className="ln-card lp-ring" aria-labelledby={`${id}-ring`}>
      <h2 className="ln-h3 ln-sr" id={`${id}-ring`}>
        {label}
      </h2>
      <Donut
        label={label}
        max={available.total}
        size={96}
        stroke={12}
        parts={(["easy", "medium", "hard"] as const).map((l) => ({ label: levels[l], value: solved[l], of: available[l] }))}
      >
        <b className="lp-ring-n">{solved.total}</b>
      </Donut>
      <p className="lp-ring-text">
        <b>{fill(PV.ringLine, { solved: solved.total, total: available.total })}</b>
        {solved.total === 0 ? <span className="ln-faint">{PV.ringFirst}</span> : null}
      </p>
    </section>
  );
}

const ProblemTable = memo(function ProblemTable({
  problems,
  listIn,
  levels,
  asked,
  course = false,
  labelledBy,
}: {
  readonly problems: readonly ProblemSummary[];
  readonly listIn: TextLang;
  readonly levels: LevelNames;
  readonly asked: boolean;
  /** In the course's order: under its stages and modules, each problem opening with that order beside it. */
  readonly course?: boolean;
  readonly labelledBy?: string;
}) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const saved = useBookmarks(signedIn);
  const row = (p: ProblemSummary) => (
    <tr key={p.slug} className={p.status === "solved" ? "lp-is-done" : undefined}>
      <td className="lp-c-st">
        <StandingIcon status={p.status} />
      </td>
      <td className="lp-c-title">
        {p.no === undefined ? null : (
          <span className="lp-no">
            <span className="ln-sr">{PV.number} </span>
            {p.no}
          </span>
        )}
        <ScreenLink to={course ? coursePath(p.slug) : problemPath(p.slug)} className="lp-link">
          <span lang={langOf(servedIn(listIn, p.textLanguages))}>{p.title}</span>
        </ScreenLink>
        {topicNames(p).length === 0 && p.companies.length === 0 ? null : (
          <span className="lp-meta ln-faint">
            <Names names={topicNames(p)} />
            {p.companies.length === 0 ? null : (
              <span className="lp-co">
                <Names names={p.companies.map((c) => c.name)} lead={fill(t(PB.companiesAsked), { names: "" })} />
              </span>
            )}
          </span>
        )}
      </td>
      <td className="lp-c-lvl" data-label={t(PB.colLevel)}>
        <span className={`lp-lvl lp-lv-${p.difficulty}`}>{levels[p.difficulty]}</span>
      </td>
      {asked ? (
        <td className="lp-r lp-num lp-c-asked" data-label={PV.colAsked}>
          {p.asked ?? 0}
        </td>
      ) : null}
      <td className="lp-r lp-num lp-c-acc" data-label={t(PB.colAcceptance)}>
        {percent(p.acceptance)}
      </td>
      <td className="lp-r lp-num lp-c-by" data-label={t(PB.colSolvedBy)}>
        {p.solvedBy}
      </td>
      {saved === null ? null : (
        <td className="lp-c-save">
          <button
            type="button"
            className="ln-icon-btn ln-sm lp-save"
            aria-pressed={saved.has(p.slug)}
            aria-label={fill(PV.save, { title: p.title })}
            title={fill(PV.save, { title: p.title })}
            onClick={() => saved.toggle(p.slug)}
          >
            <Bookmark aria-hidden="true" />
          </button>
        </td>
      )}
    </tr>
  );
  const columns = 5 + (asked ? 1 : 0) + (saved === null ? 0 : 1);
  return (
    <div className="lp-scroll" tabIndex={0} role="region" {...(labelledBy === undefined ? {} : { "aria-labelledby": labelledBy })}>
      <table className="lp-table">
        <thead>
          <tr>
            <th scope="col" className="lp-c-st">
              <span className="ln-sr">{t(PB.colStatus)}</span>
            </th>
            <th scope="col">{t(PB.colTitle)}</th>
            <th scope="col">{t(PB.colLevel)}</th>
            {asked ? (
              <th scope="col" className="lp-r">
                {PV.colAsked}
              </th>
            ) : null}
            <th scope="col" className="lp-r">
              {t(PB.colAcceptance)}
            </th>
            <th scope="col" className="lp-r">
              {t(PB.colSolvedBy)}
            </th>
            {saved === null ? null : (
              <th scope="col" className="lp-c-save">
                <span className="ln-sr">{PV.colSave}</span>
              </th>
            )}
          </tr>
        </thead>
        {course ? (
          sectionsOf(problems).map((s) => (
            <tbody key={s.part.index}>
              {s.stage === null ? null : (
                <tr className="lp-stage">
                  <th colSpan={columns} scope="colgroup" lang={langOf(s.part.lang)}>
                    {s.stage}
                  </th>
                </tr>
              )}
              <tr className="lp-module">
                <th colSpan={columns} scope="rowgroup" lang={langOf(s.part.lang)}>
                  {s.part.title}
                </th>
              </tr>
              {s.problems.map(row)}
            </tbody>
          ))
        ) : (
          <tbody>{problems.map(row)}</tbody>
        )}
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
  if (groups.length === 0) return <p className="lp-none">{by === "company" ? PV.noCompanyReports : PV.noPatterns}</p>;
  return (
    <div className="lp-groups">
      {groups.map((g, i) => (
        <Group key={g.key} group={g} by={by} start={first && i === 0} draw={i < n} listIn={listIn} levels={levels} />
      ))}
      {without === 0 ? null : <p className="ln-faint lp-without">{fill(by === "company" ? PV.withoutCompany : PV.withoutPattern, { n: without })}</p>}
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
        <span className="ln-faint lp-num">{fill(PV.groupLine, { n: g.problems.length, done: g.problems.filter((p) => p.status === "solved").length })}</span>
      </summary>
      {open || draw ? <ProblemTable problems={g.problems} listIn={listIn} levels={levels} asked={false} /> : null}
    </details>
  );
}

function Pager({ at, pages, size, setAt, setSize }: { readonly at: number; readonly pages: number; readonly size: PageSize; readonly setAt: (n: number) => void; readonly setSize: (n: PageSize) => void }) {
  return (
    <nav className="lp-pager" aria-label="Pages">
      <label className="lp-select lp-size">
        <span>{PV.perPage}</span>
        <select className="ln-input" value={size} onChange={(event) => setSize(Number(event.target.value) as PageSize)}>
          {PAGE_SIZES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <span className="ln-faint lp-num">{fill(PV.page, { at: at + 1, of: pages })}</span>
      <span className="lp-pager-btns">
        <button type="button" className="ln-btn ln-btn-sm" disabled={at === 0} onClick={() => setAt(at - 1)} aria-label={PV.previous}>
          <ArrowRight aria-hidden="true" className="lp-flip" />
        </button>
        <button type="button" className="ln-btn ln-btn-sm" disabled={at >= pages - 1} onClick={() => setAt(at + 1)} aria-label={PV.next}>
          <ArrowRight aria-hidden="true" />
        </button>
      </span>
    </nav>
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
  const narrow = useMedia("(max-width: 1180px)");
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
      <label className="lp-search lp-panel-search">
        <Search aria-hidden="true" />
        <span className="ln-sr">{PV.panelSearch}</span>
        <input type="search" className="ln-input" placeholder={PV.panelSearch} value={find} onChange={(event) => setFind(event.target.value)} />
      </label>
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

  return narrow ? (
    <details className="ln-card lp-panel">
      <summary>
        <h2 className="ln-h3">{heading}</h2>
      </summary>
      {body}
    </details>
  ) : (
    <aside className="ln-card lp-panel" aria-labelledby={`${id}-panel`}>
      <h2 className="ln-h3" id={`${id}-panel`}>
        {heading}
      </h2>
      {body}
    </aside>
  );
}
