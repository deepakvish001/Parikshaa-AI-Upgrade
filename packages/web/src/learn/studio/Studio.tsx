import { Suspense, useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { EditorView } from "@codemirror/view";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Panes, PHONE_QUERY, useMedia, usePanes } from "@parikshaa/brand/kit";
import type { CandidateCodeQuestion } from "@parikshaa/core/browser";
import { decodeWebFiles, encodeWebFiles, startFiles, WEB_LIMITS, webFilesProblems, webSetupOf, type WebFiles, type WebSetup } from "@parikshaa/core/web";
import { ApiError } from "../../api.ts";
import { PlainCode } from "../../components/PlainCode.tsx";
import type { CodeEditor as TheEditor } from "../../components/CodeEditor.tsx";
import { lazy } from "../../lazy-chunk.ts";
import type { Problem, Verdict } from "../../practice/client.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { Failed as Trouble, useLearnData, useOnline } from "../data.tsx";
import { EditorSettingsButton, indentOf, RowDivider, useEditorSettings } from "../editor-tools.tsx";
import { CodeXml, FileText } from "../icons.tsx";
import { problemReturnPath } from "../sequence.ts";
import { draftOf, useTestWork } from "../test-work.ts";
import { langOf } from "../text-lang.ts";
import { fill } from "../text.ts";
import { useBuild } from "./builder.ts";
import { useWebFiles, webDraftKey } from "./draft.ts";
import { FileList, KindMark } from "./FileList.tsx";
import { Close, Files, Page, Play, RotateCcw, Send } from "./glyphs.tsx";
import { languageOf, modeOf } from "./modes.ts";
import { Preview } from "./Preview.tsx";
import { BuildProblems, ConsoleLines, RunResults, shownCheck, VerdictResults, type ConsoleLine, type Words } from "./Results.tsx";
import { useJudgedRun } from "./judged-run.ts";
import type { CheckResult } from "./run.ts";
import { SW } from "./words.ts";
import "./studio.css";

/**
 * Code Studio (docs/learn/WEB-STUDIO.md): a web problem's workspace. The statement, the files with their editor, and the
 * page they make, live. What the learner writes runs only in the preview's frame (frame.ts), which can reach nothing of
 * ours; Run does the visible checks there at once, and Submit sends the files to the judge, whose word alone counts.
 */
const CodeEditor = lazy(() => import("../../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })), (props: Parameters<typeof TheEditor>[0]) => <PlainCode {...props} className="lw-plain" />);

/** Run itself, with the checks' engine: fetched once the page stands, so it is there without a network too. */
const runChunk = () => import("./run.ts");

/** The panel of a problem with a server side, in the preview's place: a chunk of its own, which a page's problem never asks for. */
const Requests = lazy(() => import("./Requests.tsx"));
/** What the compiler and the preview are given of a project that has no page of its own to show. */
const NO_PAGE: WebFiles = {};

type Pane = "stmt" | "code" | "view";

export interface StudioProps {
  readonly problem: Problem;
  /** The page's own bar over the panes, given the panes' switches. */
  readonly bar: (toggles: ReactNode) => ReactNode;
  /** The statement's pane; `onLoad` puts a submission's files back in the editor. */
  readonly statement: (onLoad: (source: string) => void) => ReactNode;
  readonly onEditorial: () => void;
}

export default function Studio(props: StudioProps) {
  const question = props.problem.question as CandidateCodeQuestion;
  const starter = question.starters["web"];
  const setup = useMemo(() => webSetupOf({ starters: { web: starter ?? "" } }), [starter]);
  // The API sends what the gates have checked; this is a problem broken in the database.
  if (setup === null) return <Trouble error={new Error("This problem's files could not be read")} onRetry={() => window.location.reload()} headingLevel={2} />;
  return <Work {...props} question={question} setup={setup} />;
}

/** The file Studio opens on: the first the learner may change, as the work is there; the page itself when none is. */
const firstToEdit = (setup: WebSetup): string => (setup.files.find((f) => f.readOnly !== true) ?? { path: setup.entry }).path;

function Work({ problem, bar, statement, onEditorial, question, setup }: StudioProps & { readonly question: CandidateCodeQuestion; readonly setup: WebSetup }) {
  const { t, theme, site, notify } = useLearn();
  const { signedIn, client } = useLearnData();
  const test = useTestWork();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const phone = useMedia(PHONE_QUERY);
  const panes = usePanes<Pane>({ stmt: true, code: true, view: true });
  const [phoneTab, setPhoneTab] = useState<Pane>("stmt");
  const [settings, setSettings] = useEditorSettings();

  const calls = useMemo(() => (signedIn && test === null ? { load: () => client.webDraft(problem.slug), save: (source: string, leaving?: boolean) => client.saveWebDraft(problem.slug, source, leaving) } : null), [signedIn, test, client, problem.slug]);
  const { files, change, saved } = useWebFiles(
    webDraftKey(site, draftOf(test, problem.slug)),
    setup,
    calls,
    useCallback(() => notify({ tone: "ok", text: t(SW.fromAccount) }), [notify, t]),
  );
  const paths = Object.keys(files);
  const [tabs, setTabs] = useState<readonly string[]>(() => paths.slice(0, 6));
  const [active, setActive] = useState<string | null>(() => firstToEdit(setup));
  const [tree, setTree] = useState(true);
  // A file that went (a reset, the account's copy) takes its tab along.
  const open = tabs.filter((p) => Object.hasOwn(files, p));
  const at = active !== null && open.includes(active) ? active : (open[0] ?? null);
  const show = (path: string) => {
    setTabs((was) => (was.includes(path) ? was : [...was, path]));
    setActive(path);
    if (phone) setTree(false);
  };
  useEffect(() => setTree(!phone), [phone]);
  // The row of tabs scrolls: the one in front is brought into view, on a phone once its pane is shown.
  useEffect(() => {
    if (at !== null) document.getElementById(`${id}-t-${at}`)?.parentElement?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [at, id, phoneTab]);

  const checks = useMemo(() => question.samples.flatMap((s) => shownCheck(s.input) ?? []), [question.samples]);
  const hg = langOf(problem.textLanguage) === "en-IN";
  const words: Words = (w) => (hg ? w.hg : w.en);
  const [panel, setPanel] = useState<"tests" | "problems" | "console">("tests");
  const [results, setResults] = useState<readonly (CheckResult | undefined)[]>([]);
  const [running, setRunning] = useState(false);
  const [verdict, setVerdict] = useState<{ readonly verdict: Verdict; readonly of: WebFiles } | null>(null);
  const [ranOn, setRanOn] = useState<WebFiles | null>(null);
  const [lines, setLines] = useState<readonly ConsoleLine[]>([]);
  const [share, setShare] = useState(38);
  const errors = lines.filter((l) => l.kind === "crash" || l.level === "error").length;
  /** How the project runs, when it is not a page: a server or a program on the judge, for Run too; a Next.js site on Submit alone. */
  const { runs } = setup;
  const judged = runs === "server" || runs === "program";
  const judgedRun = useJudgedRun(problem.slug, test?.calls(client) ?? client);
  const building = useBuild(runs === undefined ? files : NO_PAGE);
  const problems = building.needed ? building.build.errors : [];
  const typeErrors = problems.some((e) => e.kind === "type");
  // The panel says which run had nothing to check, until the code builds again.
  const [ranBroken, setRanBroken] = useState(false);
  useEffect(() => {
    if (building.build.state === "ready") setRanBroken(false);
  }, [building.build.state]);
  // A project that stops needing the compiler has no Problems panel to stay on.
  useEffect(() => {
    if (!building.needed) setPanel((was) => (was === "problems" ? "tests" : was));
  }, [building.needed]);

  // Each open file's editor, for what an error leads to and for its underlines.
  const views = useRef(new Map<string, EditorView>());
  const [jump, setJump] = useState<{ readonly path: string; readonly line: number; readonly column: number } | null>(null);
  const goTo = (path: string, line: number, column = 1) => {
    if (!Object.hasOwn(files, path)) return;
    show(path);
    setPhoneTab("code");
    setJump({ path, line, column });
  };
  const land = useCallback((view: EditorView | undefined, to: { readonly line: number; readonly column: number }) => {
    if (view === undefined) return false;
    const line = view.state.doc.line(Math.min(Math.max(to.line, 1), view.state.doc.lines));
    view.dispatch({ selection: { anchor: Math.min(line.from + to.column - 1, line.to) }, scrollIntoView: true });
    view.focus();
    return true;
  }, []);
  useEffect(() => {
    if (jump !== null && jump.path === at && land(views.current.get(jump.path), jump)) setJump(null);
  }, [jump, at, land]);
  const marked = useRef(false);
  const mark = useCallback(async (errors: typeof problems) => {
    if (errors.length === 0 && !marked.current) return;
    const { markErrors } = await import("./marks.ts");
    marked.current = true;
    for (const [path, view] of views.current) markErrors(view, errors.filter((e) => e.file === path));
  }, []);
  const underlined = building.needed && building.build.of === files ? problems : null;
  useEffect(() => {
    // Without its chunk the Problems panel still has them all.
    if (underlined !== null) mark(underlined).catch(() => undefined);
  }, [underlined, mark, tabs]);
  const tooLarge = webFilesProblems(files, runs).length > 0;

  // A page runs in this browser, for anyone; the judge takes a learner's program, one at a time.
  const canRun = runs !== "next" && !running && !tooLarge && (!judged || (signedIn && online && !judgedRun.busy));
  const runNo = useRef(0);
  useEffect(() => {
    // A failure is told when Run is pressed, which asks again.
    if (runs === undefined) runChunk().catch(() => undefined);
    return () => void (runNo.current = -1);
  }, [runs]);
  const run = async () => {
    if (!canRun) return;
    const no = ++runNo.current;
    setPanel("tests");
    setVerdict(null);
    submit.reset();
    setResults([]);
    setRunning(true);
    setRanOn(files);
    const told: (CheckResult | undefined)[] = [];
    try {
      if (judged) {
        const seen = await judgedRun.run(files);
        if (seen === null) setRanOn((was) => (runNo.current === no ? null : was));
        else if (runNo.current === no) setResults(seen.map((s) => s.result));
        return;
      }
      const chunk = await runChunk().catch(() => null);
      if (runNo.current !== no) return;
      if (chunk === null) {
        setRanOn(null);
        notify({ tone: "error", text: t(SW.runLost) });
        return;
      }
      const page = await building.now(files);
      if (runNo.current !== no) return;
      if (page === null) {
        setRanOn(null);
        setRanBroken(true);
        setPanel("problems");
        return;
      }
      await chunk.runChecks(
        checks,
        files,
        page,
        setup.entry,
        (i, result) => {
          told[i] = result;
          if (runNo.current === no) setResults([...told]);
        },
        () => runNo.current !== no,
      );
    } finally {
      if (runNo.current === no) setRunning(false);
    }
  };
  const submit = useMutation({
    mutationFn: (of: WebFiles) => (test?.calls(client) ?? client).submit(problem.slug, encodeWebFiles(of), "web"),
    onMutate: () => setPanel("tests"),
    onSuccess: async (told, of) => {
      setVerdict({ verdict: told, of });
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const canSubmit = signedIn && online && !submit.isPending && !running && !tooLarge && test?.over !== true;
  const doSubmit = () => {
    if (canSubmit) submit.mutate(files);
  };
  // The editor has these keys itself; this is for the rest of the page.
  const keys = useRef({ run, doSubmit });
  keys.current = { run, doSubmit };
  useEffect(() => {
    const on = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || !(event.ctrlKey || event.metaKey)) return;
      if (event.key === "Enter") void keys.current.run();
      else if (event.key === "'") keys.current.doSubmit();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const put = (path: string, text: string) => {
    if (files[path] !== text) change({ ...files, [path]: text });
  };
  const closeTab = (path: string) => {
    const i = open.indexOf(path);
    setTabs(open.filter((p) => p !== path));
    if (at === path) setActive(open[i + 1] ?? open[i - 1] ?? null);
  };
  const reset = () => {
    if (!window.confirm(t(SW.resetConfirm))) return;
    change(startFiles(setup));
    setTabs(setup.files.map((f) => f.path).slice(0, 6));
    setActive(firstToEdit(setup));
  };
  const load = (source: string) => {
    const from = decodeWebFiles(source, runs);
    if (from !== null) change({ ...from });
  };

  const labels: Readonly<Record<Pane, string>> = { stmt: t(SW.problem), code: t(SW.code), view: t(runs === undefined ? SW.preview : runs === "server" ? SW.requests : runs === "program" ? SW.runs : SW.site) };
  const icons: Readonly<Record<Pane, ReactNode>> = { stmt: <FileText />, code: <CodeXml />, view: <Page /> };
  const toggles = (
    <div className="lw-toggles" role="group" aria-label={t(SW.panes)}>
      {(["stmt", "code", "view"] as const).map((pane) => (
        <button key={pane} type="button" className={`ln-btn ln-btn-sm${panes.open[pane] ? " ln-on" : ""}`} aria-pressed={panes.open[pane]} onClick={() => panes.toggle(pane)}>
          {icons[pane]}
          {labels[pane]}
        </button>
      ))}
    </div>
  );
  const dark = theme === "dark" || settings.colours === "dark";
  const isAway = (error: unknown): boolean => error instanceof ApiError && (error.status === 503 || ["judge_busy", "runner_unavailable"].includes(error.code));
  const away = isAway(submit.error);
  const tooFast = judgedRun.error instanceof ApiError && judgedRun.error.status === 429;

  const code = (
    <div className="lw-codepane sto-code">
      <div className="lw-box lw-box-code">
        <div className="kit-pane-h">
          <button type="button" className={tree ? "ln-icon-btn ln-sm sto-on" : "ln-icon-btn ln-sm"} aria-pressed={tree} aria-label={t(tree ? SW.hideFiles : SW.showFiles)} title={t(tree ? SW.hideFiles : SW.showFiles)} onClick={() => setTree(!tree)}>
            <Files />
          </button>
          <div className="sto-tabs" role="tablist" aria-label={t(SW.openFiles)}>
            {open.map((path, i) => (
              <span key={path} className={path === at ? "sto-tab sto-on" : "sto-tab"} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`${id}-t-${path}`}
                  aria-selected={path === at}
                  aria-controls={`${id}-editor`}
                  tabIndex={path === at ? 0 : -1}
                  data-content
                  onClick={() => setActive(path)}
                  onKeyDown={(event) => {
                    const to = event.key === "ArrowRight" ? open[(i + 1) % open.length] : event.key === "ArrowLeft" ? open[(i - 1 + open.length) % open.length] : event.key === "Delete" ? null : undefined;
                    if (to === undefined) return;
                    event.preventDefault();
                    if (to === null) return closeTab(path);
                    setActive(to);
                    document.getElementById(`${id}-t-${to}`)?.focus();
                  }}
                >
                  <KindMark path={path} />
                  {path}
                </button>
                {/* Not a stop of its own in the tab order (a tablist holds tabs alone): Delete closes from the keyboard. */}
                <button type="button" className="sto-tab-x" tabIndex={-1} aria-hidden="true" title={fill(t(SW.closeTab), { file: path })} onClick={() => closeTab(path)}>
                  <Close />
                </button>
              </span>
            ))}
          </div>
          <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.reset)} title={t(SW.reset)} onClick={reset}>
            <RotateCcw />
          </button>
          <EditorSettingsButton settings={settings} onChange={setSettings} />
        </div>
        <div className="sto-desk">
          {tree ? (
            <FileList
              setup={setup}
              files={files}
              active={at}
              onOpen={show}
              onAdd={(path) => {
                change({ ...files, [path]: "" });
                show(path);
              }}
              onRename={(from, to) => {
                change(Object.fromEntries(Object.entries(files).map(([p, text]) => [p === from ? to : p, text])));
                setTabs((was) => was.map((p) => (p === from ? to : p)));
                if (at === from) setActive(to);
              }}
              onDelete={(path) => {
                change(Object.fromEntries(Object.entries(files).filter(([p]) => p !== path)));
              }}
            />
          ) : null}
          <div className={`lw-editor${settings.font === "system" ? " lw-own-font" : ""}`} {...(settings.colours === "dark" ? { "data-theme": "dark" } : {})} id={`${id}-editor`} role="tabpanel" {...(at === null ? { "aria-label": t(SW.openFiles) } : { "aria-labelledby": `${id}-t-${at}` })}>
            {at === null ? <p className="ln-faint sto-none">{t(SW.noneOpen)}</p> : null}
            {/* Each open file keeps its editor, and so its own undo, while another is in front. */}
            {open.map((path) => {
              const readOnly = setup.files.find((f) => f.path === path)?.readOnly === true;
              const props = {
                value: files[path]!,
                language: languageOf(path),
                label: fill(t(SW.editorOf), { file: path }),
                disabled: readOnly,
                onChange: (text: string) => put(path, text),
              };
              const mode = modeOf(path);
              return (
                <div key={path} className="sto-one" hidden={path !== at} data-content>
                  {readOnly ? <p className="sto-ro">{t(SW.readOnlyNote)}</p> : null}
                  <Suspense fallback={<PlainCode {...props} className="lw-plain" />}>
                    <CodeEditor {...props} {...(mode === undefined ? {} : { mode })} dark={dark} completion onReady={(view) => {
                        if (view === null) views.current.delete(path);
                        else {
                          views.current.set(path, view);
                          if (jump?.path === path && land(view, jump)) setJump(null);
                          else if (underlined !== null) mark(underlined).catch(() => undefined);
                        }
                      }} onRunShortcut={() => void run()} onSubmitShortcut={doSubmit} fontSize={settings.fontSize} tabSize={settings.tabSize ?? (files[path]!.trim() === "" ? 2 : indentOf(files[path]!))} />
                  </Suspense>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <RowDivider share={share} onChange={setShare} controls={`${id}-box`} />
      <div className="lw-box lw-box-tests" id={`${id}-box`} style={{ "--share": `${share}%` } as CSSProperties}>
        <section className="lw-console" aria-label={t(SW.results)}>
          <div className="lw-console-tabs" role="tablist" aria-label={t(SW.results)}>
            {(runs !== undefined ? (["tests"] as const) : building.needed ? (["tests", "problems", "console"] as const) : (["tests", "console"] as const)).map((name) => (
              <button key={name} type="button" role="tab" id={`${id}-${name}`} aria-selected={panel === name} aria-controls={`${id}-panel`} className={panel === name ? "lw-tab lw-on" : "lw-tab"} onClick={() => setPanel(name)}>
                {t(SW[name])}
                {name === "problems" && problems.length > 0 ? <span className="lw-count sto-errors">{problems.length}</span> : null}
                {name === "console" && lines.length > 0 ? <span className={errors > 0 ? "lw-count sto-errors" : "lw-count"}>{errors > 0 ? errors : lines.length}</span> : null}
              </button>
            ))}
            {panel === "console" && lines.length > 0 ? (
              <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost sto-clear" onClick={() => setLines([])}>
                {t(SW.clear)}
              </button>
            ) : null}
          </div>
          <div className="lw-console-body" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${panel}`} tabIndex={0}>
            {panel === "console" ? (
              <ConsoleLines lines={lines} onOpen={goTo} />
            ) : panel === "problems" ? (
              <BuildProblems build={building.build} run={ranBroken} onOpen={goTo} again={building.again} />
            ) : submit.isPending ? (
              <p className="ln-faint" role="status">
                {t(runs === "next" ? SW.buildingSite : SW.judging)}
              </p>
            ) : submit.isError ? (
              away ? (
                <p className="ln-notice ln-notice-info" role="status">
                  {t(SW.away)}
                </p>
              ) : (
                <Trouble error={submit.error} onRetry={doSubmit} headingLevel={3} />
              )
            ) : verdict !== null ? (
              <VerdictResults verdict={verdict.verdict} words={words} onOpen={goTo} onEditorial={test === null ? () => (onEditorial(), setPhoneTab("stmt"), panes.show("stmt")) : null} />
            ) : judgedRun.error !== null && !judgedRun.busy ? (
              tooFast || isAway(judgedRun.error) ? (
                <p className="ln-notice ln-notice-info" role="status">
                  {t(tooFast ? SW.tooFast : SW.awayRun)}
                </p>
              ) : (
                <Trouble error={judgedRun.error} onRetry={() => void run()} headingLevel={3} />
              )
            ) : (
              <RunResults
                checks={checks}
                results={results}
                running={running}
                changed={ranOn !== null && ranOn !== files}
                words={words}
                {...(judged ? { note: t(SW.serverNote), wait: `${t(SW.serverRunning)}${judgedRun.ahead === null ? "" : ` ${judgedRun.ahead === 0 ? t(SW.aheadNone) : fill(t(SW.ahead), { n: judgedRun.ahead })}`}` } : runs === "next" ? { note: t(SW.noRunNote) } : {})}
              />
            )}
          </div>
        </section>
        <div className="lw-status">
          {tooLarge ? (
            <span className="lw-small lw-off" role="alert">
              {fill(t(SW.tooLarge), { n: WEB_LIMITS.totalBytes / 1000, m: WEB_LIMITS.fileBytes / 1000 })}
            </span>
          ) : online && typeErrors ? (
            <span className="lw-small lw-off">{t(SW.typeWarn)}</span>
          ) : online ? (
            <span className="ln-faint lw-small">{saved === "none" ? "" : t(saved === "saving" ? SW.saving : saved === "account" ? SW.savedAccount : SW.savedDevice)}</span>
          ) : (
            <span className="lw-small lw-off" role="status">
              {t(SW.offline)}
            </span>
          )}
          <span className="ln-grow" />
          <span className="ln-faint lw-small lw-aside lw-keys">{t(SW.shortcuts)}</span>
          {runs === "next" || (judged && !signedIn) ? null : (
            <button type="button" className="ln-btn ln-btn-sm" disabled={!canRun || submit.isPending} onClick={() => void run()} aria-keyshortcuts="Control+Enter">
              <Play />
              {t(running ? SW.running : SW.run)}
            </button>
          )}
          {signedIn ? (
            <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!canSubmit} onClick={doSubmit} aria-keyshortcuts="Control+'">
              <Send />
              {t(submit.isPending ? SW.judging : SW.submit)}
            </button>
          ) : (
            <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`} className="ln-btn ln-btn-sm ln-btn-pri">
              {t(SW.signIn)}
            </ScreenLink>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="lw sto">
      {bar(toggles)}
      {test === null ? null : test.bar}
      <Panes<Pane>
        className="lw-panes"
        open={panes.open}
        toggle={panes.toggle}
        phoneTab={phoneTab}
        onPhoneTab={setPhoneTab}
        tabsLabel={t(SW.panes)}
        railLabel={(pane) => fill(t(SW.show), { pane: labels[pane.id] })}
        resizeLabel={(a, b) => fill(t(SW.resize), { a: labels[a.id], b: labels[b.id] })}
        panes={[
          { id: "stmt", label: labels.stmt, icon: icons.stmt, weight: 0.27, min: 280, content: statement(load), rail: false },
          { id: "code", label: labels.code, icon: icons.code, weight: 0.43, min: 380, content: code, rail: false },
          {
            id: "view",
            label: labels.view,
            icon: icons.view,
            weight: 0.3,
            min: 280,
            rail: false,
            content: judged ? (
              <Suspense fallback={null}>
                <Requests program={runs === "program"} start={setup.start ?? "node"} checks={checks} run={judgedRun} send={(ask) => void judgedRun.send(files, ask)} canSend={canRun && !submit.isPending} words={words} />
              </Suspense>
            ) : runs === "next" ? (
              <div className="sto-stuck">
                <p>{t(SW.noRun)}</p>
              </div>
            ) : (
              <Preview building={building} onProblems={() => (setPanel("problems"), setPhoneTab("code"), panes.show("code"))} entry={setup.entry} fresh={() => setLines([])} hear={(line) => setLines((was) => (was.length >= 400 ? was : [...was, line]))} />
            ),
          },
        ]}
      />
    </div>
  );
}
