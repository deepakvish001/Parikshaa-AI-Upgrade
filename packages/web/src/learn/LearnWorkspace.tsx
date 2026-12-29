import { Suspense, useEffect, useId, useMemo, useRef, useState, type ComponentProps, type ComponentType, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import type { EditorView } from "@codemirror/view";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, FocusBar, PaneHead, Panes, PHONE_QUERY, useMedia, usePanes, type KitLink, type PaneDef } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { FAMILY_SCREEN, familyOf, limitsFor, type CandidateCodeQuestion, type CandidateQuestion } from "@parikshaa/core/browser";
import { ApiError, type RunOutcome } from "../api.ts";
import { argumentsOf, LANGUAGE_NAMES, memory, readCodeAnswer, starterIn } from "../components/code-meta.ts";
import type { CodeEditor as TheEditor } from "../components/CodeEditor.tsx";
import { Broken } from "../Broken.tsx";
import { PlainCode } from "../components/PlainCode.tsx";
import type { Problem, Submission, TutorAnswer, Verdict } from "../practice/client.ts";
import { Tag, toneFor } from "./box.tsx";
import { answerText, ChoiceField, RightAnswer, statementBody } from "./choice.tsx";
import { ScreenLink, useLearn, type SahayakAbout } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, SoonTag, useAiSoon, useLearnConfig, useLearnData, useLearnQuery, useOnline, useProblem, useSubmissions, useTutor, waitingForNetwork } from "./data.tsx";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { BookOpen, CodeXml, Database, icon, Lightbulb, Lock, MessagesSquare, Sparkles, Table2, Users } from "./icons.tsx";
import { chosenCodeLang, type CodeLang } from "./code-language.ts";
import { codeLangOf } from "./catalog-id.ts";
import { courseFromAddress } from "./launch.ts";
import { problemReturnPath, sequenceFromAddress } from "./sequence.ts";
import { AcceptedSlot, useProblemTabs, WorkTopSlot, type ProblemTab } from "./lane-slots.tsx";
import { art } from "./page-head.tsx";
import { PROBLEM_SCREEN, screenById, type Tri } from "./screens.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf } from "./text-lang.ts";
import { useOwnCodeLang } from "./own-code-lang.tsx";
import { draftOf, submitKey, useTestWork, type TestWork } from "./test-work.ts";
import { AI, fill, T } from "./text.ts";
import { QuestionFigures, RichSourcesProvider, RichText, sourcesOf } from "./visuals.tsx";
import { CodeTabStrip, CopyButton, ED, EditorSettingsButton, FullscreenButton, indentOf, ReindentButton, RowDivider, TESTS_SHARE, TestsPanel, useCodeTabs, useEditorSettings, type CodeTabs } from "./editor-tools.tsx";
import "./learn-workspace.css";

/**
 * The problem workspace (tracker row 140, K2-5; the mock's `ProblemScreen`,
 * docs/learn/mock-v3/app/src/screens/problem.tsx), at the old site's address
 * `problems/<problem>`, on what the practice site's API already does:
 *
 * - `GET /problems/<problem>`: the statement (the brand's Markdown renderer,
 *   never HTML), input and output, constraints, worked examples, the
 *   languages and their starters, the learner's standing, and the editorial
 *   once the API opens it (solved, or three wrong submissions; never while a
 *   contest with it runs): in the Editorial tab its short form, whose "Read
 *   the editorial" opens its own page (LearnEditorial.tsx, lane 2F); in the
 *   reading language chosen with `EN | HG` in the statement's head (2D's
 *   switch; atop the statement on a phone);
 * - `POST …/run`: the code on the examples or on an input of the learner's
 *   own, recorded nowhere; `POST …/submit`: judged on every test by the
 *   judge, the verdict back at once, with the first failing test's input and
 *   output where the test is visible (a hidden one shows its verdict alone);
 * - `GET …/submissions`: the learner's own, newest first, each with its code;
 * - the hints (`GET`/`POST …/tutor`, `…/tutor/hint`): the ones opened, and
 *   the next with its cost; the author's first hint is free;
 * - the learner's note on it (`GET`/`PUT /notes/problem/<problem>`, Markdown);
 * - the draft code stays on this device under the old site's key, so either
 *   site opens the same draft.
 *
 * Code runs only through the API's judge: nothing the learner writes runs in
 * the browser. A choice or number problem gets the same panes with an answer
 * in place of the editor. The kit's panes (Problem | Code | Sahayak) resize
 * with the keyboard and turn into tabs on a phone; Sahayak's own panel comes
 * with K2-6 ("Fail kyun? Poochho" opens its pane already). Not shown (no
 * backend yet): the mock's smallest failing test and faster-than percentages.
 *
 * TP1 L4b: the problem's extras (problem-extras.tsx, a chunk of its own: the
 * chip row, predict the output, every authored hint, doubts, follow-ups, good
 * to know, similar problems, likes, "Report a mistake", previous and next in
 * the course, a stopwatch, the Solutions tab) and the code pane's tools
 * (editor-tools.tsx: code tabs, copy, re-indent, settings, full screen, the
 * Tests tab, "Guide me").
 *
 * In a stage test (P45; test-work.ts, LearnStageTests.tsx) the problem is read, run and submitted through the learner's
 * attempt, the test's clock stands above the panes, and what a test closes is not drawn: hints, similar problems,
 * notes, discussion, solutions, Sahayak, and until it is over the editorial. Its drafts are the attempt's own.
 *
 * An SQL problem (K2-7: a code problem in the language `sql`) opens in the
 * same panes: its tables (columns and types) and each example's rows, the
 * query in the same editor, and results as tables, the learner's beside the
 * expected; a query error is the database's own words. That part is
 * LearnSql.tsx, a chunk of its own; until it loads, the plain text shows.
 */

export const LW = {
  back: ["Back"],
  backToList: ["Back to list"],
  backToTest: ["Back to the {it}"],
  backToBattles: ["Back to Battles"],
  testOver: ["The {it} is over. Your code stays here to read; Run and Submit are closed."],
  testLate: ["The {it} has already ended, so this answer was not taken. What you submitted before counts."],
  submitWait: ["Submit in {time}"],
  submitShut: ["Submit opens again soon after a try that did not pass. Run is open."],
  testKept: ["The judge could not check this just now. Your answer came in in time and is kept: it is checked again on its own, and it counts."],
  problem: ["Problem"],
  code: ["Code"],
  answer: ["Answer"],
  panesTabs: ["Workspace panes"],
  show: ["Show {pane}"],
  resize: ["Resize {a} and {b}"],
  paneToggles: ["Panes"],
  tabStatement: ["Problem"],
  tabEditorial: ["Editorial"],
  tabSolutions: ["Solutions"],
  tabSubmissions: ["Submissions"],
  tabNote: ["My note"],
  noteNone: ["No note on this problem yet: the one line you would want before an interview."],
  noteWrite: ["Write a note"],
  noteEdit: ["Edit"],
  noteSave: ["Save"],
  noteCancel: ["Cancel"],
  noteText: ["Your note, in Markdown"],
  noteHint: ["Saved to Notes; revision shows it with this problem. An empty note is deleted."],
  noteSaved: ["Note saved."],
  noteSignIn: ["Sign in to keep a note on this problem"],
  easy: ["Easy"],
  medium: ["Medium"],
  hard: ["Hard"],
  solvedBy: ["Solved by {n}"],
  acceptance: ["{p}% of submissions accepted"],
  stSolved: ["Solved"],
  stTried: ["Tried, not solved"],
  inputFormat: ["Input"],
  outputFormat: ["Output"],
  constraints: ["Constraints"],
  example: ["Example {n}"],
  input: ["Input"],
  output: ["Output"],
  why: ["Why"],
  hints: ["Hints"],
  hintN: ["Hint {n}"],
  openHint: ["Open hint {n}"],
  free: ["free"],
  credits: ["{n} credits"],
  hintsNote: ["Each hint says a little more; the last is the worked solution. Opened hints stay here."],
  hintsDone: ["Every hint is open."],
  hintLater: ["The last hint, the worked solution, opens after {n} wrong submissions."],
  hintSignIn: ["Sign in to open hints"],
  noCredits: ["Not enough credits for this hint."],
  getCredits: ["Get credits on the current site"],
  tutorInSet: ["Hints are closed while your timed set runs. Hand it in first, or wait for its time to end."],
  tutorClosed: ["Hints are closed while a contest with this problem runs."],
  tutorOff: ["Hints are not available on this site."],
  editorialShut: ["The editorial is closed for now"],
  editorialLocked: ["The editorial opens once you solve this problem, or after {n} wrong submissions."],
  editorialTries: ["Wrong submissions so far: {done} of {n}."],
  editorialContest: ["The editorial is closed while the contest runs."],
  noEditorial: ["This problem has no editorial yet."],
  copy: ["Copy"],
  copied: ["Copied"],
  copyInput: ["Copy input {n}"],
  copyOutput: ["Copy output {n}"],
  noSubs: ["No submissions yet. Yours show here, newest first."],
  subsSignIn: ["Sign in to see your submissions"],
  subN: ["Submission {n}"],
  testsPassed: ["{passed}/{total} tests"],
  loadCode: ["Put this code in the editor"],
  loadConfirm: ["Replace the code in the editor with this submission's?"],
  loadAnswer: ["Put this answer back"],
  loadedAnswer: ["That answer is back in the answer box."],
  loaded: ["That submission's code is in the editor."],
  language: ["Language"],
  // P35u: the time limit of the language in the Code pane, per test.
  tl: ["TL {ms} ms"],
  tlName: ["Time limit per test in this language: {ms} ms"],
  reset: ["Back to the starter code"],
  resetConfirm: ["Replace your code with the starter code?"],
  editor: ["Your code"],
  saved: ["Draft saved on this device"],
  run: ["Run"],
  running: ["Running…"],
  submit: ["Submit"],
  judging: ["Judging…"],
  shortcuts: ["Ctrl+Enter runs, Ctrl+' submits"],
  signInToRun: ["Sign in to run and submit"],
  offline: ["Offline: your code stays on this device; Run and Submit wait for the network."],
  console: ["Tests and result"],
  testcase: ["Testcase"],
  result: ["Result"],
  caseN: ["Case {n}"],
  custom: ["Your input"],
  customStdin: ["Input, as your program reads it"],
  runNote: ["Run tries your code on the examples and records nothing. Submit judges it on every test."],
  nothingYet: ["Run or submit to see the result here."],
  passed: ["Accepted"],
  wrong_answer: ["Wrong answer"],
  time_limit: ["Time limit exceeded"],
  memory_limit: ["Memory limit exceeded"],
  runtime_error: ["Runtime error"],
  output_limit: ["Output limit exceeded"],
  checker_error: ["Could not be checked"],
  compile_error: ["Compile error"],
  ran: ["Ran"],
  verdictOther: ["Not accepted"],
  passedOf: ["{passed} of {total} tests pass"],
  examplesPass: ["{passed} of {total} examples pass"],
  testN: ["Test {n}"],
  hiddenTestN: ["Test {n} (hidden)"],
  failingTest: ["The first failing test: test {n}"],
  hiddenNote: ["This test is hidden: its input is not shown, so no answer can be fitted to it."],
  stoppedFailures: ["The judge stops at the first failing test: the tests after it were not run."],
  stoppedWall: ["Not run: every test before it passed, but the judge's time for one submission ran out first. A faster program passes."],
  yours: ["Yours"],
  expected: ["Expected"],
  printed: ["Printed"],
  stderr: ["Errors"],
  checker: ["The checker says"],
  noOutput: ["(nothing)"],
  timeUsed: ["{ms} ms"],
  askWhy: ["Why does it fail? Ask"],
  readEditorial: ["Read the editorial"],
  coins: ["+{n} coins"],
  firstSolve: ["Your first solve of this problem."],
  busy: ["The judge could not run this just now. Your code is safe here; try again in a minute."],
  queued: ["No network: the submission is kept on this device and goes when you are online."],
  yourAnswer: ["Your answer"],
  correct: ["Correct"],
  incorrect: ["Not correct"],
  notFoundTitle: ["No problem at this address"],
  notFoundBody: ["It may have been moved or taken down. The list has every problem."],
  // SQL (K2-7)
  query: ["Query"],
  queryEditor: ["Your query"],
  queryError: ["Query error"],
  tables: ["Tables"],
  tablesNote: ["Each test makes these tables afresh, with rows of its own; your query runs on SQLite."],
  rowsOut: ["Result"],
  customTables: ["Your tables"],
  customSql: ["Your tables, as the SQL that makes and fills them"],
  sqlRunNote: ["Run tries your query on the examples' tables and records nothing. Submit judges it on every test's tables, the hidden ones too."],
} as const satisfies Record<string, Tri>;

type Pane = "stmt" | "code" | "ai";
/** `?tab=discussion`: the address of a post (discussion.tsx) opens the problem's pane on that tab. */
const toDiscussion = () => new URLSearchParams(window.location.search).get("tab") === "discussion";
type Side = "statement" | "editorial" | "solutions" | ProblemTab["id"] | "submissions" | "note";

const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);
const Send = icon(
  "send",
  <>
    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
    <path d="m21.854 2.147-10.94 10.939" />
  </>,
);
const RotateCcw = icon(
  "rotate-ccw",
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </>,
);
const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const CircleX = icon(
  "circle-x",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>,
);
const X = icon(
  "x",
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>,
);
const History = icon(
  "history",
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </>,
);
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
const Check = icon("check", <path d="M20 6 9 17l-5-5" />);
const FileText = icon(
  "file-text",
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </>,
);

/**
 * The editor the practice site already uses (CodeMirror), in its own chunk,
 * loaded only when a code problem opens; a plain text box stands in until then, and stays where it never comes.
 */
const PlainEditor = (props: ComponentProps<typeof TheEditor>) => <PlainCode {...props} className="lw-plain" />;
const CodeEditor = lazy<ComponentType<ComponentProps<typeof TheEditor>>>(() => import("../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })), PlainEditor);
/** SQL's tables and results (K2-7), a chunk of its own: loaded when an SQL problem opens. */
const sqlChunk = () => import("./LearnSql.tsx");
const SqlSchema = lazy(() => sqlChunk().then((m) => ({ default: m.SqlSchema })));
const SqlSetup = lazy(() => sqlChunk().then((m) => ({ default: m.SqlSetup })));
const SqlRows = lazy(() => sqlChunk().then((m) => ({ default: m.SqlRows })));
const SqlCompare = lazy(() => sqlChunk().then((m) => ({ default: m.SqlCompare })));
/** Code Studio, for a web problem: loaded when one opens. */
const Studio = lazy(() => import("./studio/Studio.tsx"));
/** A web problem: a code problem in the language `web` (core web-project.ts, which only Studio's chunk loads). */
const isWeb = (question: CandidateQuestion): boolean => question.kind === "code" && question.language === "web";
/** A web submission as its files, one after another; the text as it is when it is not one. */
function webFilesText(answer: string): string {
  try {
    return Object.entries((JSON.parse(answer) as { files: Record<string, string> }).files)
      .map(([path, text]) => `/* ---- ${path} ---- */\n${text.trimEnd()}`)
      .join("\n\n");
  } catch {
    return answer;
  }
}
/** An SQL problem: a code problem in the language `sql`. */
export const isSql = (question: CandidateQuestion): boolean => question.kind === "code" && question.language === "sql";

/**
 * A problem's extras (TP1 L4b), a chunk of their own: the chip row, predict the output, every authored hint, the
 * statement's closing sections and foot, and the focus bar's middle (the course's order, a stopwatch).
 */
const extrasChunk = () => import("./problem-extras.tsx");
const ExtrasChips = lazy(() => extrasChunk().then((m) => ({ default: m.ExtrasChips })));
const Predict = lazy(() => extrasChunk().then((m) => ({ default: m.Predict })));
const AuthoredHints = lazy(() => extrasChunk().then((m) => ({ default: m.AuthoredHints })));
const ExtrasSections = lazy(() => extrasChunk().then((m) => ({ default: m.ExtrasSections })));
const StatementFoot = lazy(() => extrasChunk().then((m) => ({ default: m.StatementFoot })));
const ProblemOrder = lazy(() => extrasChunk().then((m) => ({ default: m.ProblemOrder })));
const ProblemCenter = lazy(() => extrasChunk().then((m) => ({ default: m.ProblemCenter })));
const Solutions = lazy(() => extrasChunk().then((m) => ({ default: m.Solutions })));
const EditorialExtras = lazy(() => extrasChunk().then((m) => ({ default: m.EditorialExtras })));

/** The interactive picture under an ML problem's statement: a chunk of its own, for the problems that have one. */
const ProblemScene = lazy(() => import("./problem-scene.tsx"));
/** Sahayak's panel (K2-6), the shell's own chunk: loaded when its pane first opens. */
const SahayakPanel = lazy(() => import("./LearnSahayak.tsx").then((m) => ({ default: m.SahayakPanel })));
/** The editorial's short form, from the editorial page's chunk (LearnEditorial.tsx): fetched when the tab opens. */
const EditorialBrief = lazy(() => import("./LearnEditorial.tsx").then((m) => ({ default: m.EditorialBrief })));

const draftKey = (site: string, slug: string) => `parikshaa.practice.${site}.draft.${slug}`;
/** The draft as the old site keeps it: `{language, source}` as JSON for code, the answer itself otherwise. */
export function loadDraft(site: string, slug: string): string {
  try {
    return localStorage.getItem(draftKey(site, slug)) ?? "";
  } catch {
    return "";
  }
}

/**
 * The code language of the course the problem was opened in (`?course=`,
 * launch.ts), read once: a problem with no draft opens in it where it offers
 * it, and its editorial shows that language's code only (`forLanguage`). The
 * picker still offers every language the problem has.
 */
const useCourseLang = (): CodeLang | null => useState(() => codeLangOf(courseFromAddress()))[0];


/** A verdict's name: the judge's statuses, and a word for any it may add later; on SQL a runtime error is the query's. */
export const verdictWord = (status: string, sql = false): Tri =>
  sql && status === "runtime_error" ? LW.queryError : Object.hasOwn(LW, status) && /^[a-z_]+$/.test(status) ? (LW[status as keyof typeof LW] as Tri) : LW.verdictOther;

// The statement's body and the answer field are choice.tsx's, shared with the aptitude set (K2-8).
export { statementBody };

/** What the API's refusal means here, in the learner's words; null for anything else. */
function refusal(error: unknown): Tri | null {
  if (!(error instanceof ApiError)) return null;
  if (error.code === "no_credits") return LW.noCredits;
  if (error.code === "tutor_closed") return LW.tutorClosed;
  if (error.code === "in_timed_set") return LW.tutorInSet;
  if (error.code === "unavailable" || error.status === 503) return LW.tutorOff;
  return null;
}

/* ---------------- the screen ---------------- */

export interface WorkspaceProps {
  readonly slug: string;
  /** The shell's ⋯ menu: language, theme, the current site, sign out. */
  readonly more: ReactNode;
  /** Where "back" goes: the screen the learner came from, else Abhyas. */
  readonly back: string;
  /** Sahayak's pane: the shell's state, so Ctrl+J, the button and "Fail kyun?" all open the same pane. */
  readonly ai: boolean;
  readonly setAi: (open: boolean) => void;
}

export function Workspace({ slug, more, back, ai, setAi }: WorkspaceProps) {
  const { t, href, go } = useLearn();
  const problem = useProblem(slug);
  // Opened from a sheet's Focus mode (`?seq=<sheet>`, sequence.ts; TP1 L2b): "Back to list", to that sheet.
  const [seq] = useState(sequenceFromAddress);
  const inTest = useTestWork();
  const to = seq === null || inTest ? back : `sheet/${seq}`;
  const backLink: KitLink = {
    href: href(to),
    label: inTest?.kind === "battle" ? t(LW.backToBattles) : inTest !== null ? fill(t(LW.backToTest), { it: inTest.kind }) : t(seq === null ? LW.back : LW.backToList),
    onNavigate: (event) => {
      event.preventDefault();
      go(to);
    },
  };
  const bar = (title: string, sub?: string, right?: ReactNode, center?: ReactNode, after?: ReactNode) => (
    <FocusBar back={backLink} title={title} {...(sub === undefined ? {} : { sub })} {...(after === undefined ? {} : { after })} {...(center === undefined ? {} : { center })} right={right} more={more} />
  );
  if (problem.data === undefined) {
    let body: ReactNode;
    if (waitingForNetwork(problem)) body = <Offline waiting />;
    else if (problem.isPending) body = <Loading shape="workspace" />;
    else if (problem.error instanceof ApiError && problem.error.status === 404) {
      body = (
        <Empty
          icon={<CodeXml />}
          title={t(LW.notFoundTitle)}
          body={t(LW.notFoundBody)}
          action={
            <ScreenLink to={FAMILY_SCREEN[familyOf(slug)]} className="ln-btn ln-btn-pri">
              {t(screenById(FAMILY_SCREEN[familyOf(slug)])!.title)}
            </ScreenLink>
          }
        />
      );
    } else body = <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} />;
    return (
      <div className="lw">
        {bar(t(PROBLEM_SCREEN.title))}
        <div className="lw-state">{body}</div>
      </div>
    );
  }
  if (isWeb(problem.data.question)) return <WebLoaded problem={problem.data} refetch={problem.refetch} bar={bar} />;
  return <Loaded problem={problem.data} refetch={problem.refetch} bar={bar} ai={ai} setAi={setAi} />;
}

/** A web problem: the statement's tabs as every problem has them, in Code Studio's dock (studio/Studio.tsx), a chunk of its own. */
function WebLoaded({ problem, refetch, bar }: { readonly problem: Problem; readonly refetch: () => unknown; readonly bar: (title: string, sub?: string, right?: ReactNode, center?: ReactNode, after?: ReactNode) => ReactNode }) {
  const test = useTestWork();
  const { config } = useLearnConfig();
  const noLevel = useDifficultyHidden();
  const { t } = useLearn();
  const [first] = useState<Side>(() => (toDiscussion() && test === null ? "discussion" : "statement"));
  const sides = useProblemSides(problem);
  const sources = useMemo(() => sourcesOf({ kind: "problem", slug: problem.slug, ...(test === null ? {} : { read: (client, key) => test.calls(client).visual(problem.slug, key) }) }, problem, { codeLang: null, refetch: () => void refetch() }), [problem, refetch, test]);
  const sub = [...(noLevel ? [] : [config.levelNames[problem.difficulty]]), ...problem.tags.slice(0, 2)].join(" · ");
  const head = (toggles?: ReactNode) =>
    bar(
      problem.title,
      sub,
      toggles,
      test === null ? (
        <Suspense fallback={null}>
          <ProblemCenter slug={problem.slug} />
        </Suspense>
      ) : undefined,
      test === null ? (
        <Suspense fallback={null}>
          <ProblemOrder slug={problem.slug} />
        </Suspense>
      ) : undefined,
    );
  return (
    <RichSourcesProvider value={sources}>
      <Suspense
        fallback={
          <div className="lw">
            {head()}
            <Loading shape="workspace" />
          </div>
        }
      >
        <Studio
          key={problem.slug}
          problem={problem}
          bar={head}
          first={first}
          sides={sides.map(({ id, label, icon, count }) => ({
            id,
            label: t(label),
            icon,
            count,
            body: (onLoad) => (
              <div className="lw-body">
                <SideBody problem={problem} side={id} langSwitch onLoad={(value) => onLoad(readCodeAnswer(value, problem.question as CandidateCodeQuestion, null).source)} />
              </div>
            ),
          }))}
        />
      </Suspense>
    </RichSourcesProvider>
  );
}

function Loaded({
  problem,
  refetch,
  bar,
  ai,
  setAi,
}: {
  readonly problem: Problem;
  readonly refetch: () => unknown;
  readonly bar: (title: string, sub?: string, right?: ReactNode, center?: ReactNode, after?: ReactNode) => ReactNode;
  readonly ai: boolean;
  readonly setAi: (open: boolean) => void;
}) {
  const { t, site } = useLearn();
  const test = useTestWork();
  const panes = usePanes<"stmt" | "code">({ stmt: true, code: true });
  const [phoneTab, setPhoneTab] = useState<Pane>(() => (toDiscussion() || problem.question.kind !== "code" ? "stmt" : "code"));
  const [side, setSide] = useState<Side>(() => (toDiscussion() && test === null ? "discussion" : "statement"));
  // The draft on this device: code tabs, each its own (editor-tools.tsx); one tab is the draft as it always was.
  const tabs = useCodeTabs(site, draftOf(test, problem.slug));
  const value = tabs.value;
  const change = tabs.change;
  const course = useCourseLang();
  const preferred = test?.lang ?? course ?? chosenCodeLang();
  // "Fail kyun? Poochho": Sahayak opens on the learner's last verdict, until its pane closes.
  const [why, setWhy] = useState(false);
  const open = { ...panes.open, ai };
  const closeAi = () => {
    setAi(false);
    setWhy(false);
  };
  const toggle = (id: Pane) => (id === "ai" ? (ai ? closeAi() : setAi(true)) : panes.toggle(id));
  const openAi = () => {
    setWhy(true);
    setAi(true);
    setPhoneTab("ai");
  };
  // "Guide me": Sahayak on the problem as it stands, not on a verdict.
  const guide = () => {
    setWhy(false);
    setAi(true);
    setPhoneTab("ai");
  };
  // On a phone the panes are tabs, and Sahayak's pane shows only while it is open: its tab opens it, opening it any
  // other way (Ctrl+J, the shell) shows its tab, and closing it goes back to the code rather than an empty pane.
  const choosePhoneTab = (id: Pane) => {
    setPhoneTab(id);
    if (id === "ai") setAi(true);
  };
  useEffect(() => {
    setPhoneTab((tab) => (ai ? "ai" : tab === "ai" ? "code" : tab));
  }, [ai]);
  // A hint reads the code as it stands, when there is some.
  const draftCode = () => {
    if (problem.question.kind !== "code") return undefined;
    const draft = readCodeAnswer(value, problem.question as CandidateCodeQuestion, preferred);
    return draft.source.trim() === "" ? undefined : draft;
  };
  const code = problem.question.kind === "code";
  const sql = isSql(problem.question);
  // The statement's pictures and the editorial's dry runs (visuals.tsx); the player's code line follows the Code pane.
  const codeLang = code ? readCodeAnswer(value, problem.question as CandidateCodeQuestion, preferred).language : null;
  const sources = useMemo(
    () => sourcesOf({ kind: "problem", slug: problem.slug, ...(test === null ? {} : { read: (client, key) => test.calls(client).visual(problem.slug, key) }) }, problem, { codeLang, refetch: () => void refetch() }),
    [problem, codeLang, refetch, test],
  );
  const labels: Record<Pane, string> = { stmt: t(LW.problem), code: t(sql ? LW.query : code ? LW.code : LW.answer), ai: t(T.sahayak) };
  // While AI is coming in the paid plan Sahayak's pane is named "Sahayak Soon", and its phone tab and toggle draw the
  // "Soon" tag after the name, as every way in does; a divider keeps the short names.
  const aiPane = useAiSoon() === true ? `${labels.ai} ${t(AI.soon)}` : labels.ai;
  const aiTab = (
    <span className="ln-soon-pair">
      {labels.ai}
      <SoonTag />
    </span>
  );
  const icons: Record<Pane, ReactNode> = { stmt: <FileText />, code: sql ? <Database /> : <CodeXml />, ai: <Sparkles /> };
  const { config } = useLearnConfig();
  const noLevel = useDifficultyHidden();
  const sub = [...(noLevel ? [] : [config.levelNames[problem.difficulty]]), ...problem.tags.slice(0, 2)].join(" · ");
  const toggles = (
    <div className="lw-toggles" role="group" aria-label={t(LW.paneToggles)}>
      {(test === null ? (["stmt", "code", "ai"] as const) : (["stmt", "code"] as const)).map((id) => (
        <button key={id} type="button" className={`ln-btn ln-btn-sm${id === "ai" ? " ln-btn-ai" : ""}${open[id] ? " ln-on" : ""}`} aria-pressed={open[id]} onClick={() => toggle(id)} {...(id === "ai" ? { "aria-keyshortcuts": "Control+J" } : {})}>
          {icons[id]}
          {labels[id]}
          {id === "ai" ? <SoonTag /> : null}
        </button>
      ))}
    </div>
  );
  const page = (
    <div className="lw">
      {bar(
        problem.title,
        sub,
        toggles,
        test === null ? (
          <Suspense fallback={null}>
            <ProblemCenter slug={problem.slug} />
          </Suspense>
        ) : undefined,
        test === null ? (
          <Suspense fallback={null}>
            <ProblemOrder slug={problem.slug} />
          </Suspense>
        ) : undefined,
      )}
      {test === null ? <WorkTopSlot kind="problem" slug={problem.slug} run={problem.run} /> : test.bar}
      <Panes<Pane>
        className="lw-panes"
        open={open}
        toggle={toggle}
        phoneTab={phoneTab}
        onPhoneTab={choosePhoneTab}
        tabsLabel={t(LW.panesTabs)}
        railLabel={(pane) => fill(t(LW.show), { pane: labels[pane.id] })}
        resizeLabel={(a, b) => fill(t(LW.resize), { a: labels[a.id], b: labels[b.id] })}
        panes={[
          {
            id: "stmt",
            label: labels.stmt,
            icon: icons.stmt,
            weight: 0.36,
            min: 300,
            content: <ProblemPane problem={problem} side={side} setSide={setSide} onLoad={change} />,
            rail: false,
          },
          {
            id: "code",
            label: labels.code,
            icon: icons.code,
            weight: 0.42,
            min: 380,
            content: code ? (
              <CodePane
                problem={problem}
                question={problem.question as CandidateCodeQuestion}
                preferred={preferred}
                tabs={tabs}
                onAskWhy={openAi}
                onGuide={guide}
                onEditorial={() => setSide("editorial")}
              />
            ) : (
              <AnswerPane problem={problem} value={value} onChange={change} onAskWhy={openAi} onEditorial={() => setSide("editorial")} />
            ),
            rail: false,
          },
          ...(test !== null
            ? []
            : [{ id: "ai", label: aiPane, tab: aiTab, icon: icons.ai, tone: "ai", weight: 0.3, min: 320, rail: false, content: <SahayakPane open={ai} onClose={closeAi} about={{ kind: "problem", slug: problem.slug, title: problem.title, why }} code={draftCode} /> } satisfies PaneDef<Pane>]),
        ]}
      />
    </div>
  );
  return <RichSourcesProvider value={sources}>{page}</RichSourcesProvider>;
}

/* ---------------- the problem pane: statement, editorial, submissions ---------------- */

interface ProblemSide {
  readonly id: Side;
  readonly label: Tri;
  readonly icon: ReactNode;
  readonly count: number;
}

/** The problem's own tabs: which there are, for this problem, site and learner. */
function useProblemSides(problem: Problem): readonly ProblemSide[] {
  const { signedIn } = useLearnData();
  const submissions = useSubmissions(signedIn ? problem.slug : null);
  // Other learners' solutions: a tab only while the site has them on (Learn settings; off by default), and only for
  // code (the API shares and lists code only; a choice problem has nothing to share).
  const { config } = useLearnConfig();
  const test = useTestWork();
  const peers = config.peerSolutions === "on" && problem.question.kind === "code" && test === null;
  // The lanes' tabs (lane-slots.tsx), each while its switch is on, and only for code: a choice problem is a quiz.
  const laneTabs = useProblemTabs();
  const lanes = problem.question.kind === "code" && test === null ? laneTabs : [];
  const one = (id: Side, label: Tri, icon: ReactNode, count = 0): ProblemSide => ({ id, label, icon, count });
  return [
    one("statement", LW.tabStatement, <FileText />),
    ...(test === null || test.over ? [one("editorial", LW.tabEditorial, <Lightbulb />)] : []),
    ...(peers ? [one("solutions", LW.tabSolutions, <Users />)] : []),
    ...lanes.map((tab) => one(tab.id, [tab.label], <MessagesSquare />)),
    one("submissions", LW.tabSubmissions, <History />, submissions.data?.length ?? 0),
    ...(test === null ? [one("note", LW.tabNote, <NotebookPen />)] : []),
  ];
}

/** What one of the problem's tabs shows. */
function SideBody({ problem, side, onLoad, langSwitch }: { readonly problem: Problem; readonly side: Side; readonly onLoad: (value: string) => void; /** The statement's reading language stands atop it. */ readonly langSwitch: boolean }) {
  const { signedIn } = useLearnData();
  const submissions = useSubmissions(signedIn ? problem.slug : null);
  const lane = useProblemTabs().find((tab) => tab.id === side);
  if (side === "statement") return <Statement problem={problem} langSwitch={langSwitch} />;
  if (side === "editorial") return <Editorial problem={problem} failures={(submissions.data ?? []).filter((s) => s.status !== "passed").length} />;
  if (side === "solutions")
    return (
      <Suspense fallback={<Loading shape="list" />}>
        <Solutions problem={problem} />
      </Suspense>
    );
  if (lane !== undefined) return lane.panel(problem.slug);
  return side === "submissions" ? <Submissions problem={problem} onLoad={onLoad} /> : <ProblemNote slug={problem.slug} />;
}

function ProblemPane({
  problem,
  side,
  setSide,
  onLoad,
}: {
  readonly problem: Problem;
  readonly side: Side;
  readonly setSide: (side: Side) => void;
  readonly onLoad: (value: string) => void;
}) {
  const { t } = useLearn();
  const id = useId();
  // The statement's reading language: `EN | HG` in the pane's head; on a phone, where the head is the tabs', atop the statement (as the mock).
  const phone = useMedia(PHONE_QUERY);
  const tabs = useProblemSides(problem);
  // An address may name a tab that is off, or that this problem has not; or the site turned it off while it was open.
  const missing = !tabs.some((tab) => tab.id === side);
  useEffect(() => {
    if (missing) setSide("statement");
    // The strip scrolls sideways in a narrow pane: the chosen tab is brought into view.
    else document.getElementById(`${id}-tab-${side}`)?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [missing, side, setSide, id]);
  const onKey = (event: KeyboardEvent, index: number) => {
    const to = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index - 1 + tabs.length) % tabs.length : null;
    if (to === null) return;
    event.preventDefault();
    setSide(tabs[to]!.id);
    document.getElementById(`${id}-tab-${tabs[to]!.id}`)?.focus();
  };
  return (
    <>
      <PaneHead>
        <div className="lw-tabs" role="tablist" aria-label={t(LW.problem)}>
          {tabs.map(({ id: name, label, icon: glyph, count }, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`${id}-tab-${name}`}
              aria-selected={side === name}
              aria-controls={`${id}-panel`}
              tabIndex={side === name ? 0 : -1}
              className={side === name ? "lw-tab lw-on" : "lw-tab"}
              onClick={() => setSide(name)}
              onKeyDown={(event) => onKey(event, index)}
            >
              {glyph}
              {t(label)}
              {count > 0 ? <span className="lw-count">{count}</span> : null}
            </button>
          ))}
        </div>
        {side === "statement" && !phone ? <TextLangSwitch compact languages={problem.textLanguages} served={problem.textLanguage} className="lw-tl" /> : null}
      </PaneHead>
      <div className="lw-body" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${side}`} tabIndex={0}>
        {missing ? null : <SideBody problem={problem} side={side} onLoad={onLoad} langSwitch={phone} />}
      </div>
    </>
  );
}

function Statement({ problem, langSwitch = false }: { readonly problem: Problem; readonly langSwitch?: boolean }) {
  const { t } = useLearn();
  const { config } = useLearnConfig();
  const test = useTestWork();
  const q = problem.question;
  const copy = { label: t(LW.copy), done: t(LW.copied) };
  const percent = problem.acceptance === null ? null : Math.round(problem.acceptance * 100);
  return (
    <div className="lw-stmt">
      <h2 className="lw-stmt-h" data-content lang={langOf(problem.textLanguage)}>
        {problem.title}
      </h2>
      <div className="lw-meta">
        <span className={`lw-lvl lw-lvl-${problem.difficulty}`}>{config.levelNames[problem.difficulty]}</span>
        {problem.tags.map((tag) => (
          <Tag key={tag} tone={toneFor(tag)}>
            {tag}
          </Tag>
        ))}
        {problem.status === "solved" ? (
          <Tag tone="green">
            <CircleCheck aria-hidden="true" />
            {t(LW.stSolved)}
          </Tag>
        ) : problem.status === "attempted" ? (
          <Tag tone="slate">{t(LW.stTried)}</Tag>
        ) : null}
        {test === null ? (
          <span className="ln-faint lw-small">
            {fill(t(LW.solvedBy), { n: problem.solvedBy })}
            {percent === null ? null : ` · ${fill(t(LW.acceptance), { p: percent })}`}
          </span>
        ) : null}
      </div>
      {test === null ? (
        <Suspense fallback={null}>
          <ExtrasChips problem={problem} />
        </Suspense>
      ) : null}
      {langSwitch ? <TextLangSwitch compact languages={problem.textLanguages} served={problem.textLanguage} /> : null}
      {/* What the question is about: a customer's brief that a case's questions share. */}
      {q.passage === null ? null : (
        <section className="lw-passage" data-content lang={langOf(problem.textLanguage)}>
          {q.passage.title === undefined ? null : <h3>{q.passage.title}</h3>}
          <div className="ln-md">
            <RichText source={q.passage.text} copy={copy} />
            <QuestionFigures images={q.passage.images} passage />
          </div>
        </section>
      )}
      <div className="ln-md" data-content lang={langOf(problem.textLanguage)}>
        <RichText source={statementBody(q.stem, problem.title)} copy={copy} />
        <QuestionFigures images={q.images} />
      </div>
      {problem.visuals?.some((v) => v.kind === "scene" && !v.takenDown) === true ? (
        <Suspense fallback={<div className="lw-scene-wait" />}>
          <ProblemScene problem={problem} />
        </Suspense>
      ) : null}
      {q.kind === "code" ? <CodeSections question={q} /> : null}
      {test === null ? (
        <Suspense fallback={null}>
          <Predict problem={problem} />
        </Suspense>
      ) : null}
      {/* A server with TP1 sends every authored hint, free; one before it, the tutor's ladder. */}
      {test !== null && !test.over ? null : problem.hints === undefined ? (
        <Hints problem={problem} />
      ) : (
        <Suspense fallback={null}>
          <AuthoredHints problem={problem} />
        </Suspense>
      )}
      <Suspense fallback={null}>
        {test === null || test.over ? <ExtrasSections problem={problem} /> : null}
        {test === null ? <StatementFoot problem={problem} /> : null}
      </Suspense>
    </div>
  );
}

function CodeSections({ question }: { readonly question: CandidateCodeQuestion }) {
  const { t } = useLearn();
  const sql = isSql(question);
  // A web problem's examples are its checks, which Studio's Tests panel shows.
  const samples = isWeb(question) ? [] : question.samples;
  const parts: readonly [Tri, string | null][] = [
    [LW.inputFormat, question.inputFormat],
    [LW.outputFormat, question.outputFormat],
    [LW.constraints, question.constraints],
  ];
  return (
    <>
      {parts.map(([label, text]) =>
        text === null || text.trim() === "" ? null : (
          <section key={label[0]} className="lw-part">
            <h3 className="lw-part-h">{t(label)}</h3>
            <div className="ln-md" data-content>
              <RichText source={text} />
            </div>
          </section>
        ),
      )}
      {sql && question.samples[0] !== undefined ? (
        <section className="lw-part">
          <h3 className="lw-part-h">{t(LW.tables)}</h3>
          <p className="ln-faint lw-small">{t(LW.tablesNote)}</p>
          <Suspense fallback={null}>
            <SqlSchema setup={question.samples[0].input} t={t} icon={<Table2 aria-hidden="true" />} />
          </Suspense>
        </section>
      ) : null}
      {samples.map((sample, i) => (
        <section key={i} className="lw-part">
          <h3 className="lw-part-h">{fill(t(LW.example), { n: i + 1 })}</h3>
          <dl className={sql ? "lw-ex lw-ex-sql" : "lw-ex"}>
            <dt>
              {t(sql ? LW.tables : LW.input)}
              {sql ? null : <CopyButton source={sample.input} label={fill(t(LW.copyInput), { n: i + 1 })} done={t(LW.copied)} />}
            </dt>
            <dd>
              <Input question={question} input={sample.input} />
            </dd>
            <dt>
              {t(sql ? LW.rowsOut : LW.output)}
              {sql ? null : <CopyButton source={sample.output} label={fill(t(LW.copyOutput), { n: i + 1 })} done={t(LW.copied)} />}
            </dt>
            <dd>
              {sql ? (
                <Suspense fallback={<pre tabIndex={0} data-content>{sample.output}</pre>}>
                  <SqlRows t={t} text={sample.output} label={`${fill(t(LW.example), { n: i + 1 })}: ${t(LW.rowsOut)}`} />
                </Suspense>
              ) : (
                <pre tabIndex={0} data-content>
                  {sample.output}
                </pre>
              )}
            </dd>
            {sample.explanation === null || sample.explanation.trim() === "" ? null : (
              <>
                <dt className="ln-sr">{t(LW.why)}</dt>
                <dd className="ln-md lw-ex-why" data-content>
                  <RichText source={sample.explanation} />
                </dd>
              </>
            )}
          </dl>
        </section>
      ))}
    </>
  );
}

/** An input as the learner reads it: an SQL test's tables, a function's arguments by name, else the program's input as it is. */
function Input({ question, input }: { readonly question: CandidateCodeQuestion; readonly input: string }) {
  const { t } = useLearn();
  if (isSql(question)) {
    return (
      <Suspense fallback={<pre tabIndex={0} data-content>{input}</pre>}>
        <SqlSetup setup={input} t={t} />
      </Suspense>
    );
  }
  if (question.function === null)
    return (
      <pre tabIndex={0} data-content>
        {input}
      </pre>
    );
  const values = argumentsOf(input);
  return (
    <div className="lw-args" data-content>
      {question.function.params.map((p, i) => (
        <div key={p.name}>
          <span className="lw-arg">{p.name} =</span> <code>{values[i] ?? ""}</code>
        </div>
      ))}
    </div>
  );
}

function Hints({ problem }: { readonly problem: Problem }) {
  const { t, site } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const tutor = useTutor(problem.slug, signedIn && problem.contest === null);
  const soon = useAiSoon();
  const preferred = useCourseLang() ?? chosenCodeLang();
  const hint = useMutation({
    mutationFn: (): Promise<TutorAnswer> => {
      const draft = readCodeAnswer(loadDraft(site, problem.slug), problem.question.kind === "code" ? (problem.question as CandidateCodeQuestion) : CODELESS, preferred);
      return client.hint(problem.slug, "en", problem.question.kind === "code" && draft.source.trim() !== "" ? draft : undefined);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["practice", site, "prep"] }),
  });
  if (problem.contest !== null) return null;
  const head = (
    <h3 className="lw-part-h" id={`${id}-h`}>
      <Lightbulb aria-hidden="true" />
      {t(LW.hints)}
    </h3>
  );
  if (!signedIn) {
    return (
      <section className="lw-hints" aria-labelledby={`${id}-h`}>
        {head}
        <p className="ln-faint lw-small">
          <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`}>{t(LW.hintSignIn)}</ScreenLink>
        </p>
      </section>
    );
  }
  if (tutor.isPending || tutor.isError) {
    return (
      <section className="lw-hints" aria-labelledby={`${id}-h`}>
        {head}
        {tutor.isError ? <Failed error={tutor.error} onRetry={() => void tutor.refetch()} retrying={tutor.isFetching} headingLevel={3} /> : <Loading shape="list" />}
      </section>
    );
  }
  const opened = tutor.data.entries.filter((e) => e.mode === "hint");
  const next = tutor.data.nextHint;
  // While AI comes with the paid plan, only the author's own first hint opens (free, written, no model). The site's
  // overview (`ai`) is the switch; the API's per-hint `soon` can add to it but never lift it, so with AI coming soon
  // every hint but the author's hint 1 (the one that costs nothing) is "Coming soon", whatever the history says.
  const nextSoon = next !== null && (next.soon === true || (soon !== false && !(next.level === 1 && next.credits === 0)));
  const why = hint.isError ? refusal(hint.error) : null;
  return (
    <section className="lw-hints" aria-labelledby={`${id}-h`}>
      {head}
      <p className="ln-faint lw-small">{t(LW.hintsNote)}</p>
      <ol className="lw-hint-list">
        {opened.map((entry) => (
          <li key={entry.id} className="lw-hint lw-open">
            <b className="lw-hint-h">{fill(t(LW.hintN), { n: entry.hintLevel ?? 0 })}</b>
            <div className="ln-md" data-content>
              <RichText source={entry.answer} />
            </div>
          </li>
        ))}
      </ol>
      {next === null ? (
        <p className="ln-faint lw-small">{t(LW.hintsDone)}</p>
      ) : nextSoon ? (
        <p className="lw-hint-soon">
          <Lock aria-hidden="true" />
          {fill(t(LW.hintN), { n: next.level })} · {t(AI.title)}
        </p>
      ) : !next.available ? (
        <p className="ln-faint lw-small">
          <Lock aria-hidden="true" /> {fill(t(LW.hintLater), { n: 3 })}
        </p>
      ) : (
        <button type="button" className="ln-btn ln-btn-sm lw-hint-next" disabled={hint.isPending || !online} onClick={() => hint.mutate()}>
          <Lightbulb aria-hidden="true" />
          {fill(t(LW.openHint), { n: next.level })}{" "}
          <span className="ln-faint">· {next.credits === 0 ? t(LW.free) : fill(t(LW.credits), { n: next.credits })}</span>
        </button>
      )}
      {!hint.isError ? null : why === null ? (
        <Failed error={hint.error} onRetry={() => hint.mutate()} headingLevel={3} />
      ) : (
        <p className="ln-notice ln-notice-error" role="alert">
          <span className="ln-grow">{t(why)}</span>
          {why === LW.noCredits && soon === false ? (
            <a className="ln-btn ln-btn-sm" href={`/practice/${encodeURIComponent(site)}/plus?learn_v2=0`}>
              {t(LW.getCredits)}
            </a>
          ) : null}
        </p>
      )}
    </section>
  );
}

/** For reading a choice problem's draft as code: it has none. */
const CODELESS = { language: "", starter: "", starters: {} } as unknown as CandidateCodeQuestion;

/**
 * The Editorial tab: locked (with how it opens), missing, or its short form (LearnEditorial.tsx: its steps, the
 * solution's code and "Read the editorial", which opens its own page).
 */
function Editorial({ problem, failures }: { readonly problem: Problem; readonly failures: number }) {
  const { t } = useLearn();
  // Opened in a course in one language: that language's code only (an editorial holds C++ and Java, and every reference).
  // Outside a course, the learner's own language first, with the way to the others.
  const own = useOwnCodeLang(problem.editorial ?? "", useCourseLang(), courseFromAddress() !== null);
  if (problem.editorial === null) {
    if (!problem.editorialLocked) return <Empty icon={<BookOpen />} title={t(LW.noEditorial)} headingLevel={3} />;
    return (
      <div className="lw-locked">
        <span className="lw-locked-i ln-tone ln-t-gold">
          <Lock aria-hidden="true" />
        </span>
        <h3>{t(LW.editorialShut)}</h3>
        <p>{problem.contest !== null ? t(LW.editorialContest) : fill(t(LW.editorialLocked), { n: 3 })}</p>
        {problem.contest !== null ? null : <p className="ln-faint lw-small">{fill(t(LW.editorialTries), { done: Math.min(failures, 3), n: 3 })}</p>}
      </div>
    );
  }
  return (
    <Suspense fallback={<Loading />}>
      <RightAnswer problem={problem} />
      <EditorialExtras problem={problem} />
      {own.note}
      <EditorialBrief problem={problem} editorial={own.text} own={own.lang} />
    </Suspense>
  );
}

function Submissions({ problem, onLoad }: { readonly problem: Problem; readonly onLoad: (value: string) => void }) {
  const { t, notify } = useLearn();
  const { signedIn } = useLearnData();
  const list = useSubmissions(signedIn ? problem.slug : null);
  const [open, setOpen] = useState<string | null>(null);
  if (!signedIn) {
    return (
      <p className="lw-pad">
        <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`} className="ln-btn ln-btn-pri">
          {t(LW.subsSignIn)}
        </ScreenLink>
      </p>
    );
  }
  if (waitingForNetwork(list)) return <Offline waiting />;
  if (list.isPending) return <Loading shape="list" />;
  if (list.isError) return <Failed error={list.error} onRetry={() => void list.refetch()} retrying={list.isFetching} headingLevel={3} />;
  if (list.data.length === 0) return <Empty icon={<Send />} title={t(LW.noSubs)} headingLevel={3} />;
  const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const code = problem.question.kind === "code";
  const sql = isSql(problem.question);
  return (
    <ol className="lw-subs">
      {list.data.map((s: Submission, i) => {
        const n = list.data.length - i;
        const ok = s.status === "passed";
        return (
          <li key={s.id} className={ok ? "lw-sub lw-ok" : "lw-sub lw-bad"}>
            <button type="button" className="lw-sub-row" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>
              {ok ? <CircleCheck aria-hidden="true" className="lw-ic-ok" /> : <CircleX aria-hidden="true" className="lw-ic-bad" />}
              <span className="lw-sub-main">
                <b>{t(verdictWord(s.status, sql))}</b>
                <span className="ln-faint lw-small">
                  {fill(t(LW.subN), { n })}
                  {code && s.total > 0 ? ` · ${fill(t(LW.testsPassed), { passed: s.passed, total: s.total })}` : ""}
                  {s.language === null ? "" : ` · ${LANGUAGE_NAMES[s.language] ?? s.language}`}
                  {s.timeMs === null ? "" : ` · ${s.timeMs} ms`}
                  {memory(s.memoryKb) === null ? "" : ` · ${memory(s.memoryKb)}`}
                </span>
              </span>
              <time className="ln-faint lw-small ln-dated" dateTime={s.createdAt}>
                {when.format(new Date(s.createdAt))}
              </time>
            </button>
            {open === s.id ? (
              <div className="lw-sub-code">
                <pre tabIndex={0} aria-label={fill(t(LW.subN), { n })} data-content>
                  {s.language === "web" ? webFilesText(s.answer) : answerText(problem.question, s.answer)}
                </pre>
                <button
                  type="button"
                  className="ln-btn ln-btn-sm"
                  onClick={() => {
                    if (code && !window.confirm(t(LW.loadConfirm))) return;
                    onLoad(code ? JSON.stringify({ language: s.language ?? (problem.question as CandidateCodeQuestion).language, source: s.answer }) : s.answer);
                    notify({ tone: "ok", text: t(code ? LW.loaded : LW.loadedAnswer) });
                  }}
                >
                  <RotateCcw aria-hidden="true" />
                  {t(code ? LW.loadCode : LW.loadAnswer)}
                </button>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/** The learner's note on the problem (`GET`/`PUT /notes/problem/<problem>`, Markdown), as on a lesson; revision shows it. */
function ProblemNote({ slug }: { readonly slug: string }) {
  const { t, site, notify } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const note = useLearnQuery(["note", "problem", slug], (c) => c.note("problem", slug), { enabled: signedIn });
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (editing) box.current?.focus();
  }, [editing]);
  const save = useMutation({
    mutationFn: () => client.saveNote("problem", slug, body),
    onSuccess: async () => {
      setEditing(false);
      notify({ tone: "ok", text: t(LW.noteSaved) });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  if (!signedIn) {
    return (
      <p className="lw-pad">
        <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(slug))}`} className="ln-btn ln-btn-pri">
          {t(LW.noteSignIn)}
        </ScreenLink>
      </p>
    );
  }
  if (note.isPending) return <Loading shape="doc" />;
  if (note.isError) return <Failed error={note.error} onRetry={() => void note.refetch()} retrying={note.isFetching} headingLevel={3} />;
  const saved = note.data.body;
  return (
    <div className="lw-note">
      {editing ? (
        <form
          className="lw-note-form"
          onSubmit={(event) => {
            event.preventDefault();
            save.mutate();
          }}
        >
          <label className="ln-field">
            <span>{t(LW.noteText)}</span>
            <textarea ref={box} className="ln-input" rows={8} maxLength={50_000} value={body} onChange={(event) => setBody(event.target.value)} aria-describedby={`${id}-hint`} data-content />
          </label>
          <p className="ln-faint lw-small" id={`${id}-hint`}>
            {t(LW.noteHint)}
          </p>
          {save.isError ? <Failed error={save.error} onRetry={() => save.mutate()} headingLevel={3} /> : null}
          <div className="lw-v-acts">
            <button type="submit" className="ln-btn ln-btn-pri ln-btn-sm" disabled={save.isPending || !online}>
              {t(LW.noteSave)}
            </button>
            <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={() => setEditing(false)}>
              {t(LW.noteCancel)}
            </button>
          </div>
        </form>
      ) : (
        <>
          {saved === "" ? (
            <p className="ln-faint">{t(LW.noteNone)}</p>
          ) : (
            <div className="ln-md" data-content>
              <Markdown source={saved} />
            </div>
          )}
          <button
            type="button"
            className="ln-btn ln-btn-sm"
            onClick={() => {
              setBody(saved);
              setEditing(true);
            }}
          >
            {t(saved === "" ? LW.noteWrite : LW.noteEdit)}
          </button>
        </>
      )}
    </div>
  );
}

/* ---------------- the code pane: editor, tests, result ---------------- */

type Shown = { readonly kind: "run"; readonly outcome: RunOutcome; readonly custom: boolean } | { readonly kind: "submit"; readonly verdict: Verdict };

/** The judge's own troubles (the API's 503s): the answer was not at fault. */
const JUDGE_AWAY = ["judge_busy", "runner_unavailable", "tests_unavailable"];

/** What a failed run or submit says: kept for later offline, the test over, the judge busy, or the shared error. `kept`: a stage test's answer, which the server keeps until it is judged. */
function trouble(error: unknown, kept = false): Tri | null {
  if (error instanceof ApiError && error.code === "submit_closed") return LW.submitShut;
  if (kept && error instanceof ApiError && JUDGE_AWAY.includes(error.code)) return LW.testKept;
  if (error instanceof ApiError && error.code === "test_over") return LW.testLate;
  if (error instanceof ApiError && error.code === "queued_offline") return LW.queued;
  if (error instanceof ApiError && (error.status === 503 || error.code === "runner_unavailable" || error.code === "judge_busy")) return LW.busy;
  return null;
}

/**
 * A submit in a stage test: under a key the result finds it by, and after a refusal that says something of the test
 * (ended in another window, the session over, an answer kept for later) the attempt is read again, so the page follows it.
 */
function useInTest(test: TestWork | null, slug: string) {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  if (test === null) return { submit: {}, run: {} };
  const onError = (error: unknown) => {
    if (error instanceof ApiError && (error.code === "test_over" || error.status === 401 || JUDGE_AWAY.includes(error.code))) void queryClient.invalidateQueries({ queryKey: learnKey(site, test.kind === "battle" ? "battles" : "stage-tests") });
  };
  return { submit: { mutationKey: submitKey(test.id, slug), onError }, run: { onError } };
}

/** The whole seconds until a battle's Submit opens again, or null while it is open. */
function useSubmitWait(at: number | null): number | null {
  const [, tick] = useState(0);
  const left = at === null ? 0 : Math.min(59, Math.ceil((at - Date.now()) / 1000));
  const shut = left > 0;
  useEffect(() => {
    if (!shut) return;
    const timer = window.setInterval(() => tick((n) => n + 1), 500);
    return () => window.clearInterval(timer);
  }, [shut]);
  return shut ? left : null;
}

function CodePane({
  problem,
  question,
  preferred,
  tabs,
  onAskWhy,
  onGuide,
  onEditorial,
}: {
  readonly problem: Problem;
  readonly question: CandidateCodeQuestion;
  /** The language to open in with no draft: the course's (`useCourseLang`), when the problem offers it. */
  readonly preferred: string | null;
  /** The code tabs; Run and Submit take the one in front. */
  readonly tabs: CodeTabs;
  readonly onAskWhy: () => void;
  readonly onGuide: () => void;
  readonly onEditorial: () => void;
}) {
  const { t, theme, site } = useLearn();
  const test = useTestWork();
  const value = tabs.value;
  const onChange = tabs.change;
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const { language, source } = readCodeAnswer(value, question, preferred);
  const sql = isSql(question);
  // The time limit of the language chosen (P35u): its own, else the problem's (limitsFor, as the judge reads it).
  const tl = limitsFor(question.limits, language).timeMs;
  const [tab, setTab] = useState<"testcase" | "result" | "tests">("testcase");
  // The Tests tab: the last Run on the examples, the last Submit's verdict.
  const [lastRun, setLastRun] = useState<RunOutcome | null>(null);
  const [lastVerdict, setLastVerdict] = useState<Verdict | null>(null);
  const editorView = useRef<EditorView | null>(null);
  const editorBox = useRef<HTMLDivElement>(null);
  const [settings, setSettings] = useEditorSettings();
  const [picked, setPicked] = useState<number | "custom">(question.samples.length > 0 ? 0 : "custom");
  const [custom, setCustom] = useState(question.samples[0]?.input ?? "");
  const [shown, setShown] = useState<Shown | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [share, setShare] = useState<number>(TESTS_SHARE.start);
  const write = (next: { language: string; source: string }) => onChange(JSON.stringify(next));

  const inTest = useInTest(test, problem.slug);
  const run = useMutation({
    ...inTest.run,
    mutationFn: () => (test?.calls(client) ?? client).run(problem.slug, language, source, picked === "custom" ? custom : undefined),
    onMutate: () => setTab("result"),
    onSuccess: (outcome) => {
      setShown({ kind: "run", outcome, custom: picked === "custom" });
      if (picked !== "custom") setLastRun(outcome);
    },
  });
  const submit = useMutation({
    ...inTest.submit,
    mutationFn: () => (test?.calls(client) ?? client).submit(problem.slug, source, language),
    onMutate: () => setTab("result"),
    onSuccess: async (verdict) => {
      setShown({ kind: "submit", verdict });
      setLastVerdict(verdict);
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const busy = run.isPending || submit.isPending;
  const failed = run.isError ? run.error : submit.isError ? submit.error : null;
  const canAct = signedIn && online && !busy && source.trim() !== "" && test?.over !== true;
  const doRun = () => {
    if (!canAct) return;
    submit.reset();
    run.mutate();
  };
  const waits = useSubmitWait(test?.submitOpensAt ?? null);
  const doSubmit = () => {
    if (!canAct || waits !== null) return;
    run.reset();
    submit.mutate();
  };
  useEffect(() => {
    if (shown !== null) resultRef.current?.focus({ preventScroll: true });
  }, [shown]);

  const switchLanguage = (next: string) => {
    // Untouched starter code follows the language; anything the learner wrote stays.
    const untouched = source.trim() === "" || source === starterIn(question, language);
    write({ language: next, source: untouched ? starterIn(question, next) : source });
  };
  const reset = () => {
    if (window.confirm(t(LW.resetConfirm))) write({ language, source: starterIn(question, language) });
  };

  const plain = <PlainCode className="lw-plain" label={t(sql ? LW.queryEditor : LW.editor)} value={source} disabled={false} onChange={(next) => write({ language, source: next })} />;
  const consoleTabs = [
    ["testcase", t(LW.testcase)],
    ["result", t(LW.result)],
    ["tests", ED.tests],
  ] as const;
  const trouble_ = failed === null ? null : trouble(failed, test !== null && test.kind !== "battle" && submit.isError);
  return (
    <div className="lw-codepane">
      <div className="lw-box lw-box-code">
        <PaneHead>
          <span className="lw-file">
            {sql ? <Database aria-hidden="true" /> : <CodeXml aria-hidden="true" />}
            {t(sql ? LW.query : LW.code)}
          </span>
          <span className="ln-grow" />
          {tl === undefined ? null : (
            <span className="ln-faint lw-small lw-limit" title={fill(t(LW.tlName), { ms: tl })}>
              <span aria-hidden="true">{fill(t(LW.tl), { ms: tl })}</span>
              <span className="ln-sr">{fill(t(LW.tlName), { ms: tl })}</span>
            </span>
          )}
          {question.languages.length > 1 ? (
            <select className="lw-select" aria-label={t(LW.language)} value={language} onChange={(event) => switchLanguage(event.target.value)}>
              {question.languages.map((l) => (
                <option key={l} value={l}>
                  {LANGUAGE_NAMES[l] ?? l}
                </option>
              ))}
            </select>
          ) : (
            <span className="ln-faint lw-small">{LANGUAGE_NAMES[language] ?? language}</span>
          )}
          <button type="button" className="ln-icon-btn ln-sm" onClick={reset} aria-label={t(LW.reset)} title={t(LW.reset)}>
            <RotateCcw aria-hidden="true" />
          </button>
          <CopyButton source={source} />
          {sql ? null : <ReindentButton view={editorView} />}
          <EditorSettingsButton settings={settings} onChange={setSettings} />
          <FullscreenButton inside={editorBox} />
        </PaneHead>
        {/* SQL keeps its one query (K2-7); code gets tabs, each a draft of its own. */}
        {sql ? null : <CodeTabStrip tabs={tabs} panel={`${id}-editor`} />}
        <div className={`lw-editor${settings.font === "system" ? " lw-own-font" : ""}`} {...(settings.colours === "dark" ? { "data-theme": "dark" } : {})} data-content ref={editorBox} id={`${id}-editor`} {...(sql ? {} : { role: "tabpanel", "aria-label": fill(ED.tabN, { n: tabs.active + 1 }) })}>
          <Suspense fallback={plain}>
            <CodeEditor
              value={source}
              language={language}
              label={t(sql ? LW.queryEditor : LW.editor)}
              disabled={false}
              onChange={(next) => write({ language, source: next })}
              dark={theme === "dark" || settings.colours === "dark"}
              completion
              onRunShortcut={doRun}
              onSubmitShortcut={doSubmit}
              fontSize={settings.fontSize}
              tabSize={settings.tabSize ?? indentOf(source)}
              onReady={(view) => {
                editorView.current = view;
              }}
            />
          </Suspense>
        </div>
      </div>
      <RowDivider share={share} onChange={setShare} controls={`${id}-box`} />
      <div className="lw-box lw-box-tests" id={`${id}-box`} style={{ "--share": `${share}%` } as CSSProperties}>
        <section className="lw-console" aria-label={t(LW.console)}>
          <div className="lw-console-tabs" role="tablist" aria-label={t(LW.console)}>
            {consoleTabs.map(([name, label]) => (
              <button key={name} type="button" role="tab" id={`${id}-${name}`} aria-selected={tab === name} aria-controls={`${id}-console`} className={tab === name ? "lw-tab lw-on" : "lw-tab"} onClick={() => setTab(name)}>
                {label}
              </button>
            ))}
          </div>
          <div className="lw-console-body" role="tabpanel" id={`${id}-console`} aria-labelledby={`${id}-${tab}`} tabIndex={0} ref={resultRef}>
            {tab === "testcase" ? (
              <>
                <div className="lw-chips">
                  {question.samples.map((_s, i) => (
                    <button key={i} type="button" className="lw-chip" aria-pressed={picked === i} onClick={() => setPicked(i)}>
                      {fill(t(LW.caseN), { n: i + 1 })}
                    </button>
                  ))}
                  <button type="button" className="lw-chip" aria-pressed={picked === "custom"} onClick={() => setPicked("custom")}>
                    {t(sql ? LW.customTables : LW.custom)}
                  </button>
                </div>
                {picked === "custom" ? (
                  <label className="ln-field">
                    <span>{t(sql ? LW.customSql : LW.customStdin)}</span>
                    <textarea className="ln-input lw-mono" rows={4} spellCheck={false} value={custom} onChange={(event) => setCustom(event.target.value)} data-content />
                  </label>
                ) : (
                  <Input question={question} input={question.samples[picked]?.input ?? ""} />
                )}
                <p className="ln-faint lw-small">{t(sql ? LW.sqlRunNote : LW.runNote)}</p>
              </>
            ) : tab === "tests" ? (
              <TestsPanel samples={question.samples.length} run={lastRun} verdict={lastVerdict} word={(status) => t(verdictWord(status, sql))} />
            ) : busy ? (
              <p className="ln-faint" role="status">
                {run.isPending ? t(LW.running) : t(LW.judging)}
              </p>
            ) : failed !== null ? (
              trouble_ === null ? (
                <Failed error={failed} onRetry={() => (run.isError ? run.mutate() : submit.mutate())} headingLevel={3} />
              ) : (
                <p className="ln-notice ln-notice-info" role="status">
                  {fill(t(trouble_), { it: test?.kind ?? "test" })}
                </p>
              )
            ) : shown === null ? (
              <p className="ln-faint">{t(LW.nothingYet)}</p>
            ) : shown.kind === "run" ? (
              <RunView question={question} outcome={shown.outcome} custom={shown.custom} />
            ) : (
              <VerdictView slug={problem.slug} question={question} verdict={shown.verdict} onAskWhy={onAskWhy} onEditorial={onEditorial} />
            )}
          </div>
        </section>
        <div className="lw-status">
          {online ? (
            <span className="ln-faint lw-small lw-aside">{t(LW.saved)}</span>
          ) : (
            <span className="lw-small lw-off" role="status">
              {t(LW.offline)}
            </span>
          )}
          <span className="ln-grow" />
          {test?.over === true ? (
            <span className="ln-faint lw-small">{fill(t(LW.testOver), { it: test.kind })}</span>
          ) : signedIn ? (
            <>
              <span className="ln-faint lw-small lw-aside lw-keys">{t(LW.shortcuts)}</span>
              {test === null ? (
                <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={onGuide} aria-keyshortcuts="Control+J">
                  <Sparkles aria-hidden="true" />
                  {ED.guide}
                  <SoonTag />
                </button>
              ) : null}
              <button type="button" className="ln-btn ln-btn-sm" disabled={!canAct} onClick={doRun} aria-keyshortcuts="Control+Enter">
                <Play aria-hidden="true" />
                {run.isPending ? t(LW.running) : t(LW.run)}
              </button>
              <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!canAct || waits !== null} onClick={doSubmit} aria-keyshortcuts="Control+'">
                <Send aria-hidden="true" />
                {submit.isPending ? t(LW.judging) : waits === null ? t(LW.submit) : fill(t(LW.submitWait), { time: `0:${String(waits).padStart(2, "0")}` })}
              </button>
            </>
          ) : (
            <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`} className="ln-btn ln-btn-sm ln-btn-pri">
              {t(LW.signInToRun)}
            </ScreenLink>
          )}
        </div>
      </div>
    </div>
  );
}

function Block({ label, text }: { readonly label: string; readonly text: string }) {
  const { t } = useLearn();
  return (
    <div className="lw-block">
      <span className="ln-eyebrow">{label}</span>
      <pre tabIndex={0} aria-label={label} data-content={text === "" ? undefined : true}>
        {text === "" ? t(LW.noOutput) : text}
      </pre>
    </div>
  );
}

/** An SQL result beside the expected one, as tables (LearnSql.tsx); the text while that chunk loads. */
function SqlOut({ yours, expected }: { readonly yours: string; readonly expected: string | null }) {
  const { t } = useLearn();
  return (
    <Suspense
      fallback={
        <>
          <Block label={t(LW.yours)} text={yours} />
          {expected === null ? null : <Block label={t(LW.expected)} text={expected} />}
        </>
      }
    >
      <SqlCompare t={t} yours={yours} expected={expected} />
    </Suspense>
  );
}

/** What Run did: each example's outcome, or the learner's own input. */
function RunView({ question, outcome, custom }: { readonly question: CandidateCodeQuestion; readonly outcome: RunOutcome; readonly custom: boolean }) {
  const { t } = useLearn();
  const [at, setAt] = useState(0);
  if (!outcome.compiled) {
    return (
      <div className="lw-verdict" data-status="compile_error">
        <p className="lw-v-title lw-bad">
          <CircleX aria-hidden="true" />
          {t(LW.compile_error)}
        </p>
        <Block label={t(LW.stderr)} text={outcome.compileOutput} />
      </div>
    );
  }
  const results = outcome.results;
  const passed = results.filter((r) => r.status === "passed").length;
  const first = results.find((r) => r.status !== "passed" && r.status !== "ran")?.status;
  const r = results[Math.min(at, results.length - 1)];
  const fn = question.function !== null;
  const sql = isSql(question);
  return (
    <div className="lw-verdict" data-status={custom ? "ran" : (first ?? "passed")}>
      <p className={`lw-v-title ${first === undefined ? "lw-ok" : "lw-bad"}`}>
        {first === undefined ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
        {custom ? t(LW.ran) : t(verdictWord(first ?? "passed", sql))}
        {custom ? null : <span className="ln-faint lw-small"> · {fill(t(LW.examplesPass), { passed, total: results.length })}</span>}
      </p>
      {results.length > 1 ? (
        <div className="lw-chips">
          {results.map((x, i) => (
            <button key={i} type="button" className={`lw-chip ${x.status === "passed" || x.status === "ran" ? "lw-ok" : "lw-bad"}`} aria-pressed={i === at} onClick={() => setAt(i)}>
              {x.status === "passed" ? <CircleCheck aria-hidden="true" /> : x.status === "ran" ? null : <CircleX aria-hidden="true" />}
              {fill(t(LW.caseN), { n: i + 1 })}
              <span className="ln-sr"> ({t(verdictWord(x.status, sql))})</span>
            </button>
          ))}
        </div>
      ) : null}
      {r === undefined ? null : (
        <div className="lw-case">
          <div className="lw-block">
            <span className="ln-eyebrow">{t(LW.input)}</span>
            <Input question={question} input={r.input} />
          </div>
          {sql ? (
            // A query that failed has its error below, not an empty result.
            r.stderr !== "" && r.status !== "passed" ? null : (
              <SqlOut yours={r.stdout} expected={r.expectedOutput} />
            )
          ) : (
            <>
              <Block label={t(LW.yours)} text={fn ? (r.result ?? "null") : r.stdout} />
              {r.expectedOutput === null ? null : <Block label={t(LW.expected)} text={r.expectedOutput} />}
            </>
          )}
          {fn && r.stdout !== "" ? <Block label={t(LW.printed)} text={r.stdout} /> : null}
          {r.stderr === "" ? null : <Block label={t(sql ? LW.queryError : LW.stderr)} text={r.stderr} />}
          {r.checkerMessage === null || r.checkerMessage === undefined ? null : <Block label={t(LW.checker)} text={r.checkerMessage} />}
          <p className="ln-faint lw-small lw-time">{fill(t(LW.timeUsed), { ms: r.timeMs })}{memory(r.memoryKb) === null ? "" : ` · ${memory(r.memoryKb)}`}</p>
        </div>
      )}
    </div>
  );
}

/** What Submit found: the verdict, how many tests pass, a bar of every test, and the first failing one where it may be shown. */
function VerdictView({ slug, question, verdict, onAskWhy, onEditorial }: { readonly slug: string; readonly question: CandidateCodeQuestion; readonly verdict: Verdict; readonly onAskWhy: () => void; readonly onEditorial: () => void }) {
  const { t } = useLearn();
  const inTest = useTestWork() !== null;
  const ok = verdict.status === "passed";
  const fn = question.function !== null;
  const sql = isSql(question);
  const failing = verdict.cases.find((c) => c.status !== "passed");
  const wallStop = verdict.stopped === "wall" && failing !== undefined && failing === verdict.cases[verdict.cases.length - 1];
  const slowest = Math.max(0, ...verdict.cases.map((c) => c.timeMs));
  return (
    <div className="lw-verdict" data-status={verdict.status}>
      <div className="lw-v-head">
        <p className={`lw-v-title ${ok ? "lw-ok" : "lw-bad"}`}>
          {ok ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
          {t(verdictWord(verdict.status, sql))}
        </p>
        {verdict.reward === undefined || verdict.reward.coins <= 0 ? null : <span className="ln-badge lw-coins">{fill(t(LW.coins), { n: verdict.reward.coins })}</span>}
      </div>
      {verdict.status === "compile_error" ? (
        <Block label={t(LW.stderr)} text={verdict.compileOutput ?? ""} />
      ) : (
        <>
          <p className="lw-small">
            {fill(t(LW.passedOf), { passed: verdict.passed, total: verdict.total })}
            <span className="ln-faint lw-time"> · {fill(t(LW.timeUsed), { ms: verdict.timeMs ?? slowest })}{memory(verdict.memoryKb) === null ? "" : ` · ${memory(verdict.memoryKb)}`}</span>
          </p>
          {verdict.cases.length === 0 ? null : (
            <ol className="lw-testbar" aria-label={fill(t(LW.passedOf), { passed: verdict.passed, total: verdict.total })}>
              {verdict.cases.map((c) => (
                <li key={c.number} className={c.status === "passed" ? "lw-ok" : "lw-bad"} title={`${fill(t(c.visible ? LW.testN : LW.hiddenTestN), { n: c.number })}: ${t(verdictWord(c.status, sql))}`}>
                  {c.status === "passed" ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
                  <span className="ln-sr">
                    {fill(t(c.visible ? LW.testN : LW.hiddenTestN), { n: c.number })}: {t(verdictWord(c.status, sql))}
                  </span>
                </li>
              ))}
            </ol>
          )}
          {ok && !inTest ? <AcceptedSlot slug={slug} /> : null}
          {ok && verdict.firstSolve ? <p className="ln-notice ln-notice-ok">{t(LW.firstSolve)}</p> : null}
          {failing === undefined ? null : (
            <section className="lw-fail" aria-label={fill(t(LW.failingTest), { n: failing.number })}>
              <p className="ln-eyebrow">{fill(t(LW.failingTest), { n: failing.number })}</p>
              {/* The submission's time budget ran out before this test: it did not run, hidden or not (the API's `stopped`). */}
              {wallStop ? (
                <p className="ln-faint lw-small">{t(LW.stoppedWall)}</p>
              ) : failing.visible ? (
                <>
                  <div className="lw-block">
                    <span className="ln-eyebrow">{t(LW.input)}</span>
                    <Input question={question} input={failing.input ?? ""} />
                  </div>
                  {sql ? (
                    failing.stderr !== null && failing.stderr !== "" ? null : (
                      <SqlOut yours={failing.stdout ?? ""} expected={failing.expectedOutput ?? ""} />
                    )
                  ) : (
                    <>
                      <Block label={t(LW.yours)} text={fn ? (failing.result ?? "null") : (failing.stdout ?? "")} />
                      <Block label={t(LW.expected)} text={failing.expectedOutput ?? ""} />
                    </>
                  )}
                  {failing.stderr === null || failing.stderr === "" ? null : <Block label={t(sql ? LW.queryError : LW.stderr)} text={failing.stderr} />}
                </>
              ) : (
                <p className="ln-faint lw-small">
                  <Lock aria-hidden="true" /> {t(LW.hiddenNote)}
                </p>
              )}
              {verdict.stopped === "failures" && verdict.cases.length < verdict.total ? <p className="ln-faint lw-small">{t(LW.stoppedFailures)}</p> : null}
            </section>
          )}
        </>
      )}
      {inTest ? null : (
        <div className="lw-v-acts">
          {ok ? null : (
            <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={onAskWhy}>
              <Sparkles aria-hidden="true" />
              {t(LW.askWhy)}
              <SoonTag />
            </button>
          )}
          <button type="button" className="ln-btn ln-btn-sm" onClick={onEditorial}>
            <BookOpen aria-hidden="true" />
            {t(LW.readEditorial)}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- a choice or number problem's answer ---------------- */

function AnswerPane({
  problem,
  value,
  onChange,
  onAskWhy,
  onEditorial,
}: {
  readonly problem: Problem;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onAskWhy: () => void;
  readonly onEditorial: () => void;
}) {
  const { t, site } = useLearn();
  const test = useTestWork();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const q: CandidateQuestion = problem.question;
  const outcome = useRef<HTMLDivElement>(null);
  const inTest = useInTest(test, problem.slug);
  const submit = useMutation({
    ...inTest.submit,
    mutationFn: (answer: string) => (test?.calls(client) ?? client).submit(problem.slug, answer),
    onSuccess: async () => {
      outcome.current?.focus({ preventScroll: true });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const why = submit.isError ? trouble(submit.error, test !== null && test.kind !== "battle") : null;
  return (
    <>
      <PaneHead>
        <span className="lw-file">{t(LW.yourAnswer)}</span>
      </PaneHead>
      <div className="lw-body lw-answer" tabIndex={0} aria-labelledby={`${id}-h`}>
        <h2 className="ln-h3" id={`${id}-h`}>
          {t(LW.yourAnswer)}
        </h2>
        <ChoiceField question={q} value={value} onChange={onChange} label={t(LW.yourAnswer)} checked={submit.data === undefined ? null : { answer: submit.variables ?? "", right: submit.data.status === "passed" }} />
        <div ref={outcome} tabIndex={-1} className="lw-answer-out">
          {submit.data === undefined ? null : (
            <div className="lw-verdict" data-status={submit.data.status}>
              <p className={`lw-v-title ${submit.data.status === "passed" ? "lw-ok" : "lw-bad"}`} role="status">
                {submit.data.status === "passed" ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                {submit.data.status === "passed" ? t(LW.correct) : t(LW.incorrect)}
                {submit.data.reward === undefined || submit.data.reward.coins <= 0 ? null : <span className="ln-badge lw-coins">{fill(t(LW.coins), { n: submit.data.reward.coins })}</span>}
              </p>
              <RightAnswer problem={problem} />
              {test !== null ? null : (
                <div className="lw-v-acts">
                  {submit.data.status === "passed" ? null : (
                    <button type="button" className="ln-btn ln-btn-sm ln-btn-ai" onClick={onAskWhy}>
                      <Sparkles aria-hidden="true" />
                      {t(LW.askWhy)}
                      <SoonTag />
                    </button>
                  )}
                  <button type="button" className="ln-btn ln-btn-sm" onClick={onEditorial}>
                    <BookOpen aria-hidden="true" />
                    {t(LW.readEditorial)}
                  </button>
                </div>
              )}
            </div>
          )}
          {!submit.isError ? null : why === null ? (
            <Failed error={submit.error} onRetry={() => submit.mutate(value)} headingLevel={3} />
          ) : (
            <p className="ln-notice ln-notice-info" role="status">
              {fill(t(why), { it: test?.kind ?? "test" })}
            </p>
          )}
        </div>
      </div>
      <div className="lw-status">
        {online ? null : (
          <span className="lw-small lw-off" role="status">
            {t(LW.offline)}
          </span>
        )}
        <span className="ln-grow" />
        {test?.over === true ? (
          <span className="ln-faint lw-small">{fill(t(LW.testOver), { it: test.kind })}</span>
        ) : signedIn ? (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!online || submit.isPending || value.trim() === ""} onClick={() => submit.mutate(value)}>
            <Send aria-hidden="true" />
            {submit.isPending ? t(LW.judging) : t(LW.submit)}
          </button>
        ) : (
          <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`} className="ln-btn ln-btn-sm ln-btn-pri">
            {t(LW.signInToRun)}
          </ScreenLink>
        )}
      </div>
    </>
  );
}

/* ---------------- Sahayak's pane: its panel is LearnSahayak.tsx (K2-6) ---------------- */

function SahayakPane({
  open,
  onClose,
  about,
  code,
}: {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly about: SahayakAbout;
  readonly code: () => { readonly language: string; readonly source: string } | undefined;
}) {
  const { t } = useLearn();
  const closer = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) closer.current?.focus({ preventScroll: true });
  }, [open]);
  return (
    <>
      <div className="kit-pane-h lw-ai-h">
        {open ? <img src={art("sahayak")} alt="" width="30" height="30" /> : null}
        <h2 className="ln-h3 ln-grow">{t(T.sahayak)}</h2>
        <button ref={closer} type="button" className="ln-icon-btn ln-sm" onClick={onClose} aria-label={t(T.close)} title={t(T.close)}>
          <X aria-hidden="true" />
        </button>
      </div>
      {/* Read only while the pane is open: a closed pane asks the API for nothing. */}
      {open ? (
        <Broken>
          <Suspense fallback={<Loading />}>
            <SahayakPanel about={about} code={code} />
          </Suspense>
        </Broken>
      ) : null}
    </>
  );
}

