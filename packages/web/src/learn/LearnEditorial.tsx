import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Empty } from "@parikshaa/brand/kit";
import { inline } from "@parikshaa/brand/markdown";
import { splitMarkers } from "@parikshaa/core/markers";
import { ApiError } from "../api.ts";
import type { Difficulty, Problem, TrackItem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { forLanguage, type CodeLang } from "./code-language.ts";
import { Failed, Loading, Offline, SoonTag, useProblem, useTrack, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, CodeXml, icon, Lightbulb, ListChecks, Lock, Sparkles } from "./icons.tsx";
import { courseFromAddress, langOfCourse, LAUNCH_TRACK } from "./launch.ts";
import { editorialPath, type Tri } from "./screens.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf, servedIn, useTextLang } from "./text-lang.ts";
import { A, fill } from "./text.ts";
import { draftLanguage, RichSourcesProvider, RichText, sourcesOf, useRichSources } from "./visuals.tsx";
import "./learn-editorial.css";

/**
 * A problem's editorial on a page of its own (tracker row 142v, lane 2F, G2; STAGING-FINISH §4 2F, decision 22;
 * the mock's `EditorialBody` and `EditorialRail`, docs/learn/mock-v3/app/src/screens/editorial.tsx), at
 * `problems/<problem>/editorial`, on the problem the practice site's API already serves (`GET /problems/<problem>`,
 * the same read and cache as the workspace): the editorial's text is there only when the API opens it (solved, three
 * wrong submissions, never while a contest with it runs), so the lock is the API's, as in the workspace.
 *
 * - The editorial's `##` headings are its numbered steps (EDITORIAL-STYLE §1: Problem, Understand The Problem, Coming
 *   Up With The Solution, Writing The Solution, Testing / Reflection; in Hinglish their Hinglish names), each with a
 *   button that folds it away and opens it again; `###` headings are the parts of a step.
 * - "On this page" lists the steps, and the parts of the step being read; it follows the reading as the page scrolls.
 *   Beside the article on a wide page; on a narrow one a bar that stays under the top bar and opens the list.
 * - "Brute force / Better / Optimal" (or "Direct approach") parts get a row of links at the top of their step that go
 *   straight to each (EDITORIAL-STYLE §2.11).
 * - The rail: the problems of the same module of the launch track ("Practise the pattern"), the editorial's
 *   `> [!SUMMARY]` cheat sheet ("Remember"), and the lesson of that module.
 * - The reading-language switch in the eyebrow; the content carries its own `lang` (`en`, or `en-IN` for Hinglish)
 *   and `data-content`, never the page's chrome.
 * - Opened in a course in one language (`?course=`), the code is that language's only (`forLanguage`), as in the
 *   workspace.
 * - Sahayak: "Ask about this editorial" opens its pane, which says "Coming soon in paid plan" while AI is.
 *
 * Not drawn (no data behind them yet): the mock's "Reviewed by an expert" badge, "Did this help?" and the margin pen
 * notes (F-21).
 * - Dry runs and pictures (P25a, P25b, lane 3C): the editorial's markers are drawn by `RichText` (visuals.tsx), the
 *   player's code line in the course's language, else the language of the learner's draft of the problem.
 *
 * `EditorialBrief` is the editorial's short form for the workspace's Editorial tab: its steps, the solution's code
 * and the way to this page.
 */

export const LE = {
  eyebrow: ["Editorial", "Editorial", "हल"],
  back: ["Back to the problem", "Problem par wapas", "प्रश्न पर वापस"],
  minRead: ["{n} min read", "{n} min padhai", "{n} मिनट"],
  toc: ["On this page", "Is page par", "इस पेज पर"],
  tocNow: ["On this page: {step}", "Is page par: {step}", "इस पेज पर: {step}"],
  approaches: ["Approaches", "Tareeke", "तरीके"],
  hideStep: ["Hide step {n}", "Kadam {n} chhupao", "कदम {n} छिपाएँ"],
  showStep: ["Show step {n}", "Kadam {n} dikhao", "कदम {n} दिखाएँ"],
  hidden: ["Step {n} is folded away.", "Kadam {n} band hai.", "कदम {n} बंद है।"],
  practise: ["Practise the pattern", "Pattern ki practice", "पैटर्न का अभ्यास"],
  remember: ["Remember", "Yaad rakho", "याद रखें"],
  lesson: ["Lesson:", "Lesson:", "पाठ:"],
  read: ["Read", "Padho", "पढ़ें"],
  more: ["Read more around this problem", "Is problem ke aas-paas aur padho", "इस प्रश्न के आसपास और पढ़ें"],
  ask: ["Ask about this editorial", "Is editorial par poochho", "इस हल पर पूछें"],
  copy: ["Copy", "Copy", "कॉपी"],
  copied: ["Copied", "Copy ho gaya", "कॉपी हो गया"],
  locked: [
    "The editorial opens once you solve this problem, or after 3 wrong submissions.",
    "Editorial solve karne par khulta hai, ya 3 galat submit ke baad.",
    "हल प्रश्न हल करने पर खुलता है, या 3 ग़लत सबमिशन के बाद।",
  ],
  contest: ["The editorial is closed while the contest runs.", "Contest chalte waqt editorial band hai.", "प्रतियोगिता के दौरान हल बंद है।"],
  none: ["This problem has no editorial yet.", "Is problem ka editorial abhi nahi.", "इस प्रश्न का हल अभी नहीं।"],
  notFound: ["This problem is not here", "Ye problem yahan nahi hai", "यह प्रश्न यहाँ नहीं है"],
  notFoundBody: ["It may have been moved, or the link has a typo.", "Shayad hata diya gaya, ya link me galti hai.", "शायद हटा दिया गया, या लिंक में ग़लती है।"],
  toCourses: ["Go to the courses", "Courses par jao", "कोर्स पर जाएँ"],
  readEditorial: ["Read the editorial", "Editorial padho", "हल पढ़ें"],
  steps: ["Its steps", "Iske kadam", "इसके कदम"],
  solution: ["The solution's code", "Hal ka code", "हल का कोड"],
  watch: ["Watch it run", "Chalte hue dekho", "चलते हुए देखें"],
} as const satisfies Record<string, Tri>;

/* ---------------- the editorial's shape ---------------- */

/** A part of a step: its lead (no title) or a `###` part, with its anchor. */
export interface EditorialPart {
  readonly id: string;
  readonly title: string | null;
  readonly body: string;
}

/** A numbered step: one `##` heading of the editorial, with its parts. */
export interface EditorialStep {
  readonly id: string;
  readonly n: number;
  readonly title: string;
  readonly parts: readonly EditorialPart[];
}

export interface EditorialDoc {
  /** What comes before the first `##` (often nothing). */
  readonly lead: string;
  readonly steps: readonly EditorialStep[];
}

const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/;
const HEADING = /^ {0,3}(#{2,3})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/;

/** A line of Markdown: prose, or a fenced code block's opening fence, inside, or closing fence. */
type Line = { readonly line: string; readonly kind: "text" | "open" | "in" | "close" };

/** Each line of the Markdown, and where it sits in fenced code (where `#` is code, not a heading). */
function scan(markdown: string): Line[] {
  let fence: RegExp | null = null;
  return markdown
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line): Line => {
      if (fence !== null) {
        if (!fence.test(line)) return { line, kind: "in" };
        fence = null;
        return { line, kind: "close" };
      }
      const open = FENCE_OPEN.exec(line);
      if (open === null) return { line, kind: "text" };
      fence = new RegExp(`^ {0,3}${open[1]![0] === "`" ? "`" : "~"}{${open[1]!.length},}[ \\t]*$`);
      return { line, kind: "open" };
    });
}

/**
 * The editorial as steps (`##`) and their parts (`###`), each with an anchor (`e-<step>`, `e-<step>-<part>`) that is
 * the same in either reading language, so a switch keeps the place. Headings inside fenced code are code.
 */
export function editorialDoc(markdown: string): EditorialDoc {
  const lead: string[] = [];
  const steps: { id: string; n: number; title: string; parts: { id: string; title: string | null; lines: string[] }[] }[] = [];
  for (const { line, kind } of scan(markdown)) {
    const heading = kind === "text" ? HEADING.exec(line) : null;
    const step = steps[steps.length - 1];
    if (heading !== null && heading[1] === "##") {
      const n = steps.length + 1;
      steps.push({ id: `e-${n}`, n, title: heading[2]!.trim(), parts: [{ id: `e-${n}-0`, title: null, lines: [] }] });
    } else if (heading !== null && step !== undefined) {
      step.parts.push({ id: `${step.id}-${step.parts.length}`, title: heading[2]!.trim(), lines: [] });
    } else if (step === undefined) {
      lead.push(line);
    } else {
      step.parts[step.parts.length - 1]!.lines.push(line);
    }
  }
  return {
    lead: lead.join("\n").trim(),
    steps: steps.map(({ id, n, title, parts }) => ({ id, n, title, parts: parts.map((p) => ({ id: p.id, title: p.title, body: p.lines.join("\n").trim() })) })),
  };
}

/** Minutes to read it, at about 200 words a minute, its prose only (code is read differently, and slower). */
export function readMinutes(markdown: string): number {
  const words = scan(markdown)
    .filter((l) => l.kind === "text")
    .reduce((n, l) => n + (l.line.match(/[\p{L}\p{N}]+/gu)?.length ?? 0), 0);
  return Math.max(1, Math.round(words / 200));
}

const APPROACH = /^(brute|better|optimal|direct approach|seedha tareeka|approach)\b/i;

/** The approaches to jump between (EDITORIAL-STYLE §2.11): `###` parts of one step, or `##` steps; two or more. */
export function approachesOf(doc: EditorialDoc): { readonly step: string | null; readonly links: readonly { readonly id: string; readonly title: string }[] } | null {
  for (const step of doc.steps) {
    const links = step.parts.flatMap((p) => (p.title !== null && APPROACH.test(p.title) ? [{ id: p.id, title: p.title }] : []));
    if (links.length >= 2) return { step: step.id, links };
  }
  const links = doc.steps.flatMap((s) => (APPROACH.test(s.title) ? [{ id: s.id, title: s.title }] : []));
  return links.length >= 2 ? { step: null, links } : null;
}

/** The fenced blocks of some Markdown, as runs of blocks with only blank lines between them (one run is one set of tabs). */
function codeRuns(markdown: string): string[][] {
  const runs: string[][] = [];
  let block: string[] = [];
  let inside = false;
  // The last thing seen was a closed block, with nothing but blank lines after it: a block now joins its run.
  let joins = false;
  for (const { line, kind } of scan(markdown)) {
    if (kind === "text") {
      if (line.trim() !== "") joins = false;
      continue;
    }
    if (kind === "open") {
      if (!joins) runs.push([]);
      block = [];
      inside = true;
    }
    block.push(line);
    if (kind === "close") {
      runs[runs.length - 1]!.push(block.join("\n"));
      joins = true;
      inside = false;
    }
  }
  // A block left open runs to the end, as the renderer draws it.
  if (inside) runs[runs.length - 1]!.push(block.join("\n"));
  return runs.filter((run) => run.length > 0);
}

/** A block's fence language, lower case ("" for none). */
const fenceLang = (block: string): string => (/^ {0,3}(?:`{3,}|~{3,})[ \t]*([^\s`]*)/.exec(block)?.[1] ?? "").toLowerCase();
/** The languages the judge runs, by every name a fence gives them (code-language.ts; content-publish.ts writes the first five). */
const JUDGED: Readonly<Record<string, string>> = { c: "c", cpp: "cpp", "c++": "cpp", cc: "cpp", cxx: "cpp", java: "java", python: "python", py: "python", javascript: "javascript", js: "javascript" };

/**
 * A run's tabs, as the brand renderer draws them (markdown.tsx `codeSets`): its largest window of blocks in different
 * languages, the first of equals. A snippet just before or after the references (the author's Java, then
 * `[[code-tabs]]`) is a block of its own, not one of the tabs. Where the window has code the judge runs, a block of
 * anything else in it (a `text` table right after the references) is not the solution's code.
 */
function tabsOf(run: readonly string[]): readonly string[] {
  let from = 0;
  let to = 1;
  const last = new Map<string, number>();
  for (let lo = 0, hi = 0; hi < run.length; hi++) {
    const lang = fenceLang(run[hi]!);
    const seen = last.get(lang);
    if (seen !== undefined && seen >= lo) lo = seen + 1;
    last.set(lang, hi);
    if (hi + 1 - lo > to - from) [from, to] = [lo, hi + 1];
  }
  const tabs = run.slice(from, to);
  const judged = tabs.filter((b) => JUDGED[fenceLang(b)] !== undefined);
  return judged.length > 0 ? judged : tabs;
}

/**
 * The solution's code: the tabs in "Writing The Solution" ("Code likho"), the step the final code sits in; an editorial
 * written another way, in its last step that has any. Null if none. Read it on the editorial as published, before a
 * course keeps one language (`forLanguage`): with the other languages gone, the references would be one block like
 * any other.
 */
export function solutionCode(doc: EditorialDoc): string | null {
  const body = (s: EditorialStep) => s.parts.map((p) => p.body).join("\n\n");
  const writing = doc.steps.find((s) => /^(writing the solution|code likho)\b/i.test(s.title));
  const withCode = [...doc.steps].reverse().find((s) => codeRuns(body(s)).length > 0);
  const step = writing !== undefined && codeRuns(body(writing)).length > 0 ? writing : withCode;
  if (step === undefined) return null;
  // The tabs in the most languages the judge runs (the references), then the most blocks; the last of equals (the final
  // code, not a sketch before it). A `text` table, which no judge runs, loses to any code.
  const score = (tabs: readonly string[]) => [new Set(tabs.flatMap((b) => JUDGED[fenceLang(b)] ?? [])).size, tabs.length] as const;
  const tabs = codeRuns(body(step))
    .map(tabsOf)
    .reduce((best, next) => {
      const [a, b] = [score(next), score(best)];
      return a[0] > b[0] || (a[0] === b[0] && a[1] >= b[1]) ? next : best;
    });
  return tabs.join("\n\n");
}

/** The text of the editorial's first `> [!SUMMARY]` callout (its cheat sheet), as Markdown; null without one. */
export function summaryOf(markdown: string): string | null {
  const lines = scan(markdown);
  const start = lines.findIndex((l) => l.kind === "text" && /^ {0,3}>[ \t]*\[!SUMMARY\][ \t]*$/i.test(l.line));
  if (start < 0) return null;
  const body: string[] = [];
  for (const { line } of lines.slice(start + 1)) {
    const quoted = /^ {0,3}>[ \t]?(.*)$/.exec(line);
    if (quoted === null) break;
    body.push(quoted[1]!);
  }
  const text = body.join("\n").trim();
  return text === "" ? null : text;
}

/* ---------------- the page ---------------- */

const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);

const LEVEL: Readonly<Record<Difficulty, Tri>> = { easy: A.easy, medium: A.medium, hard: A.hard };

/** The course a page is read in (`?course=`), and its one code language where it has one; read once. */
function useCourse(): { readonly course: string | null; readonly lang: CodeLang | null; readonly query: string } {
  return useState(() => {
    const course = courseFromAddress();
    return { course, lang: langOfCourse(course), query: course === null ? "" : `?course=${encodeURIComponent(course)}` };
  })[0];
}

/** Scroll to a heading of the page, open, and give it the focus (a keyboard reader goes on from there). */
function goTo(id: string) {
  const target = document.getElementById(id);
  if (target === null) return;
  const still = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView?.({ block: "start", behavior: still ? "auto" : "smooth" });
  target.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${id}`);
}

export function EditorialPage({ slug }: { readonly slug: string }) {
  const { t } = useLearn();
  const problem = useProblem(slug);
  if (problem.data !== undefined) return <Loaded problem={problem.data} refetch={problem.refetch} />;
  if (waitingForNetwork(problem)) return <Offline waiting />;
  if (problem.isPending) return <Loading shape="doc" />;
  if (problem.error instanceof ApiError && problem.error.status === 404) {
    return (
      <div className="le">
        <h1 className="ln-page-h1">{t(LE.eyebrow)}</h1>
        <Empty
          icon={<BookOpen />}
          title={t(LE.notFound)}
          body={t(LE.notFoundBody)}
          action={
            <ScreenLink to="courses" className="ln-btn ln-btn-pri">
              {t(LE.toCourses)}
            </ScreenLink>
          }
        />
      </div>
    );
  }
  return <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} />;
}

function Loaded({ problem, refetch }: { readonly problem: Problem; readonly refetch: () => unknown }) {
  const { t, site, openSahayak, setHere } = useLearn();
  const { lang, query } = useCourse();
  // The player's code line: the course's language, else the one the learner writes this problem in.
  const sources = useMemo(
    () => sourcesOf({ kind: "problem", slug: problem.slug }, problem, { codeLang: lang ?? draftLanguage(site, problem.slug), refetch: () => void refetch() }),
    [problem, lang, site, refetch],
  );
  const la = langOf(problem.textLanguage);
  // Text only while the API opens it (a server that left the field out has none either).
  const text = useMemo(() => (typeof problem.editorial === "string" ? forLanguage(problem.editorial, lang) : null), [problem.editorial, lang]);
  const doc = useMemo(() => (text === null ? null : editorialDoc(text)), [text]);
  const minutes = useMemo(() => (text === null ? null : readMinutes(text)), [text]);
  const approaches = useMemo(() => (doc === null ? null : approachesOf(doc)), [doc]);
  const summary = useMemo(() => (text === null ? null : summaryOf(text)), [text]);
  const about = useMemo(() => ({ kind: "problem" as const, slug: problem.slug, title: problem.title }), [problem.slug, problem.title]);
  useEffect(() => {
    setHere(about);
    return () => setHere(null);
  }, [about, setHere]);
  // Steps folded away by the learner; a link to one of their headings opens it again.
  const [folded, setFolded] = useState<ReadonlySet<number>>(() => new Set());
  const fold = useCallback((n: number) => setFolded((was) => (was.has(n) ? new Set([...was].filter((x) => x !== n)) : new Set([...was, n]))), []);
  const open = useCallback(
    (id: string) => {
      const n = Number(/^e-(\d+)/.exec(id)?.[1] ?? Number.NaN);
      if (folded.has(n)) {
        setFolded((was) => new Set([...was].filter((x) => x !== n)));
        // After the step is drawn open.
        window.setTimeout(() => goTo(id), 0);
      } else goTo(id);
    },
    [folded],
  );
  // Arrived with a step's anchor (the workspace's list of steps): go there once the article is drawn.
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current || doc === null) return;
    arrived.current = true;
    const id = window.location.hash.slice(1);
    if (/^e-\d+(-\d+)?$/.test(id)) window.setTimeout(() => goTo(id), 0);
  }, [doc]);

  const head = (
    <header className="le-head">
      <div className="le-eyebrow">
        <p className="ln-eyebrow">
          {t(LE.eyebrow)}
          {problem.tags[0] === undefined ? null : (
            <>
              {" · "}
              <span data-content>{problem.tags[0]}</span>
            </>
          )}
        </p>
        <TextLangSwitch languages={problem.textLanguages} served={problem.textLanguage} />
      </div>
      <div className="le-titlerow">
        <div className="le-titles">
          <h1 className="le-title" data-content lang={la}>
            {problem.title}
          </h1>
          <div className="le-meta">
            <span className={`ln-badge le-lvl le-lvl-${problem.difficulty}`}>{t(LEVEL[problem.difficulty])}</span>
            {minutes === null ? null : <span className="ln-badge">{fill(t(LE.minRead), { n: minutes })}</span>}
          </div>
        </div>
        <ScreenLink to={`problems/${problem.slug}${query}`} className="ln-btn le-back">
          <CodeXml aria-hidden="true" />
          {t(LE.back)}
        </ScreenLink>
      </div>
    </header>
  );

  if (doc === null) {
    return (
      <div className="le">
        {head}
        {problem.editorialLocked ? (
          <div className="ln-card le-locked">
            <Lock aria-hidden="true" />
            <p>{t(problem.contest !== null ? LE.contest : LE.locked)}</p>
          </div>
        ) : (
          <Empty icon={<BookOpen />} title={t(LE.none)} headingLevel={2} />
        )}
      </div>
    );
  }

  const jumps =
    approaches === null ? null : (
      <nav className="le-jumps" aria-label={t(LE.approaches)}>
        {approaches.links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(event) => {
              event.preventDefault();
              open(link.id);
            }}
          >
            <span data-content lang={la}>
              {inline(link.title, link.id)}
            </span>
          </a>
        ))}
      </nav>
    );
  const page = (
    <div className="le">
      {head}
      <div className="le-grid">
        <Toc doc={doc} la={la} onGo={open} narrow />
        <article className="le-paper" aria-label={t(LE.eyebrow)}>
          {doc.lead === "" ? null : <Body source={doc.lead} la={la} />}
          {approaches?.step === null ? jumps : null}
          {doc.steps.map((step) => (
            <Step key={step.id} step={step} la={la} folded={folded.has(step.n)} onFold={fold} jumps={approaches?.step === step.id ? jumps : null} />
          ))}
          <footer className="le-foot">
            <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={() => openSahayak(about)}>
              <Sparkles aria-hidden="true" />
              <span className="ln-soon-pair">
                {t(LE.ask)}
                <SoonTag />
              </span>
            </button>
          </footer>
        </article>
        <aside className="le-rail" aria-label={t(LE.more)}>
          <Toc doc={doc} la={la} onGo={open} />
          <Around problem={problem} query={query} />
          {summary === null ? null : (
            <section className="ln-card le-card">
              <h2 className="le-card-h">
                <Lightbulb aria-hidden="true" />
                {t(LE.remember)}
              </h2>
              <Body source={summary} la={la} small />
            </section>
          )}
        </aside>
      </div>
    </div>
  );
  return <RichSourcesProvider value={sources}>{page}</RichSourcesProvider>;
}

/** Some of the editorial's Markdown: drawn again only when it changes (the page re-draws as the reading moves on). */
const Body = memo(function Body({ source, la, small = false }: { readonly source: string; readonly la: string; readonly small?: boolean }) {
  const { t } = useLearn();
  return (
    <div className={`ln-md le-md${small ? " le-md-sm" : ""}`} data-content lang={la}>
      <RichText source={source} headingBase={1} codeLines copy={{ label: t(LE.copy), done: t(LE.copied) }} />
    </div>
  );
});

const Step = memo(function Step({
  step,
  la,
  folded,
  onFold,
  jumps,
}: {
  readonly step: EditorialStep;
  readonly la: string;
  readonly folded: boolean;
  readonly onFold: (n: number) => void;
  readonly jumps: ReactNode;
}) {
  const { t } = useLearn();
  const body = `${step.id}-body`;
  return (
    <section className="le-step" aria-labelledby={step.id}>
      <div className="le-step-head">
        <h2 id={step.id} className="le-h2" tabIndex={-1} data-toc={step.id}>
          <span className="le-n">{step.n}</span>{" "}
          <span data-content lang={la}>
            {inline(step.title, step.id)}
          </span>
        </h2>
        <button
          type="button"
          className="ln-icon-btn ln-sm le-fold"
          aria-expanded={!folded}
          aria-controls={body}
          aria-label={fill(t(folded ? LE.showStep : LE.hideStep), { n: step.n })}
          title={fill(t(folded ? LE.showStep : LE.hideStep), { n: step.n })}
          onClick={() => onFold(step.n)}
        >
          <ChevronDown aria-hidden="true" />
        </button>
      </div>
      <div id={body} className="le-step-body" hidden={folded}>
        {jumps}
        {step.parts.map((part) =>
          part.title === null ? (
            part.body === "" ? null : <Body key={part.id} source={part.body} la={la} />
          ) : (
            <div key={part.id} className="le-part">
              <h3 id={part.id} className="le-h3" tabIndex={-1} data-toc={part.id} data-content lang={la}>
                {inline(part.title, part.id)}
              </h3>
              {part.body === "" ? null : <Body source={part.body} la={la} />}
            </div>
          ),
        )}
      </div>
      {folded ? <p className="ln-faint le-folded">{fill(t(LE.hidden), { n: step.n })}</p> : null}
    </section>
  );
});

/**
 * The heading being read: the last one whose top has passed under the top bar. A jump leaves a heading at its own
 * `scroll-margin-top` (deeper on a narrow page, under the "On this page" bar), so a heading there counts as reached.
 */
function useReading(ids: readonly string[]): string | null {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    let waiting = false;
    const look = () => {
      waiting = false;
      const bar = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top-h")) || 56) + 40;
      let found: string | null = null;
      for (const id of ids) {
        const at = document.getElementById(id);
        if (at === null || at.getClientRects().length === 0) continue;
        const top = Math.max(bar, (parseFloat(getComputedStyle(at).scrollMarginTop) || 0) + 8);
        if (at.getBoundingClientRect().top <= top) found = id;
        else break;
      }
      setNow(found);
    };
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      frame = window.requestAnimationFrame(look);
    };
    look();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (waiting) window.cancelAnimationFrame(frame);
    };
  }, [ids]);
  return now;
}

/**
 * "On this page": the steps, and the parts of the one being read, the one being read marked (`aria-current`). In the
 * rail on a wide page; `narrow`, a bar under the top bar that names the step being read and opens the list.
 */
function Toc({ doc, la, onGo, narrow = false }: { readonly doc: EditorialDoc; readonly la: string; readonly onGo: (id: string) => void; readonly narrow?: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const ids = useMemo(() => doc.steps.flatMap((s) => [s.id, ...s.parts.flatMap((p) => (p.title === null ? [] : [p.id]))]), [doc]);
  const now = useReading(ids);
  const [shown, setShown] = useState(false);
  const step = doc.steps.find((s) => now !== null && (now === s.id || now.startsWith(`${s.id}-`))) ?? doc.steps[0];
  if (step === undefined) return null;
  const follow = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    // The bar holds its open list in the page's flow (sticky): closed and drawn first, or the jump lands short by its height.
    flushSync(() => setShown(false));
    onGo(to);
  };
  const list = (
    <ol className="le-toc-list">
      {doc.steps.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={s === step ? "le-on" : undefined} aria-current={now === s.id || (now === null && s === step) ? "location" : undefined} onClick={follow(s.id)}>
            <span className="le-num" aria-hidden="true">
              {s.n}
            </span>{" "}
            <span data-content lang={la}>
              {inline(s.title, `${id}-${s.id}`)}
            </span>
          </a>
          {s !== step || s.parts.every((p) => p.title === null) ? null : (
            <ol className="le-toc-sub">
              {s.parts.flatMap((p) =>
                p.title === null
                  ? []
                  : [
                      <li key={p.id}>
                        <a href={`#${p.id}`} aria-current={now === p.id ? "location" : undefined} onClick={follow(p.id)}>
                          <span data-content lang={la}>
                            {inline(p.title, `${id}-${p.id}`)}
                          </span>
                        </a>
                      </li>,
                    ],
              )}
            </ol>
          )}
        </li>
      ))}
    </ol>
  );
  if (!narrow) {
    return (
      <nav className="ln-card le-card le-toc le-toc-wide" aria-label={t(LE.toc)}>
        <p className="ln-eyebrow" aria-hidden="true">
          {t(LE.toc)}
        </p>
        {list}
      </nav>
    );
  }
  return (
    <nav className={`le-toc-bar${shown ? " le-open" : ""}`} aria-label={t(LE.toc)}>
      <button type="button" className="le-toc-btn" aria-expanded={shown} aria-controls={`${id}-list`} onClick={() => setShown((was) => !was)}>
        <ListChecks aria-hidden="true" />
        <span className="ln-grow le-toc-now">
          <span className="ln-faint">{t(LE.toc)}</span>{" "}
          <span data-content lang={la}>
            {step.n}. {inline(step.title, `${id}-now`)}
          </span>
        </span>
        <ChevronDown aria-hidden="true" className="le-toc-chev" />
      </button>
      <div id={`${id}-list`} className="le-toc-pop" hidden={!shown}>
        {list}
      </div>
    </nav>
  );
}

/** Where a module's items open: a lesson in the reader with its track, a problem in its workspace; each in the course read in. */
const lessonPath = (slug: string, query: string) => `lessons/${encodeURIComponent(slug)}?track=${LAUNCH_TRACK}${query === "" ? "" : `&${query.slice(1)}`}`;

/**
 * The rail's way on, from the launch track (`GET /tracks/dsa-cp`, which the course pages read too): the problems of
 * the module this one is in, the ones not yet done first, and that module's lesson (the last one before this problem,
 * else its first). Nothing when the problem is not in the track, or the track does not load.
 */
function Around({ problem, query }: { readonly problem: Problem; readonly query: string }) {
  const { t } = useLearn();
  const { textLang } = useTextLang();
  const track = useTrack(LAUNCH_TRACK);
  const module = track.data?.modules.find((m) => m.items.some((i) => i.kind === "problem" && i.slug === problem.slug));
  if (module === undefined) return null;
  const at = module.items.findIndex((i) => i.kind === "problem" && i.slug === problem.slug);
  const problems = [...module.items.slice(at + 1), ...module.items.slice(0, at)].filter((i) => i.kind === "problem" && !i.locked);
  const practise = [...problems.filter((i) => i.status !== "done"), ...problems.filter((i) => i.status === "done")].slice(0, 3);
  const lessons = module.items.filter((i) => i.kind === "lesson");
  const lesson: TrackItem | undefined = module.items.slice(0, at).filter((i) => i.kind === "lesson").pop() ?? lessons[0];
  const la = (item: TrackItem) => langOf(servedIn(textLang, item.textLanguages));
  return (
    <>
      {practise.length === 0 ? null : (
        <section className="ln-card le-card">
          <h2 className="le-card-h">{t(LE.practise)}</h2>
          <ul className="le-practise">
            {practise.map((item) => (
              <li key={item.slug}>
                <ScreenLink to={`problems/${encodeURIComponent(item.slug)}${query}`} className="le-practise-a">
                  <ListChecks aria-hidden="true" />
                  <span className="ln-grow" data-content lang={la(item)}>
                    {item.title}
                  </span>
                  {item.difficulty === null ? null : <span className={`le-lvl-word le-lvl-${item.difficulty}`}>{t(LEVEL[item.difficulty])}</span>}
                </ScreenLink>
              </li>
            ))}
          </ul>
        </section>
      )}
      {lesson === undefined ? null : (
        <section className="ln-card le-card le-lesson">
          <BookOpen aria-hidden="true" />
          <h2 className="ln-grow le-lesson-h">
            {t(LE.lesson)}{" "}
            <span data-content lang={la(lesson)}>
              {lesson.title}
            </span>
          </h2>
          <ScreenLink to={lessonPath(lesson.slug, query)} className="ln-btn ln-btn-sm" label={`${t(LE.read)}: ${lesson.title}`}>
            {t(LE.read)}
          </ScreenLink>
        </section>
      )}
    </>
  );
}

/* ---------------- the workspace's short form ---------------- */

/** The dry runs an editorial's text names, in order, each once (markers in code are code). */
export function dryRunsOf(markdown: string): readonly string[] {
  return [...new Set(splitMarkers(markdown).flatMap((part) => (part.kind === "visual" ? [part.id] : [])))];
}

/**
 * The editorial in the workspace's Editorial tab (decision 22: the page is the editorial's home): the way to the
 * page, its steps (each a link to its place on the page), its dry runs ("Watch it run", P25a: beside the learner's
 * own code, its line in the Code pane's language) and the solution's code to set beside one's own. An editorial with
 * no steps is short: it shows whole.
 */
export function EditorialBrief({ problem, editorial }: { readonly problem: Problem; readonly editorial: string }) {
  const { t } = useLearn();
  const sources = useRichSources();
  const runs = useMemo(() => dryRunsOf(editorial).filter((id) => sources?.visuals.some((v) => v.key === id) === true), [editorial, sources]);
  const { query, lang } = useCourse();
  const la = langOf(problem.textLanguage);
  const doc = useMemo(() => editorialDoc(editorial), [editorial]);
  // The references found on the editorial as published (`problem.editorial`), then the course's language kept.
  const code = useMemo(() => {
    const found = solutionCode(editorialDoc(problem.editorial ?? editorial));
    return found === null ? null : forLanguage(found, lang);
  }, [problem.editorial, editorial, lang]);
  const path = editorialPath(problem.slug, query);
  const minutes = readMinutes(editorial);
  return (
    <div className="le-brief">
      <div className="le-brief-top">
        <ScreenLink to={path} className="ln-btn ln-btn-pri ln-btn-sm">
          <BookOpen aria-hidden="true" />
          {t(LE.readEditorial)}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
        <span className="ln-faint">{fill(t(LE.minRead), { n: minutes })}</span>
      </div>
      {doc.steps.length === 0 ? (
        <Body source={editorial} la={la} />
      ) : (
        <>
          {doc.lead === "" ? null : <Body source={doc.lead} la={la} />}
          <nav aria-label={t(LE.steps)}>
            <ol className="le-brief-steps">
              {doc.steps.map((s) => (
                <li key={s.id}>
                  <ScreenLink to={`${path}#${s.id}`}>
                    <span className="le-num" aria-hidden="true">
                      {s.n}
                    </span>{" "}
                    <span data-content lang={la}>
                      {inline(s.title, s.id)}
                    </span>
                  </ScreenLink>
                </li>
              ))}
            </ol>
          </nav>
          {runs.length === 0 ? null : (
            <section className="le-brief-dry" aria-label={t(LE.watch)}>
              <h3 className="le-brief-h">{t(LE.watch)}</h3>
              {runs.map((id) => (
                <Body key={id} source={`[[visual:${id}]]`} la={la} />
              ))}
            </section>
          )}
          {code === null ? null : (
            <section className="le-brief-code" aria-label={t(LE.solution)}>
              <h3 className="le-brief-h">{t(LE.solution)}</h3>
              <Body source={code} la={la} />
            </section>
          )}
        </>
      )}
    </div>
  );
}
