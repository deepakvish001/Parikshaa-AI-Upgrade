import { Suspense, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { EditorView } from "@codemirror/view";
import type { IdeLanguage } from "@parikshaa/core/browser";
import { ApiError, type RunOutcome } from "../api.ts";
import { memory } from "../components/code-meta.ts";
import { deskKey } from "./ide-desk.ts";
import { useIdeOffer, useSavedCode, useSavedFile, useTools, type IdeOffer } from "./api-tools.ts";
import { lazyEditor, readsInput } from "./CodeRun.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, learnKey, Loading, Offline, useLearnData, useMe, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { CopyButton, EditorSettingsButton, FullscreenButton, indentOf, ReindentButton, useEditorSettings } from "./editor-tools.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import { screenOn } from "./screen-on.ts";
import { fill } from "./text.ts";
import { Cross, DownloadIcon, FolderIcon, PlayIcon, PlusIcon, ResetIcon, SaveIcon, TerminalIcon, UploadIcon } from "./tools-icons.tsx";
import "./learn-tools.css";

/**
 * The IDE (TP7): code of the learner's own in tabs, run on the judge with input of their own. Tabs, their code and
 * their input stay on this device; "Save" keeps a copy with the account (LearnSavedCode.tsx), and `ide/<file>` opens
 * one in a tab. The languages, their first program and whether the screen is on are the console's; a run is a lesson's
 * Run (same runner, limits and rate), and nothing of it is recorded.
 */

export const ID = {
  title: "Code editor",
  tabs: "Code tabs",
  tabName: "Code {n}",
  close: "Close {name}",
  closeAsk: "Close “{name}”? Its code is not saved and will be lost.",
  add: "New tab",
  full: "{n} tabs at most: close one first.",
  language: "Language",
  switchAsk: "Start {language} with its own first program? The code in this tab is replaced.",
  reset: "Back to the first program",
  resetAsk: "Go back to the first program? The code in this tab is lost.",
  editor: "Your code",
  run: "Run",
  running: "Running…",
  input: "Input",
  inputHint: "What your program reads, as it would be typed",
  inputNeeded: "This code reads input: type it here, or it gets nothing.",
  upload: "Input from a file",
  tooBig: "That file is too large: {n} KB at most.",
  clear: "Clear the input",
  output: "Output",
  download: "Download the output",
  ready: "Ready to run",
  readyBody: "Press Run, or Ctrl+Enter in the editor. What your program prints shows here.",
  nothing: "(it printed nothing)",
  errors: "Errors",
  signIn: "Sign in to run code",
  signInBody: "Write as much as you like here. Running it needs a free account, since it runs on our server.",
  signInGo: "Sign in",
  offline: "Offline: your code is safe on this device. Run waits for the network.",
  tooMany: "That was a lot of runs at once. Wait a few seconds and run it again.",
  busy: "The code runner could not take this just now. Try again in a minute.",
  tooLong: "This code is too long to run here.",
  noLanguage: "This language is not offered here any more. Pick another.",
  ended: "Your session has ended. Sign in again to run code.",
  spaces: "Spaces: {n}",
  position: "Ln {line}, Col {col}",
  lines: "{n} lines",
  line: "1 line",
  status: "About this code",
  downloadCode: "Download the code",
  openSaved: "Open saved code",
  save: "Save",
  saved: "Saved to your code",
  saveTitle: "Save this code",
  saveName: "Name",
  saveFolder: "Folder",
  noFolder: "No folder",
  cancel: "Cancel",
  saving: "Saving…",
  stale: "This file was saved from somewhere else since you opened it. Save it under a new name to keep both.",
  saveFailed: "It was not saved. Your code is safe here; try again.",
  opening: "Opening your file…",
  gone: "That file is not there any more. It may have been deleted.",
  ran: "Ran to the end",
  compile_error: "Compile error",
  time_limit: "Stopped at the {seconds} s limit",
  memory_limit: "Stopped at the {mb} MB limit",
  runtime_error: "Runtime error",
  output_limit: "Printed too much: stopped",
  other: "It did not run to the end",
  used: "{ms} ms",
  limits: "Up to {seconds} s and {mb} MB. Nothing is recorded.",
} as const;

export const LANGUAGE: Readonly<Record<IdeLanguage, { readonly name: string; readonly file: string }>> = {
  cpp: { name: "C++", file: "cpp" },
  c: { name: "C", file: "c" },
  java: { name: "Java", file: "java" },
  python: { name: "Python", file: "py" },
  javascript: { name: "JavaScript", file: "js" },
};

const MAX_TABS = 8;
const MAX_INPUT_KB = 16;

interface Tab {
  readonly id: string;
  readonly name: string;
  readonly language: IdeLanguage;
  readonly source: string;
  readonly input: string;
  /** The saved file it is a copy of, with the version and text it was read or saved at. */
  readonly file: { readonly id: string; readonly version: number; readonly folderId: string | null; readonly source: string } | null;
}
interface Desk {
  readonly tabs: readonly Tab[];
  readonly active: string;
}

const isLanguage = (x: unknown): x is IdeLanguage => typeof x === "string" && Object.hasOwn(LANGUAGE, x);

/** The tabs this device kept; null when there are none, or what is there cannot be read. */
export function readDesk(raw: string | null): Desk | null {
  try {
    const { tabs, active } = JSON.parse(raw ?? "null") as { tabs: Partial<Tab>[]; active: string };
    const good = tabs.flatMap((t): Tab[] =>
      typeof t.id === "string" && typeof t.name === "string" && typeof t.source === "string" && isLanguage(t.language)
        ? [{ id: t.id, name: t.name, language: t.language, source: t.source, input: typeof t.input === "string" ? t.input : "", file: typeof t.file?.id === "string" && typeof t.file.version === "number" ? t.file : null }]
        : [],
    );
    if (good.length === 0) return null;
    return { tabs: good.slice(0, MAX_TABS), active: good.some((t) => t.id === active) ? active : good[0]!.id };
  } catch {
    return null;
  }
}

const kept = (key: string): Desk | null => {
  try {
    return readDesk(localStorage.getItem(key));
  } catch {
    return null;
  }
};
const keep = (key: string, desk: Desk): void => {
  try {
    localStorage.setItem(key, JSON.stringify(desk));
  } catch {
    // A private window, or no room: the tabs last as long as the page.
  }
};

/**
 * The tabs to open with. What a visitor wrote before signing in comes along to the account's desk, as far as there is
 * room, and leaves the visitor's: the next person here does not get it.
 */
export function openDesk(site: string, learner: string | null, untouched: (tab: Tab) => boolean): Desk | null {
  const own = kept(deskKey(site, learner));
  if (learner === null) return own;
  const visitor = kept(deskKey(site, null));
  const written = (visitor?.tabs ?? []).filter((t) => !untouched(t));
  if (visitor === null || written.length === 0) return own;
  const room = MAX_TABS - (own?.tabs.length ?? 0);
  const coming = written.slice(0, room);
  const left = written.slice(room);
  const desk: Desk = { tabs: [...(own?.tabs ?? []), ...coming], active: coming.find((t) => t.id === visitor.active)?.id ?? coming[0]?.id ?? own!.active };
  keep(deskKey(site, learner), desk);
  if (left.length > 0) keep(deskKey(site, null), { tabs: left, active: left[0]!.id });
  else localStorage.removeItem(deskKey(site, null));
  return desk;
}

const newId = () => crypto.randomUUID();
const editorChunk = lazyEditor(() => import("../components/CodeEditor.tsx"));

export function Ide({ sub }: LanePageProps) {
  const offer = useIdeOffer();
  const { signedIn } = useLearnData();
  const me = useMe();
  // Forced on for a look (`?learn_full=1`) while the site has it off.
  if (offer.error instanceof ApiError && offer.error.code === "off") return <Placeholder id="ide" />;
  // Whose tabs these are comes first: a desk on this device may be another learner's.
  const waits = offer.data === undefined ? offer : signedIn && (me.data === undefined || me.data === null) ? me : null;
  if (offer.data === undefined || waits !== null) {
    const read = waits ?? offer;
    return (
      <div className="lg-page">
        <h1 className="ln-page-h1">{ID.title}</h1>
        {waitingForNetwork(read) ? <Offline waiting /> : read.isError ? <Failed error={read.error} onRetry={() => void read.refetch()} retrying={read.isFetching} /> : <Loading shape="workspace" />}
      </div>
    );
  }
  const learner = signedIn ? me.data!.id : null;
  return <Bench key={learner ?? ""} offer={offer.data} file={sub} learner={learner} />;
}

function download(name: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}
const fileName = (tab: Tab) => `${tab.name.replace(/[^\p{L}\p{N}._ -]+/gu, "").trim() || "code"}.${LANGUAGE[tab.language].file}`;

function Bench({ offer, file, learner }: { readonly offer: IdeOffer; readonly file: string | null; readonly learner: string | null }) {
  const { site, theme, notify, go } = useLearn();
  const { signedIn } = useLearnData();
  const settings = useSettings();
  const online = useOnline();
  const tools = useTools();
  const ids = useId();
  const starter = useCallback((language: IdeLanguage) => offer.languages.find((l) => l.id === language)?.starter ?? "", [offer]);
  const blank = useCallback(
    (taken: readonly Tab[], language: IdeLanguage = offer.languages[0]!.id): Tab => {
      let n = 1;
      while (taken.some((t) => t.name === fill(ID.tabName, { n }))) n++;
      return { id: newId(), name: fill(ID.tabName, { n }), language, source: starter(language), input: "", file: null };
    },
    [offer, starter],
  );
  const [desk, setDesk] = useState<Desk>(() => {
    const before = openDesk(site, learner, (t) => t.input === "" && (t.source === starter(t.language) || t.source.trim() === ""));
    if (before !== null) return before;
    const first = blank([]);
    return { tabs: [first], active: first.id };
  });
  useEffect(() => keep(deskKey(site, learner), desk), [desk, site, learner]);
  const latest = useRef(desk);
  latest.current = desk;
  const tab = desk.tabs.find((t) => t.id === desk.active) ?? desk.tabs[0]!;
  const change = (next: Partial<Tab>, id = tab.id) => setDesk((d) => ({ ...d, tabs: d.tabs.map((t) => (t.id === id ? { ...t, ...next } : t)) }));
  const [results, setResults] = useState<Readonly<Record<string, RunOutcome>>>({});
  const [view, setView] = useEditorSettings();
  const [CodeEditor] = useState(editorChunk);
  const editor = useRef<EditorView | null>(null);
  const bench = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [saving, setSaving] = useState(false);
  const canSave = screenOn(settings, "saved-code");

  const run = useMutation({
    mutationFn: (t: Tab) => tools.run(t.language, t.source, t.input),
    onSuccess: (outcome, t) => setResults((r) => ({ ...r, [t.id]: outcome })),
  });
  const canRun = signedIn && online && !run.isPending && tab.source.trim() !== "";
  const doRun = () => {
    if (canRun) run.mutate(tab);
  };

  const opened = useSavedFile(file);
  const shown = useRef<string | null>(null);
  useEffect(() => {
    const f = opened.data;
    if (f === undefined || file === null || f.id !== file || shown.current === file) return;
    shown.current = file;
    const d = latest.current;
    const next = ((): Desk => {
      const there = d.tabs.find((t) => t.file?.id === f.id);
      // A tab with changes of its own is left as it is: opening the file again must not lose them.
      if (there !== undefined && (there.source !== there.file!.source || there.file!.version === f.version)) return { ...d, active: there.id };
      const made: Tab = { id: there?.id ?? newId(), name: f.title, language: f.language, source: f.source, input: f.input, file: { id: f.id, version: f.version, folderId: f.folderId, source: f.source } };
      if (there !== undefined) return { tabs: d.tabs.map((t) => (t.id === there.id ? made : t)), active: made.id };
      // An untouched first tab gives way; with every tab in use, one that is saved or untouched does.
      const idle = d.tabs.find((t) => t.file === null && t.source === starter(t.language) && t.input === "") ?? (d.tabs.length >= MAX_TABS ? d.tabs.find((t) => t.file !== null && t.file.source === t.source) : undefined);
      if (idle !== undefined) return { tabs: d.tabs.map((t) => (t.id === idle.id ? made : t)), active: made.id };
      return d.tabs.length >= MAX_TABS ? d : { tabs: [...d.tabs, made], active: made.id };
    })();
    if (next === d) notify({ tone: "info", text: fill(ID.full, { n: MAX_TABS }) });
    else setDesk(next);
  }, [opened.data, file, starter, notify]);

  const unsaved = (t: Tab) => (t.file === null ? t.source !== starter(t.language) && t.source.trim() !== "" : t.source !== t.file.source);
  const close = (t: Tab) => {
    if (unsaved(t) && !window.confirm(fill(ID.closeAsk, { name: t.name }))) return;
    setDesk((d) => {
      const at = d.tabs.findIndex((x) => x.id === t.id);
      const left = d.tabs.filter((x) => x.id !== t.id);
      const tabs = left.length === 0 ? [blank([])] : left;
      return { tabs, active: d.active === t.id ? tabs[Math.max(0, at - 1)]!.id : d.active };
    });
    if (t.file !== null && t.file.id === file) go("ide", true);
  };
  const add = () => {
    if (desk.tabs.length >= MAX_TABS) return notify({ tone: "info", text: fill(ID.full, { n: MAX_TABS }) });
    const made = blank(desk.tabs, tab.language);
    setDesk((d) => ({ tabs: [...d.tabs, made], active: made.id }));
  };
  const pick = (language: IdeLanguage) => {
    if (language === tab.language) return;
    if (tab.source.trim() !== "" && tab.source !== starter(tab.language) && !window.confirm(fill(ID.switchAsk, { language: LANGUAGE[language].name }))) return;
    change({ language, source: starter(language), file: null });
  };
  const reset = () => {
    if (tab.source === starter(tab.language) || window.confirm(ID.resetAsk)) change({ source: starter(tab.language) });
  };
  const onTabKey = (event: KeyboardEvent, i: number) => {
    const n = desk.tabs.length;
    const to = event.key === "ArrowRight" ? (i + 1) % n : event.key === "ArrowLeft" ? (i - 1 + n) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : null;
    if (to === null) return;
    event.preventDefault();
    setDesk((d) => ({ ...d, active: d.tabs[to]!.id }));
    document.getElementById(`${ids}-t-${desk.tabs[to]!.id}`)?.focus();
  };
  /** Where the cursor is, read from the editor after each key and click in it. */
  const where = () => {
    const at = editor.current?.state;
    if (at === undefined) return;
    const { head } = at.selection.main;
    const line = at.doc.lineAt(head);
    setCursor({ line: line.number, col: head - line.from + 1 });
  };
  const indent = view.tabSize ?? indentOf(tab.source);
  const lines = tab.source.split("\n").length;
  const outcome = results[tab.id];
  const refused = run.isError && run.variables.id === tab.id ? refusal(run.error) : null;
  const offered = offer.languages.some((l) => l.id === tab.language);

  return (
    <div className="lg-ide" ref={bench}>
      <h1 className="ln-sr">{ID.title}</h1>
      {file !== null && opened.isPending && signedIn ? (
        <p className="ln-sr" role="status">
          {ID.opening}
        </p>
      ) : null}
      {file !== null && opened.isError ? isNotFound(opened.error) ? <p className="ln-notice ln-notice-info">{ID.gone}</p> : <Failed error={opened.error} onRetry={() => void opened.refetch()} retrying={opened.isFetching} /> : null}
      <section className="lg-code" aria-label={ID.editor}>
        <div className="lg-tabs-row">
          <div role="tablist" aria-label={ID.tabs} className="lg-tabs">
            {desk.tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${ids}-t-${t.id}`}
                aria-selected={t.id === tab.id}
                aria-controls={`${ids}-panel`}
                tabIndex={t.id === tab.id ? 0 : -1}
                className="lg-tab"
                onClick={() => setDesk((d) => ({ ...d, active: t.id }))}
                onKeyDown={(event) => onTabKey(event, i)}
              >
                {t.name}
                {unsaved(t) && t.file !== null ? <i className="lg-dirty" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
          <button type="button" className="ln-icon-btn ln-sm" aria-label={fill(ID.close, { name: tab.name })} title={fill(ID.close, { name: tab.name })} onClick={() => close(tab)}>
            <Cross aria-hidden="true" />
          </button>
          <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.add} title={ID.add} onClick={add}>
            <PlusIcon aria-hidden="true" />
          </button>
          <span className="ln-grow" />
          <EditorSettingsButton settings={view} onChange={setView} />
          <FullscreenButton inside={bench} />
        </div>
        <div className="lg-tools">
          <label>
            <span className="ln-sr">{ID.language}</span>
            <select className="lg-select" value={tab.language} onChange={(event) => pick(event.target.value as IdeLanguage)}>
              {offered ? null : <option value={tab.language}>{LANGUAGE[tab.language].name}</option>}
              {offer.languages.map((l) => (
                <option key={l.id} value={l.id}>
                  {LANGUAGE[l.id].name}
                </option>
              ))}
            </select>
          </label>
          <span className="ln-grow" />
          <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.reset} title={ID.reset} onClick={reset}>
            <ResetIcon aria-hidden="true" />
          </button>
          <ReindentButton view={editor} />
          <CopyButton source={tab.source} />
          <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" disabled={!canRun} onClick={doRun} aria-keyshortcuts="Control+Enter">
            <PlayIcon aria-hidden="true" />
            {run.isPending ? ID.running : ID.run}
          </button>
        </div>
        <div id={`${ids}-panel`} role="tabpanel" aria-labelledby={`${ids}-t-${tab.id}`} className="lg-editor" data-content onKeyUp={where} onPointerUp={where} onFocus={where}>
          <Suspense fallback={<Loading shape="doc" />}>
            <CodeEditor
              key={`${tab.id}-${tab.language}`}
              value={tab.source}
              language={tab.language}
              label={ID.editor}
              disabled={false}
              onChange={(source) => {
                change({ source });
                where();
              }}
              dark={theme === "dark"}
              fontSize={view.fontSize}
              tabSize={indent}
              completion
              onRunShortcut={doRun}
              onReady={(made) => {
                editor.current = made;
              }}
            />
          </Suspense>
        </div>
        <div className="lg-status" role="group" aria-label={ID.status}>
          <span>UTF-8</span>
          <span>{fill(ID.spaces, { n: indent })}</span>
          <span>{fill(ID.position, cursor)}</span>
          <span>{lines === 1 ? ID.line : fill(ID.lines, { n: lines })}</span>
          <span className="ln-grow" />
          <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.downloadCode} title={ID.downloadCode} onClick={() => download(fileName(tab), tab.source)}>
            <DownloadIcon aria-hidden="true" />
          </button>
          {canSave ? (
            <>
              <ScreenLink to="saved-code" className="ln-icon-btn ln-sm" label={ID.openSaved} title={ID.openSaved}>
                <FolderIcon aria-hidden="true" />
              </ScreenLink>
              <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.save} title={ID.save} disabled={!signedIn || !online} onClick={() => setSaving(true)}>
                <SaveIcon aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>
      </section>
      <div className="lg-io">
        <InputPane value={tab.input} hint={tab.input === "" && readsInput(tab.language, tab.source) ? ID.inputNeeded : ID.inputHint} onChange={(input) => change({ input })} />
        <section className="lg-pane" aria-labelledby={`${ids}-out`}>
          <div className="lg-pane-h">
            <h2 id={`${ids}-out`}>{ID.output}</h2>
            <span className="ln-grow" />
            {outcome === undefined ? null : (
              <>
                <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.download} title={ID.download} onClick={() => download("output.txt", printed(outcome))}>
                  <DownloadIcon aria-hidden="true" />
                </button>
                <CopyButton source={printed(outcome)} />
              </>
            )}
          </div>
          <div className="lg-out">
            <p className={`lg-out-status${outcome !== undefined && statusOf(outcome) !== "ran" ? " lg-bad" : ""}`} role="status">
              {run.isPending ? ID.running : !online && signedIn ? ID.offline : refused !== null ? refused : outcome === undefined ? "" : summary(outcome, offer)}
            </p>
            {run.isError && refused === null && run.variables.id === tab.id ? <Failed error={run.error} onRetry={doRun} headingLevel={3} /> : null}
            {!signedIn ? (
              <Empty
                icon={<TerminalIcon />}
                title={ID.signIn}
                body={ID.signInBody}
                headingLevel={3}
                action={
                  <ScreenLink to="signin?next=ide" className="ln-btn ln-btn-pri">
                    {ID.signInGo}
                  </ScreenLink>
                }
              />
            ) : outcome === undefined ? (
              run.isPending || run.isError ? null : <Empty icon={<TerminalIcon />} title={ID.ready} body={`${ID.readyBody} ${fill(ID.limits, offer.limits)}`} headingLevel={3} />
            ) : (
              <Printed outcome={outcome} />
            )}
          </div>
        </section>
      </div>
      {saving ? (
        <SaveDialog
          tab={tab}
          onClose={() => setSaving(false)}
          onSaved={(name, saved) => {
            change({ name, file: saved });
            setSaving(false);
            notify({ tone: "ok", text: ID.saved });
          }}
        />
      ) : null}
    </div>
  );
}

/** Why a run was turned away, in the learner's words; null for anything else. */
function refusal(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  return error.status === 401 ? ID.ended : error.status === 429 ? ID.tooMany : error.status === 503 ? ID.busy : error.status === 409 ? ID.noLanguage : error.status === 400 || error.status === 413 ? ID.tooLong : null;
}

const statusOf = (o: RunOutcome): string => (!o.compiled ? "compile_error" : (o.results[0]?.status ?? "other"));
const WORDS: Readonly<Record<string, string>> = { ran: ID.ran, passed: ID.ran, compile_error: ID.compile_error, time_limit: ID.time_limit, memory_limit: ID.memory_limit, runtime_error: ID.runtime_error, output_limit: ID.output_limit };
function summary(o: RunOutcome, offer: IdeOffer): string {
  const word = fill(WORDS[statusOf(o)] ?? ID.other, offer.limits);
  const r = o.compiled ? o.results[0] : undefined;
  if (r === undefined) return word;
  const used = memory(r.memoryKb);
  return `${word} · ${fill(ID.used, { ms: r.timeMs })}${used === null ? "" : ` · ${used}`}`;
}
const printed = (o: RunOutcome): string => (o.compiled ? (o.results[0]?.stdout ?? "") : o.compileOutput);

function Printed({ outcome }: { readonly outcome: RunOutcome }) {
  const text = (label: string, value: string) => (
    <pre tabIndex={0} role="group" aria-label={label} data-content={value === "" ? undefined : true}>
      {value === "" ? ID.nothing : value}
    </pre>
  );
  if (!outcome.compiled) return text(ID.errors, outcome.compileOutput);
  const r = outcome.results[0];
  if (r === undefined) return null;
  return (
    <>
      {text(ID.output, r.stdout)}
      {r.stderr === "" ? null : (
        <>
          <p className="ln-eyebrow">{ID.errors}</p>
          {text(ID.errors, r.stderr)}
        </>
      )}
    </>
  );
}

function InputPane({ value, hint, onChange }: { readonly value: string; readonly hint: string; readonly onChange: (value: string) => void }) {
  const { notify } = useLearn();
  const id = useId();
  const file = useRef<HTMLInputElement>(null);
  const read = async (chosen: File | undefined) => {
    if (chosen === undefined) return;
    if (chosen.size > MAX_INPUT_KB * 1000) return notify({ tone: "error", text: fill(ID.tooBig, { n: MAX_INPUT_KB }) });
    onChange(await chosen.text());
  };
  return (
    <section className="lg-pane" aria-labelledby={`${id}-h`}>
      <div className="lg-pane-h">
        <h2 id={`${id}-h`}>{ID.input}</h2>
        <span className="ln-grow" />
        <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.upload} title={ID.upload} onClick={() => file.current?.click()}>
          <UploadIcon aria-hidden="true" />
        </button>
        <input ref={file} type="file" accept="text/plain,.txt,.in" className="lg-file-in" hidden aria-label={ID.upload} onChange={(event) => { void read(event.target.files?.[0]); event.target.value = ""; }} />
        <CopyButton source={value} />
        <button type="button" className="ln-icon-btn ln-sm" aria-label={ID.clear} title={ID.clear} disabled={value === ""} onClick={() => onChange("")}>
          <ResetIcon aria-hidden="true" />
        </button>
      </div>
      <textarea className="lg-input" aria-labelledby={`${id}-h`} aria-describedby={`${id}-hint`} spellCheck={false} maxLength={MAX_INPUT_KB * 1000} value={value} data-content onChange={(event) => onChange(event.target.value)} />
      <p className="ln-faint lg-small lg-pane-foot" id={`${id}-hint`}>
        {hint}
      </p>
    </section>
  );
}

/** Save a tab: a new file under a name and in a folder, or its own file again. */
function SaveDialog({ tab, onClose, onSaved }: { readonly tab: Tab; readonly onClose: () => void; readonly onSaved: (name: string, file: NonNullable<Tab["file"]>) => void }) {
  const { site } = useLearn();
  const tools = useTools();
  const queryClient = useQueryClient();
  const list = useSavedCode();
  const [name, setName] = useState(tab.name);
  const [folder, setFolder] = useState(tab.file?.folderId ?? "");
  // One id for this dialog's new file, so a save sent again after a lost answer makes one file, not two.
  const [made] = useState(newId);
  const [asNew, setAsNew] = useState(tab.file === null);
  const save = useMutation({
    mutationFn: async () => {
      const fields = { folderId: folder === "" ? null : folder, title: name.trim(), language: tab.language, source: tab.source, input: tab.input };
      return asNew ? tools.addFile(made, fields) : tools.changeFile(tab.file!.id, tab.file!.version, fields);
    },
    onSuccess: async (saved) => {
      onSaved(saved.title, { id: saved.id, version: saved.version, folderId: saved.folderId, source: tab.source });
      await queryClient.invalidateQueries({ queryKey: learnKey(site, "saved-code") });
      await queryClient.invalidateQueries({ queryKey: learnKey(site, "saved-file", saved.id) });
    },
    onError: (error) => {
      // Saved elsewhere, or deleted since: what is here goes to a file of its own.
      if (error instanceof ApiError && (error.code === "stale" || error.status === 404)) setAsNew(true);
    },
  });
  const why = !save.isError ? null : save.error instanceof ApiError && save.error.code === "stale" ? ID.stale : save.error instanceof ApiError && save.error.code === "limit_reached" ? message(save.error) : ID.saveFailed;
  return (
    <Dialog label={ID.saveTitle} onClose={onClose} className="lg-dialog">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim() !== "" && !save.isPending) save.mutate();
        }}
      >
        <h2 className="ln-h3">{ID.saveTitle}</h2>
        <label className="ln-field">
          <span>{ID.saveName}</span>
          <input className="ln-input" value={name} maxLength={80} required onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="ln-field">
          <span>{ID.saveFolder}</span>
          <select className="ln-input" value={folder} onChange={(event) => setFolder(event.target.value)}>
            <option value="">{ID.noFolder}</option>
            {(list.data?.folders ?? []).map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        {why === null ? null : (
          <p className="ln-notice ln-notice-error" role="alert">
            {why}
          </p>
        )}
        <div className="lg-dialog-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            {ID.cancel}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={name.trim() === "" || save.isPending}>
            {save.isPending ? ID.saving : ID.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

const message = (error: ApiError): ReactNode => (typeof error.detail["message"] === "string" ? error.detail["message"] : ID.saveFailed);
