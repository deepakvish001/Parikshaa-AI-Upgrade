import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Suspense, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { lazy } from "../lazy-chunk.ts";
import { isPlanGroup, PLAN_GROUPS, type CatalogFaq, type SheetItem, type SheetLevelView, type SheetOpening, type SheetSection, type SheetView } from "@parikshaa/core/browser";
import { Donut, Empty, Meter, PHONE_QUERY, Seg, useMedia } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Menu, TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { TrackView } from "../practice/client.ts";
import { lineOf, lookOf, type Look } from "./catalog-look.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useCatalog, useLearnConfig, useLearnData, useLists, useNotes, useOnline, usePlan, useSettings, useSheet, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Bookmark, BookOpen, CircleHelp, CodeXml, icon, ListChecks, Lock, Search, Target, Users } from "./icons.tsx";
import { screenSetting } from "./launch.ts";
import { PageHead } from "./page-head.tsx";
import { ProblemSquares } from "./problem-rows.tsx";
import { keepView, keptView, markAsked, shouldAsk, type LearnView } from "./learn-mode.ts";
import { screenById } from "./screens.ts";
import { pickUnsolved, sheetItems, sheetStepPath } from "./sequence.ts";
import { fill } from "./text.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf, type TextLang } from "./text-lang.ts";
import { countsToward, isCodeProblem, isQuiz } from "./courses.ts";
import "./learn-sheet.css";

// "Choose how you learn" shows at most once per sheet (and from the ⋯ menu), so it loads only when asked: its own chunk.
const ViewChooser = lazy(() => import("./focus-mode.tsx").then((m) => ({ default: m.ViewChooser })));

/**
 * A sheet (TP1 L2b: #32-#38), and a study plan's own page, laid out as the approved mock's (docs/learn/mock-v6,
 * `plan-interview-75`): a curated list of lessons and problems in two levels, section and sub-section, everything on it
 * from the console.
 *
 * - Where it comes from: the catalog (`GET /catalog/sheets/<slug>`, migration 0099; console ▸ Catalog), a sheet
 *   filled from a track (sections = stages, sub-sections = modules) or by hand. `sheet` opens the catalog's live sheet
 *   on the learner's plan's track, else its first live one; with none live (a site without the launch track), the
 *   plan's track (or the site's first) as before TP1, one level: each module a section. `sheet/<slug>`: the catalog's
 *   sheet of that slug, else the track.
 * - The header: what it is, its size, "N learning now" only when the API counts at least the site's floor
 *   (learn-config `socialProofFloor`, never made up), "Start focus mode", "Plan with My plan" while the plan screen is
 *   on, and "Know more" (to About / FAQ).
 * - A plan's progress is in its head, and each of its problems a square under it (problem-rows.tsx), with every section
 *   open to begin with where the list is short.
 * - Any other sheet's progress: done of total, by level (the sheet's own level names: catalog `meta.levels`; a track's, learn-config
 *   `levelNames`) as a donut whose legend says every number, the lessons, and Share (signed in: the device's share
 *   sheet, else the link copied). No picture is made of it.
 * - The toolbar: search, All / To do / Done, the levels, "Random unsolved", and ⋯ (open or fold every section, clear
 *   the filters, change the learning view). The filters are in the address (`q`, `show`, `level`), so a filtered
 *   sheet can be shared.
 * - The list: sections fold (the first unfinished one open); each sub-section a table (status, item, level, time,
 *   editorial, video, note, saved); on a phone each row is a card, every cell named. A lesson can be ticked done here;
 *   a problem is done when a solution passes, so it has no tick.
 * - Focus mode (#32, focus-mode.tsx, learn-mode.ts): the first opening of a catalog sheet asks List or Focus mode;
 *   Focus opens the next item with the sheet in the address (`?seq=`), so its previous and next follow the sheet.
 * - About / FAQ (#38) at the bottom, in the reading language, with the reading-language switch.
 *
 * Open to anyone: signed out, the sheet shows without the learner's standing, and says how to keep it.
 */

export const SH = {
  eyebrow: "Sheet",
  planEyebrow: "Study plan",
  sub: "{items} lessons and problems in {sections} sections.",
  subQuizzes: "{items} lessons and problems, plus {quizzes}, in {sections} sections.",
  quizzesOnly: "{quizzes} in {sections} sections.",
  quizN: "{n} quizzes",
  quizNotCounted: "{quizzes}, not counted",
  online: "{n} learning now",
  knowMore: "Know more",
  startFocus: "Start focus mode",
  plan: "Plan with My plan",
  sheets: "Sheets",
  progress: "{done} of {items} done",
  solved: "{done} of {items} solved",
  sheetProgress: "Sheet progress",
  byLevel: "Problems by level",
  done: "done",
  lessons: "Lessons",
  share: "Share progress",
  shareText: "I have done {done} of {items} in {sheet}.",
  copied: "Link copied. Paste it anywhere to share your progress.",
  shareFailed: "Could not share or copy the link. Copy it from the address bar.",
  next: "Up next",
  nextLesson: "Read the lesson",
  nextProblem: "Solve the problem",
  nextQuiz: "Answer the quiz",
  allDone: "Every item on this sheet is done.",
  search: "Search this sheet",
  show: "Show",
  all: "All",
  todo: "To do",
  doneFilter: "Done",
  levels: "Level",
  random: "Random unsolved",
  noneLeft: "Nothing is left to do on this sheet.",
  more: "More sheet options",
  expandAll: "Open every section",
  collapseAll: "Fold every section",
  reset: "Clear the filters",
  noFilter: "No filter is on.",
  changeView: "Change learning view",
  module: "Module {n}",
  sectionDone: "Done",
  sectionProgress: "{title}: {done} of {total} done",
  colStatus: "Status",
  colItem: "Item",
  colLevel: "Level",
  colTime: "Time",
  colEditorial: "Editorial",
  colVideo: "Video",
  colNote: "Note",
  colSaved: "Saved",
  lesson: "Lesson",
  problem: "Problem",
  quiz: "Quiz",
  minutes: "{n} min",
  stDone: "Done",
  stTried: "Tried, not solved yet",
  stLocked: "Needs Plus",
  stOpen: "Not started",
  markDone: "Mark {title} done",
  doneByJudge: "A problem ticks itself when a solution passes; a lesson you can tick here.",
  editorial: "Editorial of {title}",
  editorialLocked: "Editorial of {title}: needs Plus",
  video: "Video for {title} (opens on another site)",
  hasNote: "You have a note on {title}",
  save: "Save {title}",
  none: "None",
  noMatch: "Nothing on this sheet matches.",
  matches: "{n} match",
  signedOut: "You are not signed in, so the sheet shows without your progress.",
  signIn: "Sign in to keep your progress",
  noneTitle: "No sheet here yet",
  noneBody: "When the site's team publishes a sheet, its lessons and problems show here in order.",
  emptySheet: "This sheet has nothing in it yet.",
  allProblems: "All problems",
  toToday: "Back to Today",
  about: "About this sheet",
  aboutTab: "About",
  faqTab: "FAQ",
  actionFailed: "That did not go through. Nothing is lost; try again.",
} as const;

type Show = "all" | "todo" | "done";
type Tier = 1 | 2 | 3;
const TIER_TONE = { 1: "tick", 2: "coin", 3: "red" } as const;
const BOOKMARKS = "Bookmarks";
/** Open rows past which the sections away from the screen are not laid out. */
const LONG_ROWS = 200;
/** The longest plan whose problems each have a square, and whose sections are all open to begin with (on a wide page: on a phone a row is a card). */
const SHORT_PLAN = 160;
/** Where the lesson reader keeps the lessons saved on this device (LearnLesson.tsx `SAVED_LESSONS`; read here without loading the reader). */
const SAVED_LESSONS = "parikshaa.learn.lessons.saved";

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
const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);
const FileText = icon(
  "file-text",
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </>,
);
const CirclePlay = icon(
  "circle-play",
  <>
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </>,
);
const StickyNote = icon(
  "sticky-note",
  <>
    <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" />
    <path d="M15 3v4a2 2 0 0 0 2 2h4" />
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
const Share = icon(
  "share-2",
  <>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.59 13.51 6.83 3.98" />
    <path d="m15.41 6.51-6.82 3.98" />
  </>,
);
const CalendarCheck = icon(
  "calendar-check",
  <>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
    <path d="m9 16 2 2 4-4" />
  </>,
);

/* ---------------- the sheet's model: a catalog sheet, or a track as one ---------------- */

/** What the page draws: a catalog sheet as served, or a track made into one (one level: each module a section). */
export interface SheetModel {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  /** About (Markdown): the catalog's body, or the track's description. */
  readonly body: string;
  readonly faq: readonly CatalogFaq[];
  readonly opening: SheetOpening;
  readonly levels: readonly SheetLevelView[];
  readonly sections: readonly SheetSection[];
  readonly online: number | null;
  /** The track a lesson's module is read from (none for a sheet filled by hand). */
  readonly track: string | null;
  readonly textLanguage: TextLang | undefined;
  readonly textLanguages: readonly TextLang[] | undefined;
  /** Served by the catalog (asks List or Focus mode on its first opening); false for a track shown as before TP1. */
  readonly catalog: boolean;
}

export const fromCatalog = (view: SheetView): SheetModel => ({
  slug: view.slug,
  title: view.title,
  subtitle: view.subtitle,
  body: view.body,
  faq: view.faq,
  opening: view.opening,
  levels: view.levels,
  sections: view.sections,
  online: view.online,
  track: view.track,
  textLanguage: view.textLanguage,
  textLanguages: view.textLanguages,
  catalog: true,
});

const TIER_OF = { easy: 1, medium: 2, hard: 3 } as const;

/** A track as a one-level sheet: each module a section of one sub-section (itself); levels named by learn-config `levelNames`. */
export function fromTrack(view: TrackView, levelNames: { readonly easy: string; readonly medium: string; readonly hard: string }): SheetModel {
  // Done of total as the API's sheets count it: lessons and code problems; an MCQ shows, as a quiz, but does not count (owner, 17 Dec 2026).
  const tally = (items: readonly SheetItem[]) => {
    const counted = items.filter(countsToward);
    return { done: counted.filter((i) => i.status === "done").length, total: counted.length };
  };
  const sections = view.modules.map((m, i): SheetSection => {
    const items = m.items.map(
      (x): SheetItem => ({
        kind: x.kind,
        slug: x.slug,
        title: x.title,
        difficulty: x.difficulty,
        estMinutes: x.estMinutes,
        status: x.status,
        locked: x.locked,
        languages: x.languages ?? [],
        quiz: x.quiz ?? 0,
        tier: x.difficulty === null ? null : TIER_OF[x.difficulty],
        extras: { video: null, links: [] },
      }),
    );
    const id = `${view.slug}-m${i + 1}`;
    return { id, title: m.title, ...tally(items), subsections: [{ id, title: m.title, ...tally(items), items }] };
  });
  const items = sections.flatMap((s) => s.subsections.flatMap((x) => x.items));
  const levels = (["easy", "medium", "hard"] as const)
    .map((d): SheetLevelView => ({ tier: TIER_OF[d], label: levelNames[d], ...tally(items.filter((x) => x.difficulty === d)) }))
    .filter((l) => l.total > 0);
  return {
    slug: view.slug,
    title: view.title,
    subtitle: "",
    body: view.description,
    faq: [],
    opening: "list",
    levels,
    sections,
    online: null,
    track: view.slug,
    textLanguage: view.textLanguage,
    textLanguages: view.textLanguages,
    catalog: false,
  };
}

const kindWord = (item: SheetItem): string => (item.kind === "lesson" ? SH.lesson : isQuiz(item) ? SH.quiz : SH.problem);

/** Where an item opens from the list: a lesson in Learn's reader (with the sheet's track, for the way back), a problem at its address. */
const itemPath = (item: Pick<SheetItem, "kind" | "slug">, track: string | null): string =>
  item.kind === "lesson" ? `lessons/${encodeURIComponent(item.slug)}${track === null ? "" : `?track=${encodeURIComponent(track)}`}` : `problems/${encodeURIComponent(item.slug)}`;

/* ---------------- the filters, kept in the address ---------------- */

export interface SheetFilters {
  readonly q: string;
  readonly show: Show;
  readonly levels: ReadonlySet<Tier>;
}

/** The filters an address asks for (`?q=&show=todo|done&level=1,3`); anything else is no filter. */
export function filtersFrom(search: string): SheetFilters {
  const query = new URLSearchParams(search);
  const show = query.get("show");
  const levels = new Set<Tier>();
  for (const part of (query.get("level") ?? "").split(",")) if (part === "1" || part === "2" || part === "3") levels.add(Number(part) as Tier);
  return { q: (query.get("q") ?? "").slice(0, 80), show: show === "todo" || show === "done" ? show : "all", levels };
}

/** The address's query with the filters in it (the rest kept), "" for none. */
export function filtersQuery(search: string, f: SheetFilters): string {
  const query = new URLSearchParams(search);
  const set = (key: string, value: string) => (value === "" ? query.delete(key) : query.set(key, value));
  set("q", f.q.trim());
  set("show", f.show === "all" ? "" : f.show);
  set("level", [...f.levels].sort().join(","));
  const out = query.toString();
  return out === "" ? "" : `?${out}`;
}

/* ---------------- small parts ---------------- */

/** An item's standing, as an icon with its words (never colour alone). */
function Standing({ item }: { readonly item: Pick<SheetItem, "status" | "locked"> }) {
  const [Icon, tone, word] =
    item.status === "done" ? [CircleCheck, "ls-st-done", SH.stDone]
    : item.locked ? [Lock, "ls-st-lock", SH.stLocked]
    : item.status === "attempted" ? [CircleDot, "ls-st-tried", SH.stTried]
    : [Circle, "ls-st-open", SH.stOpen];
  return (
    <span className={`ls-st ${tone}`}>
      <Icon aria-hidden="true" />
      <span className="ln-sr">{word}</span>
    </span>
  );
}

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  const title = screenById("sheet")?.title;
  return (
    <div className="ln-stack">
      <PageHead title={title === undefined ? SH.eyebrow : t(title)} tone="green" picture="patterns" />
      {children}
    </div>
  );
}

/** An empty cell: a dash for the eye, "None" for a screen reader; dropped from a phone's card. */
const NoneCell = ({ label }: { readonly label: string }) => (
  <td className="ls-c-ic ls-c-none" data-label={label}>
    <span aria-hidden="true">–</span>
    <span className="ln-sr">{SH.none}</span>
  </td>
);

function readSaved(): readonly { readonly slug: string; readonly title: string }[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_LESSONS) ?? "[]");
    return Array.isArray(value)
      ? value.flatMap((x) => (typeof x === "object" && x !== null && typeof (x as { slug?: unknown }).slug === "string" ? [{ slug: (x as { slug: string }).slug, title: String((x as { title?: unknown }).title ?? "") }] : []))
      : [];
  } catch {
    return [];
  }
}

const savedLessonSlugs = (): ReadonlySet<string> => new Set(readSaved().map((x) => x.slug));

function saveLessonHere(item: Pick<SheetItem, "slug" | "title">, on: boolean): void {
  const rest = readSaved().filter((x) => x.slug !== item.slug);
  try {
    localStorage.setItem(SAVED_LESSONS, JSON.stringify((on ? [{ slug: item.slug, title: item.title }, ...rest] : rest).slice(0, 200)));
  } catch {
    // Storage refused: saved for this page only.
  }
}

/* ---------------- the page ---------------- */

/** `track`: the address's slug (`sheet/<slug>`: a catalog sheet's, or a track's), null for the bare `sheet`. */
export function Sheet({ track: asked }: { readonly track: string | null }) {
  const { signedIn } = useLearnData();
  const { config } = useLearnConfig();
  const catalog = useCatalog();
  const plan = usePlan();
  // The catalog answers first; a site whose API has none (or fails it) gets its tracks as before.
  const catalogSettled = catalog.data !== undefined || catalog.isError || (catalog.isPending && catalog.fetchStatus === "idle");
  const sheets = catalog.data?.sheets ?? [];
  // Without a sheet in the address, one of these: a study plan is opened by its own address alone.
  const bare = sheets.filter((s) => s.live && !isPlanGroup(s.group));
  const planned = plan.data?.track.slug ?? null;
  const waitForPlan = asked === null && signedIn && plan.isPending && plan.fetchStatus !== "idle";
  // The tracks only where the catalog has no sheet to show: a sheet of its own reads nothing of them.
  const tracks = useTracks(catalogSettled && (asked === null ? bare.length === 0 : !sheets.some((s) => s.slug === asked)));
  let sheetSlug: string | null = null;
  let trackSlug: string | null = null;
  if (catalogSettled && !waitForPlan) {
    if (asked !== null) {
      if (sheets.some((s) => s.slug === asked)) sheetSlug = asked;
      else trackSlug = asked;
    } else {
      sheetSlug = (bare.find((s) => s.track !== null && s.track === planned) ?? bare[0])?.slug ?? null;
      if (sheetSlug === null) trackSlug = tracks.data?.find((x) => x.slug === planned)?.slug ?? tracks.data?.[0]?.slug ?? null;
    }
  }
  const sheet = useSheet(sheetSlug);
  const view = useTrack(trackSlug);
  const model = useMemo(
    () => (sheetSlug !== null && sheet.data !== undefined ? fromCatalog(sheet.data) : trackSlug !== null && view.data !== undefined ? fromTrack(view.data, config.levelNames) : null),
    [sheetSlug, trackSlug, sheet.data, view.data, config.levelNames],
  );

  const reads = sheetSlug !== null ? [sheet] : [tracks, view];
  if (waitingForNetwork(catalog) || reads.some((r) => waitingForNetwork(r))) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  const failed = reads.find((r) => r.isError);
  if (failed !== undefined) {
    return (
      <Frame>
        <Failed error={failed.error} onRetry={() => void failed.refetch()} retrying={failed.isFetching} />
      </Frame>
    );
  }
  const loading = !catalogSettled || waitForPlan || (sheetSlug !== null ? sheet.isPending : tracks.isPending || (trackSlug !== null && view.isPending));
  if (loading) {
    return (
      <Frame>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (model === null) {
    return (
      <Frame>
        <Empty
          icon={<ListChecks />}
          title={SH.noneTitle}
          body={SH.noneBody}
          action={
            <ScreenLink to="aaj" className="ln-btn ln-btn-ghost">
              {SH.toToday}
            </ScreenLink>
          }
        />
      </Frame>
    );
  }
  // A study plan stands among the plans of its section, any other sheet among the sheets that are none.
  const own = model.catalog ? sheets.find((s) => s.slug === model.slug)?.group : undefined;
  const group = PLAN_GROUPS.find((g) => g.id === own);
  const others = model.catalog ? (group === undefined ? bare : sheets.filter((s) => s.live && s.group === group.id)).map((s) => ({ slug: s.slug, title: s.title, textLanguage: s.textLanguage })) : (tracks.data ?? []);
  const card = model.catalog ? sheets.find((s) => s.slug === model.slug) : undefined;
  return <SheetPage key={model.slug} model={model} look={lookOf(card ?? { kind: "sheet", slug: model.slug, group: "sheet", codeLang: null })} others={others} group={group?.title ?? null} />;
}

function SheetPage({
  model,
  look,
  others,
  group,
}: {
  readonly model: SheetModel;
  /** Its drawing and colour, as on its card. */
  readonly look: Look;
  readonly others: readonly { readonly slug: string; readonly title: string; readonly textLanguage?: TextLang }[];
  /** A study plan's section (learn-plans.ts); null for any other sheet. */
  readonly group: string | null;
}) {
  const { site, go, href, notify, setTitle } = useLearn();
  const { signedIn, client } = useLearnData();
  const { config } = useLearnConfig();
  const underPlans = screenSetting(useSettings(), "study-plans")?.state === "on" && group !== null;
  const queryClient = useQueryClient();
  const online = useOnline();
  const id = useId();
  const aboutRef = useRef<HTMLHeadingElement>(null);
  const lang = langOf(model.textLanguage);

  // ---- the filters (the address keeps them) ----
  const [filters, setFilters] = useState<SheetFilters>(() => filtersFrom(window.location.search));
  const change = (next: Partial<SheetFilters>) => {
    const now = { ...filters, ...next };
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${filtersQuery(window.location.search, now)}${window.location.hash}`);
    setFilters(now);
  };
  const words = filters.q.trim().toLowerCase();
  const filtering = words !== "" || filters.show !== "all" || filters.levels.size > 0;
  const keep = (x: SheetItem) =>
    (words === "" || x.title.toLowerCase().includes(words)) &&
    (filters.show === "all" || (filters.show === "done" ? x.status === "done" : x.status !== "done")) &&
    (filters.levels.size === 0 || (x.tier !== null && filters.levels.has(x.tier)));

  // ---- what the learner has ----
  const items = sheetItems(model);
  const problems = items.filter(isCodeProblem);
  const lessons = items.filter((x) => x.kind === "lesson");
  // The sheet's done of total: lessons and code problems (an MCQ is a quiz); the list's own filters count every row.
  const counted = items.filter(countsToward);
  const quizCount = items.length - counted.length;
  const quizzes = quizCount === 1 ? "1 quiz" : fill(SH.quizN, { n: quizCount });
  const doneCount = counted.filter((x) => x.status === "done").length;
  const listedDone = items.filter((x) => x.status === "done").length;
  const lessonsDone = lessons.filter((x) => x.status === "done").length;
  const next = items.find((x) => x.status !== "done" && !x.locked) ?? null;
  const notes = useNotes();
  const lists = useLists();
  const noted = new Set((notes.data ?? []).map((n) => `${n.kind}:${n.ref}`));
  const bookmarks = new Set((lists.data ?? []).find((l) => l.name === BOOKMARKS)?.problems.map((p) => p.slug) ?? []);
  const [savedLessons, setSavedLessons] = useState(savedLessonSlugs);
  const levelOf = new Map(model.levels.map((l) => [l.tier, l]));
  const planOn = screenSetting(config, "plan")?.state === "on";
  const levelTotal = model.levels.reduce((n, l) => n + l.total, 0);
  const levelDone = model.levels.reduce((n, l) => n + l.done, 0);

  useEffect(() => {
    // A study plan's page is under Study plans in the side bar and the crumbs, while that screen is on.
    setTitle?.(model.title, underPlans ? "study-plans" : undefined);
    return () => setTitle?.(null);
  }, [model.title, underPlans, setTitle]);

  // ---- the sections that are open: the first unfinished one to begin with ----
  const phone = useMedia(PHONE_QUERY);
  const squares = group !== null && problems.length > 0 && problems.length <= SHORT_PLAN;
  const [open, setOpen] = useState<ReadonlySet<string>>(() => {
    if (squares && !phone) return new Set(model.sections.map((s) => s.id));
    // Every item counts here, MCQs too: the done-of-total numbers leave a quiz out, but where to begin does not.
    const first = model.sections.find((s) => s.subsections.some((x) => x.items.some((i) => i.status !== "done"))) ?? model.sections[0];
    return new Set(first === undefined ? [] : [first.id]);
  });
  const toggle = (sid: string) =>
    setOpen((was) => {
      const now = new Set(was);
      if (now.has(sid)) now.delete(sid);
      else now.add(sid);
      return now;
    });

  // Where an item opens from this sheet (its rows, "Random unsolved", Next, Focus mode): a catalog sheet's
  // items carry the sheet (`?seq=`), so the item's way back and its previous/next follow the sheet; a track's
  // items go by the track's own order (`?track=`).
  const openPath = (item: Pick<SheetItem, "kind" | "slug">) => (model.catalog ? sheetStepPath(item, model.slug, model.track) : itemPath(item, model.track));

  // ---- Focus mode ----
  // This tab has already gone into Focus mode from this sheet: coming back (Back, or the list link) stays on the list.
  const focusOpenedKey = `parikshaa.learn.${site}.focus-opened.${model.slug}`;
  const markFocusOpened = () => {
    try {
      sessionStorage.setItem(focusOpenedKey, "1");
    } catch {
      // Storage blocked: the kept view simply asks nothing more of this tab.
    }
  };
  const startFocus = () => {
    const first = next ?? items[0];
    if (first === undefined) return;
    markFocusOpened();
    go(openPath(first));
  };
  const [asking, setAsking] = useState(() => model.catalog && items.length > 0 && shouldAsk(site, model.slug));
  const choose = (view: LearnView, remember: boolean) => {
    markAsked(site, model.slug);
    if (remember) keepView(site, view);
    setAsking(false);
    if (view === "focus") startFocus();
  };
  const closeChooser = () => {
    markAsked(site, model.slug);
    setAsking(false);
  };
  const changeView = () => {
    keepView(site, null);
    setAsking(true);
  };
  // A kept Focus mode opens the next item once per visit of the browser tab; back on the sheet, it stays the list.
  useEffect(() => {
    if (!model.catalog || next === null || keptView(site) !== "focus") return;
    try {
      if (sessionStorage.getItem(focusOpenedKey) !== null) return;
      sessionStorage.setItem(focusOpenedKey, "1");
    } catch {
      return;
    }
    go(openPath(next), true);
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- actions ----
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
  const failedAction = () => notify({ tone: "error", text: SH.actionFailed });
  const markDone = useMutation({ mutationFn: (slug: string) => client.lessonDone(slug), onSettled: refresh, onError: failedAction });
  const bookmark = useMutation({
    mutationFn: ({ slug, on }: { readonly slug: string; readonly on: boolean }) => (on ? client.saveTo(BOOKMARKS, slug) : client.removeFrom(BOOKMARKS, slug)),
    onSettled: refresh,
    onError: failedAction,
  });
  const share = async () => {
    const url = `${window.location.origin}${href(`sheet/${encodeURIComponent(model.slug)}`)}`;
    const text = fill(SH.shareText, { done: doneCount, items: counted.length, sheet: model.title });
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: model.title, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      notify({ tone: "ok", text: SH.copied });
    } catch (error) {
      // The learner closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      notify({ tone: "error", text: SH.shareFailed });
    }
  };
  const random = () => {
    const pick = pickUnsolved(items);
    if (pick === null) notify({ tone: "info", text: SH.noneLeft });
    else go(openPath(pick));
  };
  const knowMore = () => {
    aboutRef.current?.scrollIntoView?.({ block: "start" });
    aboutRef.current?.focus({ preventScroll: true });
  };

  const shown = model.sections.map((s) => s.subsections.map((x) => x.items.filter(keep)));
  const matches = shown.reduce((n, s) => n + s.reduce((m, x) => m + x.length, 0), 0);
  const videos = items.some((x) => x.extras.video !== null);
  const hasAbout = model.body.trim() !== "" || model.faq.length > 0;
  // With hundreds of rows open (every section, or a search on the whole sheet) the browser lays out only the sections
  // near the screen; find in page, anchors and a screen reader still reach the rest (learn-sheet.css).
  const openRows = model.sections.reduce((n, s, i) => (filtering || open.has(s.id) ? n + shown[i]!.reduce((m, x) => m + x.length, 0) : n), 0);
  const long = openRows > LONG_ROWS;

  const shareButton = (
    <button type="button" className="ln-btn ln-btn-sm ls-share" onClick={() => void share()}>
      <Share aria-hidden="true" />
      {SH.share}
    </button>
  );
  const otherSheets =
    others.length > 1 ? (
      <nav className="ls-tracks" aria-label={group ?? SH.sheets}>
        {others.map((x) => (
          <ScreenLink key={x.slug} to={`sheet/${encodeURIComponent(x.slug)}`} className="ls-track" current={x.slug === model.slug}>
            <span lang={langOf(x.textLanguage)}>{x.title}</span>
          </ScreenLink>
        ))}
      </nav>
    ) : null;

  return (
    <div className="ls-page">
      {online ? null : <Offline />}
      <PageHead
        title={model.title}
        content
        lang={lang}
        tone={look.tone}
        picture={look.picture}
        eyebrow={group === null ? SH.eyebrow : `${SH.planEyebrow} · ${group}`}
        sub={
          model.subtitle.trim() === "" ? null : (
            <span data-content lang={lang}>
              {lineOf(model.subtitle)}
            </span>
          )
        }
      >
        {!squares ? null : (
          <div className="ls-head-prog">
            <Meter label={SH.sheetProgress} value={doneCount} max={Math.max(1, counted.length)} valueText={fill(SH.progress, { done: doneCount, items: counted.length })} size="thick" />
            <span aria-hidden="true">{fill(SH.solved, { done: doneCount, items: counted.length })}</span>
          </div>
        )}
        <p className="ls-size">
          {squares ? null : <span>{fill(quizCount === 0 ? SH.sub : counted.length === 0 ? SH.quizzesOnly : SH.subQuizzes, { items: counted.length, quizzes, sections: model.sections.length })}</span>}
          {model.online === null ? null : (
            <span className="ls-online">
              <Users aria-hidden="true" />
              {fill(SH.online, { n: model.online })}
            </span>
          )}
        </p>
        <div className="ls-actions">
          {items.length === 0 ? null : (
            <button type="button" className="ln-btn ln-btn-pri" onClick={startFocus}>
              <Target aria-hidden="true" />
              {SH.startFocus}
            </button>
          )}
          {planOn ? (
            <ScreenLink to="plan" className="ln-btn">
              <CalendarCheck aria-hidden="true" />
              {SH.plan}
            </ScreenLink>
          ) : null}
          {squares && signedIn ? shareButton : null}
          {hasAbout ? (
            <button type="button" className="ln-btn ln-btn-ghost" onClick={knowMore}>
              {SH.knowMore}
            </button>
          ) : null}
        </div>
      </PageHead>

      {group === null ? otherSheets : null}

      {signedIn ? null : (
        <p className="ln-notice ln-notice-info ls-signed-out">
          <span className="ln-grow">{SH.signedOut}</span>
          <ScreenLink to={`signin?next=${encodeURIComponent(`sheet/${model.slug}`)}`} className="ln-btn ln-btn-sm ln-btn-pri">
            {SH.signIn}
          </ScreenLink>
        </p>
      )}

      {squares ? <ProblemSquares items={problems} to={(item) => openPath({ kind: "problem", slug: item.slug })} /> : null}

      {counted.length === 0 || squares ? null : (
        <section className="ln-card ls-progress" aria-labelledby={`${id}-progress`}>
          <div className="ls-total">
            <h2 className="ln-eyebrow ls-progress-h" id={`${id}-progress`}>
              {SH.sheetProgress}
            </h2>
            <p className="ls-big">
              <b>{doneCount}</b>
              <span className="ln-faint"> / {counted.length}</span> <span className="ls-big-word ln-faint">{SH.done}</span>
            </p>
            <Meter label={SH.sheetProgress} value={doneCount} max={Math.max(1, counted.length)} valueText={fill(SH.progress, { done: doneCount, items: counted.length })} size="thin" tone={doneCount === counted.length ? "tick" : "pen"} />
            <div className="ls-total-foot">
              {lessons.length === 0 ? null : (
                <span className="ls-lessons ln-faint">
                  <BookOpen aria-hidden="true" />
                  {SH.lessons}{" "}
                  <span className="ls-num">
                    {lessonsDone} / {lessons.length}
                  </span>
                </span>
              )}
              {/* The list and its To do / Done filters have the quizzes too, so the count says it leaves them out. */}
              {quizCount === 0 ? null : (
                <span className="ls-lessons ln-faint">
                  <CircleHelp aria-hidden="true" />
                  {fill(SH.quizNotCounted, { quizzes })}
                </span>
              )}
              {signedIn ? shareButton : null}
            </div>
          </div>
          {problems.length === 0 || levelTotal === 0 ? null : (
            <Donut className="ls-donut" label={SH.byLevel} parts={model.levels.map((l) => ({ label: l.label, value: l.done, of: l.total, tone: TIER_TONE[l.tier] }))} max={levelTotal} size={104} stroke={12}>
              <span className="ls-donut-in">
                <b>{levelDone}</b>
                <span className="ln-faint">/ {levelTotal}</span>
              </span>
            </Donut>
          )}
        </section>
      )}

      {items.length === 0 ? null : next === null ? (
        <p className="ln-notice ln-notice-ok">{SH.allDone}</p>
      ) : (
        <section className="ln-card ls-next" aria-labelledby={`${id}-next`}>
          <span className={`ls-next-ic ${next.kind === "lesson" ? "ls-k-lesson" : "ls-k-problem"}`} aria-hidden="true">
            {next.kind === "lesson" ? <BookOpen /> : isQuiz(next) ? <CircleHelp /> : <CodeXml />}
          </span>
          <div className="ln-grow ls-next-text">
            <p className="ln-eyebrow" id={`${id}-next`}>
              {SH.next}
            </p>
            <b className="ls-next-title">{next.title}</b>
            <span className="ln-faint">
              {[kindWord(next), next.tier === null ? undefined : levelOf.get(next.tier)?.label, fill(SH.minutes, { n: next.estMinutes })].filter((x) => x !== undefined && x !== "").join(" · ")}
            </span>
          </div>
          <ScreenLink to={openPath(next)} className="ln-btn ln-btn-pri">
            {next.kind === "lesson" ? SH.nextLesson : isQuiz(next) ? SH.nextQuiz : SH.nextProblem}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </section>
      )}

      {items.length === 0 ? (
        <Empty title={SH.emptySheet} headingLevel={2} />
      ) : (
        <>
          <div className="ls-tools" role="search">
            <label className="ls-search">
              <Search aria-hidden="true" />
              <span className="ln-sr">{SH.search}</span>
              <input type="search" className="ln-input" value={filters.q} maxLength={80} placeholder={SH.search} onChange={(event) => change({ q: event.target.value })} />
            </label>
            <Seg<Show>
              label={SH.show}
              value={filters.show}
              onChange={(show) => change({ show })}
              items={[
                { id: "all", label: SH.all },
                { id: "todo", label: `${SH.todo} ${items.length - listedDone}` },
                { id: "done", label: `${SH.doneFilter} ${listedDone}` },
              ]}
            />
            {model.levels.length === 0 ? null : (
              <div className="ls-chips" role="group" aria-label={SH.levels}>
                {model.levels.map((l) => {
                  const on = filters.levels.has(l.tier);
                  return (
                    <button
                      key={l.tier}
                      type="button"
                      className={`ls-chip ls-tier-${l.tier}`}
                      aria-pressed={on}
                      onClick={() => {
                        const now = new Set(filters.levels);
                        if (on) now.delete(l.tier);
                        else now.add(l.tier);
                        change({ levels: now });
                      }}
                    >
                      {l.label}
                    </button>
                  );
                })}
              </div>
            )}
            <button type="button" className="ln-btn ls-random" onClick={random}>
              <Shuffle aria-hidden="true" />
              {SH.random}
            </button>
            <Menu
              label={SH.more}
              className="ls-menu"
              items={[
                { label: SH.expandAll, onSelect: () => setOpen(new Set(model.sections.map((s) => s.id))) },
                { label: SH.collapseAll, onSelect: () => setOpen(new Set()) },
                { label: SH.reset, onSelect: () => change({ q: "", show: "all", levels: new Set() }), ...(filtering ? {} : { disabled: SH.noFilter }) },
                ...(model.catalog ? [{ label: SH.changeView, onSelect: changeView }] : []),
              ]}
            />
            <ScreenLink to="practice" className="ln-btn ln-btn-ghost ls-all">
              {SH.allProblems}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          </div>
          <p className="ln-sr" role="status">
            {filtering ? fill(SH.matches, { n: matches }) : ""}
          </p>
          {signedIn && lessons.length > 0 ? <p className="ls-judge ln-faint">{SH.doneByJudge}</p> : null}
          {filtering && matches === 0 ? <p className="ln-faint ls-none">{SH.noMatch}</p> : null}
          <div className="ls-modules">
            {model.sections.map((section, i) => {
              const rows = shown[i] ?? [];
              if (filtering && rows.every((r) => r.length === 0)) return null;
              const isOpen = filtering || open.has(section.id);
              const complete = section.total > 0 && section.done === section.total;
              const panel = `${id}-s${i}`;
              const oneLevel = section.subsections.length === 1 && section.subsections[0]!.title === section.title;
              return (
                <section key={section.id} className={`ls-mod${isOpen ? " ls-open" : ""}`} aria-labelledby={`${panel}-h`}>
                  <h2 className="ls-mod-h" id={`${panel}-h`}>
                    <button type="button" className="ls-mod-btn" aria-expanded={isOpen} aria-controls={panel} onClick={() => toggle(section.id)} disabled={filtering}>
                      <ChevronRight aria-hidden="true" className="ls-chev" />
                      <span className="ln-grow ls-mod-title">
                        {model.catalog ? null : <span className="ln-faint">{fill(SH.module, { n: i + 1 })} · </span>}
                        {section.title}
                      </span>
                      {complete ? <span className="ln-badge ln-tone-tick">{SH.sectionDone}</span> : null}
                      {/* A section of quizzes alone has nothing to count. */}
                      {section.total === 0 ? null : (
                        <span className="ls-num ln-faint">
                          {section.done} / {section.total}
                        </span>
                      )}
                    </button>
                  </h2>
                  {section.total === 0 ? null : (
                    <Meter className="ls-mod-meter" label={fill(SH.sectionProgress, { title: section.title, done: section.done, total: section.total })} value={section.done} max={section.total} size="thin" tone={complete ? "tick" : "pen"} />
                  )}
                  {isOpen ? (
                    <div className={`ls-panel${long ? " ls-long" : ""}`} id={panel} {...(long ? { style: { "--ls-rows": rows.reduce((n, x) => n + x.length, 0) } as CSSProperties } : {})}>
                      {section.subsections.map((sub, k) => {
                        const subRows = rows[k] ?? [];
                        if (subRows.length === 0) return null;
                        const subId = `${panel}-x${k}`;
                        return (
                          <div key={sub.id} className="ls-sub-group">
                            {oneLevel ? null : (
                              <h3 className="ls-sub-h" id={subId}>
                                <span className="ln-grow">{sub.title}</span>
                                {sub.total === 0 ? null : (
                                  <span className="ls-num ln-faint">
                                    {sub.done} / {sub.total}
                                  </span>
                                )}
                              </h3>
                            )}
                            <div className="ls-scroll" role="region" aria-labelledby={oneLevel ? `${panel}-h` : subId} tabIndex={0}>
                              <table className="ls-table">
                                <thead>
                                  <tr>
                                    <th scope="col" className="ls-c-st">
                                      <span className="ln-sr">{SH.colStatus}</span>
                                    </th>
                                    <th scope="col">{SH.colItem}</th>
                                    <th scope="col">{SH.colLevel}</th>
                                    <th scope="col" className="ls-r">
                                      {SH.colTime}
                                    </th>
                                    <th scope="col" className="ls-c-ic">
                                      {SH.colEditorial}
                                    </th>
                                    {videos ? (
                                      <th scope="col" className="ls-c-ic">
                                        {SH.colVideo}
                                      </th>
                                    ) : null}
                                    <th scope="col" className="ls-c-ic">
                                      {SH.colNote}
                                    </th>
                                    <th scope="col" className="ls-c-ic">
                                      {SH.colSaved}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {subRows.map((item) => (
                                    <Row
                                      key={`${item.kind}-${item.slug}`}
                                      item={item}
                                      videos={videos}
                                      to={openPath(item)}
                                      levelName={item.tier !== null ? (levelOf.get(item.tier)?.label ?? null) : item.difficulty === null ? null : config.levelNames[item.difficulty]}
                                      signedIn={signedIn}
                                      noted={noted.has(`${item.kind}:${item.slug}`)}
                                      saved={item.kind === "lesson" ? savedLessons.has(item.slug) : bookmarks.has(item.slug)}
                                      onDone={() => markDone.mutate(item.slug)}
                                      marking={markDone.isPending && markDone.variables === item.slug}
                                      onSave={(on) => {
                                        if (item.kind === "lesson") {
                                          saveLessonHere(item, on);
                                          setSavedLessons(savedLessonSlugs());
                                        } else bookmark.mutate({ slug: item.slug, on });
                                      }}
                                    />
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>
        </>
      )}

      {hasAbout ? <About model={model} headingRef={aboutRef} /> : null}

      {group === null ? null : otherSheets}

      {asking ? (
        <Suspense fallback={null}>
          <ViewChooser suggested={model.opening} onChoose={choose} onClose={closeChooser} />
        </Suspense>
      ) : null}
    </div>
  );
}

function Row({
  item,
  videos,
  to,
  levelName,
  signedIn,
  noted,
  saved,
  onDone,
  marking,
  onSave,
}: {
  readonly item: SheetItem;
  /** Whether any item of the sheet has a video: without one, no column for it. */
  readonly videos: boolean;
  /** Where the row's title opens (the sheet's `openPath`). */
  readonly to: string;
  readonly levelName: string | null;
  readonly signedIn: boolean;
  readonly noted: boolean;
  readonly saved: boolean;
  readonly onDone: () => void;
  readonly marking: boolean;
  readonly onSave: (on: boolean) => void;
}) {
  const video = item.extras.video?.url ?? null;
  // A lesson is saved on this device, signed out too; a problem's bookmark is in the learner's lists.
  const canSave = item.kind === "lesson" || signedIn;
  return (
    <tr className={item.status === "done" ? "ls-is-done" : undefined}>
      <td className="ls-c-st">
        {item.kind === "lesson" && signedIn && !item.locked ? (
          <input className="ls-tick" type="checkbox" checked={item.status === "done"} disabled={item.status === "done" || marking} aria-label={fill(SH.markDone, { title: item.title })} onChange={onDone} />
        ) : (
          <Standing item={item} />
        )}
      </td>
      <th scope="row" className="ls-c-title">
        {/* Said only of what is not a code problem, as most of a list is. */}
        {isCodeProblem(item) ? null : <span className={`ls-kind ${item.kind === "lesson" ? "ls-k-lesson" : "ls-k-problem"}`}>{kindWord(item)}</span>}
        <ScreenLink to={to} className="ls-link">
          {item.title}
        </ScreenLink>
      </th>
      {levelName === null ? (
        <NoneCell label={SH.colLevel} />
      ) : (
        <td className="ls-c-lvl" data-label={SH.colLevel}>
          <span className={`ls-lvl ls-tier-${item.tier ?? 0}`}>{levelName}</span>
        </td>
      )}
      <td className="ls-r ls-num ls-c-time" data-label={SH.colTime}>
        {fill(SH.minutes, { n: item.estMinutes })}
      </td>
      {item.kind === "problem" ? (
        <td className="ls-c-ic" data-label={SH.colEditorial}>
          {item.locked ? (
            <span className="ls-ic ls-ic-off" role="img" aria-label={fill(SH.editorialLocked, { title: item.title })}>
              <Lock aria-hidden="true" />
            </span>
          ) : (
            <ScreenLink to={`problems/${encodeURIComponent(item.slug)}/editorial`} className="ls-ic" label={fill(SH.editorial, { title: item.title })}>
              <FileText aria-hidden="true" />
            </ScreenLink>
          )}
        </td>
      ) : (
        <NoneCell label={SH.colEditorial} />
      )}
      {!videos ? null : video === null ? (
        <NoneCell label={SH.colVideo} />
      ) : (
        <td className="ls-c-ic" data-label={SH.colVideo}>
          <a className="ls-ic" href={video} target="_blank" rel="noopener noreferrer" aria-label={fill(SH.video, { title: item.title })}>
            <CirclePlay aria-hidden="true" />
          </a>
        </td>
      )}
      {noted ? (
        <td className="ls-c-ic" data-label={SH.colNote}>
          <span className="ls-ic ls-ic-on" role="img" aria-label={fill(SH.hasNote, { title: item.title })}>
            <StickyNote aria-hidden="true" />
          </span>
        </td>
      ) : (
        <NoneCell label={SH.colNote} />
      )}
      {canSave ? (
        <td className="ls-c-ic" data-label={SH.colSaved}>
          <button type="button" className={`ls-ic ls-save${saved ? " ls-ic-on" : ""}`} aria-pressed={saved} aria-label={fill(SH.save, { title: item.title })} onClick={() => onSave(!saved)}>
            <Bookmark aria-hidden="true" />
          </button>
        </td>
      ) : (
        <NoneCell label={SH.colSaved} />
      )}
    </tr>
  );
}

type AboutTab = "about" | "faq";

/** About / FAQ (#38): the sheet's long text and its questions, in the reading language, with the switch. */
function About({ model, headingRef }: { readonly model: SheetModel; readonly headingRef: RefObject<HTMLHeadingElement | null> }) {
  const id = useId();
  const lang = langOf(model.textLanguage);
  const hasBody = model.body.trim() !== "";
  const hasFaq = model.faq.length > 0;
  const [tab, setTab] = useState<AboutTab>(hasBody ? "about" : "faq");
  const body = (
    <div className="ln-md ls-about-body" data-content lang={lang}>
      <Markdown source={model.body} />
    </div>
  );
  const faq = (
    <div className="ls-faq" data-content lang={lang}>
      {model.faq.map((f, i) => (
        <details key={`${i}-${f.q}`} className="ls-faq-item">
          <summary>{f.q}</summary>
          <div className="ln-md">
            <Markdown source={f.a} />
          </div>
        </details>
      ))}
    </div>
  );
  return (
    <section className="ln-card ls-about" aria-labelledby={`${id}-h`}>
      <div className="ls-about-head">
        <h2 className="ls-about-h" id={`${id}-h`} ref={headingRef} tabIndex={-1}>
          {SH.about}
        </h2>
        <TextLangSwitch languages={model.textLanguages} served={model.textLanguage} compact />
      </div>
      {hasBody && hasFaq ? (
        <>
          <Tabs<AboutTab> className="ls-tabs" label={SH.about} idBase={id} value={tab} onChange={setTab} items={[{ id: "about", label: SH.aboutTab }, { id: "faq", label: SH.faqTab }]} />
          <TabPanel idBase={id} id="about" value={tab}>
            {body}
          </TabPanel>
          <TabPanel idBase={id} id="faq" value={tab}>
            {faq}
          </TabPanel>
        </>
      ) : hasBody ? (
        body
      ) : (
        faq
      )}
    </section>
  );
}
