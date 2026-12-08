import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState, type ComponentType, type ReactNode, type RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import type { Lesson, QuizResult, TrackItem, TrackView } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { courseById, courseTrack, forLanguage, inLanguageQuiz, type CodeLang } from "./courses.ts";
import { Failed, Loading, Offline, SoonTag, useLearnData, useLearnQuery, useLesson, useOnline, usePlan, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Bookmark, BookOpen, icon, Lightbulb, Lock, Sparkles, Target } from "./icons.tsx";
import { courseFromAddress, LAUNCH_HOME, LAUNCH_TRACK } from "./launch.ts";
import { LESSON_SCREEN, screenById, type Tri } from "./screens.ts";
import { D, fill } from "./text.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { OptionText, QuestionFigures, questionSources, RichSourcesProvider, RichText, sourcesOf, useRichSources, type CodeAction } from "./visuals.tsx";
// A type only: the component stays in CodeRun's own chunk (lazy, LessonText).
import type { CodeRunProps } from "./CodeRun.tsx";
import "./learn-lesson.css";

/**
 * The lesson reader (tracker rows 140 + 142v, K2-4 + STAGING-FINISH 2E), laid out as the mock's lesson
 * (docs/learn/mock-v3/app/src/screens/lesson.tsx; shots `lesson-{1440,390,320}-dark`), at the old site's address
 * `lessons/<lesson>`, on what the practice site's API already does:
 *
 * - `GET /lessons/<lesson>`: the lesson's Markdown in the reading language (`?textLang`, data.tsx), drawn by the
 *   brand's renderer (elements, never HTML; its `##` sections as h2, callouts, `[!STEPS]` cards, tables, code tabs),
 *   on a sheet of paper with the red margin rule, under a reading-progress bar; the first paragraph is the lead;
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
 */

export const LL = {
  minutes: ["{n} min read", "{n} min padhai", "{n} मिनट पढ़ाई"],
  where: ["Module {m} · item {i} of {n}", "Module {m} · {n} me se {i}", "मॉड्यूल {m} · {n} में से {i}"],
  video: ["Watch the video", "Video dekho", "वीडियो देखें"],
  videoNote: ["Opens on another site", "Doosri site par khulega", "दूसरी साइट पर खुलेगा"],
  done: ["Mark as done", "Ho gaya, mark karo", "पूरा हुआ, चिह्नित करें"],
  doneAlready: ["Done", "Ho gaya", "पूरा"],
  doneCoins: ["Lesson done. +{n} coins.", "Lesson ho gaya. +{n} coins.", "पाठ पूरा। +{n} सिक्के।"],
  doneNoCoins: ["Lesson done.", "Lesson ho gaya.", "पाठ पूरा।"],
  lockedTitle: ["This lesson is part of Plus", "Ye lesson Plus me hai", "यह पाठ प्लस में है"],
  lockedBody: [
    "The first modules of every track are free. Plus opens the rest of this track.",
    "Har track ke pehle modules free hain. Plus is track ka baaki hissa kholta hai.",
    "हर ट्रैक के पहले मॉड्यूल मुफ़्त हैं। प्लस इस ट्रैक का बाकी हिस्सा खोलता है।",
  ],
  seePlus: ["See Plus on the current site", "Plus abhi wali site par dekho", "प्लस अभी की साइट पर देखें"],
  quiz: ["Quick check", "Jhat-pat check", "त्वरित जाँच"],
  question: ["Question {i} of {n}", "Sawaal {i} / {n}", "सवाल {i} / {n}"],
  yourAnswer: ["Your answer", "Aapka jawab", "आपका जवाब"],
  check: ["Check", "Jaancho", "जाँचें"],
  answerFirst: ["Pick an answer to check it.", "Jaanchne ke liye jawab chuno.", "जाँचने के लिए जवाब चुनें।"],
  nextQ: ["Next question", "Agla sawaal", "अगला सवाल"],
  seeScore: ["See my score", "Score dekho", "स्कोर देखें"],
  right: ["Right.", "Sahi.", "सही।"],
  wrong: ["Not quite. The answer: {answer}", "Sahi nahi. Jawab: {answer}", "सही नहीं। जवाब: {answer}"],
  score: ["{score} of {total} right", "{total} me se {score} sahi", "{total} में से {score} सही"],
  revise: ["{n} to revise today", "Aaj {n} revise karne hain", "आज {n} दोहराने हैं"],
  again: ["Try again", "Phir se karo", "फिर से करें"],
  note: ["My note", "Mera note", "मेरा नोट"],
  noteNone: ["No note on this lesson yet: the one line you would want in a week.", "Is lesson par abhi note nahi: wo ek line likho jo ek hafte baad chahiye.", "इस पाठ पर अभी नोट नहीं: वह एक पंक्ति लिखें जो एक हफ़्ते बाद चाहिए।"],
  write: ["Write a note", "Note likho", "नोट लिखें"],
  edit: ["Edit", "Badlo", "बदलें"],
  save: ["Save", "Save karo", "सहेजें"],
  cancel: ["Cancel", "Rehne do", "रहने दें"],
  noteText: ["Your note, in Markdown", "Aapka note, Markdown me", "आपका नोट, Markdown में"],
  noteHint: ["Saved to Notes. An empty note is deleted.", "Notes me save hota hai. Khaali note mit jaata hai.", "नोट्स में सहेजा जाता है। ख़ाली नोट मिट जाता है।"],
  saved: ["Note saved.", "Note save ho gaya.", "नोट सहेजा गया।"],
  askSahayak: ["Ask Sahayak about this lesson", "Is lesson par Sahayak se poochho", "इस पाठ पर सहायक से पूछें"],
  signIn: ["Sign in for the quiz, a note and your progress", "Quiz, note aur pragati ke liye sign in karo", "क्विज़, नोट और प्रगति के लिए साइन इन करें"],
  prev: ["Before", "Pichhla", "पिछला"],
  next: ["Next: {title}", "Agla: {title}", "अगला: {title}"],
  inModule: ["In this module", "Is module me", "इस मॉड्यूल में"],
  module: ["Module {m}", "Module {m}", "मॉड्यूल {m}"],
  stDone: ["done", "ho gaya", "पूरा"],
  stTried: ["tried", "koshish ki", "कोशिश की"],
  stLocked: ["needs Plus", "Plus chahiye", "प्लस चाहिए"],
  here: ["you are here", "aap yahan hain", "आप यहाँ हैं"],
  bookmark: ["Bookmark this lesson", "Is lesson ko bookmark karo", "इस पाठ को बुकमार्क करें"],
  bookmarked: ["Bookmarked on this device.", "Is device par bookmark ho gaya.", "इस डिवाइस पर बुकमार्क हुआ।"],
  unbookmarked: ["Bookmark removed.", "Bookmark hat gaya.", "बुकमार्क हटा।"],
  interview: ["Interview angle", "Interview angle", "इंटरव्यू का पहलू"],
  interviewGo: ["Read the questions", "Sawaal padho", "सवाल पढ़ें"],
  ideaOne: ["1 problem uses this idea", "1 problem me ye idea", "1 प्रश्न में यह विचार"],
  idea: ["{n} problems use this idea", "{n} problems me ye idea", "{n} प्रश्नों में यह विचार"],
  practise: ["Practise", "Practice karo", "अभ्यास करें"],
  copy: ["Copy code", "Code copy karo", "कोड कॉपी करें"],
  copied: ["Copied", "Copy ho gaya", "कॉपी हुआ"],
  notFoundTitle: ["No lesson at this address", "Is pate par koi lesson nahi", "इस पते पर कोई पाठ नहीं"],
  notFoundBody: ["It may have been moved or taken down. The sheet has every lesson in order.", "Shayad hata ya badal diya gaya. Sheet me har lesson kram se hai.", "शायद हटा या बदल दिया गया। शीट में हर पाठ क्रम से है।"],
  toSheet: ["Open the sheet", "Sheet kholo", "शीट खोलें"],
  toCourses: ["See the courses", "Courses dekho", "कोर्स देखें"],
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
const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);

/** Only an http(s) address opens: anything else (a script, a data address) is not a link. */
export const safeVideo = (url: string | null): string | null => {
  if (url === null) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
};

/** Where a neighbour opens: a lesson with its track (and the course it is read in), a problem in its workspace (with the course). */
const itemPath = (item: Pick<TrackItem, "kind" | "slug">, track: string, course: string | null): string => {
  const inCourse = course === null ? "" : `course=${encodeURIComponent(course)}`;
  return item.kind === "lesson"
    ? `lessons/${encodeURIComponent(item.slug)}?track=${encodeURIComponent(track)}${inCourse === "" ? "" : `&${inCourse}`}`
    : `problems/${encodeURIComponent(item.slug)}${inCourse === "" ? "" : `?${inCourse}`}`;
};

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

/** The problems that use a lesson's idea: those after it in its module, up to the next lesson (its chapter's). */
export function ideaProblems(items: readonly TrackItem[], slug: string): readonly TrackItem[] {
  const at = items.findIndex((x) => x.kind === "lesson" && x.slug === slug);
  const out: TrackItem[] = [];
  if (at < 0) return out;
  for (const item of items.slice(at + 1)) {
    if (item.kind === "lesson") break;
    out.push(item);
  }
  return out;
}

/** The longest lead the rail's "Interview angle" shows; a longer one is cut at a word. */
const LEAD_MAX = 280;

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
 * does not come (offline, a deploy since the page loaded), plain for good: Learn has no error boundary, and a lazy
 * import that fails would take the whole page down.
 */
const CodeRun = lazy<ComponentType<CodeRunProps>>(() =>
  import("./CodeRun.tsx").then(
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
      <h1 className="ln-page-h1">{t(LESSON_SCREEN.title)}</h1>
      {children}
    </div>
  );
}

export function LessonReader({ slug }: { readonly slug: string }) {
  const { t, launch = false } = useLearn();
  const lesson = useLesson(slug);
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
  if (lesson.isError) {
    if (lesson.error instanceof ApiError && lesson.error.status === 404) {
      return (
        <Frame>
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
        </Frame>
      );
    }
    return (
      <Frame>
        <Failed error={lesson.error} onRetry={() => void lesson.refetch()} retrying={lesson.isFetching} />
      </Frame>
    );
  }
  return <Reader lesson={lesson.data} refetch={lesson.refetch} />;
}

/** The track this lesson is read in: the sheet's from the address, else (in launch mode) the launch course, else the plan's, else the site's only one. */
function useTrackOf(): string | null {
  const { launch = false } = useLearn();
  const { signedIn } = useLearnData();
  const [fromAddress] = useState(trackFromAddress);
  const plan = usePlan();
  const tracks = useTracks();
  if (fromAddress !== null) return fromAddress;
  if (launch) return LAUNCH_TRACK;
  const planned = signedIn ? (plan.data?.track.slug ?? null) : null;
  if (planned !== null) return planned;
  return tracks.data?.length === 1 ? tracks.data[0]!.slug : null;
}

/** How far down the paper the reader is, as a bar over it (the mock's `.read-prog`). Drawn straight to the bar, not through React. */
function ReadProgress({ of }: { readonly of: RefObject<HTMLElement | null> }) {
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const page = of.current;
      if (page === null || bar.current === null) return;
      const box = page.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const read = span <= 0 ? (box.bottom <= window.innerHeight ? 1 : 0) : Math.min(1, Math.max(0, -box.top / span));
      bar.current.style.transform = `scaleX(${read})`;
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

function Reader({ lesson, refetch }: { readonly lesson: Lesson; readonly refetch: () => unknown }) {
  const { t, site, openSahayak, setHere, launch = false } = useLearn();
  const { signedIn } = useLearnData();
  // Ctrl+J and the shell's Sahayak button ask about this lesson too (K2-6); a lesson behind Plus is not read to Sahayak.
  useEffect(() => {
    if (lesson.locked) return undefined;
    setHere({ kind: "lesson", slug: lesson.slug, title: lesson.title });
    return () => setHere(null);
  }, [lesson.slug, lesson.title, lesson.locked, setHere]);
  const online = useOnline();
  const paper = useRef<HTMLElement>(null);
  const trackSlug = useTrackOf();
  const track = useTrack(trackSlug);
  // Read in a course: its language only, and its own contents and neighbours.
  const [courseId] = useState(courseFromAddress);
  const course = courseById(courseId) ?? null;
  const inCourse = course?.id ?? null;
  const body = useMemo(() => forLanguage(lesson.body, course?.lang ?? null), [lesson.body, course]);
  const lead = useMemo(() => (lesson.locked ? null : interviewLead(body)), [body, lesson.locked]);
  const held = track.data === undefined ? undefined : course === null ? track.data : courseTrack(track.data, course);
  const place = held === undefined ? null : placeOf(held, lesson.slug);
  const problems = place === null ? [] : ideaProblems(place.items, lesson.slug);
  const practise = problems.find((p) => p.status !== "done" && !p.locked) ?? problems[0];
  const video = safeVideo(lesson.videoUrl);
  // The content's language, on the content only: the menus and buttons around it are Learn's own words.
  const lang = langOf(lesson.textLanguage);
  // Where signing in comes back to: this lesson, in the sheet and the course it is read in.
  const sheet = trackFromAddress();
  const kept = [sheet === null ? null : `track=${sheet}`, inCourse === null ? null : `course=${inCourse}`].filter((x) => x !== null);
  const next = `lessons/${lesson.slug}${kept.length === 0 ? "" : `?${kept.join("&")}`}`;
  // The way back: to the course it is read in; in launch mode, else, to the Courses page; else to its sheet.
  const back =
    course !== null ? { to: `course/${course.id}`, label: t(course.title) }
    : track.data === undefined ? null
    : launch ? { to: LAUNCH_HOME, label: t(screenById(LAUNCH_HOME)!.title) }
    : { to: `sheet/${encodeURIComponent(track.data.slug)}`, label: track.data.title };
  // What the lesson's markers name (P25a, P25b): its dry runs, read from this lesson, and its pictures; the player's code
  // line in the course's language when it is read in one.
  const sources = useMemo(() => sourcesOf({ kind: "lesson", slug: lesson.slug }, lesson, { codeLang: course?.lang ?? null, refetch: () => void refetch() }), [lesson, course, refetch]);
  const toInterview = () => {
    const box = paper.current?.querySelector<HTMLElement>(".ll-body .md-interview");
    if (box === null || box === undefined) return;
    box.tabIndex = -1;
    box.scrollIntoView?.({ block: "start", behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true ? "auto" : "smooth" });
    box.focus({ preventScroll: true });
  };
  const page = (
    <div className="ll-page">
      <div className="ll-main">
        {online ? null : <Offline />}
        <div className="ll-top">
          {back === null ? null : (
            <ScreenLink to={back.to} className="ln-btn ln-btn-ghost ln-btn-sm">
              <ArrowLeft aria-hidden="true" />
              {back.label}
            </ScreenLink>
          )}
          {place === null ? null : <span className="ln-faint">{fill(t(LL.where), { m: place.module + 1, i: place.index + 1, n: place.of })}</span>}
          <span className="ln-grow" />
          {lesson.locked ? null : <SaveButton lesson={lesson} />}
        </div>
        <ReadProgress of={paper} />
        <article className="ll-paper" aria-labelledby="ll-title" ref={paper}>
          <header className="ll-head">
            <p className="ln-eyebrow ll-eye">{fill(t(LL.minutes), { n: lesson.estMinutes })}</p>
            {lesson.locked ? null : <TextLangSwitch className="ll-tl" languages={lesson.textLanguages} served={lesson.textLanguage} />}
            <h1 className="ll-title" id="ll-title" data-content lang={lang}>
              {lesson.title}
            </h1>
          </header>
          {video === null || lesson.locked ? null : (
            <div className="ll-acts">
              <a className="ln-btn ln-btn-sm" href={video} target="_blank" rel="noopener noreferrer">
                <Play aria-hidden="true" />
                {t(LL.video)}
                <span className="ln-sr"> ({t(LL.videoNote)})</span>
              </a>
            </div>
          )}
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
            <div className="ln-md ll-body" data-content lang={lang}>
              <LessonText slug={lesson.slug} body={body} next={next} />
            </div>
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
            {place === null || track.data === undefined ? null : (
              <>
                {place.prev === null ? null : (
                  <ScreenLink to={itemPath(place.prev, track.data.slug, inCourse)} className="ln-btn ln-btn-ghost">
                    <ArrowLeft aria-hidden="true" />
                    {t(LL.prev)}
                    {/* The title in the name only: the foot keeps to one line beside "Next: <title>"; the rail lists it. */}
                    <span className="ln-sr" data-content>{`: ${place.prev.title}`}</span>
                  </ScreenLink>
                )}
                {place.next === null ? null : (
                  <ScreenLink to={itemPath(place.next, track.data.slug, inCourse)} className="ln-btn ln-btn-pri">
                    {fill(t(LL.next), { title: place.next.title })}
                    <ArrowRight aria-hidden="true" />
                  </ScreenLink>
                )}
              </>
            )}
          </div>
        </article>
        {signedIn && !lesson.locked ? <LessonNote slug={lesson.slug} offline={!online} /> : null}
      </div>
      <div className="ll-rail">
        {place === null || track.data === undefined ? null : (
          <nav className="ln-card ll-toc" aria-label={t(LL.inModule)}>
            <p className="ln-eyebrow">{fill(t(LL.module), { m: place.module + 1 })}</p>
            <b className="ll-toc-title" data-content>
              {place.title}
            </b>
            <ol>
              {place.items.map((item, i) => {
                const here = item.kind === "lesson" && item.slug === lesson.slug;
                const status = item.status === "done" ? LL.stDone : item.locked ? LL.stLocked : item.status === "attempted" ? LL.stTried : null;
                return (
                  <li key={`${item.kind}-${item.slug}`} className={here ? "ll-here" : item.status === "done" ? "ll-done" : undefined}>
                    <ScreenLink to={itemPath(item, track.data!.slug, inCourse)} current={here}>
                      <span className="ll-toc-n" aria-hidden="true">
                        {item.status === "done" ? <Check /> : i + 1}
                      </span>
                      <span data-content>{item.title}</span>
                      {status === null ? null : <span className="ln-sr"> ({t(status)})</span>}
                      {here ? <span className="ln-sr"> ({t(LL.here)})</span> : null}
                    </ScreenLink>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        {lead === null ? null : (
          <section className="ln-card ll-card" aria-labelledby="ll-angle">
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
          <div className="ln-card ll-card ll-idea">
            <Target aria-hidden="true" />
            <span className="ln-grow">{problems.length === 1 ? t(LL.ideaOne) : fill(t(LL.idea), { n: problems.length })}</span>
            <ScreenLink to={itemPath(practise, track.data.slug, inCourse)} className="ln-btn ln-btn-sm">
              {t(LL.practise)}
              <span className="ln-sr" data-content>
                {`: ${practise.title}`}
              </span>
            </ScreenLink>
          </div>
        )}
      </div>
    </div>
  );
  return <RichSourcesProvider value={sources}>{page}</RichSourcesProvider>;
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
        <h2 className="ln-eyebrow" id={`${id}-h`}>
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
    <section className="ln-card ll-note" aria-labelledby={`${id}-h`}>
      <div className="ll-note-h">
        <h2 className="ln-h3 ln-grow" id={`${id}-h`}>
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
