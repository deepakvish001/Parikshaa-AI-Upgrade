import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, FocusBar, PaneHead, Panes, PHONE_QUERY, useMedia, usePanes, type KitLink } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { limitsFor, type CandidateCodeQuestion, type CandidateQuestion } from "@parikshaa/core/browser";
import { ApiError, type RunOutcome } from "../api.ts";
import { argumentsOf, LANGUAGE_NAMES, memory, readCodeAnswer, starterIn } from "../components/code-meta.ts";
import type { Problem, Submission, TutorAnswer, Verdict } from "../practice/client.ts";
import { ChoiceField, statementBody } from "./choice.tsx";
import { ScreenLink, useLearn, type SahayakAbout } from "./context.tsx";
import { Failed, Loading, Offline, SoonTag, useAiSoon, useLearnData, useLearnQuery, useOnline, useProblem, useSubmissions, useTutor, waitingForNetwork } from "./data.tsx";
import { BookOpen, CodeXml, Database, icon, Lightbulb, Lock, Sparkles, Table2 } from "./icons.tsx";
import { forLanguage, type CodeLang } from "./code-language.ts";
import { courseFromAddress, langOfCourse } from "./launch.ts";
import { PROBLEM_SCREEN, type Tri } from "./screens.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf } from "./text-lang.ts";
import { AI, fill, T } from "./text.ts";
import { QuestionFigures, RichSourcesProvider, RichText, sourcesOf } from "./visuals.tsx";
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
 * backend yet): the mock's smallest failing test, faster-than percentages,
 * the task timer, likes, and "report a mistake".
 *
 * An SQL problem (K2-7: a code problem in the language `sql`) opens in the
 * same panes: its tables (columns and types) and each example's rows, the
 * query in the same editor, and results as tables, the learner's beside the
 * expected; a query error is the database's own words. That part is
 * LearnSql.tsx, a chunk of its own; until it loads, the plain text shows.
 */

export const LW = {
  back: ["Back", "Wapas", "वापस"],
  problem: ["Problem", "Problem", "प्रश्न"],
  code: ["Code", "Code", "कोड"],
  answer: ["Answer", "Jawab", "उत्तर"],
  panesTabs: ["Workspace panes", "Workspace ke pane", "कार्यक्षेत्र के पैन"],
  show: ["Show {pane}", "{pane} dikhao", "{pane} दिखाएँ"],
  hide: ["Hide {pane}", "{pane} chhupao", "{pane} छिपाएँ"],
  resize: ["Resize {a} and {b}", "{a} aur {b} ka size badlo", "{a} और {b} का आकार बदलें"],
  paneToggles: ["Panes", "Pane", "पैन"],
  tabStatement: ["Problem", "Problem", "प्रश्न"],
  tabEditorial: ["Editorial", "Editorial", "हल"],
  tabSubmissions: ["Submissions", "Submissions", "सबमिशन"],
  tabNote: ["My note", "Mera note", "मेरा नोट"],
  noteNone: ["No note on this problem yet: the one line you would want before an interview.", "Is problem par abhi note nahi: wo ek line likho jo interview se pehle chahiye.", "इस प्रश्न पर अभी नोट नहीं: वह एक पंक्ति लिखें जो इंटरव्यू से पहले चाहिए।"],
  noteWrite: ["Write a note", "Note likho", "नोट लिखें"],
  noteEdit: ["Edit", "Badlo", "बदलें"],
  noteSave: ["Save", "Save karo", "सहेजें"],
  noteCancel: ["Cancel", "Rehne do", "रहने दें"],
  noteText: ["Your note, in Markdown", "Aapka note, Markdown me", "आपका नोट, Markdown में"],
  noteHint: ["Saved to Notes; revision shows it with this problem. An empty note is deleted.", "Notes me save hota hai; revision me is problem ke saath dikhta hai. Khaali note mit jaata hai.", "नोट्स में सहेजा जाता है; दोहराई में इस प्रश्न के साथ दिखता है। ख़ाली नोट मिट जाता है।"],
  noteSaved: ["Note saved.", "Note save ho gaya.", "नोट सहेजा गया।"],
  noteSignIn: ["Sign in to keep a note on this problem", "Is problem par note ke liye sign in karo", "इस प्रश्न पर नोट के लिए साइन इन करें"],
  easy: ["Easy", "Aasaan", "आसान"],
  medium: ["Medium", "Medium", "मध्यम"],
  hard: ["Hard", "Mushkil", "कठिन"],
  solvedBy: ["Solved by {n}", "{n} ne solve kiya", "{n} ने हल किया"],
  acceptance: ["{p}% of submissions accepted", "{p}% submissions accepted", "{p}% सबमिशन स्वीकृत"],
  stSolved: ["Solved", "Solve kiya", "हल किया"],
  stTried: ["Tried, not solved", "Koshish ki, solve nahi", "कोशिश की, हल नहीं"],
  inputFormat: ["Input", "Input", "इनपुट"],
  outputFormat: ["Output", "Output", "आउटपुट"],
  constraints: ["Constraints", "Constraints", "सीमाएँ"],
  example: ["Example {n}", "Example {n}", "उदाहरण {n}"],
  input: ["Input", "Input", "इनपुट"],
  output: ["Output", "Output", "आउटपुट"],
  why: ["Why", "Kyun", "क्यों"],
  hints: ["Hints", "Hints", "संकेत"],
  hintN: ["Hint {n}", "Hint {n}", "संकेत {n}"],
  openHint: ["Open hint {n}", "Hint {n} kholo", "संकेत {n} खोलें"],
  free: ["free", "free", "मुफ़्त"],
  credits: ["{n} credits", "{n} credits", "{n} क्रेडिट"],
  hintsNote: [
    "Each hint says a little more; the last is the worked solution. Opened hints stay here.",
    "Har hint thoda aur batata hai; aakhri me poora hal. Khole hue hint yahin rehte hain.",
    "हर संकेत थोड़ा और बताता है; आख़िरी में पूरा हल। खोले संकेत यहीं रहते हैं।",
  ],
  hintsDone: ["Every hint is open.", "Saare hint khul gaye.", "सारे संकेत खुल गए।"],
  hintLater: [
    "The last hint, the worked solution, opens after {n} wrong submissions.",
    "Aakhri hint (poora hal) {n} galat submit ke baad khulta hai.",
    "आख़िरी संकेत (पूरा हल) {n} ग़लत सबमिशन के बाद खुलता है।",
  ],
  hintSignIn: ["Sign in to open hints", "Hint kholne ke liye sign in karo", "संकेत खोलने के लिए साइन इन करें"],
  noCredits: ["Not enough credits for this hint.", "Is hint ke liye credits kam hain.", "इस संकेत के लिए क्रेडिट कम हैं।"],
  getCredits: ["Get credits on the current site", "Credits abhi wali site par lo", "क्रेडिट मौजूदा साइट पर लें"],
  tutorClosed: ["Hints are closed while a contest with this problem runs.", "Is problem wala contest chal raha hai; tab tak hint band.", "इस प्रश्न वाली प्रतियोगिता चल रही है; तब तक संकेत बंद।"],
  tutorOff: ["Hints are not available on this site.", "Is site par hint nahi milte.", "इस साइट पर संकेत नहीं मिलते।"],
  editorialLocked: [
    "The editorial opens once you solve this problem, or after {n} wrong submissions.",
    "Editorial solve karne par khulta hai, ya {n} galat submit ke baad.",
    "हल प्रश्न हल करने पर खुलता है, या {n} ग़लत सबमिशन के बाद।",
  ],
  editorialTries: ["Wrong submissions so far: {done} of {n}.", "Abhi tak galat submit: {n} me se {done}.", "अब तक ग़लत सबमिशन: {n} में से {done}।"],
  editorialContest: ["The editorial is closed while the contest runs.", "Contest chalte waqt editorial band hai.", "प्रतियोगिता के दौरान हल बंद है।"],
  noEditorial: ["This problem has no editorial yet.", "Is problem ka editorial abhi nahi.", "इस प्रश्न का हल अभी नहीं।"],
  copy: ["Copy", "Copy", "कॉपी"],
  copied: ["Copied", "Copy ho gaya", "कॉपी हुआ"],
  noSubs: ["No submissions yet. Yours show here, newest first.", "Abhi koi submission nahi. Aapke yahan dikhenge, naya pehle.", "अभी कोई सबमिशन नहीं। आपके यहाँ दिखेंगे, नया पहले।"],
  subsSignIn: ["Sign in to see your submissions", "Apne submissions dekhne ke liye sign in karo", "अपने सबमिशन देखने के लिए साइन इन करें"],
  subN: ["Submission {n}", "Submission {n}", "सबमिशन {n}"],
  testsPassed: ["{passed}/{total} tests", "{passed}/{total} test", "{passed}/{total} टेस्ट"],
  loadCode: ["Put this code in the editor", "Ye code editor me daalo", "यह कोड एडिटर में डालें"],
  loadConfirm: ["Replace the code in the editor with this submission's?", "Editor ka code is submission ke code se badal dein?", "एडिटर का कोड इस सबमिशन के कोड से बदल दें?"],
  loaded: ["That submission's code is in the editor.", "Us submission ka code editor me aa gaya.", "उस सबमिशन का कोड एडिटर में आ गया।"],
  language: ["Language", "Bhasha", "भाषा"],
  // P35u: the time limit of the language in the Code pane, per test.
  tl: ["TL {ms} ms", "TL {ms} ms", "TL {ms} ms"],
  tlName: ["Time limit per test in this language: {ms} ms", "Is bhasha me har test ki time limit: {ms} ms", "इस भाषा में हर टेस्ट की समय सीमा: {ms} ms"],
  reset: ["Back to the starter code", "Starter code par wapas", "स्टार्टर कोड पर वापस"],
  resetConfirm: ["Replace your code with the starter code?", "Apna code hata kar starter code lagayein?", "अपना कोड हटाकर स्टार्टर कोड लगाएँ?"],
  editor: ["Your code", "Aapka code", "आपका कोड"],
  saved: ["Draft saved on this device", "Draft is device par save", "ड्राफ़्ट इस डिवाइस पर सहेजा"],
  run: ["Run", "Chalao", "चलाएँ"],
  running: ["Running…", "Chal raha hai…", "चल रहा है…"],
  submit: ["Submit", "Submit", "जमा करें"],
  judging: ["Judging…", "Jaanch rahe hain…", "जाँच रहे हैं…"],
  shortcuts: ["Ctrl+Enter runs, Ctrl+' submits", "Ctrl+Enter chalata, Ctrl+' submit karta", "Ctrl+Enter चलाता, Ctrl+' जमा करता"],
  signInToRun: ["Sign in to run and submit", "Chalane aur submit ke liye sign in karo", "चलाने और जमा करने के लिए साइन इन करें"],
  offline: ["Offline: your code stays on this device; Run and Submit wait for the network.", "Offline: code is device par hai; Run aur Submit net ka intezaar karenge.", "ऑफ़लाइन: कोड इस डिवाइस पर है; चलाना और जमा करना नेट का इंतज़ार करेंगे।"],
  console: ["Tests and result", "Tests aur nateeja", "टेस्ट और परिणाम"],
  testcase: ["Testcase", "Testcase", "टेस्टकेस"],
  result: ["Result", "Nateeja", "परिणाम"],
  caseN: ["Case {n}", "Case {n}", "केस {n}"],
  custom: ["Your input", "Apna input", "अपना इनपुट"],
  customStdin: ["Input, as your program reads it", "Input, jaise program padhta hai", "इनपुट, जैसे प्रोग्राम पढ़ता है"],
  runNote: [
    "Run tries your code on the examples and records nothing. Submit judges it on every test.",
    "Run code ko examples par chalata hai, kuch record nahi hota. Submit har test par jaanchta hai.",
    "चलाएँ कोड को उदाहरणों पर चलाता है, कुछ दर्ज नहीं होता। जमा करें हर टेस्ट पर जाँचता है।",
  ],
  nothingYet: ["Run or submit to see the result here.", "Run ya Submit karo, nateeja yahan dikhega.", "चलाएँ या जमा करें, परिणाम यहाँ दिखेगा।"],
  passed: ["Accepted", "Accepted", "स्वीकृत"],
  wrong_answer: ["Wrong answer", "Galat jawab", "ग़लत उत्तर"],
  time_limit: ["Time limit exceeded", "Time limit paar", "समय सीमा पार"],
  memory_limit: ["Memory limit exceeded", "Memory limit paar", "मेमोरी सीमा पार"],
  runtime_error: ["Runtime error", "Runtime error", "रनटाइम त्रुटि"],
  output_limit: ["Output limit exceeded", "Output limit paar", "आउटपुट सीमा पार"],
  checker_error: ["Could not be checked", "Jaancha nahi ja saka", "जाँचा नहीं जा सका"],
  compile_error: ["Compile error", "Compile error", "कंपाइल त्रुटि"],
  ran: ["Ran", "Chal gaya", "चल गया"],
  verdictOther: ["Not accepted", "Accepted nahi", "स्वीकृत नहीं"],
  passedOf: ["{passed} of {total} tests pass", "{total} me se {passed} test pass", "{total} में से {passed} टेस्ट पास"],
  examplesPass: ["{passed} of {total} examples pass", "{total} me se {passed} examples pass", "{total} में से {passed} उदाहरण पास"],
  testN: ["Test {n}", "Test {n}", "टेस्ट {n}"],
  hiddenTestN: ["Test {n} (hidden)", "Test {n} (chhupa)", "टेस्ट {n} (छिपा)"],
  failingTest: ["The first failing test: test {n}", "Pehla fail test: test {n}", "पहला फ़ेल टेस्ट: टेस्ट {n}"],
  hiddenNote: [
    "This test is hidden: its input is not shown, so no answer can be fitted to it.",
    "Ye test chhupa hai: iska input nahi dikhta, taaki jawab us par fit na kiya ja sake.",
    "यह टेस्ट छिपा है: इसका इनपुट नहीं दिखता, ताकि उत्तर उस पर फ़िट न किया जा सके।",
  ],
  stoppedFailures: [
    "The judge stops at the first failing test: the tests after it were not run.",
    "Judge pehle fail test par ruk jaata hai: uske baad ke tests nahi chale.",
    "जज पहले फ़ेल टेस्ट पर रुक जाता है: उसके बाद के टेस्ट नहीं चले।",
  ],
  stoppedWall: [
    "Not run: every test before it passed, but the judge's time for one submission ran out first. A faster program passes.",
    "Nahi chala: isse pehle ke sab tests pass hue, par ek submission ke liye judge ka samay pehle khatam ho gaya. Tez program pass hoga.",
    "नहीं चला: इससे पहले के सब टेस्ट पास हुए, पर एक सबमिशन के लिए जज का समय पहले ख़त्म हो गया। तेज़ प्रोग्राम पास होगा।",
  ],
  yours: ["Yours", "Aapka", "आपका"],
  expected: ["Expected", "Sahi", "सही"],
  printed: ["Printed", "Print kiya", "प्रिंट किया"],
  stderr: ["Errors", "Errors", "त्रुटियाँ"],
  checker: ["The checker says", "Checker kehta hai", "चेकर कहता है"],
  noOutput: ["(nothing)", "(kuch nahi)", "(कुछ नहीं)"],
  timeUsed: ["{ms} ms", "{ms} ms", "{ms} ms"],
  askWhy: ["Why does it fail? Ask", "Fail kyun? Poochho", "फ़ेल क्यों? पूछें"],
  readEditorial: ["Read the editorial", "Editorial padho", "हल पढ़ें"],
  coins: ["+{n} coins", "+{n} coins", "+{n} सिक्के"],
  firstSolve: ["Your first solve of this problem.", "Is problem ka aapka pehla solve.", "इस प्रश्न का आपका पहला हल।"],
  busy: ["The judge could not run this just now. Your code is safe here; try again in a minute.", "Judge abhi ise chala nahi paya. Code yahan safe hai; ek minute baad phir koshish karo.", "जज अभी इसे चला नहीं पाया। कोड यहाँ सुरक्षित है; एक मिनट बाद फिर कोशिश करें।"],
  queued: ["No network: the submission is kept on this device and goes when you are online.", "Net nahi: submission is device par rakha, online hote hi jayega.", "नेट नहीं: सबमिशन इस डिवाइस पर रखा है, ऑनलाइन होते ही जाएगा।"],
  yourAnswer: ["Your answer", "Aapka jawab", "आपका उत्तर"],
  correct: ["Correct", "Sahi", "सही"],
  incorrect: ["Not correct", "Sahi nahi", "सही नहीं"],
  notFoundTitle: ["No problem at this address", "Is pate par koi problem nahi", "इस पते पर कोई प्रश्न नहीं"],
  notFoundBody: ["It may have been moved or taken down. Practice has every problem.", "Shayad hata ya badal diya gaya. Abhyas me har problem hai.", "शायद हटा या बदल दिया गया। अभ्यास में हर प्रश्न है।"],
  toProblems: ["Open Practice", "Abhyas kholo", "अभ्यास खोलें"],
  // SQL (K2-7)
  query: ["Query", "Query", "क्वेरी"],
  queryEditor: ["Your query", "Aapki query", "आपकी क्वेरी"],
  queryError: ["Query error", "Query me error", "क्वेरी में त्रुटि"],
  tables: ["Tables", "Tables", "तालिकाएँ"],
  tablesNote: [
    "Each test makes these tables afresh, with rows of its own; your query runs on SQLite.",
    "Har test ye tables nayi banata hai, apni rows ke saath; query SQLite par chalti hai.",
    "हर टेस्ट ये तालिकाएँ नए सिरे से बनाता है, अपनी पंक्तियों के साथ; क्वेरी SQLite पर चलती है।",
  ],
  rowsOut: ["Result", "Nateeja", "परिणाम"],
  customTables: ["Your tables", "Apni tables", "अपनी तालिकाएँ"],
  customSql: ["Your tables, as the SQL that makes and fills them", "Apni tables, unhe banane aur bharne wali SQL", "अपनी तालिकाएँ, उन्हें बनाने और भरने वाली SQL"],
  sqlRunNote: [
    "Run tries your query on the examples' tables and records nothing. Submit judges it on every test's tables, the hidden ones too.",
    "Run query ko examples ki tables par chalata hai, kuch record nahi hota. Submit har test ki tables par jaanchta hai, chhupe test bhi.",
    "चलाएँ क्वेरी को उदाहरणों की तालिकाओं पर चलाता है, कुछ दर्ज नहीं होता। जमा करें हर टेस्ट की तालिकाओं पर जाँचता है, छिपे टेस्ट भी।",
  ],
} as const satisfies Record<string, Tri>;

type Pane = "stmt" | "code" | "ai";
type Side = "statement" | "editorial" | "submissions" | "note";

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
 * loaded only when a code problem opens; a plain text box stands in until then.
 */
const CodeEditor = lazy(() => import("../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })));
/** SQL's tables and results (K2-7), a chunk of its own: loaded when an SQL problem opens. */
const sqlChunk = () => import("./LearnSql.tsx");
const SqlSchema = lazy(() => sqlChunk().then((m) => ({ default: m.SqlSchema })));
const SqlSetup = lazy(() => sqlChunk().then((m) => ({ default: m.SqlSetup })));
const SqlRows = lazy(() => sqlChunk().then((m) => ({ default: m.SqlRows })));
const SqlCompare = lazy(() => sqlChunk().then((m) => ({ default: m.SqlCompare })));
/** An SQL problem: a code problem in the language `sql`. */
export const isSql = (question: CandidateQuestion): boolean => question.kind === "code" && question.language === "sql";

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
function saveDraft(site: string, slug: string, value: string): void {
  try {
    localStorage.setItem(draftKey(site, slug), value);
  } catch {
    // A private window: the draft lasts this page.
  }
}

/**
 * The code language of the course the problem was opened in (`?course=`,
 * launch.ts), read once: a problem with no draft opens in it where it offers
 * it, and its editorial shows that language's code only (`forLanguage`). The
 * picker still offers every language the problem has.
 */
const useCourseLang = (): CodeLang | null => useState(() => langOfCourse(courseFromAddress()))[0];

/** Where signing in comes back to: the problem, in the course it was opened in. */
const problemNext = (slug: string): string => {
  const course = courseFromAddress();
  return `problems/${slug}${course === null ? "" : `?course=${course}`}`;
};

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
  const backLink: KitLink = {
    href: href(back),
    label: t(LW.back),
    onNavigate: (event) => {
      event.preventDefault();
      go(back);
    },
  };
  const bar = (title: string, sub?: string, right?: ReactNode) => <FocusBar back={backLink} title={title} {...(sub === undefined ? {} : { sub })} right={right} more={more} />;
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
            <ScreenLink to="practice" className="ln-btn ln-btn-pri">
              {t(LW.toProblems)}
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
  return <Loaded problem={problem.data} refetch={problem.refetch} bar={bar} ai={ai} setAi={setAi} />;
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
  readonly bar: (title: string, sub?: string, right?: ReactNode) => ReactNode;
  readonly ai: boolean;
  readonly setAi: (open: boolean) => void;
}) {
  const { t, site } = useLearn();
  const panes = usePanes<"stmt" | "code">({ stmt: true, code: true });
  const [phoneTab, setPhoneTab] = useState<Pane>("code");
  const [side, setSide] = useState<Side>("statement");
  const [value, setValue] = useState(() => loadDraft(site, problem.slug));
  const preferred = useCourseLang();
  const change = (next: string) => {
    setValue(next);
    saveDraft(site, problem.slug, next);
  };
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
  const sources = useMemo(() => sourcesOf({ kind: "problem", slug: problem.slug }, problem, { codeLang, refetch: () => void refetch() }), [problem, codeLang, refetch]);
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
  const sub = [t(LW[problem.difficulty]), ...problem.tags.slice(0, 2)].join(" · ");
  const toggles = (
    <div className="lw-toggles" role="group" aria-label={t(LW.paneToggles)}>
      {(["stmt", "code", "ai"] as const).map((id) => (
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
      {bar(problem.title, sub, toggles)}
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
            content: <ProblemPane problem={problem} side={side} setSide={setSide} onClose={() => panes.toggle("stmt")} onLoad={change} />,
          },
          {
            id: "code",
            label: labels.code,
            icon: icons.code,
            weight: 0.42,
            min: 380,
            content: code ? (
              <CodePane problem={problem} question={problem.question as CandidateCodeQuestion} preferred={preferred} value={value} onChange={change} onClose={() => panes.toggle("code")} onAskWhy={openAi} onEditorial={() => setSide("editorial")} />
            ) : (
              <AnswerPane problem={problem} value={value} onChange={change} onClose={() => panes.toggle("code")} onAskWhy={openAi} onEditorial={() => setSide("editorial")} />
            ),
          },
          { id: "ai", label: aiPane, tab: aiTab, icon: icons.ai, tone: "ai", weight: 0.3, min: 320, rail: false, content: <SahayakPane open={ai} onClose={closeAi} about={{ kind: "problem", slug: problem.slug, title: problem.title, why }} code={draftCode} /> },
        ]}
      />
    </div>
  );
  return <RichSourcesProvider value={sources}>{page}</RichSourcesProvider>;
}

/* ---------------- the problem pane: statement, editorial, submissions ---------------- */

function ProblemPane({
  problem,
  side,
  setSide,
  onClose,
  onLoad,
}: {
  readonly problem: Problem;
  readonly side: Side;
  readonly setSide: (side: Side) => void;
  readonly onClose: () => void;
  readonly onLoad: (value: string) => void;
}) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const id = useId();
  const submissions = useSubmissions(signedIn ? problem.slug : null);
  // The statement's reading language: `EN | HG` in the pane's head; on a phone, where the head is the tabs', atop the statement (as the mock).
  const phone = useMedia(PHONE_QUERY);
  const tabs: readonly [Side, Tri, ReactNode][] = [
    ["statement", LW.tabStatement, <FileText key="i" />],
    ["editorial", LW.tabEditorial, <BookOpen key="i" />],
    ["submissions", LW.tabSubmissions, null],
    ["note", LW.tabNote, null],
  ];
  const count = submissions.data?.length ?? 0;
  const onKey = (event: KeyboardEvent, index: number) => {
    const to = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index - 1 + tabs.length) % tabs.length : null;
    if (to === null) return;
    event.preventDefault();
    setSide(tabs[to]![0]);
    document.getElementById(`${id}-tab-${tabs[to]![0]}`)?.focus();
  };
  return (
    <>
      <PaneHead onClose={onClose} closeLabel={fill(t(LW.hide), { pane: t(LW.problem) })}>
        <div className="lw-tabs" role="tablist" aria-label={t(LW.problem)}>
          {tabs.map(([name, label, glyph], index) => (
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
              {name === "submissions" && count > 0 ? <span className="lw-count">{count}</span> : null}
            </button>
          ))}
        </div>
        {side === "statement" && !phone ? <TextLangSwitch compact languages={problem.textLanguages} served={problem.textLanguage} className="lw-tl" /> : null}
      </PaneHead>
      <div className="lw-body" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${side}`} tabIndex={0}>
        {side === "statement" ? (
          <Statement problem={problem} langSwitch={phone} />
        ) : side === "editorial" ? (
          <Editorial problem={problem} failures={(submissions.data ?? []).filter((s) => s.status !== "passed").length} />
        ) : side === "submissions" ? (
          <Submissions problem={problem} onLoad={onLoad} />
        ) : (
          <ProblemNote slug={problem.slug} />
        )}
      </div>
    </>
  );
}

function Statement({ problem, langSwitch = false }: { readonly problem: Problem; readonly langSwitch?: boolean }) {
  const { t } = useLearn();
  const q = problem.question;
  const copy = { label: t(LW.copy), done: t(LW.copied) };
  const percent = problem.acceptance === null ? null : Math.round(problem.acceptance * 100);
  return (
    <div className="lw-stmt">
      <h2 className="lw-stmt-h" data-content lang={langOf(problem.textLanguage)}>
        {problem.title}
      </h2>
      <div className="lw-meta">
        <span className={`ln-badge lw-lvl lw-lvl-${problem.difficulty}`}>{t(LW[problem.difficulty])}</span>
        {problem.status === "solved" ? (
          <span className="ln-badge ln-tone-tick">
            <CircleCheck aria-hidden="true" />
            {t(LW.stSolved)}
          </span>
        ) : problem.status === "attempted" ? (
          <span className="ln-badge">{t(LW.stTried)}</span>
        ) : null}
        {problem.tags.map((tag) => (
          <span key={tag} className="ln-badge lw-tag">
            {tag}
          </span>
        ))}
        <span className="ln-faint lw-small">
          {fill(t(LW.solvedBy), { n: problem.solvedBy })}
          {percent === null ? null : ` · ${fill(t(LW.acceptance), { p: percent })}`}
        </span>
      </div>
      {langSwitch ? <TextLangSwitch compact languages={problem.textLanguages} served={problem.textLanguage} /> : null}
      <div className="ln-md" data-content lang={langOf(problem.textLanguage)}>
        <RichText source={statementBody(q.stem, problem.title)} copy={copy} />
        <QuestionFigures images={q.images} />
      </div>
      {q.kind === "code" ? <CodeSections question={q} /> : null}
      <Hints problem={problem} />
    </div>
  );
}

function CodeSections({ question }: { readonly question: CandidateCodeQuestion }) {
  const { t } = useLearn();
  const sql = isSql(question);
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
      {question.samples.map((sample, i) => (
        <section key={i} className="lw-part">
          <h3 className="lw-part-h">{fill(t(LW.example), { n: i + 1 })}</h3>
          <dl className="lw-ex">
            <dt>{t(sql ? LW.tables : LW.input)}</dt>
            <dd>
              <Input question={question} input={sample.input} />
            </dd>
            <dt>{t(sql ? LW.rowsOut : LW.output)}</dt>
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
                <dt>{t(LW.why)}</dt>
                <dd className="ln-md" data-content>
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
  const { t, site, lang } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const tutor = useTutor(problem.slug, signedIn && problem.contest === null);
  const soon = useAiSoon();
  const preferred = useCourseLang();
  const hint = useMutation({
    mutationFn: (): Promise<TutorAnswer> => {
      const draft = readCodeAnswer(loadDraft(site, problem.slug), problem.question.kind === "code" ? (problem.question as CandidateCodeQuestion) : CODELESS, preferred);
      return client.hint(problem.slug, lang === "hi" ? "hi" : "en", problem.question.kind === "code" && draft.source.trim() !== "" ? draft : undefined);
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
          <ScreenLink to={`signin?next=${encodeURIComponent(problemNext(problem.slug))}`}>{t(LW.hintSignIn)}</ScreenLink>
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
              <Markdown source={entry.answer} />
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
  const lang = useCourseLang();
  const editorial = useMemo(() => (problem.editorial === null ? null : forLanguage(problem.editorial, lang)), [problem.editorial, lang]);
  if (editorial === null) {
    if (!problem.editorialLocked) return <Empty icon={<BookOpen />} title={t(LW.noEditorial)} headingLevel={3} />;
    return (
      <div className="lw-locked">
        <Lock aria-hidden="true" />
        <p>{problem.contest !== null ? t(LW.editorialContest) : fill(t(LW.editorialLocked), { n: 3 })}</p>
        {problem.contest !== null ? null : <p className="ln-faint lw-small">{fill(t(LW.editorialTries), { done: Math.min(failures, 3), n: 3 })}</p>}
      </div>
    );
  }
  return (
    <Suspense fallback={<Loading />}>
      <EditorialBrief problem={problem} editorial={editorial} />
    </Suspense>
  );
}

function Submissions({ problem, onLoad }: { readonly problem: Problem; readonly onLoad: (value: string) => void }) {
  const { t, lang, notify } = useLearn();
  const { signedIn } = useLearnData();
  const list = useSubmissions(signedIn ? problem.slug : null);
  const [open, setOpen] = useState<string | null>(null);
  if (!signedIn) {
    return (
      <p className="lw-pad">
        <ScreenLink to={`signin?next=${encodeURIComponent(problemNext(problem.slug))}`} className="ln-btn ln-btn-pri">
          {t(LW.subsSignIn)}
        </ScreenLink>
      </p>
    );
  }
  if (waitingForNetwork(list)) return <Offline waiting />;
  if (list.isPending) return <Loading shape="list" />;
  if (list.isError) return <Failed error={list.error} onRetry={() => void list.refetch()} retrying={list.isFetching} headingLevel={3} />;
  if (list.data.length === 0) return <Empty icon={<Send />} title={t(LW.noSubs)} headingLevel={3} />;
  const when = new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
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
                  {s.total > 0 ? ` · ${fill(t(LW.testsPassed), { passed: s.passed, total: s.total })}` : ""}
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
                  {s.answer}
                </pre>
                <button
                  type="button"
                  className="ln-btn ln-btn-sm"
                  onClick={() => {
                    if (!window.confirm(t(LW.loadConfirm))) return;
                    onLoad(code ? JSON.stringify({ language: s.language ?? (problem.question as CandidateCodeQuestion).language, source: s.answer }) : s.answer);
                    notify({ tone: "ok", text: t(LW.loaded) });
                  }}
                >
                  <RotateCcw aria-hidden="true" />
                  {t(LW.loadCode)}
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
        <ScreenLink to={`signin?next=${encodeURIComponent(problemNext(slug))}`} className="ln-btn ln-btn-pri">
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

/** What a failed run or submit says: kept for later offline, the judge busy, or the shared error. */
function trouble(error: unknown): Tri | null {
  if (error instanceof ApiError && error.code === "queued_offline") return LW.queued;
  if (error instanceof ApiError && (error.status === 503 || error.code === "runner_unavailable" || error.code === "judge_busy")) return LW.busy;
  return null;
}

function CodePane({
  problem,
  question,
  preferred,
  value,
  onChange,
  onClose,
  onAskWhy,
  onEditorial,
}: {
  readonly problem: Problem;
  readonly question: CandidateCodeQuestion;
  /** The language to open in with no draft: the course's (`useCourseLang`), when the problem offers it. */
  readonly preferred: string | null;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onClose: () => void;
  readonly onAskWhy: () => void;
  readonly onEditorial: () => void;
}) {
  const { t, theme, site } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const { language, source } = readCodeAnswer(value, question, preferred);
  const sql = isSql(question);
  // The time limit of the language chosen (P35u): its own, else the problem's (limitsFor, as the judge reads it).
  const tl = limitsFor(question.limits, language).timeMs;
  const [tab, setTab] = useState<"testcase" | "result">("testcase");
  const [picked, setPicked] = useState<number | "custom">(question.samples.length > 0 ? 0 : "custom");
  const [custom, setCustom] = useState(question.samples[0]?.input ?? "");
  const [shown, setShown] = useState<Shown | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const write = (next: { language: string; source: string }) => onChange(JSON.stringify(next));

  const run = useMutation({
    mutationFn: () => client.run(problem.slug, language, source, picked === "custom" ? custom : undefined),
    onMutate: () => setTab("result"),
    onSuccess: (outcome) => setShown({ kind: "run", outcome, custom: picked === "custom" }),
  });
  const submit = useMutation({
    mutationFn: () => client.submit(problem.slug, source, language),
    onMutate: () => setTab("result"),
    onSuccess: async (verdict) => {
      setShown({ kind: "submit", verdict });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const busy = run.isPending || submit.isPending;
  const failed = run.isError ? run.error : submit.isError ? submit.error : null;
  const canAct = signedIn && online && !busy && source.trim() !== "";
  const doRun = () => {
    if (!canAct) return;
    submit.reset();
    run.mutate();
  };
  const doSubmit = () => {
    if (!canAct) return;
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

  const plain = (
    <textarea className="lw-plain" aria-label={t(sql ? LW.queryEditor : LW.editor)} spellCheck={false} value={source} onChange={(event) => write({ language, source: event.target.value })} />
  );
  const tabs = [
    ["testcase", LW.testcase],
    ["result", LW.result],
  ] as const;
  const trouble_ = failed === null ? null : trouble(failed);
  return (
    <>
      <PaneHead onClose={onClose} closeLabel={fill(t(LW.hide), { pane: t(sql ? LW.query : LW.code) })}>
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
      </PaneHead>
      <div className="lw-editor" data-content>
        <Suspense fallback={plain}>
          <CodeEditor value={source} language={language} label={t(sql ? LW.queryEditor : LW.editor)} disabled={false} onChange={(next) => write({ language, source: next })} dark={theme === "dark"} completion onRunShortcut={doRun} onSubmitShortcut={doSubmit} />
        </Suspense>
      </div>
      <section className="lw-console" aria-label={t(LW.console)}>
        <div className="lw-console-tabs" role="tablist" aria-label={t(LW.console)}>
          {tabs.map(([name, label]) => (
            <button key={name} type="button" role="tab" id={`${id}-${name}`} aria-selected={tab === name} aria-controls={`${id}-console`} className={tab === name ? "lw-tab lw-on" : "lw-tab"} onClick={() => setTab(name)}>
              {t(label)}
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
          ) : busy ? (
            <p className="ln-faint" role="status">
              {run.isPending ? t(LW.running) : t(LW.judging)}
            </p>
          ) : failed !== null ? (
            trouble_ === null ? (
              <Failed error={failed} onRetry={() => (run.isError ? run.mutate() : submit.mutate())} headingLevel={3} />
            ) : (
              <p className="ln-notice ln-notice-info" role="status">
                {t(trouble_)}
              </p>
            )
          ) : shown === null ? (
            <p className="ln-faint">{t(LW.nothingYet)}</p>
          ) : shown.kind === "run" ? (
            <RunView question={question} outcome={shown.outcome} custom={shown.custom} />
          ) : (
            <VerdictView question={question} verdict={shown.verdict} onAskWhy={onAskWhy} onEditorial={onEditorial} />
          )}
        </div>
      </section>
      <div className="lw-status">
        {online ? (
          <span className="ln-faint lw-small">{t(LW.saved)}</span>
        ) : (
          <span className="lw-small lw-off" role="status">
            {t(LW.offline)}
          </span>
        )}
        <span className="ln-grow" />
        {signedIn ? (
          <>
            <span className="ln-faint lw-small lw-keys">{t(LW.shortcuts)}</span>
            <button type="button" className="ln-btn ln-btn-sm" disabled={!canAct} onClick={doRun} aria-keyshortcuts="Control+Enter">
              <Play aria-hidden="true" />
              {run.isPending ? t(LW.running) : t(LW.run)}
            </button>
            <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={!canAct} onClick={doSubmit} aria-keyshortcuts="Control+'">
              <Send aria-hidden="true" />
              {submit.isPending ? t(LW.judging) : t(LW.submit)}
            </button>
          </>
        ) : (
          <ScreenLink to={`signin?next=${encodeURIComponent(problemNext(problem.slug))}`} className="ln-btn ln-btn-sm ln-btn-pri">
            {t(LW.signInToRun)}
          </ScreenLink>
        )}
      </div>
    </>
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
function VerdictView({ question, verdict, onAskWhy, onEditorial }: { readonly question: CandidateCodeQuestion; readonly verdict: Verdict; readonly onAskWhy: () => void; readonly onEditorial: () => void }) {
  const { t } = useLearn();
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
                  <span className="ln-sr">
                    {fill(t(c.visible ? LW.testN : LW.hiddenTestN), { n: c.number })}: {t(verdictWord(c.status, sql))}
                  </span>
                </li>
              ))}
            </ol>
          )}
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
    </div>
  );
}

/* ---------------- a choice or number problem's answer ---------------- */

function AnswerPane({
  problem,
  value,
  onChange,
  onClose,
  onAskWhy,
  onEditorial,
}: {
  readonly problem: Problem;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onClose: () => void;
  readonly onAskWhy: () => void;
  readonly onEditorial: () => void;
}) {
  const { t, site } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const q: CandidateQuestion = problem.question;
  const outcome = useRef<HTMLDivElement>(null);
  const submit = useMutation({
    mutationFn: (answer: string) => client.submit(problem.slug, answer),
    onSuccess: async () => {
      outcome.current?.focus({ preventScroll: true });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const why = submit.isError ? trouble(submit.error) : null;
  return (
    <>
      <PaneHead onClose={onClose} closeLabel={fill(t(LW.hide), { pane: t(LW.answer) })}>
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
            </div>
          )}
          {!submit.isError ? null : why === null ? (
            <Failed error={submit.error} onRetry={() => submit.mutate(value)} headingLevel={3} />
          ) : (
            <p className="ln-notice ln-notice-info" role="status">
              {t(why)}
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
        {signedIn ? (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={!online || submit.isPending || value.trim() === ""} onClick={() => submit.mutate(value)}>
            <Send aria-hidden="true" />
            {submit.isPending ? t(LW.judging) : t(LW.submit)}
          </button>
        ) : (
          <ScreenLink to={`signin?next=${encodeURIComponent(problemNext(problem.slug))}`} className="ln-btn ln-btn-sm ln-btn-pri">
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
        <Sparkles aria-hidden="true" />
        <h2 className="ln-h3 ln-grow">{t(T.sahayak)}</h2>
        <button ref={closer} type="button" className="ln-icon-btn ln-sm" onClick={onClose} aria-label={t(T.close)} title={t(T.close)}>
          <X aria-hidden="true" />
        </button>
      </div>
      {/* Read only while the pane is open: a closed pane asks the API for nothing. */}
      {open ? (
        <Suspense fallback={<Loading />}>
          <SahayakPanel about={about} code={code} />
        </Suspense>
      ) : null}
    </>
  );
}

