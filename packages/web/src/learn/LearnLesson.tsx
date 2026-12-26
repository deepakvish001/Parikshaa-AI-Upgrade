import { lazy, Suspense, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode, type RefObject } from "react";
import { lazy as lazyChunk, tried } from "../lazy-chunk.ts";
import { Drawer } from "@parikshaa/brand/ui";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import type { Lesson, QuizResult, TrackItem, TrackView } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { trackOf, useCatalogIndex, useCourseDef, type CourseDef } from "./catalog.ts";
import { ChapterArt, chapterTone } from "./chapter-art.tsx";
import { chapterSpot, chaptersOf, courseOf, courseTrack, followedCard, inLanguageQuiz, rememberedCourse, type CodeLang } from "./courses.ts";
import { Failed, Loading, Offline, SoonTag, useChapter, useLearnConfig, useLearnData, useLearnQuery, useLesson, useOnline, usePlan, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Bookmark, BookOpen, CodeXml, icon, Lightbulb, Lock, Sparkles } from "./icons.tsx";
import { deviceStore } from "./flag.ts";
import { courseFromAddress, LAUNCH_HOME } from "./launch.ts";
import { PageHead } from "./page-head.tsx";
import { LessonEndSlot, WorkToolsSlot, WorkTopSlot } from "./lane-slots.tsx";
import { LESSON_SCREEN, screenById, type Tri } from "./screens.ts";
import { D, fill } from "./text.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import { TextLangSwitch, useReadingGate } from "./TextLang.tsx";
import { LessonTree } from "./lesson-tree.tsx";
import { Reactions } from "./reactions.tsx";
import { sequenceFromAddress, stepPath, useSequence } from "./sequence.ts";
import { useOwnCodeLang } from "./own-code-lang.tsx";
import { goTo, Toc, TOC, type TocEntry } from "./toc.tsx";
import { VideoEmbed } from "./video-embed.tsx";
import { OptionText, QuestionFigures, questionSources, RichSourcesProvider, RichText, sourcesOf, useRichSources, type CodeAction } from "./visuals.tsx";
// A type only: the component stays in CodeRun's own chunk (lazy, LessonText).
import type { CodeRunProps } from "./CodeRun.tsx";
import "./learn-lesson.css";

/**
 * The lesson reader (tracker rows 140 + 142v, K2-4 + STAGING-FINISH 2E), laid out as the approved mock's lesson
 * (docs/learn/mock-v6, `lesson-two-pointers`): its name on its chapter's colour with the chapter's drawing, the text
 * plain on the page, the rail beside it. At the old site's address `lessons/<lesson>`, on what the practice site's API
 * already does:
 *
 * - `GET /lessons/<lesson>`: the lesson's Markdown in the reading language (`?textLang`, data.tsx), drawn by the
 *   brand's renderer (elements, never HTML; its `##` sections as h2, callouts, `[!STEPS]` cards, tables, code tabs),
 *   under a reading-progress bar that stays at the top of the window; the first paragraph is the lead;
 * - the reading-language switch in the eyebrow (TextLang.tsx), and the content's `lang` on the content only;
 * - `POST /lessons/<lesson>/done`: marks it done, with the coins it pays;
 * - its quiz as the mock's "Quick check": one question at a time (`1 / 3`), radio cards, each checked on its own
 *   (`POST /lessons/<lesson>/quiz` with that one question); a wrong one is due for revision today;
 * - the learner's note on it (`GET`/`PUT /notes/lesson/<lesson>`, Markdown);
 * - where it sits: the sheet it came from (`?track=`), or the plan's, or the site's only track, gives the module's
 *   contents in the rail, the items before and after, and "N problems use this idea" (the problems after it, up to
 *   the next lesson: its chapter's);
 * - the rail's "Interview angle": the lead of the lesson's own `[!INTERVIEW]` callout, with a way to it;
 * - a bookmark, kept on this device (the API's lists hold problems only);
 * - read in a course (`?course=`, courses.ts), only that course's language: the other language's code and sections
 *   are left out (`forLanguage`), and the contents and neighbours are the course's own.
 *
 * Open to anyone: signed out the lesson reads in full where it is free, and the quiz, the note and "done" ask to sign
 * in. "Ask Sahayak" is "Coming soon in paid plan" (1C). Not drawn: the mock's margin pen notes (no content behind
 * them, F-21).
 *
 * Three panes (TP1 L3, #39-#41; the reference pattern of TUF-STUDY-DEC §5 in our own kit), each from what the admin
 * controls:
 *
 * - left, the whole course or sheet it is read in (lesson-tree.tsx), in the order "previous" and "next" follow
 *   (sequence.ts): a search, each module a fold, minutes, done ticks, the lesson on show marked; narrower than three
 *   panes fit, a "Contents" drawer;
 * - centre, the video when the lesson has one (video-embed.tsx: inside Learn only from learn-config `video.hosts`,
 *   else a link out), the paper, the quick check, and the foot: like and dislike (reactions.tsx, the count through
 *   the floor), a way to the learner's note, "Report a mistake" (an email to learn-config `supportEmail`, hidden
 *   without one), then done, before and next;
 * - right, "On this page" (toc.tsx) from the lesson's `##` sections (the rendered `h2`s get their ids here), with
 *   "N% read" in steps of 5, the interview angle and the problems that use the idea; narrower, "On this page" is the
 *   bar under the top bar, as on the editorial page.
 *
 * learn-config `reading.hinglish` off: English only, no switch (`useReadingGate`).
 */

export const LL = {
  minutes: ["{n} min read"],
  backToList: ["Back to list"],
  where: ["Module {m} · item {i} of {n}"],
  done: ["Mark as done"],
  doneAlready: ["Done"],
  doneCoins: ["Lesson done. +{n} coins."],
  doneNoCoins: ["Lesson done."],
  lockedTitle: ["This lesson is part of Plus"],
  lockedBody: ["The first modules of every track are free. Plus opens the rest of this track."],
  seePlus: ["See Plus on the current site"],
  quiz: ["Quick check"],
  question: ["Question {i} of {n}"],
  yourAnswer: ["Your answer"],
  check: ["Check"],
  answerFirst: ["Pick an answer to check it."],
  nextQ: ["Next question"],
  seeScore: ["See my score"],
  right: ["Right."],
  wrong: ["Not quite. The answer: {answer}"],
  score: ["{score} of {total} right"],
  revise: ["{n} to revise today"],
  again: ["Try again"],
  note: ["My note"],
  noteNone: ["No note on this lesson yet: the one line you would want in a week."],
  write: ["Write a note"],
  edit: ["Edit"],
  save: ["Save"],
  cancel: ["Cancel"],
  noteText: ["Your note, in Markdown"],
  noteHint: ["Saved to Notes. An empty note is deleted."],
  saved: ["Note saved."],
  askSahayak: ["Ask Sahayak about this lesson"],
  signIn: ["Sign in for the quiz, a note and your progress"],
  prev: ["Before"],
  next: ["Next: {title}"],
  contents: ["Contents"],
  close: ["Close"],
  toNote: ["My note"],
  report: ["Report a mistake"],
  reportNote: ["opens your email"],
  reportSubject: ["Mistake in a lesson: {slug}"],
  reportBody: ["Lesson: {title}\nAddress: {url}\n\nWhat is wrong:\n"],
  bookmark: ["Bookmark this lesson"],
  bookmarked: ["Bookmarked on this device."],
  unbookmarked: ["Bookmark removed."],
  interview: ["Interview angle"],
  interviewGo: ["Read the questions"],
  ideaOne: ["1 problem uses this idea"],
  idea: ["{n} problems use this idea"],
  practise: ["Practise"],
  copy: ["Copy code"],
  copied: ["Copied"],
  notFoundTitle: ["No lesson at this address"],
  notFoundBody: ["It may have been moved or taken down. The sheet has every lesson in order."],
  toSheet: ["Open the sheet"],
  toCourses: ["See the courses"],
} as const satisfies Record<string, Tri>;

const ArrowLeft = icon(
  "arrow-left",
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>,
);
const Check = icon("check", <path d="M20 6 9 17l-5-5" />);
const X = icon("x", <path d="M18 6 6 18M6 6l12 12" />);

export { safeVideo } from "./video-embed.tsx";

const Flag = icon("flag", <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />);
const NotebookPen = icon(
  "notebook-pen",
  <>
    <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
    <path d="M2 6h4" />
    <path d="M2 10h4" />
    <path d="M2 14h4" />
    <path d="M2 18h4" />
    <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
  </>,
);
const ListTree = icon(
  "list-tree",
  <>
    <path d="M21 12h-8" />
    <path d="M21 6H8" />
    <path d="M21 18h-8" />
    <path d="M3 6v4c0 1.1.9 2 2 2h3" />
    <path d="M3 10v6c0 1.1.9 2 2 2h3" />
  </>,
);

/** The sheet this lesson was opened from (`?track=`), if the address says. */
const trackFromAddress = (): string | null => {
  const raw = new URLSearchParams(window.location.search).get("track");
  return raw !== null && /^[a-z0-9][a-z0-9-]{0,120}$/.test(raw) ? raw : null;
};

/** Where a lesson sits in a track: its module, its place, and the items on either side. */
export function placeOf(view: TrackView, slug: string) {
  const all = view.modules.flatMap((m, mi) => m.items.map((item, ii) => ({ item, module: mi, index: ii })));
  const at = all.findIndex((x) => x.item.kind === "lesson" && x.item.slug === slug);
  if (at < 0) return null;
  const here = all[at]!;
  const mod = view.modules[here.module]!;
  return { module: here.module, title: mod.title, index: here.index, of: mod.items.length, items: mod.items, prev: all[at - 1]?.item ?? null, next: all[at + 1]?.item ?? null };
}

/**
 * The problems that use a lesson's idea: its chapter's, as the course's page groups them (those after it in its module,
 * up to the next lesson, less those of a chapter whose lesson is still to come).
 */
export const ideaProblems = (items: readonly TrackItem[], slug: string): readonly TrackItem[] => chaptersOf(items).find((c) => c.lesson?.slug === slug)?.problems ?? [];

/** The longest lead the rail's "Interview angle" shows; a longer one is cut at a word. */
const LEAD_MAX = 280;
/** The problems the rail lists; the course's page has the rest. */
const RAIL_PROBLEMS = 5;

/**
 * The rail's "Interview angle": the first paragraph of the lesson's first `> [!INTERVIEW]` callout (STAGING-FINISH
 * §3), bold marks dropped, cut at a word past 280 characters (never inside inline code). Null without one.
 */
export function interviewLead(body: string): string | null {
  const lines = body.split("\n");
  const start = lines.findIndex((line) => /^ {0,3}>[ \t]*\[!interview\]/i.test(line));
  if (start < 0) return null;
  const words: string[] = [];
  const first = lines[start]!.replace(/^ {0,3}>[ \t]*\[!interview\][ \t]*/i, "").trim();
  if (first !== "") words.push(first);
  for (const line of lines.slice(start + 1)) {
    const quoted = /^ {0,3}>(.*)$/.exec(line);
    if (quoted === null) break;
    const text = quoted[1]!.trim();
    // Only a paragraph is a lead: a blank line ends it, and a list, a table, code or a heading is not one.
    const other = text === "" || /^(?:>|[-*+][ \t]|\d+[.)][ \t]|\||```|~~~|#)/.test(text);
    if (other && words.length > 0) break;
    if (!other) words.push(text);
  }
  if (words.length === 0) return null;
  const lead = words.join(" ").replace(/\*\*|__/g, "");
  if (lead.length <= LEAD_MAX) return lead;
  let cut = lead.slice(0, LEAD_MAX);
  cut = cut.slice(0, Math.max(cut.lastIndexOf(" "), 1));
  if ((cut.match(/`/g)?.length ?? 0) % 2 === 1) cut = cut.slice(0, cut.lastIndexOf("`"));
  return `${cut.trimEnd()}…`;
}

/** Where this device keeps the lessons a learner bookmarked (the API's lists hold problems only). */
export const SAVED_LESSONS = "parikshaa.learn.lessons.saved";
const SAVED_MAX = 200;

export interface SavedLesson {
  readonly slug: string;
  readonly title: string;
}

/** The lessons bookmarked on this device, newest first; none where storage is blocked or holds something else. */
export function savedLessons(): readonly SavedLesson[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_LESSONS) ?? "[]");
    return Array.isArray(value) ? value.filter((x): x is SavedLesson => typeof x?.slug === "string" && typeof x?.title === "string") : [];
  } catch {
    return [];
  }
}

/** Bookmark a lesson or take it off; false where storage would not take it. */
export function saveLesson(lesson: SavedLesson, on: boolean): boolean {
  const rest = savedLessons().filter((x) => x.slug !== lesson.slug);
  try {
    localStorage.setItem(SAVED_LESSONS, JSON.stringify((on ? [{ slug: lesson.slug, title: lesson.title }, ...rest] : rest).slice(0, SAVED_MAX)));
    return true;
  } catch {
    return false;
  }
}

/**
 * Lane 3D's "Run" beside the lesson's code (CodeRun.tsx: a side tab with the editor, an input box and what the program
 * printed), in a chunk of its own, fetched with the lesson; till it comes, the same text drawn plain. Where the chunk
 * does not come (offline, a deploy since the page loaded), plain for good: the lesson is whole without it.
 */
const CodeRun = lazy<ComponentType<CodeRunProps>>(() =>
  tried(() => import("./CodeRun.tsx")).then(
    (m) => ({ default: m.CodeRun }),
    () => ({ default: ({ children }: CodeRunProps) => children(() => null) }),
  ),
);

/** The lesson's text with its dry runs, pictures and a "Run" beside its code. */
function LessonText({ slug, body, next }: { readonly slug: string; readonly body: string; readonly next: string }) {
  const { t } = useLearn();
  const text = (codeAction?: CodeAction) => <RichText source={body} headingBase={1} codeLines copy={{ label: t(LL.copy), done: t(LL.copied) }} codeAction={codeAction} />;
  return (
    <Suspense fallback={text()}>
      <CodeRun lesson={slug} next={next}>
        {text}
      </CodeRun>
    </Suspense>
  );
}

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  return (
    <div className="ln-stack">
      <PageHead title={t(LESSON_SCREEN.title)} tone="violet" />
      {children}
    </div>
  );
}

export function LessonReader({ slug }: { readonly slug: string }) {
  // learn-config `reading.hinglish` off: the lesson asks for English, and no switch shows.
  useReadingGate();
  const lesson = useLesson(slug);
  // What is held stays on show while it is asked for again, and when that fails.
  // No such lesson: the chapter's, still to come, or none at all.
  if (lesson.data === null) return <ToCome slug={slug} />;
  if (lesson.data !== undefined) return <Reader lesson={lesson.data} refetch={lesson.refetch} />;
  if (waitingForNetwork(lesson)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (lesson.isPending) {
    return (
      <Frame>
        <Loading shape="doc" />
      </Frame>
    );
  }
  return (
    <Frame>
      <Failed error={lesson.error} onRetry={() => void lesson.refetch()} retrying={lesson.isFetching} />
    </Frame>
  );
}

/** A chapter whose lesson is not published yet (LearnChapter.tsx), in a chunk of its own: most lessons are there. */
const ChapterPage = lazyChunk(() => import("./LearnChapter.tsx").then((m) => ({ default: m.ChapterPage })));

/** The address of a lesson the site does not have: what the chapter will teach while its lesson is on its way, else that there is none here. */
function ToCome({ slug }: { readonly slug: string }) {
  const { t, launch = false } = useLearn();
  const [course] = useState(courseFromAddress);
  const chapter = useChapter(slug, course);
  const waiting = (
    <Frame>
      <Loading shape="doc" />
    </Frame>
  );
  if (chapter.data !== undefined) {
    return (
      <Suspense fallback={waiting}>
        <ChapterPage chapter={chapter.data} />
      </Suspense>
    );
  }
  if (chapter.isPending && !waitingForNetwork(chapter)) return waiting;
  return (
    <Frame>
      {waitingForNetwork(chapter) ? (
        <Offline waiting />
      ) : chapter.error instanceof ApiError && chapter.error.status === 404 ? (
        <Empty
          icon={<BookOpen />}
          title={t(LL.notFoundTitle)}
          body={t(LL.notFoundBody)}
          action={
            <ScreenLink to={launch ? LAUNCH_HOME : "sheet"} className="ln-btn ln-btn-pri">
              {t(launch ? LL.toCourses : LL.toSheet)}
            </ScreenLink>
          }
        />
      ) : (
        <Failed error={chapter.error} onRetry={() => void chapter.refetch()} retrying={chapter.isFetching} />
      )}
    </Frame>
  );
}

/** The track this lesson is read in: the sheet's from the address, else (in launch mode) its course's (the launch track without one), else the plan's, else the site's only one. */
function useTrackOf(course: CourseDef | null): { readonly slug: string | null; /** Not known yet. */ readonly looking: boolean } {
  const { launch = false } = useLearn();
  const { signedIn } = useLearnData();
  const [fromAddress] = useState(trackFromAddress);
  const plan = usePlan();
  // Every track of the site only where neither the address nor the launch shell says which.
  const tracks = useTracks(fromAddress === null && !launch);
  if (fromAddress !== null) return { slug: fromAddress, looking: false };
  if (launch) return { slug: trackOf(course), looking: false };
  const planned = signedIn ? (plan.data?.track.slug ?? null) : null;
  if (planned !== null) return { slug: planned, looking: false };
  return { slug: tracks.data?.length === 1 ? tracks.data[0]!.slug : null, looking: tracks.isLoading || (signedIn && plan.isLoading) };
}

/**
 * How far down the paper the reader is: a bar over it (the mock's `.read-prog`), drawn straight to the bar, not
 * through React; and, in steps of 5, the share read for "On this page" (`onStep`, only when the step changes).
 */
function ReadProgress({ of, onStep }: { readonly of: RefObject<HTMLElement | null>; readonly onStep: (percent: number) => void }) {
  const bar = useRef<HTMLElement>(null);
  const step = useRef(onStep);
  step.current = onStep;
  useEffect(() => {
    let frame = 0;
    let said = -1;
    const draw = () => {
      frame = 0;
      const page = of.current;
      if (page === null || bar.current === null) return;
      const box = page.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const read = span <= 0 ? (box.bottom <= window.innerHeight ? 1 : 0) : Math.min(1, Math.max(0, -box.top / span));
      bar.current.style.transform = `scaleX(${read})`;
      const percent = Math.round((read * 100) / 5) * 5;
      if (percent !== said) {
        said = percent;
        step.current(percent);
      }
    };
    const later = () => {
      if (frame === 0) frame = requestAnimationFrame(draw);
    };
    draw();
    // Captured, so a scroll in the shell's own box counts as the window's does.
    document.addEventListener("scroll", later, { capture: true, passive: true });
    window.addEventListener("resize", later, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", later, { capture: true });
      window.removeEventListener("resize", later);
    };
  }, [of]);
  return (
    <div className="ll-prog" aria-hidden="true">
      <i ref={bar} />
    </div>
  );
}

/** Two lists of headings alike. */
const sameEntries = (a: readonly TocEntry[], b: readonly TocEntry[]): boolean => a.length === b.length && a.every((x, i) => x.id === b[i]!.id && x.title === b[i]!.title);

/**
 * The lesson's `##` sections as "On this page" reads them: the `h2`s the brand's renderer drew at the top level of the
 * text (not one inside a callout), each given an id here (`ll-s-<n>`, the same in either reading language), its words
 * read from the page. Read again whenever the text is drawn again (the reading language, "Run" arriving with its
 * chunk, a lesson opened after a locked one), so the ids stay on the headings on show. `box` is the paper, which is
 * always drawn.
 */
export function useSections(box: RefObject<HTMLElement | null>): readonly TocEntry[] {
  const [entries, setEntries] = useState<readonly TocEntry[]>([]);
  // Before the first paint: the bar they make stands over the text, and would push it down a moment later.
  useLayoutEffect(() => {
    const root = box.current;
    if (root === null) return undefined;
    // The section heading that has the focus ("On this page" gave it), so that a text drawn again (Run's chunk
    // arriving swaps the whole text) gives the focus to its new heading, not to the page's body.
    let held: string | null = null;
    const onFocus = (event: FocusEvent) => {
      const at = event.target;
      held = at instanceof HTMLElement && at.tagName === "H2" && /^ll-s-\d+$/.test(at.id) && root.contains(at) ? at.id : null;
    };
    const read = () => {
      const text = root.querySelector(".ll-body > .markdown");
      const found = text === null ? [] : [...text.querySelectorAll<HTMLElement>(":scope > h2")];
      const next = found.map((h, i): TocEntry => {
        const id = `ll-s-${i + 1}`;
        if (h.id !== id) h.id = id;
        return { id, n: i + 1, title: (h.textContent ?? "").replace(/\s+/g, " ").trim(), parts: [] };
      });
      const lost = document.activeElement === null || document.activeElement === document.body;
      const again = held === null || !lost ? null : (found.find((h) => h.id === held) ?? null);
      if (again !== null) {
        if (!again.hasAttribute("tabindex")) again.tabIndex = -1;
        again.focus({ preventScroll: true });
      }
      setEntries((was) => (sameEntries(was, next) ? was : next));
    };
    read();
    const watch = new MutationObserver(read);
    watch.observe(root, { childList: true, subtree: true, characterData: true });
    document.addEventListener("focusin", onFocus);
    return () => {
      watch.disconnect();
      document.removeEventListener("focusin", onFocus);
    };
  }, [box]);
  return entries;
}

function SaveButton({ lesson }: { readonly lesson: Lesson }) {
  const { t, notify } = useLearn();
  const [on, setOn] = useState(() => savedLessons().some((x) => x.slug === lesson.slug));
  return (
    <button
      type="button"
      className={`ln-icon-btn ll-save${on ? " ll-saved" : ""}`}
      aria-pressed={on}
      aria-label={t(LL.bookmark)}
      title={t(LL.bookmark)}
      onClick={() => {
        if (!saveLesson(lesson, !on)) return;
        setOn(!on);
        notify({ tone: "ok", text: t(on ? LL.unbookmarked : LL.bookmarked) });
      }}
    >
      <Bookmark aria-hidden="true" />
    </button>
  );
}

/** The address of an email about a mistake in this lesson (`supportEmail`): its slug in the subject, where it was read in the body. */
export function reportHref(email: string, lesson: Pick<Lesson, "slug" | "title">, url: string, t: (tri: Tri) => string): string {
  const subject = fill(t(LL.reportSubject), { slug: lesson.slug });
  const body = fill(t(LL.reportBody), { title: lesson.title, url });
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Reader({ lesson, refetch }: { readonly lesson: Lesson; readonly refetch: () => unknown }) {
  const { t, site, openSahayak, setHere, launch = false } = useLearn();
  const { signedIn } = useLearnData();
  const { config } = useLearnConfig();
  // Ctrl+J and the shell's Sahayak button ask about this lesson too (K2-6); a lesson behind Plus is not read to Sahayak.
  useEffect(() => {
    if (lesson.locked) return undefined;
    setHere({ kind: "lesson", slug: lesson.slug, title: lesson.title });
    return () => setHere(null);
  }, [lesson.slug, lesson.title, lesson.locked, setHere]);
  const online = useOnline();
  const paper = useRef<HTMLElement>(null);
  const [read, setRead] = useState(0);
  const [contents, setContents] = useState(false);
  // Read in a course: its language only, and its own contents and neighbours.
  const [courseId] = useState(courseFromAddress);
  const course = useCourseDef(courseId) ?? null;
  const { slug: trackSlug, looking } = useTrackOf(course);
  const track = useTrack(trackSlug);
  const inCourse = course?.id ?? null;
  // Before and next, in the order the lesson is read in (sequence.ts: the course's, else the track's).
  const sequence = useSequence({ kind: "lesson", slug: lesson.slug, course: inCourse, track: trackSlug ?? trackOf(course) });
  // Outside a course, in the learner's own code language (Preferences), with the way to the others.
  const own = useOwnCodeLang(lesson.body, course?.lang ?? null, courseId !== null);
  const body = own.text;
  const lead = useMemo(() => (lesson.locked ? null : interviewLead(body)), [body, lesson.locked]);
  const held = track.data === undefined ? undefined : course === null ? track.data : courseTrack(track.data, course);
  // Opened outside a course (no `?course=`): the contents, and their done-of-total, are those of the course this
  // device follows when it is of this track, so they match that course's ring; else the whole track.
  const catalogIndex = useCatalogIndex();
  const followedSlug = courseId !== null ? null : (followedCard(catalogIndex.index?.courses ?? [], rememberedCourse(deviceStore(), site))?.slug ?? null);
  const followed = useCourseDef(followedSlug) ?? null;
  const treeCourse = course ?? (followed !== null && track.data !== undefined && followed.track === track.data.slug ? followed : null);
  const treeHeld = track.data === undefined || treeCourse === course ? held : courseTrack(track.data, treeCourse!);
  const place = held === undefined ? null : placeOf(held, lesson.slug);
  const problems = place === null ? [] : ideaProblems(place.items, lesson.slug);
  // The colour of its card on the course's page.
  const spot = useMemo(() => (track.data === undefined ? null : chapterSpot(courseOf(track.data, treeCourse), lesson.slug)), [track.data, treeCourse, lesson.slug]);
  const tone = spot === null ? "violet" : chapterTone(spot.moduleAt, spot.at);
  const practise = problems.find((p) => p.status !== "done" && !p.locked) ?? problems[0];
  const sections = useSections(paper);
  // The content's language, on the content only: the menus and buttons around it are Learn's own words.
  const lang = langOf(lesson.textLanguage);
  // Where signing in comes back to: this lesson, in the sheet and the course it is read in.
  const sheet = trackFromAddress();
  // Opened from a sheet's Focus mode (`?seq=<sheet>`, sequence.ts; TP1 L2b): before and next follow that sheet, and the way back is to it.
  const seq = sequenceFromAddress();
  const kept = [sheet === null ? null : `track=${sheet}`, inCourse === null ? null : `course=${inCourse}`, seq === null ? null : `seq=${seq}`].filter((x) => x !== null);
  const next = `lessons/${lesson.slug}${kept.length === 0 ? "" : `?${kept.join("&")}`}`;
  // The way back: to the sheet it was opened from; else to the course it is read in; in launch mode, else, to the
  // Courses page; else to its track's sheet.
  const back =
    seq !== null ? { to: `sheet/${seq}`, label: t(LL.backToList) }
    : course !== null ? { to: `course/${course.id}`, label: t(course.title) }
    : track.data === undefined ? null
    : launch ? { to: LAUNCH_HOME, label: t(screenById(LAUNCH_HOME)!.title) }
    : { to: `sheet/${encodeURIComponent(track.data.slug)}`, label: track.data.title };
  // What the lesson's markers name (P25a, P25b): its dry runs, read from this lesson, and its pictures; the player's code
  // line in the language the lesson is read in.
  const sources = useMemo(() => sourcesOf({ kind: "lesson", slug: lesson.slug }, lesson, { codeLang: own.lang, refetch: () => void refetch() }), [lesson, own.lang, refetch]);
  const toInterview = () => {
    const box = paper.current?.querySelector<HTMLElement>(".ll-body .md-interview");
    if (box === null || box === undefined) return;
    box.tabIndex = -1;
    box.scrollIntoView?.({ block: "start", behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true ? "auto" : "smooth" });
    box.focus({ preventScroll: true });
  };
  const reactions = lesson.reactions;
  const treeTitle = treeCourse !== null ? t(treeCourse.title) : (track.data?.title ?? null);
  const tree =
    treeHeld === undefined || track.data === undefined || treeTitle === null ? null : (onFollow?: () => void) => (
      <LessonTree
        key={lesson.slug}
        title={treeTitle}
        modules={treeHeld.modules}
        here={{ kind: "lesson", slug: lesson.slug }}
        track={track.data!.slug}
        course={inCourse}
        la={langOf(track.data!.textLanguage)}
        {...(onFollow === undefined ? {} : { onFollow })}
      />
    );
  const meta = (
    <span aria-live="off" className="ll-read">
      {fill(t(TOC.read), { n: read })}
    </span>
  );
  const toc = (narrow: boolean) =>
    lesson.locked || sections.length === 0 ? null : <Toc entries={sections} la={lang} onGo={goTo} narrow={narrow} plain meta={meta} className={narrow ? "ll-toc-bar" : "ll-toc-wide"} />;
  const report = config.supportEmail === null || lesson.locked ? null : reportHref(config.supportEmail, lesson, window.location.href, t);
  const page = (
    <div className="ll">
      <div className={`ll-page${tree === null ? "" : " ll-with-tree"}`}>
        {tree === null ? null : (
          <div className="ll-tree-pane">{tree()}</div>
        )}
        <header className={`ll-hero ln-tone ln-t-${tone}`}>
          <div className="ll-head">
            {/* On a phone the row grows to two once the course is known: room kept for it, so the text does not move. */}
            <div className={`ll-top${looking || track.isLoading ? " ll-top-wait" : ""}`}>
              {back === null ? null : (
                <ScreenLink to={back.to} className="ll-back">
                  <ArrowLeft aria-hidden="true" />
                  {back.label}
                </ScreenLink>
              )}
              {place === null ? null : <span>{fill(t(LL.where), { m: place.module + 1, i: place.index + 1, n: place.of })}</span>}
            </div>
            <h1 className="ll-title" id="ll-title" data-content lang={lang}>
              {lesson.title}
            </h1>
            <div className="ll-acts">
              <span className="ll-eye">{fill(t(LL.minutes), { n: lesson.estMinutes })}</span>
              {tree === null ? null : (
                <button type="button" className="ln-btn ln-btn-sm ll-tree-btn" aria-haspopup="dialog" onClick={() => setContents(true)}>
                  <ListTree aria-hidden="true" />
                  {t(LL.contents)}
                </button>
              )}
              {lesson.locked ? null : <TextLangSwitch className="ll-tl" languages={lesson.textLanguages} served={lesson.textLanguage} />}
              {lesson.locked ? null : <SaveButton lesson={lesson} />}
            </div>
          </div>
          <ChapterArt names={[lesson.slug]} tone={tone} className="ll-art" />
        </header>
        <div className="ll-main">
          {online ? null : <Offline />}
          <WorkTopSlot kind="lesson" slug={lesson.slug} />
          {toc(true)}
          <article className="ll-paper" aria-labelledby="ll-title" ref={paper}>
            {lesson.locked ? null : <VideoEmbed url={lesson.videoUrl} title={lesson.title} hosts={config.video.hosts} className="ll-video" />}
            {lesson.locked ? (
              <section className="ln-card ll-locked" aria-labelledby="ll-locked">
                <Lock aria-hidden="true" />
                <div className="ln-grow">
                  <h2 className="ln-h3" id="ll-locked">
                    {t(LL.lockedTitle)}
                  </h2>
                  <p className="ln-faint">{t(LL.lockedBody)}</p>
                </div>
                <a className="ln-btn ln-btn-pri" href={`/practice/${encodeURIComponent(site)}/plus?learn_v2=0`}>
                  {t(LL.seePlus)}
                </a>
              </section>
            ) : (
              <>
                {own.note}
                <div className="ln-md ll-body" data-content lang={lang}>
                  <LessonText slug={lesson.slug} body={body} next={next} />
                </div>
              </>
            )}
            {lesson.locked ? null : !signedIn ? (
              <p className="ln-notice ln-notice-info ll-signin">
                <span className="ln-grow">{t(LL.signIn)}</span>
                <ScreenLink to={`signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-sm ln-btn-pri">
                  {t(D.signIn)}
                </ScreenLink>
              </p>
            ) : lesson.quiz.length === 0 ? null : (
              <QuickCheck lesson={lesson} lang={course?.lang ?? null} offline={!online} />
            )}
            {lesson.locked ? null : (
              <div className="ll-tools">
                <Reactions kind="lesson" slug={lesson.slug} view={reactions} next={next} />
                {signedIn ? (
                  <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost" onClick={() => goTo("ll-note")}>
                    <NotebookPen aria-hidden="true" />
                    {t(LL.toNote)}
                  </button>
                ) : null}
                <WorkToolsSlot kind="lesson" slug={lesson.slug} title={lesson.title} mail={report === null ? null : (
                  <a className="ln-btn ln-btn-sm ln-btn-ghost" href={report}>
                    <Flag aria-hidden="true" />
                    {t(LL.report)}
                    <span className="ln-sr">{` (${t(LL.reportNote)})`}</span>
                  </a>
                )} />
              </div>
            )}
            <div className="ll-foot">
              {lesson.locked ? null : (
                <button type="button" className="ln-btn ln-btn-ai" onClick={() => openSahayak({ kind: "lesson", slug: lesson.slug, title: lesson.title })}>
                  <Sparkles aria-hidden="true" />
                  {t(LL.askSahayak)}
                  <SoonTag />
                </button>
              )}
              <span className="ln-grow" />
              {signedIn && !lesson.locked ? <DoneButton lesson={lesson} offline={!online} /> : null}
              {sequence.prev === null ? null : (
                <ScreenLink to={sequence.prev.path} className="ln-btn ln-btn-ghost">
                  <ArrowLeft aria-hidden="true" />
                  {t(LL.prev)}
                  {/* The title in the name only: the foot keeps to one line beside "Next: <title>"; the contents list it. */}
                  <span className="ln-sr" data-content>{`: ${sequence.prev.item.title}`}</span>
                </ScreenLink>
              )}
              {sequence.next === null ? null : (
                <ScreenLink to={sequence.next.path} className="ln-btn ln-btn-pri">
                  {fill(t(LL.next), { title: sequence.next.item.title })}
                  <ArrowRight aria-hidden="true" />
                </ScreenLink>
              )}
            </div>
          </article>
          {signedIn && !lesson.locked ? <LessonNote slug={lesson.slug} offline={!online} /> : null}
          {lesson.locked ? null : <LessonEndSlot slug={lesson.slug} />}
        </div>
        <div className="ll-rail">
          {toc(false)}
          {lead === null ? null : (
            <section className="ll-card" aria-labelledby="ll-angle">
              <h2 className="ll-card-h" id="ll-angle">
                <Lightbulb aria-hidden="true" />
                {t(LL.interview)}
              </h2>
              <div className="ln-md ll-angle" data-content lang={lang}>
                <RichText source={lead} />
              </div>
              <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost ll-angle-go" onClick={toInterview}>
                {t(LL.interviewGo)}
                <ArrowRight aria-hidden="true" />
              </button>
            </section>
          )}
          {practise === undefined || track.data === undefined ? null : (
            <section className="ll-idea" aria-labelledby="ll-idea">
              <h2 className="ll-rail-h" id="ll-idea">
                {problems.length === 1 ? t(LL.ideaOne) : fill(t(LL.idea), { n: problems.length })}
              </h2>
              <ul>
                {problems.slice(0, RAIL_PROBLEMS).map((p, i) => (
                  <li key={p.slug}>
                    <ScreenLink to={stepPath(p, track.data!.slug, inCourse)}>
                      <span className={`ll-tile ln-tone ln-t-${chapterTone(0, i + 3)}`} aria-hidden="true">
                        {p.status === "done" ? <Check /> : <CodeXml />}
                      </span>
                      <span data-content>{p.title}</span>
                    </ScreenLink>
                  </li>
                ))}
              </ul>
              <ScreenLink to={stepPath(practise, track.data.slug, inCourse)} className="ln-btn ln-btn-sm">
                {t(LL.practise)}
                <span className="ln-sr" data-content>
                  {`: ${practise.title}`}
                </span>
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            </section>
          )}
        </div>
      </div>
      {contents && tree !== null ? (
        <Drawer label={t(LL.contents)} onClose={() => setContents(false)} className="ll-drawer">
          <div className="ll-drawer-head">
            <span className="ln-grow" />
            <button type="button" className="ln-icon-btn" aria-label={t(LL.close)} title={t(LL.close)} onClick={() => setContents(false)}>
              <X aria-hidden="true" />
            </button>
          </div>
          {tree(() => setContents(false))}
        </Drawer>
      ) : null}
    </div>
  );
  return (
    <RichSourcesProvider value={sources}>
      <ReadProgress of={paper} onStep={setRead} />
      {page}
    </RichSourcesProvider>
  );
}

function DoneButton({ lesson, offline }: { readonly lesson: Lesson; readonly offline: boolean }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const done = useMutation({
    mutationFn: () => client.lessonDone(lesson.slug),
    onSuccess: async (reward) => {
      notify({ tone: "ok", text: reward.coins > 0 ? fill(t(LL.doneCoins), { n: reward.coins }) : t(LL.doneNoCoins) });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  if (lesson.done || done.isSuccess) {
    return (
      <span className="ln-badge ln-tone-tick ll-done-badge">
        <Check aria-hidden="true" />
        {t(LL.doneAlready)}
      </span>
    );
  }
  return (
    <>
      <button type="button" className="ln-btn" disabled={done.isPending || offline} onClick={() => done.mutate()}>
        <Check aria-hidden="true" />
        {t(LL.done)}
      </button>
      {done.isError ? <Failed error={done.error} onRetry={() => done.mutate()} headingLevel={3} /> : null}
    </>
  );
}

type Question = Lesson["quiz"][number]["question"];
type Outcome = QuizResult["results"][number];

/**
 * The options a checked answer names as right. The quiz route says a choice's answer in its options' own words,
 * joined by ", " (`takeLessonQuiz` in the API's prep.ts), never by their places: an option that reads "3" is that
 * option, not the fourth one. One option's words first; else the answer read left to right as options joined by
 * ", " (an option may hold ", " itself). Nothing is marked when the answer names no option.
 */
export function rightOptions(question: Question, answer: string): ReadonlySet<number> {
  if (question.kind !== "mcq" || answer === "") return new Set();
  const options = question.options;
  const whole = options.indexOf(answer);
  if (whole >= 0) return new Set([whole]);
  const read = (from: number): number[] | null => {
    for (const [i, option] of options.entries()) {
      if (option === "" || !answer.startsWith(option, from)) continue;
      const end = from + option.length;
      if (end === answer.length) return [i];
      if (!answer.startsWith(", ", end)) continue;
      const rest = read(end + 2);
      if (rest !== null) return [i, ...rest];
    }
    return null;
  };
  return new Set(read(0) ?? []);
}

/**
 * A lesson's quiz, as the mock's "Quick check": one question at a time (`1 / 3`), radio cards, each checked on its
 * own (the quiz route with that one question), its answer and explanation shown before the next; then the score.
 * Read in a course in one language, the questions about the other language alone are not asked (`inLanguageQuiz`);
 * when every question is about the other language, all are.
 */
function QuickCheck({ lesson, lang, offline }: { readonly lesson: Lesson; readonly lang: CodeLang | null; readonly offline: boolean }) {
  const { t, site } = useLearn();
  const { client } = useLearnData();
  const { textLang } = useTextLang();
  const queryClient = useQueryClient();
  const id = useId();
  const quiz = useMemo(() => {
    const own = lesson.quiz.filter((q) => inLanguageQuiz({ stem: q.question.stem, options: q.question.kind === "mcq" ? q.question.options : [] }, lang));
    return own.length === 0 ? lesson.quiz : own;
  }, [lesson.quiz, lang]);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Readonly<Record<string, string>>>({});
  const [outcomes, setOutcomes] = useState<Readonly<Record<string, Outcome>>>({});
  const [revise, setRevise] = useState(0);
  const [finished, setFinished] = useState(false);
  // Where focus goes next: the verdict once checked, the next question's words, the score.
  const focus = useRef<"verdict" | "stem" | "score" | null>(null);
  const verdictRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLParagraphElement>(null);
  const check = useMutation({
    mutationFn: (slug: string): Promise<QuizResult> => client.lessonQuiz(lesson.slug, { [slug]: answers[slug] ?? "" }, [slug], { textLang }),
    onSuccess: async (result, slug) => {
      const outcome = result.results.find((r) => r.slug === slug) ?? result.results[0];
      if (outcome !== undefined) setOutcomes((was) => ({ ...was, [slug]: outcome }));
      focus.current = "verdict";
      if (result.revise > 0) {
        setRevise((n) => n + result.revise);
        // A wrong answer is a revision card due today: Aaj and the revision page count it.
        await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      }
    },
  });
  const q = quiz[Math.min(at, quiz.length - 1)]!;
  // The question's own pictures (the lesson view lists them with it, under its own keys), not the lesson's.
  const page = useRichSources();
  const asked = useMemo(() => (page === null ? null : questionSources(page, q)), [page, q]);
  const outcome = outcomes[q.slug];
  useEffect(() => {
    const where = focus.current;
    focus.current = null;
    if (where === "verdict") verdictRef.current?.focus();
    else if (where === "stem") stemRef.current?.focus();
    else if (where === "score") scoreRef.current?.focus();
  }, [outcome, at, finished]);
  const value = answers[q.slug] ?? "";
  const ready = value.trim() !== "";
  const set = (next: string) => setAnswers((was) => ({ ...was, [q.slug]: next }));
  const right = outcome === undefined ? null : rightOptions(q.question, outcome.answer);
  const score = Object.values(outcomes).filter((o) => o.right).length;
  const restart = () => {
    check.reset();
    setAnswers({});
    setOutcomes({});
    setRevise(0);
    setAt(0);
    setFinished(false);
    focus.current = "stem";
  };
  return (
    <section className="ll-try" aria-labelledby={`${id}-h`}>
      <div className="ll-try-h">
        <h2 className="ll-h" id={`${id}-h`}>
          {t(LL.quiz)}
        </h2>
        {finished ? null : (
          <span className="ln-faint" aria-hidden="true">
            {at + 1} / {quiz.length}
          </span>
        )}
      </div>
      {finished ? (
        <div className="ll-row">
          <p className="ll-score" ref={scoreRef} tabIndex={-1} role="status">
            <b>{fill(t(LL.score), { score, total: quiz.length })}</b>
            {revise === 0 ? null : <span className="ln-badge ln-tone-red">{fill(t(LL.revise), { n: revise })}</span>}
          </p>
          <button type="button" className="ln-btn" onClick={restart}>
            {t(LL.again)}
          </button>
        </div>
      ) : (
        <RichSourcesProvider value={asked}>
          <fieldset className="ll-q" key={q.slug}>
            <legend className="ln-sr">{fill(t(LL.question), { i: at + 1, n: quiz.length })}</legend>
            <div className="ln-md ll-stem" data-content ref={stemRef} tabIndex={-1}>
              <RichText source={q.question.stem} />
              <QuestionFigures images={q.question.images} />
            </div>
            {q.question.kind === "mcq" ? (
              <div className="ll-options">
                {q.question.options.map((option, oi) => {
                  const multiple = q.question.kind === "mcq" && q.question.multiple;
                  const chosen = multiple ? value.split(",").includes(String(oi)) : value === String(oi);
                  // A choice the route called right is right, even where its answer's words name no option.
                  const mark = right === null ? "" : right.has(oi) || (chosen && outcome?.right === true) ? " ll-right" : chosen ? " ll-wrong" : "";
                  return (
                    <label key={`${oi}-${option}`} className={`ll-option${chosen ? " ll-on" : ""}${mark}`}>
                      <input
                        type={multiple ? "checkbox" : "radio"}
                        name={`${id}-${q.slug}`}
                        checked={chosen}
                        disabled={outcome !== undefined}
                        onChange={() => {
                          if (!multiple) return set(String(oi));
                          const now = new Set(value === "" ? [] : value.split(","));
                          if (now.has(String(oi))) now.delete(String(oi));
                          else now.add(String(oi));
                          set([...now].map(Number).sort((a, b) => a - b).join(","));
                        }}
                      />
                      <span className="ln-grow" data-content>
                        <OptionText text={option} />
                      </span>
                      {right === null ? null : right.has(oi) ? <Check aria-hidden="true" className="ll-tick" /> : chosen ? <X aria-hidden="true" className="ll-cross" /> : null}
                    </label>
                  );
                })}
              </div>
            ) : (
              <label className="ln-field ll-num">
                <span>{t(LL.yourAnswer)}</span>
                <input className="ln-input" inputMode={q.question.kind === "numeric" ? "decimal" : "text"} value={value} disabled={outcome !== undefined} maxLength={200} onChange={(event) => set(event.target.value)} />
              </label>
            )}
          </fieldset>
          {outcome === undefined ? null : (
            <div className={`ll-verdict ${outcome.right ? "ll-v-right" : "ll-v-wrong"}`} ref={verdictRef} tabIndex={-1}>
              <p>
                <b>{outcome.right ? t(LL.right) : fill(t(LL.wrong), { answer: outcome.answer })}</b>
              </p>
              {outcome.explanation.trim() === "" ? null : (
                <div className="ln-md" data-content>
                  <RichText source={outcome.explanation} />
                </div>
              )}
            </div>
          )}
          {check.isError ? <Failed error={check.error} onRetry={() => check.mutate(q.slug)} headingLevel={3} /> : null}
          <div className="ll-row">
            {outcome === undefined ? (
              <>
                <button type="button" className="ln-btn ln-btn-pri" disabled={!ready || check.isPending || offline} onClick={() => check.mutate(q.slug)} aria-describedby={ready ? undefined : `${id}-why`}>
                  {t(LL.check)}
                </button>
                {ready ? null : (
                  <span className="ln-faint" id={`${id}-why`}>
                    {t(LL.answerFirst)}
                  </span>
                )}
              </>
            ) : at + 1 < quiz.length ? (
              <button
                type="button"
                className="ln-btn ln-btn-pri"
                onClick={() => {
                  check.reset();
                  focus.current = "stem";
                  setAt(at + 1);
                }}
              >
                {t(LL.nextQ)}
                <ArrowRight aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="ln-btn ln-btn-pri"
                onClick={() => {
                  focus.current = "score";
                  setFinished(true);
                }}
              >
                {t(LL.seeScore)}
              </button>
            )}
          </div>
        </RichSourcesProvider>
      )}
    </section>
  );
}

function LessonNote({ slug, offline }: { readonly slug: string; readonly offline: boolean }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const note = useLearnQuery(["note", "lesson", slug], (c) => c.note("lesson", slug));
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (editing) box.current?.focus();
  }, [editing]);
  const save = useMutation({
    mutationFn: () => client.saveNote("lesson", slug, body),
    onSuccess: async () => {
      setEditing(false);
      notify({ tone: "ok", text: t(LL.saved) });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const saved = note.data?.body ?? "";
  return (
    <section className="ln-card ll-note" id="ll-note" aria-labelledby={`${id}-h`}>
      <div className="ll-note-h">
        <h2 className="ll-h ln-grow" id={`${id}-h`}>
          {t(LL.note)}
        </h2>
        {editing || note.isPending || note.isError ? null : (
          <button
            type="button"
            className="ln-btn ln-btn-sm"
            onClick={() => {
              setBody(saved);
              setEditing(true);
            }}
          >
            {t(saved === "" ? LL.write : LL.edit)}
          </button>
        )}
      </div>
      {note.isPending ? (
        <Loading shape="doc" />
      ) : note.isError ? (
        <Failed error={note.error} onRetry={() => void note.refetch()} retrying={note.isFetching} headingLevel={3} />
      ) : editing ? (
        <form
          className="ll-note-form"
          onSubmit={(event) => {
            event.preventDefault();
            save.mutate();
          }}
        >
          <label className="ln-field">
            <span>{t(LL.noteText)}</span>
            <textarea ref={box} className="ln-input ll-note-text" rows={6} maxLength={50_000} value={body} onChange={(event) => setBody(event.target.value)} aria-describedby={`${id}-hint`} />
          </label>
          <p className="ln-faint" id={`${id}-hint`}>
            {t(LL.noteHint)}
          </p>
          {save.isError ? <Failed error={save.error} onRetry={() => save.mutate()} headingLevel={3} /> : null}
          <div className="ll-row">
            <button type="submit" className="ln-btn ln-btn-pri" disabled={save.isPending || offline}>
              {t(LL.save)}
            </button>
            <button type="button" className="ln-btn ln-btn-ghost" onClick={() => setEditing(false)}>
              {t(LL.cancel)}
            </button>
          </div>
        </form>
      ) : saved === "" ? (
        <p className="ln-faint">{t(LL.noteNone)}</p>
      ) : (
        <div className="ln-md ll-note-body" data-content>
          <Markdown source={saved} />
        </div>
      )}
    </section>
  );
}
