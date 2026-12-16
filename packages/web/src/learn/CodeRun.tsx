import { lazy, Suspense, useCallback, useId, useRef, useState, type ComponentProps, type ComponentType, type KeyboardEvent, type LazyExoticComponent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useMutation } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import type { CodeAction, CodeText } from "@parikshaa/brand/markdown";
import { Drawer } from "@parikshaa/brand/ui";
import { ApiError, type RunOutcome } from "../api.ts";
import type { CodeEditor as TheEditor } from "../components/CodeEditor.tsx";
import { LANGUAGE_NAMES, memory } from "../components/code-meta.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, hereAsNext, useLearnData, useOnline } from "./data.tsx";
import { icon } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { D, fill } from "./text.ts";
import "./code-run.css";

/**
 * A lesson's code, run as the learner has it (STAGING-FINISH 3D; tracker rows 142v, 142y): a "Run" beside each block
 * of the lesson's code in a language the judge runs, which opens a side tab with that code in the editor, a box for
 * what the program reads, and what it printed. The API is lane 2C's `POST /lessons/<lesson>/run` (prep-routes.ts,
 * `client.runLesson`): only in a language the lesson's code is in, behind the lesson's lock, 2 s and 256 MB, at a
 * problem's Run's rate; nothing is recorded or judged.
 *
 * A Run is offered only for code that runs as it stands (`runnable`): a C or C++ block with a `main`, a Java one with
 * a `class Main` and its `main` (the runner compiles Main.java as it is), Python and JavaScript as they are. A
 * fragment in a lesson's text (a loop, a line, a mistake to spot) gets no Run: run, it could only fail to compile.
 * The input box starts with the input the lesson gives for the code where its text gives it (brand Markdown's
 * `CodeText.input`: an "Input:" block after the code, as publishing writes one), and says so when the code reads
 * input and the box is empty.
 *
 * The lesson's page draws its Markdown through this, which gives it the brand renderer's `codeAction`. Best as a
 * chunk of its own (about 5.3 KB gzipped, and its CSS), fetched as the lesson's chunk is, with the same text drawn
 * plain (no Run) until it is here, as Markdown draws code until the code view's chunk is; and where the chunk does not
 * come (offline, a deploy since the page loaded), plain for good, rather than a page that breaks (Learn has no error
 * boundary: a lazy import that fails takes the whole page down):
 *
 *     const CodeRun = lazy<ComponentType<CodeRunProps>>(() =>
 *       import("./CodeRun.tsx").then(
 *         (m) => ({ default: m.CodeRun }),
 *         () => ({ default: ({ children }: CodeRunProps) => children(() => null) }),
 *       ),
 *     );
 *     const text = (codeAction?: CodeAction) => <Markdown source={body} headingBase={1} codeLines copy={copy} codeAction={codeAction} />;
 *     <Suspense fallback={text()}>
 *       <CodeRun lesson={lesson.slug} next={next}>{text}</CodeRun>
 *     </Suspense>
 *
 * (`CodeRunProps` imported as a type only, `import type { CodeRunProps } from "./CodeRun.tsx"`, so the import stays
 * the chunk's.)
 *
 * The side tab is the kit's drawer, drawn into the page's body (a portal), so it takes neither the lesson's `lang` nor
 * its `data-content` wherever the page puts this; focus goes in when it opens and back to the "Run" that opened it.
 * The editor (CodeEditor's chunk, the problem workspace's) is fetched only when a learner opens it, and never for one
 * signed out: the side tab asks them to sign in instead. Where its chunk does not come, the side tab has a plain text
 * box in its place (`lazyEditor`), and the next one opened asks for it again. Escape in the editor is the editor's
 * (Escape, then Tab, leaves it), not the side tab's: Escape anywhere else closes the side tab. Each block keeps what
 * the learner made of it, and its input, while the page is open, the side tab closed or not.
 */

/** OWN_CODE_LIMITS (packages/api/src/practice.ts): what a lesson's code may use on the runner. */
const LIMITS = { seconds: 2, mb: 256 } as const;

export const CR = {
  run: ["Run", "Chalao", "चलाएँ"],
  runThis: ["Run this {language} code", "Ye {language} code chalao", "यह {language} कोड चलाएँ"],
  title: ["Run the code", "Code chalao", "कोड चलाएँ"],
  about: [
    "Change it and run it on input of your own: up to {seconds} s and {mb} MB, on our server. Nothing is saved or judged.",
    "Badlo aur apne input par chalao: {seconds} s aur {mb} MB tak, hamare server par. Kuch save ya jaancha nahi jaata.",
    "बदलें और अपने इनपुट पर चलाएँ: {seconds} s और {mb} MB तक, हमारे सर्वर पर। कुछ सहेजा या जाँचा नहीं जाता।",
  ],
  close: ["Close", "Band karo", "बंद करें"],
  editor: ["Code to run", "Chalane ka code", "चलाने का कोड"],
  reset: ["Back to the lesson's code", "Lesson ka code wapas", "पाठ का कोड वापस"],
  resetConfirm: ["Go back to the lesson's code? Your changes to it are lost.", "Lesson ka code wapas laayein? Aapke badlav chale jaayenge.", "पाठ का कोड वापस लाएँ? आपके बदलाव चले जाएँगे।"],
  input: ["Input, as your program reads it", "Input, jaise program padhta hai", "इनपुट, जैसे प्रोग्राम पढ़ता है"],
  inputHint: ["Leave it empty if the program reads nothing.", "Program kuch na padhe to khaali chhodo.", "प्रोग्राम कुछ न पढ़े तो ख़ाली छोड़ें।"],
  inputLesson: ["The input the lesson gives this code. Change it to try your own.", "Ye input lesson is code ko deta hai. Apna try karne ke liye badlo.", "यह इनपुट पाठ इस कोड को देता है। अपना आज़माने के लिए बदलें।"],
  inputNeeded: ["This code reads input: type it here, or it gets nothing to read.", "Ye code input padhta hai: yahan likho, warna use padhne ko kuch nahi milega.", "यह कोड इनपुट पढ़ता है: यहाँ लिखें, वरना उसे पढ़ने को कुछ नहीं मिलेगा।"],
  shortcut: ["Ctrl+Enter runs", "Ctrl+Enter chalata", "Ctrl+Enter चलाता"],
  running: ["Running…", "Chal raha hai…", "चल रहा है…"],
  result: ["What it did", "Kya hua", "क्या हुआ"],
  nothingYet: ["Run it to see what it prints.", "Chalao, jo print kare wo yahan dikhega.", "चलाएँ, जो प्रिंट करे वह यहाँ दिखेगा।"],
  ran: ["Ran to the end", "Poora chala", "पूरा चला"],
  compile_error: ["Compile error", "Compile error", "कंपाइल त्रुटि"],
  time_limit: ["Stopped at the {seconds} s limit", "{seconds} s ki limit par roka", "{seconds} s की सीमा पर रोका"],
  memory_limit: ["Stopped at the {mb} MB limit", "{mb} MB ki limit par roka", "{mb} MB की सीमा पर रोका"],
  runtime_error: ["Runtime error", "Runtime error", "रनटाइम त्रुटि"],
  output_limit: ["Printed too much: stopped", "Bahut zyada print kiya: roka", "बहुत ज़्यादा प्रिंट किया: रोका"],
  other: ["It did not run to the end", "Poora nahi chala", "पूरा नहीं चला"],
  output: ["Output", "Output", "आउटपुट"],
  errors: ["Errors", "Errors", "त्रुटियाँ"],
  noOutput: ["(nothing)", "(kuch nahi)", "(कुछ नहीं)"],
  used: ["{ms} ms", "{ms} ms", "{ms} ms"],
  signInTitle: ["Sign in to run code", "Code chalane ke liye sign in karo", "कोड चलाने के लिए साइन इन करें"],
  signInBody: ["Running a lesson's code is free, with an account: it runs on our server.", "Lesson ka code chalana free hai, account ke saath: ye hamare server par chalta hai.", "पाठ का कोड चलाना मुफ़्त है, खाते के साथ: यह हमारे सर्वर पर चलता है।"],
  signInAgain: ["Your session has ended. Sign in again to run code.", "Aapka session khatam ho gaya. Code chalane ke liye phir sign in karo.", "आपका सत्र ख़त्म हो गया। कोड चलाने के लिए फिर साइन इन करें।"],
  offline: ["Offline: your code stays here; Run waits for the network.", "Offline: code yahin hai; Run net ka intezaar karega.", "ऑफ़लाइन: कोड यहीं है; चलाना नेट का इंतज़ार करेगा।"],
  plus: ["This lesson is part of Plus, so its code runs with Plus.", "Ye lesson Plus me hai, isliye iska code Plus ke saath chalta hai.", "यह पाठ प्लस में है, इसलिए इसका कोड प्लस के साथ चलता है।"],
  language: ["This lesson's code does not run in {language} here.", "Is lesson ka code yahan {language} me nahi chalta.", "इस पाठ का कोड यहाँ {language} में नहीं चलता।"],
  nothing: ["This lesson has no code that can be run.", "Is lesson me chalane layak code nahi.", "इस पाठ में चलाने लायक कोड नहीं।"],
  tooMany: ["That was a lot of runs at once. Wait a few seconds, then run it again.", "Ek saath bahut runs ho gaye. Kuch second ruko, phir chalao.", "एक साथ बहुत रन हो गए। कुछ सेकंड रुकें, फिर चलाएँ।"],
  busy: [
    "The code runner could not take this just now. Your code is safe here; try again in a minute.",
    "Code runner abhi ise le nahi paya. Code yahan safe hai; ek minute baad phir koshish karo.",
    "कोड रनर अभी इसे ले नहीं पाया। कोड यहाँ सुरक्षित है; एक मिनट बाद फिर कोशिश करें।",
  ],
} as const satisfies Record<string, Tri>;

/** A fence's language as the API reads it (api/src/editorial-code.ts's aliases; prep.ts LESSON_RUN_LANGUAGES): null for one it does not run (`text`, `sql`, `bash`, none). */
const RUNS: Readonly<Record<string, string>> = { c: "c", cpp: "cpp", "c++": "cpp", cc: "cpp", java: "java", python: "python", py: "python", python3: "python", javascript: "javascript", js: "javascript", node: "javascript" };
export const runLanguage = (fence: string): string | null => {
  const key = fence.toLowerCase();
  // Own keys only: a fence written `constructor` names no language.
  return Object.hasOwn(RUNS, key) ? RUNS[key]! : null;
};

/**
 * Whether a block runs as it stands, in the API's name for its language: C and C++ with a `main`, Java with a
 * `class Main` and a `static void main` (the runner compiles Main.java as it is, wrapping nothing), Python and
 * JavaScript as they are. A fragment of code in a lesson's text (a loop, a line, a mistake to spot: launch content
 * has about 50) would only fail to compile, and spend one of the learner's runs saying so.
 */
export const runnable = (language: string, text: string): boolean => {
  switch (language) {
    case "c":
    case "cpp":
      return /\bmain\s*\(/.test(text);
    case "java":
      return /\bclass\s+Main\b/.test(text) && /\bstatic\s+void\s+main\s*\(/.test(text);
    default:
      return true;
  }
};

/** Code that reads what it is given: so an empty input box can say the code wants input. A guess, for a hint only. */
const READS: Readonly<Record<string, RegExp>> = {
  c: /\b(scanf|getchar|fgets|getline|fread)\s*\(|\bstdin\b/,
  cpp: /\bcin\b|\b(scanf|getchar|fgets|getline|fread)\s*\(|\bstdin\b/,
  java: /\bSystem\.in\b/,
  python: /\binput\s*\(|\bsys\.stdin\b/,
  javascript: /\bprocess\.stdin\b|readFileSync\s*\(\s*(0|["']\/dev\/stdin["'])/,
};
export const readsInput = (language: string, text: string): boolean => Object.hasOwn(READS, language) && READS[language]!.test(text);

/** Each language's short name, on its "Run" and in the side tab's title. */
const NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

type EditorProps = ComponentProps<typeof TheEditor>;
type Editor = ComponentType<EditorProps>;

/** The editor's stand-in: a plain text box, while the editor's chunk comes, and where it does not. Ctrl+Enter runs. */
function PlainEditor({ value, label, onChange, onRunShortcut }: EditorProps) {
  return (
    <textarea
      className="cr-plain"
      aria-label={label}
      spellCheck={false}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
        event.preventDefault();
        onRunShortcut?.();
      }}
    />
  );
}

/**
 * The editor as a lazy component, from `load` (CodeEditor's chunk): the plain text box where the chunk does not come
 * (offline before it was ever fetched, a deploy since the page loaded) rather than a failed import, which with no
 * error boundary would take the whole page down; and then the next side tab opened asks for the chunk again.
 */
export function lazyEditor(load: () => Promise<{ readonly CodeEditor: Editor }>): () => LazyExoticComponent<Editor> {
  let made: LazyExoticComponent<Editor> | null = null;
  return () =>
    (made ??= lazy<Editor>(() =>
      load().then(
        (m) => ({ default: m.CodeEditor }),
        () => {
          made = null;
          return { default: PlainEditor };
        },
      ),
    ));
}

const editorChunk = lazyEditor(() => import("../components/CodeEditor.tsx"));

/** Escape in CodeMirror is the editor's (Escape, then Tab, moves on: CodeEditor's way out by keyboard), not the side tab's close. */
const escapeStaysInEditor = (event: KeyboardEvent<HTMLDivElement>) => {
  if (event.key === "Escape" && event.target instanceof Element && event.target.closest(".cm-editor") !== null) event.stopPropagation();
};

const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);
const X = icon(
  "x",
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>,
);

/** The block a side tab is open for: the lesson's code as written, in the API's name for its language, and the input the lesson gives it ("" for none). */
interface Opened {
  readonly lesson: string;
  readonly language: string;
  readonly original: string;
  readonly input: string;
}

/** The input a lesson's text gives, as a program reads it: ending with a new line, as the item's `stdin` does. */
const asInput = (given: string | undefined): string => (given === undefined || given === "" ? "" : given.endsWith("\n") ? given : `${given}\n`);

/** What the learner made of a block, and its input. */
interface Draft {
  readonly source: string;
  readonly input: string;
}

const draftKey = (o: Opened) => `${o.lesson}\u0000${o.language}\u0000${o.original}`;

export interface CodeRunProps {
  /** The lesson whose code it is (`lessons/<lesson>`). */
  readonly lesson: string;
  /** Where signing in comes back to (`lessons/<lesson>?track=…`); the page's own address when left out. */
  readonly next?: string | undefined;
  /** The lesson's text, drawn with `codeAction`: a "Run" beside each block the judge runs. */
  readonly children: (codeAction: CodeAction) => ReactNode;
}

export function CodeRun({ lesson, next, children }: CodeRunProps) {
  const { t } = useLearn();
  const [opened, setOpened] = useState<Opened | null>(null);
  const drafts = useRef(new Map<string, Draft>());
  const codeAction = useCallback<CodeAction>(
    (code: CodeText) => {
      const language = runLanguage(code.language);
      if (language === null || !runnable(language, code.text)) return null;
      const name = NAMES[language] ?? language;
      return (
        <button type="button" className="ln-btn ln-btn-sm cr-run" aria-label={fill(t(CR.runThis), { language: name })} onClick={() => setOpened({ lesson, language, original: code.text, input: asInput(code.input) })}>
          <Play aria-hidden="true" />
          {t(CR.run)}
        </button>
      );
    },
    [lesson, t],
  );
  const open = opened !== null && opened.lesson === lesson ? opened : null;
  return (
    <>
      {children(codeAction)}
      {open === null
        ? null
        : createPortal(
            <RunDrawer
              key={draftKey(open)}
              opened={open}
              next={next}
              draft={drafts.current.get(draftKey(open)) ?? { source: open.original, input: open.input }}
              onDraft={(draft) => drafts.current.set(draftKey(open), draft)}
              onClose={() => setOpened(null)}
            />,
            document.body,
          )}
    </>
  );
}

/** Why a run was turned away, in the learner's words; null for anything else (the shared error, with a reference). */
function refusal(error: unknown): Tri | null {
  if (!(error instanceof ApiError)) return null;
  if (error.status === 401) return CR.signInAgain;
  if (error.status === 402 || error.code === "plus_required") return CR.plus;
  if (error.status === 409 || error.code === "language_not_offered") return CR.language;
  if (error.status === 422 || error.code === "not_practicable") return CR.nothing;
  if (error.status === 429) return CR.tooMany;
  if (error.status === 503) return CR.busy;
  return null;
}

function RunDrawer({ opened, next, draft, onDraft, onClose }: { readonly opened: Opened; readonly next?: string | undefined; readonly draft: Draft; readonly onDraft: (draft: Draft) => void; readonly onClose: () => void }) {
  const { t, theme, site } = useLearn();
  const { signedIn, client } = useLearnData();
  const online = useOnline();
  const closeRef = useRef<HTMLButtonElement>(null);
  const ids = useId();
  const [CodeEditor] = useState(editorChunk);
  const [source, setSource] = useState(draft.source);
  const [input, setInput] = useState(draft.input);
  const name = NAMES[opened.language] ?? opened.language;
  const run = useMutation({ mutationFn: () => client.runLesson(opened.lesson, opened.language, source, input === "" ? undefined : input) });
  const canRun = signedIn && online && !run.isPending && source.trim() !== "";
  const doRun = () => {
    if (canRun) run.mutate();
  };
  const write = (made: Draft) => {
    setSource(made.source);
    setInput(made.input);
    onDraft(made);
  };
  const reset = () => {
    if (window.confirm(t(CR.resetConfirm))) write({ source: opened.original, input });
  };
  const back = next ?? hereAsNext(site);
  const signIn = `signin${back === null ? "" : `?next=${encodeURIComponent(back)}`}`;
  const turnedAway = run.isError ? refusal(run.error) : null;
  const editing: EditorProps = { value: source, language: opened.language, label: t(CR.editor), disabled: false, onChange: (text) => write({ source: text, input }), dark: theme === "dark", onRunShortcut: doRun };
  const hint = input !== "" && input === opened.input ? CR.inputLesson : input === "" && readsInput(opened.language, source) ? CR.inputNeeded : CR.inputHint;

  return (
    <Drawer label={`${t(CR.title)}: ${name}`} onClose={onClose} className="cr-drawer" initialFocus={closeRef}>
      <div className="cr-head">
        <h2 className="cr-title">{t(CR.title)}</h2>
        <span className="cr-lang">{LANGUAGE_NAMES[opened.language] ?? name}</span>
        <span className="ln-grow" />
        <button type="button" ref={closeRef} className="ln-icon-btn" aria-label={t(CR.close)} title={t(CR.close)} onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>
      {!signedIn ? (
        <Empty
          className="cr-signin"
          title={t(CR.signInTitle)}
          body={t(CR.signInBody)}
          headingLevel={3}
          action={
            <ScreenLink to={signIn} className="ln-btn ln-btn-pri" onFollow={onClose}>
              {t(D.signIn)}
            </ScreenLink>
          }
        />
      ) : (
        <>
          <p className="ln-faint cr-small">{fill(t(CR.about), LIMITS)}</p>
          <div className="cr-editor" data-content onKeyDown={escapeStaysInEditor}>
            <Suspense fallback={<PlainEditor {...editing} />}>
              <CodeEditor {...editing} />
            </Suspense>
          </div>
          {source === opened.original ? null : (
            <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm cr-reset" onClick={reset}>
              {t(CR.reset)}
            </button>
          )}
          <div className="ln-field">
            <label htmlFor={`${ids}i`}>{t(CR.input)}</label>
            <textarea id={`${ids}i`} className="ln-input cr-mono" rows={3} spellCheck={false} value={input} onChange={(event) => write({ source, input: event.target.value })} aria-describedby={`${ids}h`} data-content />
            <span className="ln-faint cr-small" id={`${ids}h`}>
              {t(hint)}
            </span>
          </div>
          <div className="cr-acts">
            {online ? (
              <span className="ln-faint cr-small cr-keys">{t(CR.shortcut)}</span>
            ) : (
              <span className="cr-small cr-off" role="status">
                {t(CR.offline)}
              </span>
            )}
            <span className="ln-grow" />
            <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" disabled={!canRun} onClick={doRun} aria-keyshortcuts="Control+Enter">
              <Play aria-hidden="true" />
              {run.isPending ? t(CR.running) : t(CR.run)}
            </button>
          </div>
          <section className="cr-out" aria-label={t(CR.result)}>
            {/* Always on the page, so a screen reader hears each change: running, then what it came to. */}
            <p className="cr-status" role="status" data-status={run.isSuccess ? statusOf(run.data) : run.isError ? "refused" : undefined}>
              {run.isPending ? t(CR.running)
              : run.isSuccess ? summary(run.data, t)
              : turnedAway !== null ? fill(t(turnedAway), { language: name })
              : run.isError ? ""
              : t(CR.nothingYet)}
            </p>
            {run.isError && turnedAway === null ? <Failed error={run.error} onRetry={doRun} headingLevel={3} /> : null}
            {turnedAway === CR.signInAgain ? (
              <ScreenLink to={signIn} className="ln-btn ln-btn-pri ln-btn-sm cr-reset" onFollow={onClose}>
                {t(D.signIn)}
              </ScreenLink>
            ) : null}
            {run.isSuccess ? <Outcome outcome={run.data} /> : null}
          </section>
        </>
      )}
    </Drawer>
  );
}

/** What a run came to: `ran` to its end (it printed what it printed: nothing to compare with), or what stopped it. */
const statusOf = (outcome: RunOutcome): string => (!outcome.compiled ? "compile_error" : (outcome.results[0]?.status ?? "other"));

const STATUS: Readonly<Record<string, Tri>> = { ran: CR.ran, passed: CR.ran, compile_error: CR.compile_error, time_limit: CR.time_limit, memory_limit: CR.memory_limit, runtime_error: CR.runtime_error, output_limit: CR.output_limit };

/** The status line: what it came to, then the time and memory it took. */
function summary(outcome: RunOutcome, t: (tri: Tri) => string): string {
  const status = statusOf(outcome);
  const word = fill(t(Object.hasOwn(STATUS, status) ? STATUS[status]! : CR.other), LIMITS);
  const r = outcome.compiled ? outcome.results[0] : undefined;
  if (r === undefined) return word;
  const used = memory(r.memoryKb);
  return `${word} · ${fill(t(CR.used), { ms: r.timeMs })}${used === null ? "" : ` · ${used}`}`;
}

function Outcome({ outcome }: { readonly outcome: RunOutcome }) {
  const { t } = useLearn();
  if (!outcome.compiled) return <Block label={t(CR.errors)} text={outcome.compileOutput} />;
  const r = outcome.results[0];
  if (r === undefined) return null;
  return (
    <>
      <Block label={t(CR.output)} text={r.stdout} />
      {r.stderr === "" ? null : <Block label={t(CR.errors)} text={r.stderr} />}
    </>
  );
}

/** Text the program gave, as it gave it, in a box a keyboard can reach to scroll. */
function Block({ label, text }: { readonly label: string; readonly text: string }) {
  const { t } = useLearn();
  return (
    <div className="cr-block">
      <span className="ln-eyebrow">{label}</span>
      <pre tabIndex={0} aria-label={label} data-content={text === "" ? undefined : true}>
        {text === "" ? t(CR.noOutput) : text}
      </pre>
    </div>
  );
}
