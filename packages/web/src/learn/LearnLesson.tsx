import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Table2 } from "lucide-react";
import { lazy as lazyChunk, tried } from "../lazy-chunk.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { ApiError } from "../api.ts";
import type { Lesson, QuizResult } from "../practice/client.ts";
import { useAddress } from "./address.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { lineOf, lookOf } from "./catalog-look.ts";
import { trackOf, useCatalogIndex, useCourseDef, type CourseDef } from "./catalog.ts";
import { courseGroups, folderOf, sheetGroups } from "./course-folders.ts";
import { courseOf, followedCard, inLanguageQuiz, rememberedCourse, type CodeLang } from "./courses.ts";
import { Failed, Loading, Offline, SoonTag, useChapter, useLearnConfig, useLearnData, useLearnQuery, useLesson, useOnline, usePlan, useSheet, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { ReadBox } from "./folder-read.tsx";
import { allRows, folderTone, spotOf, toRead } from "./folders.ts";
import { ArrowRight, Bookmark, BookOpen, icon, Lock, Sparkles } from "./icons.tsx";
import { deviceStore } from "./flag.ts";
import { courseFromAddress, LAUNCH_HOME } from "./launch.ts";
import { PageHead } from "./page-head.tsx";
import { LessonEndSlot, WorkToolsSlot, WorkTopSlot } from "./lane-slots.tsx";
import { LessonFrame, usePractise, type ReadIn } from "./lesson-frame.tsx";
import { saveLessonHere, savedLessons } from "./saved-lessons.ts";
import { LESSON_SCREEN, screenById, type Tri } from "./screens.ts";
import { D, fill } from "./text.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import { TextLangSwitch, useReadingGate } from "./TextLang.tsx";
import { Reactions } from "./reactions.tsx";
import { fromTrack, sheetItemPath } from "./sheet-model.ts";
import { sequenceFromAddress, sheetStepPath, useSequence, type SequenceStep } from "./sequence.ts";
import { useOwnCodeLang } from "./own-code-lang.tsx";
import { scan } from "./toc.tsx";
import { VideoEmbed } from "./video-embed.tsx";
import { OptionText, QuestionFigures, questionSources, RichSourcesProvider, RichText, sourcesOf, useRichSources, type CodeAction } from "./visuals.tsx";
// A type only: the component stays in CodeRun's own chunk (lazy, LessonText).
import type { CodeRunProps } from "./CodeRun.tsx";
import { runToCome } from "./code-run-button.tsx";
import "./learn-lesson.css";

/**
 * The lesson reader (tracker rows 140 + 142v, K2-4 + STAGING-FINISH 2E), as the approved mock has it (docs/learn/mock-v7,
 * reader.js): under the head of what it is read in, with that one's folders in the side bar (lesson-frame.tsx), a box with
 * the lesson a part at a time. At the old site's address `lessons/<lesson>`, on what the practice site's API already does:
 *
 * - `GET /lessons/<lesson>`: the lesson's Markdown in the reading language (`?textLang`, data.tsx), drawn by the brand's
 *   renderer (elements, never HTML; its callouts, `[!STEPS]` cards, tables, code tabs). Each `##` section is a part
 *   (`partsOf`): the part on show is in the address (`?part=`), named in a menu, with how far through it is in a bar;
 * - its video on the first part (video-embed.tsx: inside Learn only from learn-config `video.hosts`, else a link out);
 * - the reading-language switch (TextLang.tsx), and the content's `lang` on the content only;
 * - `POST /lessons/<lesson>/done`: marks it done, with the coins it pays, at the last part's foot;
 * - its quiz as the mock's "Quick check" on the last part: one question at a time (`1 / 3`), radio cards, each checked on
 *   its own (`POST /lessons/<lesson>/quiz` with that one question); a wrong one is due for revision today;
 * - under the box: like and dislike (reactions.tsx), Sahayak, "Report a mistake" (an email to learn-config
 *   `supportEmail`, hidden without one), the learner's note (`GET`/`PUT /notes/lesson/<lesson>`, Markdown) and the lanes';
 * - a bookmark, kept on this device (saved-lessons.ts: the API's lists hold problems only);
 * - what it is read in (`useReadIn`): the sheet of its Focus mode (`?seq=`), its course (`?course=`), else its track
 *   (`?track=`, the plan's, or the site's only one). In a course, only that course's language: the other language's code
 *   and sections are left out (`forLanguage`).
 *
 * Open to anyone: signed out the lesson reads in full where it is free, and the quiz, the note and "done" ask to sign
 * in. "Ask Sahayak" is "Coming soon in paid plan" (1C). learn-config `reading.hinglish` off: English only, no switch.
 */

export const LL = {
  eyebrow: ["Lesson"],
  minutes: ["{n} min read"],
  part: ["Part"],
  partOf: ["Part {k} of {n}"],
  nextPart: ["Next part"],
  prevPart: ["Back"],
  practiseN: ["Practise {n} problems"],
  practiseOne: ["Practise 1 problem"],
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
  report: ["Report a mistake"],
  reportNote: ["opens your email"],
  reportSubject: ["Mistake in a lesson: {slug}"],
  reportBody: ["Lesson: {title}\nAddress: {url}\n\nWhat is wrong:\n"],
  bookmark: ["Bookmark this lesson"],
  bookmarked: ["Bookmarked on this device."],
  unbookmarked: ["Bookmark removed."],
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
/** The sheet this lesson was opened from (`?track=`), if the address says. */
const trackFromAddress = (): string | null => {
  const raw = new URLSearchParams(window.location.search).get("track");
  return raw !== null && /^[a-z0-9][a-z0-9-]{0,120}$/.test(raw) ? raw : null;
};

/** One part of a lesson: a `##` section with its heading, the first with what stands before it. */
export interface LessonPart {
  readonly title: string;
  readonly body: string;
}

/**
 * A lesson's parts, read one at a time (docs/learn/mock-v7, reader.js): a part begins at each `##` heading of the text (not
 * one inside code or a callout). A lesson with none is one part.
 */
export function partsOf(body: string): readonly LessonPart[] {
  const lines = scan(body);
  const starts = lines.flatMap((l, i) => (l.kind === "text" && /^## +\S/.test(l.line) ? [i] : []));
  if (starts.length === 0) return [{ title: "", body }];
  return starts.map((start, i) => ({
    title: lines[start]!.line.replace(/^## +/, "").replace(/ +#+ *$/, "").replace(/[*_`]/g, "").trim(),
    body: lines
      .slice(i === 0 ? 0 : start, starts[i + 1] ?? lines.length)
      .map((l) => l.line)
      .join("\n"),
  }));
}

/**
 * Lane 3D's "Run" beside the lesson's code (CodeRun.tsx: a side tab with the editor, an input box and what the program
 * printed), in a chunk of its own, fetched with the lesson; till it comes, the same text with each Run in its place, not
 * to be pressed yet, so the page does not move under a hand when it comes. Where the chunk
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
    <Suspense fallback={text(runToCome)}>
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
      <PageHead title={t(LESSON_SCREEN.title)} tone="green" />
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
        if (!saveLessonHere(lesson, !on)) return;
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

/** The folders do not name a level; the sheet's own page does. */
const NAMES = { easy: "", medium: "", hard: "" };

/** What the lesson is read in: the sheet of its Focus mode (`?seq=`), its course, the course this device follows on the same track, else the track. */
function useReadIn(course: CourseDef | null, courseId: string | null, trackSlug: string | null): ReadIn | null {
  const { t, site, launch = false } = useLearn();
  const seq = sequenceFromAddress();
  const sheet = useSheet(seq);
  const track = useTrack(trackSlug);
  const catalogIndex = useCatalogIndex();
  // Opened outside a course (no `?course=`): its folders, and their done-of-total, are those of the course this device
  // follows when it is of this track, so they match that course's page; else the whole track.
  const followedSlug = courseId !== null ? null : (followedCard(catalogIndex.index?.courses ?? [], rememberedCourse(deviceStore(), site))?.slug ?? null);
  const followed = useCourseDef(followedSlug) ?? null;
  return useMemo((): ReadIn | null => {
    if (seq !== null && sheet.data !== undefined) {
      const s = sheet.data;
      return { name: s.title, lang: langOf(s.textLanguage), line: lineOf(s.subtitle), picture: lookOf(s).picture, home: `sheet/${encodeURIComponent(s.slug)}`, groups: sheetGroups(s.sections, (item) => sheetStepPath(item, s.slug, s.track), () => null, langOf(s.textLanguage)) };
    }
    if (track.data === undefined) return null;
    const own = course ?? (followed !== null && followed.track === track.data.slug ? followed : null);
    // No course at all: the track as its sheet has it, so the folder is the same one there.
    if (own === null) {
      const groups = sheetGroups(fromTrack(track.data, NAMES).sections, (item) => sheetItemPath(item, track.data.slug), () => null, langOf(track.data.textLanguage));
      return { name: track.data.title, lang: langOf(track.data.textLanguage), picture: lookOf({ slug: track.data.slug, group: "sheet", codeLang: null }).picture, home: `sheet/${encodeURIComponent(track.data.slug)}`, groups };
    }
    const groups = courseGroups(courseOf(track.data, own), course, track.data.slug, langOf(track.data.textLanguage));
    return { name: t(own.title), lang: own.textLanguage, line: lineOf(t(own.sub)), picture: lookOf({ slug: own.id, group: own.kind, codeLang: own.lang }).picture, home: `course/${own.id}`, up: { name: t(screenById(LAUNCH_HOME)!.title), to: LAUNCH_HOME }, groups };
  }, [seq, sheet.data, track.data, course, followed, t, launch]);
}

function Reader({ lesson, refetch }: { readonly lesson: Lesson; readonly refetch: () => unknown }) {
  const { t, site, openSahayak, setHere } = useLearn();
  const { signedIn } = useLearnData();
  const { config } = useLearnConfig();
  // Ctrl+J and the shell's Sahayak button ask about this lesson too (K2-6); a lesson behind Plus is not read to Sahayak.
  useEffect(() => {
    if (lesson.locked) return undefined;
    setHere({ kind: "lesson", slug: lesson.slug, title: lesson.title });
    return () => setHere(null);
  }, [lesson.slug, lesson.title, lesson.locked, setHere]);
  const online = useOnline();
  const box = useRef<HTMLDivElement>(null);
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
  const parts = useMemo(() => partsOf(own.text), [own.text]);
  const [query, setQuery] = useAddress();
  const k = Math.min(Math.max(1, Math.trunc(Number(query.get("part") ?? 1)) || 1), parts.length) - 1;
  const part = parts[k]!;
  const last = k === parts.length - 1;
  const toPart = (n: number) => {
    setQuery({ part: n === 0 ? null : String(n + 1) }, true);
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight / 2) box.current?.scrollIntoView?.({ block: "start" });
    // The part has the focus, as a page would: a keyboard and a screen reader go on from its top.
    box.current?.focus({ preventScroll: true });
  };
  const of = useReadIn(course, courseId, trackSlug);
  const at = of === null ? null : folderOf(of.groups, { kind: "lesson", slug: lesson.slug });
  const spot = of === null ? null : spotOf(of.groups, at);
  const practise = usePractise(of, at);
  const problems = spot?.folder?.rows.filter((r) => r.kind === "problem").length ?? 0;
  // The content's language, on the content only: the menus and buttons around it are Learn's own words.
  const lang = langOf(lesson.textLanguage);
  // Where signing in comes back to: this lesson, in the sheet and the course it is read in.
  const sheet = trackFromAddress();
  // Opened from a sheet's Focus mode (`?seq=<sheet>`, sequence.ts; TP1 L2b): before and next follow that sheet, and the way back is to it.
  const seq = sequenceFromAddress();
  const kept = [sheet === null ? null : `track=${sheet}`, inCourse === null ? null : `course=${inCourse}`, seq === null ? null : `seq=${seq}`].filter((x) => x !== null);
  const next = `lessons/${lesson.slug}${kept.length === 0 ? "" : `?${kept.join("&")}`}`;
  // What the lesson's markers name (P25a, P25b): its dry runs, read from this lesson, and its pictures; the player's code
  // line in the language the lesson is read in.
  const sources = useMemo(() => sourcesOf({ kind: "lesson", slug: lesson.slug }, lesson, { codeLang: own.lang, refetch: () => void refetch() }), [lesson, own.lang, refetch]);
  const report = config.supportEmail === null || lesson.locked ? null : reportHref(config.supportEmail, lesson, window.location.href, t);
  // Before and next, in Read: the lessons beside this one. Its problems are Practise's, never the next thing to read; a sheet's Focus mode goes through all of it.
  const beside = useMemo(() => {
    const ahead = (step: SequenceStep | null) => (step === null || (seq === null && step.item.kind !== "lesson") ? null : { title: step.item.title, path: step.path });
    const rows = of === null || seq !== null ? [] : allRows(toRead(of.groups));
    const here = rows.findIndex((r) => r.slug === lesson.slug);
    if (here < 0) return { prev: ahead(sequence.prev), next: ahead(sequence.next) };
    const row = (n: number) => (rows[n] === undefined ? null : { title: rows[n].title, path: rows[n].to });
    return { prev: row(here - 1), next: row(here + 1) };
  }, [of, seq, sequence, lesson.slug]);
  const side = (
    <div className="ll-side">
      <span className="ll-eye">{fill(t(LL.minutes), { n: lesson.estMinutes })}</span>
      {lesson.locked ? null : <TextLangSwitch compact languages={lesson.textLanguages} served={lesson.textLanguage} />}
      {lesson.locked ? null : <SaveButton lesson={lesson} />}
      {lesson.locked || parts.length < 2 ? null : (
        <label className="pk-choose ll-part">
          <span className="ln-sr">{t(LL.part)}</span>
          <select value={k} onChange={(event) => toPart(Number(event.target.value))} data-content lang={lang}>
            {parts.map((p, i) => (
              <option key={`${i}-${p.title}`} value={i}>
                {`${i + 1}. ${p.title}`}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
  const before =
    beside.prev === null ? null : (
      <ScreenLink to={beside.prev.path} className="ln-btn">
        <ArrowLeft aria-hidden="true" />
        {t(LL.prev)}
        {/* The title in the name only: the foot keeps to one line beside "Next: <title>"; the folders list it. */}
        <span className="ln-sr" data-content>{`: ${beside.prev.title}`}</span>
      </ScreenLink>
    );
  const foot = (
    <>
      {k === 0 || lesson.locked ? (
        before
      ) : (
        <button type="button" className="ln-btn" onClick={() => toPart(k - 1)}>
          <ArrowLeft aria-hidden="true" />
          {t(LL.prevPart)}
        </button>
      )}
      {lesson.locked || parts.length < 2 ? null : <span className="ll-num-of">{fill(t(LL.partOf), { k: k + 1, n: parts.length })}</span>}
      <span className="ln-grow" />
      {last || lesson.locked ? (
        <>
          {signedIn && !lesson.locked ? <DoneButton lesson={lesson} offline={!online} /> : null}
          {problems === 0 ? null : (
            <button type="button" className={`ln-btn${beside.next === null ? " ln-btn-pri" : ""}`} onClick={practise}>
              <Table2 aria-hidden="true" />
              {problems === 1 ? t(LL.practiseOne) : fill(t(LL.practiseN), { n: problems })}
            </button>
          )}
          {beside.next === null ? null : (
            <ScreenLink to={beside.next.path} className="ln-btn ln-btn-pri ll-next">
              <span>{fill(t(LL.next), { title: beside.next.title })}</span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
        </>
      ) : (
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => toPart(k + 1)}>
          {t(LL.nextPart)}
          <ArrowRight aria-hidden="true" />
        </button>
      )}
    </>
  );
  return (
    <RichSourcesProvider value={sources}>
      <LessonFrame of={of} waiting={looking || track.isLoading} at={at} current={{ kind: "lesson", slug: lesson.slug }}>
        {online ? null : <Offline />}
        <WorkTopSlot kind="lesson" slug={lesson.slug} />
        <div className="ll" ref={box} tabIndex={-1}>
          <ReadBox tone={folderTone(spot?.groupAt ?? 0)} from={spot?.group.name ?? t(LL.eyebrow)} fromLang={spot?.group.lang} title={lesson.title} lang={lang} heading="h1" id="ll-title" side={side} {...(lesson.locked || parts.length < 2 ? {} : { percent: (100 * (k + 1)) / parts.length })} foot={foot}>
            {lesson.locked || k > 0 ? null : <VideoEmbed url={lesson.videoUrl} title={lesson.title} hosts={config.video.hosts} className="ll-video" />}
            {lesson.locked ? (
              <section className="ll-locked" aria-labelledby="ll-locked">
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
                  <LessonText key={k} slug={lesson.slug} body={part.body} next={next} />
                </div>
              </>
            )}
            {lesson.locked || !last ? null : !signedIn ? (
              <p className="ln-notice ln-notice-info ll-signin">
                <span className="ln-grow">{t(LL.signIn)}</span>
                <ScreenLink to={`signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-sm ln-btn-pri">
                  {t(D.signIn)}
                </ScreenLink>
              </p>
            ) : lesson.quiz.length === 0 ? null : (
              <QuickCheck lesson={lesson} lang={course?.lang ?? null} offline={!online} />
            )}
          </ReadBox>
        </div>
        {lesson.locked ? null : (
          <div className="ll-tools">
            <Reactions kind="lesson" slug={lesson.slug} view={lesson.reactions} next={next} />
            <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={() => openSahayak({ kind: "lesson", slug: lesson.slug, title: lesson.title })}>
              <Sparkles aria-hidden="true" />
              {t(LL.askSahayak)}
              <SoonTag />
            </button>
            <WorkToolsSlot
              kind="lesson"
              slug={lesson.slug}
              title={lesson.title}
              mail={
                report === null ? null : (
                  <a className="ln-btn ln-btn-sm ln-btn-ghost" href={report}>
                    <Flag aria-hidden="true" />
                    {t(LL.report)}
                    <span className="ln-sr">{` (${t(LL.reportNote)})`}</span>
                  </a>
                )
              }
            />
          </div>
        )}
        {signedIn && !lesson.locked ? <LessonNote slug={lesson.slug} offline={!online} /> : null}
        {lesson.locked ? null : <LessonEndSlot slug={lesson.slug} />}
      </LessonFrame>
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
    <section className="vk-box ll-note" id="ll-note" aria-labelledby={`${id}-h`}>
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
