import { Suspense, useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import type { EditorView } from "@codemirror/view";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Panes, usePanes } from "@parikshaa/brand/kit";
import type { CandidateCodeQuestion } from "@parikshaa/core/browser";
import { decodeWebFiles, encodeWebFiles, startFiles, WEB_LIMITS, webFilesProblems, webSetupOf, type WebFiles, type WebSetup } from "@parikshaa/core/web";
import { ApiError } from "../../api.ts";
import { PlainCode } from "../../components/PlainCode.tsx";
import { lazy } from "../../lazy-chunk.ts";
import type { Problem, Verdict as JudgeVerdict } from "../../practice/client.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { Failed as Trouble, useLearnData, useOnline } from "../data.tsx";
import { EditorSettingsButton, indentOf, useEditorSettings } from "../editor-tools.tsx";
import { CodeXml, FileText, Lightbulb, ListChecks } from "../icons.tsx";
import { problemReturnPath } from "../sequence.ts";
import { draftOf, useTestWork } from "../test-work.ts";
import { langOf } from "../text-lang.ts";
import { fill } from "../text.ts";
import { useBuild } from "./builder.ts";
import { closeTab, fileTab, keepDock, onlyTab, paneOf, putTab, readDock, showTab, swapTab, newTab, type Dock, type PaneId } from "./dock.ts";
import { DockPane, type DockActs, type TabDef } from "./Dock.tsx";
import { useWebFiles, webDraftKey, withOwnFiles } from "./draft.ts";
import { CodeEditor } from "./editor.tsx";
import { FileList, KindMark } from "./FileList.tsx";
import { Failed, Files, Flask, Folder, Keyboard, Page, Play, RotateCcw, Send, Terminal, Verdict, Wire } from "./glyphs.tsx";
import { languageOf, modeOf } from "./modes.ts";
import { Preview } from "./Preview.tsx";
import { BuildProblems, ConsoleLines, RunResults, shownCheck, VerdictResults, type ConsoleLine, type Words } from "./Results.tsx";
import { useJudgedRun } from "./judged-run.ts";
import type { CheckResult } from "./run.ts";
import { useSavedCode } from "./saved.ts";
import { solutionFiles } from "./solution.ts";
import { Stack } from "./Stack.tsx";
import { SW } from "./words.ts";
import "./studio.css";

/**
 * Code Studio (docs/learn/WEB-STUDIO.md): a web problem's workspace. Three panes, each with tabs of its own that open,
 * close and move between them (Dock.tsx): the problem's (statement, solution, submissions…), a tab for each file, and
 * the page the files make, live, with its checks and console. The layout is kept on this device for each problem.
 *
 * What the learner writes runs only in the preview's frame (frame.ts), which can reach nothing of ours; Run does the
 * visible checks there at once, and Submit sends the files to the judge, whose word alone counts.
 */

/** Run itself, with the checks' engine: fetched once the page stands, so it is there without a network too. */
const runChunk = () => import("./run.ts");

/** The panel of a problem with a server side, in the preview's place: a chunk of its own, which a page's problem never asks for. */
const Requests = lazy(() => import("./Requests.tsx"));
/** What the compiler and the preview are given of a project that has no page of its own to show. */
const NO_PAGE: WebFiles = {};

/** Tabs that open later, in chunks of their own. */
const solutionChunk = () => import("./Solution.tsx");
const Solution = lazy(() => solutionChunk().then((m) => ({ default: m.Solution })));
const SolutionPage = lazy(() => solutionChunk().then((m) => ({ default: m.SolutionPage })));
const tabsChunk = () => import("./studio-tabs.ts");
const SavedCode = lazy(() => tabsChunk().then((m) => ({ default: m.SavedCode })));
const Checklist = lazy(() => tabsChunk().then((m) => ({ default: m.Checklist })));
const Shortcuts = lazy(() => tabsChunk().then((m) => ({ default: m.Shortcuts })));

/** A tab of the problem's own: its statement, editorial, submissions, note… (LearnWorkspace.tsx). */
export interface ProblemTabDef {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly count?: number;
  /** `onLoad` puts a submission's files in the editor. */
  readonly body: (onLoad: (source: string) => void) => ReactNode;
}

export interface StudioProps {
  readonly problem: Problem;
  /** The page's own bar over the panes, given the panes' switches. */
  readonly bar: (toggles: ReactNode) => ReactNode;
  readonly sides: readonly ProblemTabDef[];
  /** The one of `sides` the address asks for. */
  readonly first: string;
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

const side = (id: string): string => `side:${id}`;
/** How many files open with the problem: those to change first, and up to four with those to read. */
const OPEN_MOST = 6;
const OPEN_WITH_READ = 4;

/** The layout a problem opens with, until its learner makes another. */
export function usualDock(setup: WebSetup): Dock {
  const toEdit = setup.files.filter((f) => f.readOnly !== true).slice(0, OPEN_MOST);
  const toRead = setup.files.filter((f) => f.readOnly === true).slice(0, Math.max(0, OPEN_WITH_READ - toEdit.length));
  const view = setup.runs === undefined ? ["browser", "tests", "problems", "console"] : setup.runs === "next" ? ["site", "tests"] : ["requests", "tests"];
  return {
    stmt: { tabs: [side("statement"), side("editorial"), side("submissions"), "saved"], at: side("statement") },
    code: { tabs: ["files", ...[...toEdit, ...toRead].map((f) => fileTab(f.path))], at: fileTab(firstToEdit(setup)) },
    view: { tabs: view, at: view[0]! },
  };
}

function Work({ problem, bar, sides, first, question, setup }: StudioProps & { readonly question: CandidateCodeQuestion; readonly setup: WebSetup }) {
  const { t, theme, site, notify } = useLearn();
  const { signedIn, client } = useLearnData();
  const test = useTestWork();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const panes = usePanes<PaneId>({ stmt: true, code: true, view: true });
  const [phoneTab, setPhoneTab] = useState<PaneId>("stmt");
  const [settings, setSettings] = useEditorSettings();

  const calls = useMemo(() => (signedIn && test === null ? { load: () => client.webDraft(problem.slug), save: (source: string, leaving?: boolean) => client.saveWebDraft(problem.slug, source, leaving) } : null), [signedIn, test, client, problem.slug]);
  const store = webDraftKey(site, draftOf(test, problem.slug));
  const { files, change, saved } = useWebFiles(
    store,
    setup,
    calls,
    useCallback(() => notify({ tone: "ok", text: t(SW.fromAccount) }), [notify, t]),
  );
  const versions = useSavedCode(`${store}.saved`, setup);

  const dockKey = `${store}.tabs`;
  const [dock, setDock] = useState<Dock>(() => {
    const kept = readDock(dockKey) ?? usualDock(setup);
    return first === "statement" ? kept : showTab(kept, side(first), "stmt");
  });
  useEffect(() => keepDock(dockKey, dock), [dockKey, dock]);
  // As it stands now, for a run that ends later than it began.
  const docked = useRef(dock);
  docked.current = dock;
  /** A tab that takes the keyboard once it is drawn: the one beside a closed one, the one picked or moved. */
  const toFocus = useRef<PaneId | null>(null);
  /** In front, and its pane open; in `pane` when it is not open anywhere. */
  const show = (tab: string, pane: PaneId) => {
    const at = paneOf(docked.current, tab) ?? pane;
    setDock((was) => showTab(was, tab, pane));
    setPhoneTab(at);
    panes.show(at);
  };
  const openFile = (path: string) => show(fileTab(path), paneOf(dock, "files") ?? "code");
  const acts: DockActs = {
    show: (tab) => setDock((was) => showTab(was, tab, "code")),
    close: (tab) => {
      toFocus.current = paneOf(dock, tab);
      setDock((was) => closeTab(was, tab));
    },
    only: (tab) => setDock((was) => onlyTab(was, tab)),
    put: (tab, pane, before) => {
      toFocus.current = pane;
      setDock((was) => putTab(was, tab, pane, before));
      setPhoneTab(pane);
      panes.show(pane);
    },
    pick: (pane, tab) => {
      toFocus.current = pane;
      setDock((was) => (was[pane].tabs.includes(newTab(pane)) ? swapTab(was, newTab(pane), tab) : putTab(was, tab, pane)));
    },
    usual: () => setDock(usualDock(setup)),
  };
  useEffect(() => {
    const pane = toFocus.current;
    toFocus.current = null;
    if (pane !== null) document.querySelector<HTMLElement>(`[data-dock="${CSS.escape(id)}-${pane}"] [role="tab"][aria-selected="true"]`)?.focus({ preventScroll: true });
  }, [dock, id]);

  const checks = useMemo(() => question.samples.flatMap((s) => shownCheck(s.input) ?? []), [question.samples]);
  const hg = langOf(problem.textLanguage) === "en-IN";
  const words: Words = (w) => (hg ? w.hg : w.en);
  const [results, setResults] = useState<readonly (CheckResult | undefined)[]>([]);
  const [running, setRunning] = useState(false);
  const [verdict, setVerdict] = useState<{ readonly verdict: JudgeVerdict; readonly of: WebFiles } | null>(null);
  const [ranOn, setRanOn] = useState<WebFiles | null>(null);
  const [lines, setLines] = useState<readonly ConsoleLine[]>([]);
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
  // Each open file's editor, for what an error leads to and for its underlines.
  const views = useRef(new Map<string, EditorView>());
  const [jump, setJump] = useState<{ readonly path: string; readonly line: number; readonly column: number } | null>(null);
  const goTo = (path: string, line: number, column = 1) => {
    if (!Object.hasOwn(files, path)) return;
    openFile(path);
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
    if (jump !== null && land(views.current.get(jump.path), jump)) setJump(null);
  }, [jump, dock, land]);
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
  }, [underlined, mark, dock]);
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
    show("tests", "view");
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
        show("problems", "view");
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
    onMutate: () => show("verdict", "view"),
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
  /** Other files in place of the learner's, whose own are kept in Saved code first. False when they said no. */
  const replace = (next: WebFiles): boolean => {
    if (versions.keep("", files) !== "kept" && !window.confirm(t(SW.keepFailed))) return false;
    change(withOwnFiles(setup, next));
    return true;
  };
  const reset = () => {
    if (!window.confirm(t(SW.resetConfirm)) || !replace(startFiles(setup))) return;
    openFile(firstToEdit(setup));
  };
  const load = (source: string) => {
    const from = decodeWebFiles(source, runs);
    if (from !== null) replace(from);
  };
  const openVersion = (version: WebFiles) => {
    if (!window.confirm(t(SW.openConfirm)) || !replace(version)) return;
    notify({ tone: "ok", text: t(SW.opened) });
    openFile(firstToEdit(setup));
  };

  const labels: Readonly<Record<PaneId, string>> = { stmt: t(SW.problem), code: t(SW.code), view: t(runs === undefined ? SW.preview : runs === "server" ? SW.requests : runs === "program" ? SW.runs : SW.site) };
  const icons: Readonly<Record<PaneId, ReactNode>> = { stmt: <FileText />, code: <CodeXml />, view: <Page /> };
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


  const wait = <p className="ln-faint lw-small sto-page" />;
  const later = (node: ReactNode) => <Suspense fallback={wait}>{node}</Suspense>;
  const solution = useMemo(() => solutionFiles(problem.editorial, setup), [problem.editorial, setup]);
  const isLast = ranOn === files;

  const editorOf = (path: string): ReactNode => {
    const readOnly = setup.files.find((f) => f.path === path)?.readOnly === true;
    const props = {
      value: files[path]!,
      language: languageOf(path),
      label: fill(t(SW.editorOf), { file: path }),
      disabled: readOnly,
      onChange: (text: string) => put(path, text),
    };
    const mode = modeOf(path);
    const ready = (view: EditorView | null) => {
      if (view === null) {
        views.current.delete(path);
        return;
      }
      views.current.set(path, view);
      if (jump?.path === path && land(view, jump)) setJump(null);
      else if (underlined !== null) mark(underlined).catch(() => undefined);
    };
    return (
      <div className={`lw-editor${settings.font === "system" ? " lw-own-font" : ""}`} {...(settings.colours === "dark" ? { "data-theme": "dark" } : {})} data-content>
        {readOnly ? <p className="sto-ro">{t(SW.readOnlyNote)}</p> : null}
        <Suspense fallback={<PlainCode {...props} className="lw-plain" />}>
          <CodeEditor {...props} {...(mode === undefined ? {} : { mode })} dark={dark} completion onReady={ready} onRunShortcut={() => void run()} onSubmitShortcut={doSubmit} fontSize={settings.fontSize} tabSize={settings.tabSize ?? (files[path]!.trim() === "" ? 2 : indentOf(files[path]!))} />
        </Suspense>
      </div>
    );
  };

  const tests = (): ReactNode => (
    <div className="lw-console-body">
      {judgedRun.error !== null && !judgedRun.busy ? (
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
          changed={ranOn !== null && !isLast}
          words={words}
          {...(judged ? { note: t(SW.serverNote), wait: `${t(SW.serverRunning)}${judgedRun.ahead === null ? "" : ` ${judgedRun.ahead === 0 ? t(SW.aheadNone) : fill(t(SW.ahead), { n: judgedRun.ahead })}`}` } : runs === "next" ? { note: t(SW.noRunNote) } : {})}
        />
      )}
    </div>
  );
  const verdictBody = (): ReactNode => (
    <div className="lw-console-body">
      {submit.isPending ? (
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
      ) : verdict === null ? (
        <p className="ln-faint lw-small">{t(SW.verdictNone)}</p>
      ) : (
        <VerdictResults verdict={verdict.verdict} changed={verdict.of !== files} words={words} onOpen={goTo} onEditorial={test === null ? () => show(side("editorial"), "stmt") : null} />
      )}
    </div>
  );

  // Studio's own names for two of the problem's tabs; every other keeps the one it has on every problem.
  const names: Readonly<Record<string, string>> = { statement: t(SW.description), editorial: t(SW.solution), solutions: t(SW.peers) };
  const defs: TabDef[] = [
    ...sides.map(
      (s): TabDef => ({
        id: side(s.id),
        label: names[s.id] ?? s.label,
        icon: s.icon,
        ...(s.count === undefined ? {} : { count: s.count }),
        body: () =>
          s.id === "editorial" && solution !== null
            ? later(
                <Solution solution={solution} setup={setup} dark={dark} settings={settings} onUse={test?.over === true ? null : () => openVersion(solution.files)}>
                  {s.body(load)}
                </Solution>,
              )
            : s.body(load),
      }),
    ),
    ...(solution !== null && runs === undefined ? [{ id: "solution-page", label: t(SW.solutionPage), icon: <Lightbulb />, stays: true, body: () => later(<SolutionPage solution={solution} entry={setup.entry} />) }] : []),
    { id: "saved", label: t(SW.saved), icon: <Files />, body: () => later(<SavedCode saved={versions} files={files} onOpen={openVersion} />) },
    { id: "checklist", label: t(SW.checklist), icon: <ListChecks />, body: () => later(<Checklist store={`${store}.checklist`} checks={checks} results={isLast ? results : []} runs={runs} words={words} />) },
    {
      id: "files",
      label: t(SW.files),
      icon: <Folder />,
      body: () => (
        <FileList
          setup={setup}
          files={files}
          active={[dock.code, dock.stmt, dock.view].map((p) => p.at).find((tab) => tab?.startsWith("file:"))?.slice(5) ?? null}
          onOpen={openFile}
          onAdd={(path) => {
            change({ ...files, [path]: "" });
            toFocus.current = paneOf(dock, "files") ?? "code";
            openFile(path);
          }}
          onRename={(from, to) => {
            change(Object.fromEntries(Object.entries(files).map(([p, text]) => [p === from ? to : p, text])));
            setDock((was) => swapTab(was, fileTab(from), fileTab(to)));
          }}
          onDelete={(path) => {
            change(Object.fromEntries(Object.entries(files).filter(([p]) => p !== path)));
            setDock((was) => closeTab(was, fileTab(path)));
          }}
        />
      ),
    },
    ...(runs === undefined
      ? [
          {
            id: "browser",
            label: t(SW.browser),
            icon: <Page />,
            stays: true,
            body: () => <Preview building={building} onProblems={() => show("problems", "view")} entry={setup.entry} fresh={() => setLines([])} hear={(line) => setLines((was) => (was.length >= 400 ? was : [...was, line]))} />,
          },
        ]
      : runs === "next"
        ? [
            {
              id: "site",
              label: t(SW.site),
              icon: <Page />,
              body: () => (
                <div className="sto-stuck">
                  <p>{t(SW.noRun)}</p>
                </div>
              ),
            },
          ]
        : [
            {
              id: "requests",
              label: t(runs === "program" ? SW.runs : SW.requests),
              icon: <Wire />,
              stays: true,
              body: () => (
                <Suspense fallback={null}>
                  <Requests program={runs === "program"} start={setup.start ?? "node"} checks={checks} run={judgedRun} send={(ask) => void judgedRun.send(files, ask)} canSend={canRun && !submit.isPending} words={words} />
                </Suspense>
              ),
            },
          ]),
    { id: "tests", label: t(runs === "next" ? SW.checksTab : SW.tests), icon: <Flask />, body: tests },
    { id: "verdict", label: t(SW.verdict), icon: <Verdict />, body: verdictBody },
    ...(building.needed ? [{ id: "problems", label: t(SW.problems), icon: <Failed />, count: problems.length, bad: true, body: () => <div className="lw-console-body"><BuildProblems build={building.build} run={ranBroken} onOpen={goTo} again={building.again} /></div> }] : []),
    ...(runs === undefined
      ? [
          {
            id: "console",
            label: t(SW.console),
            icon: <Terminal />,
            count: errors > 0 ? errors : lines.length,
            bad: errors > 0,
            body: () => (
              <div className="lw-console-body">
                {lines.length === 0 ? null : (
                  <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost sto-clear" onClick={() => setLines([])}>
                    {t(SW.clear)}
                  </button>
                )}
                <ConsoleLines lines={lines} onOpen={goTo} />
              </div>
            ),
          },
        ]
      : []),
    { id: "keys", label: t(SW.keys), icon: <Keyboard />, body: () => later(<Shortcuts />) },
    ...Object.keys(files).map((path): TabDef => ({ id: fileTab(path), label: path, icon: <KindMark path={path} />, stays: true, body: () => editorOf(path) })),
  ];
  const tabs = new Map(defs.map((d) => [d.id, d]));
  const paneBody = (pane: PaneId): ReactNode => (
    <div className="sto-dock-in" data-dock={`${id}-${pane}`}>
      <DockPane pane={pane} dock={dock} tabs={tabs} base={id} names={labels} acts={acts} />
    </div>
  );

  const foot = (
    <div className="sto-foot">
      <Stack setup={setup} links={test === null} />
      <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.reset)} title={t(SW.reset)} onClick={reset}>
        <RotateCcw />
      </button>
      <EditorSettingsButton settings={settings} onChange={setSettings} />
      {tooLarge ? (
        <span className="lw-small lw-off" role="alert">
          {fill(t(SW.tooLarge), { n: WEB_LIMITS.totalBytes / 1000, m: WEB_LIMITS.fileBytes / 1000 })}
        </span>
      ) : online && typeErrors ? (
        <span className="lw-small lw-off">{t(SW.typeWarn)}</span>
      ) : online ? (
        <span className="ln-faint lw-small sto-said">{saved === "none" ? "" : t(saved === "saving" ? SW.saving : saved === "account" ? SW.savedAccount : SW.savedDevice)}</span>
      ) : (
        <span className="lw-small lw-off" role="status">
          {t(SW.offline)}
        </span>
      )}
      <span className="ln-grow" />
      <span className="ln-faint lw-small lw-keys">{t(SW.shortcuts)}</span>
      {runs === "next" || (judged && !signedIn) ? null : (
        <button type="button" className="ln-btn" disabled={!canRun || submit.isPending} onClick={() => void run()} aria-keyshortcuts="Control+Enter">
          <Play />
          {t(running ? SW.running : SW.run)}
        </button>
      )}
      {signedIn ? (
        <button type="button" className="ln-btn ln-btn-go" disabled={!canSubmit} onClick={doSubmit} aria-keyshortcuts="Control+'">
          <Send />
          {t(submit.isPending ? SW.judging : SW.submit)}
        </button>
      ) : (
        <ScreenLink to={`signin?next=${encodeURIComponent(problemReturnPath(problem.slug))}`} className="ln-btn ln-btn-pri">
          {t(SW.signIn)}
        </ScreenLink>
      )}
    </div>
  );

  return (
    <div className="lw sto">
      {bar(toggles)}
      {test === null ? null : test.bar}
      <Panes<PaneId>
        className="lw-panes"
        open={panes.open}
        toggle={panes.toggle}
        phoneTab={phoneTab}
        onPhoneTab={setPhoneTab}
        tabsLabel={t(SW.panes)}
        railLabel={(pane) => fill(t(SW.show), { pane: labels[pane.id] })}
        resizeLabel={(a, b) => fill(t(SW.resize), { a: labels[a.id], b: labels[b.id] })}
        panes={[
          { id: "stmt", label: labels.stmt, icon: icons.stmt, weight: 0.32, min: 280, content: paneBody("stmt"), rail: false },
          { id: "code", label: labels.code, icon: icons.code, weight: 0.36, min: 340, content: paneBody("code"), rail: false },
          { id: "view", label: labels.view, icon: icons.view, weight: 0.32, min: 280, content: paneBody("view"), rail: false },
        ]}
      />
      {foot}
    </div>
  );
}
