import { Suspense, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, FileCode, GitCompare, Lightbulb, ListChecks, RotateCcw, Timer } from "lucide-react";
import { FocusBar, Panes, PHONE_QUERY, useMedia, usePanes } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog } from "@parikshaa/brand/ui";
import { lineDiff } from "@parikshaa/core/ai-work";
import { decodeWebFiles, startFiles, WEB_LIMITS, type WebCheck, type WebFiles } from "@parikshaa/core/web";
import { ApiError } from "../../api.ts";
import type { CodeEditor as TheEditor } from "../../components/CodeEditor.tsx";
import { PlainCode } from "../../components/PlainCode.tsx";
import { lazy } from "../../lazy-chunk.ts";
import { ProjectsApi, projectPath, resultPath, useRun, type Run } from "../api-projects.ts";
import { useLearn } from "../context.tsx";
import { learnKey, useLearnData, useOnline } from "../data.tsx";
import { EditorSettingsButton, indentOf, RowDivider, useEditorSettings } from "../editor-tools.tsx";
import { FileList } from "../studio/FileList.tsx";
import { Play, Send } from "../studio/glyphs.tsx";
import { useJudgedRun } from "../studio/judged-run.ts";
import { languageOf, modeOf } from "../studio/modes.ts";
import { RunResults } from "../studio/Results.tsx";
import { SW } from "../studio/words.ts";
import { langOf, useTextLang } from "../text-lang.ts";
import { fill } from "../text.ts";
import { Clock, Groups, pointsTone, sayer, useWait } from "./project-parts.tsx";
import { setupOf, useRunFiles } from "./run-files.ts";
import { Tour } from "./project-start.tsx";
import "../learn-workspace.css";
import "../studio/studio.css";

/**
 * A project's workspace (docs/learn/PROJECTS-PLAN.md §3; the approved mock's `#work-…`): the README and the files with
 * their editor, what the judge says of them, and the author's hints. A run's clock is the server's. The editor, the
 * list of files, the requests and the checks are Code Studio's own (../studio).
 */
const CodeEditor = lazy(() => import("../../components/CodeEditor.tsx").then((m) => ({ default: m.CodeEditor })), (props: Parameters<typeof TheEditor>[0]) => <PlainCode {...props} className="lw-plain" />);
const Requests = lazy(() => import("../studio/Requests.tsx"));

const README = "README.md";
const CHANGES = " changes";
type Dock = "checks" | "requests" | "log" | "points";
const DOCKS: readonly (readonly [Dock, string])[] = [["checks", "Checks"], ["requests", "Requests"], ["log", "Log"], ["points", "Points"]];
type PaneId = "code" | "dock" | "hints";

export function ProjectWork({ id, more }: { readonly id: string; readonly more: ReactNode }) {
  const query = useRun(id);
  const wait = useWait(query, { mine: true, title: "Sign in to open your project" });
  const { href, go, setTitle } = useLearn();
  const run = query.data;
  const title = run?.title;
  useEffect(() => (title === undefined ? undefined : setTitle?.(title)), [title, setTitle]);
  // It ended on another page or device: its result is what is left.
  const over = run?.state === "over";
  useEffect(() => {
    if (over) go(resultPath(id), true);
  }, [over, go, id]);
  if (run !== undefined && !over) return <Work key={run.id} run={run} more={more} />;
  return (
    <div className="lw">
      <FocusBar back={{ href: href("build"), label: "Back to Projects", onNavigate: (event) => (event.preventDefault(), go("build")) }} title={title ?? "Project"} titleAs="div" more={more} />
      <div className="lw-state">{wait}</div>
    </div>
  );
}

const isAway = (error: unknown): boolean => error instanceof ApiError && (error.status === 503 || ["judge_busy", "runner_unavailable"].includes(error.code));

function Work({ run, more }: { readonly run: Run; readonly more: ReactNode }) {
  const { t, theme, site, notify, go, href } = useLearn();
  const { client, token } = useLearnData();
  const { textLang } = useTextLang();
  const queryClient = useQueryClient();
  const online = useOnline();
  const id = useId();
  const api = useMemo(() => new ProjectsApi(client, { textLang }), [client, textLang]);
  const told = (next: Run) => queryClient.setQueryData(learnKey(site, "projects", "run", run.id, textLang, token), next);

  const work = useRunFiles(site, run, api, () => notify({ tone: "ok", text: "Opened your latest files, saved on another page." }));
  const { files, change } = work;
  const setup = useMemo(() => setupOf(run), [run.setup]);
  const start = useMemo(() => startFiles(setup), [setup]);
  const changed = Object.keys(files).filter((p) => files[p] !== start[p]);
  const say = sayer(run.textLanguage);
  const lang = langOf(run.textLanguage);

  // --- the editor
  const [at, setAt] = useState<string>(README);
  const open = at !== README && at !== CHANGES && !Object.hasOwn(files, at) ? README : at;
  const [settings, setSettings] = useEditorSettings();
  const dark = theme === "dark" || settings.colours === "dark";

  // --- running
  const shown = useMemo(() => run.checks.filter((c) => c.shown), [run.checks]);
  const cards = useMemo(() => shown.map((c) => ({ title: c.title, steps: [] }) as unknown as WebCheck), [shown]);
  const [dock, setDock] = useState<Dock>("checks");
  const [ranOn, setRanOn] = useState<WebFiles | null>(null);
  const judge = useMemo(
    () => ({
      run: (_slug: string, _language: string, source: string, input?: string) => {
        const locked = new Set(setup.files.filter((f) => f.readOnly === true).map((f) => f.path));
        const sent = decodeWebFiles(source, setup.runs) ?? {};
        return api.tryOut(run.id, Object.fromEntries(Object.entries(sent).filter(([p]) => !locked.has(p))), input);
      },
      webQueue: () => api.queue(),
    }),
    [api, run.id, setup],
  );
  const judged = useJudgedRun(run.id, judge as Parameters<typeof useJudgedRun>[1]);
  const submit = useMutation({
    mutationFn: () => work.submit(),
    onMutate: () => setDock("points"),
    onSuccess: told,
    onError: () => void queryClient.invalidateQueries({ queryKey: learnKey(site, "projects", "run", run.id) }),
  });
  const waits = run.submissions.find((s) => s.points === null);
  const free = online && !work.tooLarge && !judged.busy;
  const canSubmit = free && !submit.isPending && waits === undefined && !work.conflict;
  const doRun = async () => {
    if (!free) return;
    setDock("checks");
    setRanOn(files);
    if ((await judged.run(files)) === null) setRanOn((was) => (was === files ? null : was));
  };
  const keys = useRef({ doRun, submit: () => undefined as void });
  keys.current = { doRun, submit: () => (canSubmit ? submit.mutate() : undefined) };
  useEffect(() => {
    const on = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || !(event.ctrlKey || event.metaKey)) return;
      if (event.key === "Enter") void keys.current.doRun();
      else if (event.key === "'") keys.current.submit();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  // A result that has come is shown, wherever the learner was.
  const newest = run.submissions.find((s) => s.points !== null);
  const seenPoints = useRef(newest?.id);
  useEffect(() => {
    if (newest === undefined || newest.id === seenPoints.current) return;
    seenPoints.current = newest.id;
    setDock("points");
  }, [newest]);

  // --- the clock
  const extend = useMutation({ mutationFn: () => api.extend(run.id), onSuccess: (next) => (told(next), notify({ tone: "ok", text: `15 minutes more. ${next.extrasLeft} left.` })) });
  const end = useMutation({ mutationFn: async () => (await work.flush(), api.end(run.id)), onSuccess: (next) => (told(next), go(resultPath(run.id), true)) });
  const [dialog, setDialog] = useState<"end" | "time" | null>(null);
  const was = useRef(run.state);
  useEffect(() => {
    if (was.current === "running" && run.state === "late") setDialog("time");
    was.current = run.state;
  }, [run.state]);
  // What is typed in the last seconds is on the server before the clock stops there.
  const { flush } = work;
  useEffect(() => {
    if (run.state !== "running") return;
    const wait = Date.parse(run.endsAt) - run.ahead - Date.now() - 2_000;
    if (wait <= 0 || wait > 2 ** 31 - 1) return;
    const timer = window.setTimeout(() => void flush(), wait);
    return () => window.clearTimeout(timer);
  }, [run.state, run.endsAt, run.ahead, flush]);

  const phone = useMedia(PHONE_QUERY);
  const panes = usePanes<PaneId>({ code: true, dock: true, hints: true });
  const [tab, setTab] = useState<PaneId>("code");
  const [share, setShare] = useState(40);
  useEffect(() => {
    if (judged.busy || submit.isPending) setTab("dock");
  }, [judged.busy, submit.isPending]);

  const tooFast = judged.error instanceof ApiError && judged.error.status === 429;
  const queueWords = (ahead: number | null) => (ahead === null ? "" : ahead === 0 ? ` ${t(SW.aheadNone)}` : ` ${fill(t(SW.ahead), { n: ahead })}`);
  const logs = [...(judged.own === null ? [] : [{ name: "Your requests", log: judged.own.log }]), ...judged.seen.map((s, i) => ({ name: shown[i] === undefined ? "" : say(shown[i].title), log: s.log }))].filter((l) => l.log.trim() !== "");

  const editor = (
    <div className="lw-box lw-box-code">
      <div className="kit-pane-h">
        <h2 className="pr-file-h">
          {open === README ? <BookOpen aria-hidden="true" /> : open === CHANGES ? <GitCompare aria-hidden="true" /> : <FileCode aria-hidden="true" />}
          {open === CHANGES ? "What you changed" : open}
        </h2>
        <span className="ln-grow" />
        {start[open] !== undefined && files[open] !== start[open] ? (
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => window.confirm(`Put ${open} back as it was at the start? Your changes in it are lost.`) && change({ ...files, [open]: start[open]! })}>
            <RotateCcw aria-hidden="true" />
            First version
          </button>
        ) : null}
        {open === README || open === CHANGES ? null : <EditorSettingsButton settings={settings} onChange={setSettings} />}
      </div>
      <div className="sto-desk">
        <div className="pr-files">
          <button type="button" className="pr-special" aria-current={open === README ? "true" : undefined} onClick={() => setAt(README)}>
            <BookOpen aria-hidden="true" />
            {README}
          </button>
          <FileList
            setup={setup}
            files={files}
            active={open}
            onOpen={setAt}
            onAdd={(path) => (change({ ...files, [path]: "" }), setAt(path))}
            onRename={(from, to) => (change(Object.fromEntries(Object.entries(files).map(([p, text]) => [p === from ? to : p, text]))), at === from && setAt(to))}
            onDelete={(path) => change(Object.fromEntries(Object.entries(files).filter(([p]) => p !== path)))}
          />
          <button type="button" className="pr-special" aria-current={open === CHANGES ? "true" : undefined} onClick={() => setAt(CHANGES)} disabled={changed.length === 0}>
            <GitCompare aria-hidden="true" />
            {changed.length === 0 ? "No changes yet" : `Changes in ${changed.length}`}
          </button>
        </div>
        <div className={`lw-editor${settings.font === "system" ? " lw-own-font" : ""}`} {...(settings.colours === "dark" ? { "data-theme": "dark" } : {})}>
          {open === README ? (
            <div className="pr-readme pr-text" tabIndex={0} role="region" aria-label={README} lang={lang} data-content>
              <Markdown source={run.readme} headingBase={2} />
            </div>
          ) : open === CHANGES ? (
            <Changes files={files} start={start} paths={changed} />
          ) : (
            <OneFile key={open} path={open} text={files[open]!} readOnly={setup.files.find((f) => f.path === open)?.readOnly === true} dark={dark} settings={settings} onChange={(text) => files[open] !== text && change({ ...files, [open]: text })} onRun={() => void doRun()} onSubmit={() => keys.current.submit()} />
          )}
        </div>
      </div>
    </div>
  );

  const results = (
    <section className="lw-console" aria-label="What the judge says">
      <div className="lw-console-tabs" role="tablist" aria-label="What the judge says">
        {DOCKS.map(([d, name]) => (
          <button key={d} type="button" role="tab" id={`${id}-${d}`} aria-selected={dock === d} aria-controls={`${id}-dock`} className={dock === d ? "lw-tab lw-on" : "lw-tab"} onClick={() => setDock(d)}>
            {name}
            {d === "checks" && judged.seen.length > 0 && !judged.busy ? <span className="lw-count">{`${judged.seen.filter((s) => s.result.state === "passed").length}/${judged.seen.length}`}</span> : null}
            {d === "points" && (run.best ?? run.lateBest) !== null ? <span className="lw-count">{run.best ?? run.lateBest}</span> : null}
          </button>
        ))}
      </div>
      <div className="lw-console-body" role="tabpanel" id={`${id}-dock`} aria-labelledby={`${id}-${dock}`} tabIndex={0}>
        {dock === "checks" ? (
          judged.error !== null && !judged.busy ? (
            <p className="ln-notice ln-notice-info" role="status">
              {tooFast ? t(SW.tooFast) : isAway(judged.error) ? t(SW.awayRun) : "Run did not go through. Check your connection, then try again."}
            </p>
          ) : (
            <RunResults checks={cards} results={judged.busy ? [] : judged.seen.map((s) => s.result)} running={judged.busy} changed={ranOn !== null && ranOn !== files} words={say} note={t(SW.serverNote)} wait={`${t(SW.serverRunning)}${queueWords(judged.ahead)}`} />
          )
        ) : dock === "requests" ? (
          <Suspense fallback={null}>
            <Requests program={setup.runs === "program"} start={setup.start ?? ""} checks={cards} run={judged} send={(ask) => void judged.send(files, ask)} canSend={free} words={say} />
          </Suspense>
        ) : dock === "log" ? (
          logs.length === 0 ? (
            <p className="ln-faint">What your program prints shows here after a run.</p>
          ) : (
            <div className="pr-logs" data-content>
              {logs.map((l, i) => (
                <section key={i}>
                  <h3>{l.name}</h3>
                  <pre>{l.log.trim()}</pre>
                </section>
              ))}
            </div>
          )
        ) : (
          <Points run={run} say={say} sending={submit.isPending} queue={queueWords(run.queue)} error={submit.error} onEnd={() => setDialog("end")} />
        )}
      </div>
    </section>
  );

  const hints = (
    <>
      <div className="kit-pane-h">
        <h2 className="pr-file-h">
          <Lightbulb aria-hidden="true" />
          Hints
        </h2>
      </div>
      <Hints run={run} />
    </>
  );

  const acts = (
    <div className="pr-acts">
      <button type="button" className="ln-btn ln-btn-sm" disabled={!free} onClick={() => void doRun()} aria-keyshortcuts="Control+Enter">
        <Play />
        {judged.busy ? t(SW.running) : t(SW.run)}
      </button>
      <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!canSubmit} onClick={() => submit.mutate()} aria-keyshortcuts="Control+'">
        <Send />
        {submit.isPending || waits !== undefined ? t(SW.judging) : t(SW.submit)}
      </button>
    </div>
  );
  const back = projectPath(run.slug);
  return (
    <div className="lw sto pr-work">
      <FocusBar
        back={{ href: href(back), label: "Back to the project", onNavigate: (event) => (event.preventDefault(), go(back)) }}
        title={<span data-content>{run.title}</span>}
        center={phone ? undefined : acts}
        right={
          <>
            {run.state === "running" ? (
              <span className="pr-time">
                <Timer aria-hidden="true" />
                <Clock at={run} />
                <button type="button" className="ln-btn ln-btn-sm" disabled={run.extrasLeft === 0 || extend.isPending || !online} onClick={() => extend.mutate()} aria-label={`Add 15 minutes, ${run.extrasLeft} left`} title={`${run.extrasLeft} left`}>
                  +15
                </button>
              </span>
            ) : (
              <span className="pr-mini">No clock</span>
            )}
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => setDialog("end")}>
              End
            </button>
          </>
        }
        more={more}
      />
      {work.conflict ? (
        <div className="ln-notice ln-notice-error pr-bar" role="alert">
          <span className="ln-grow">These files were changed on another page or device. Which ones do you want?</span>
          <button type="button" className="ln-btn ln-btn-sm" onClick={work.useTheirs}>
            The other ones
          </button>
          <button type="button" className="ln-btn ln-btn-sm" onClick={work.keepMine}>
            These here
          </button>
        </div>
      ) : null}
      <Panes<PaneId>
        className="lw-panes"
        open={panes.open}
        toggle={panes.toggle}
        phoneTab={tab}
        onPhoneTab={setTab}
        tabsLabel="Panes"
        panes={[
          {
            id: "code",
            label: "Code",
            icon: <FileCode />,
            weight: 0.7,
            min: 420,
            rail: false,
            content: phone ? (
              <div className="lw-codepane sto-code">{editor}</div>
            ) : (
              <div className="lw-codepane sto-code">
                {editor}
                <RowDivider share={share} onChange={setShare} controls={`${id}-box`} />
                <div className="lw-box lw-box-tests" id={`${id}-box`} style={{ "--share": `${share}%` } as CSSProperties}>
                  {results}
                </div>
              </div>
            ),
          },
          ...(phone ? [{ id: "dock" as const, label: "Checks", icon: <ListChecks />, weight: 0.5, min: 280, rail: false, content: results }] : []),
          { id: "hints", label: "Hints", icon: <Lightbulb />, weight: 0.3, min: 260, rail: false, content: hints },
        ]}
      />
      <div className="lw-status pr-status">
        {work.tooLarge ? (
          <span className="lw-small lw-off" role="alert">
            {fill(t(SW.tooLarge), { n: WEB_LIMITS.totalBytes / 1000, m: WEB_LIMITS.fileBytes / 1000 })}
          </span>
        ) : online ? (
          <span className="ln-faint lw-small">{work.saved === "none" ? "" : t(work.saved === "saving" ? SW.saving : work.saved === "account" ? SW.savedAccount : SW.savedDevice)}</span>
        ) : (
          <span className="lw-small lw-off" role="status">
            Offline: your files stay on this device. The clock still runs.
          </span>
        )}
        <span className="ln-grow" />
        <span className="ln-faint lw-small lw-aside lw-keys">{t(SW.shortcuts)}</span>
        {phone ? acts : null}
      </div>
      {dialog === "end" ? (
        <Dialog label="End this run?" onClose={() => setDialog(null)} className="pr-dlg">
          <h2 className="pr-dlg-h">End this run?</h2>
          <div className="pr-dlg-b">
            <p>
              {(run.best ?? run.lateBest) === null ? "You have no points yet. " : `Your best is ${run.best ?? run.lateBest} points. `}
              What you changed since your last Submit is sent once more, and then this run is closed.
            </p>
            {end.isError ? (
              <p className="ln-notice ln-notice-error" role="alert">
                That did not go through. Try again.
              </p>
            ) : null}
          </div>
          <div className="pr-dlg-f">
            <span className="ln-grow" />
            <button type="button" className="ln-btn" onClick={() => setDialog(null)}>
              Keep going
            </button>
            <button type="button" className="ln-btn ln-btn-pri" disabled={end.isPending || !online} onClick={() => end.mutate()}>
              {end.isPending ? "Ending…" : "End it"}
            </button>
          </div>
        </Dialog>
      ) : dialog === "time" ? (
        <Dialog label="Time is over" onClose={() => setDialog(null)} className="pr-dlg">
          <h2 className="pr-dlg-h">Time is over</h2>
          <div className="pr-dlg-b">
            <p>What you had is sent, if you had changed it. {run.best === null ? "Its points come in a moment." : `Your best is ${run.best} points.`}</p>
            <p className="ln-faint">You can go on without the clock. Points from now on are marked as after time.</p>
          </div>
          <div className="pr-dlg-f">
            <button type="button" className="ln-btn" onClick={() => go(resultPath(run.id))}>
              See the result
            </button>
            <span className="ln-grow" />
            <button type="button" className="ln-btn ln-btn-pri" onClick={() => setDialog(null)}>
              Go on
            </button>
          </div>
        </Dialog>
      ) : (
        <Tour />
      )}
      <span className="ln-sr" role="status">
        {newest === undefined || waits !== undefined ? "" : `${newest.points} of 100 points`}
      </span>
    </div>
  );
}

function OneFile({ path, text, readOnly, dark, settings, onChange, onRun, onSubmit }: { readonly path: string; readonly text: string; readonly readOnly: boolean; readonly dark: boolean; readonly settings: ReturnType<typeof useEditorSettings>[0]; readonly onChange: (text: string) => void; readonly onRun: () => void; readonly onSubmit: () => void }) {
  const { t } = useLearn();
  const python = path.endsWith(".py");
  const mode = python ? undefined : modeOf(path);
  const props = { value: text, language: python ? "python" : languageOf(path), label: fill(t(SW.editorOf), { file: path }), disabled: readOnly, onChange };
  return (
    <div className="sto-one" data-content>
      {readOnly ? <p className="sto-ro">You can read this file, not change it. The program needs it as it is.</p> : null}
      <Suspense fallback={<PlainCode {...props} className="lw-plain" />}>
        <CodeEditor {...props} {...(mode === undefined ? {} : { mode })} dark={dark} completion onRunShortcut={onRun} onSubmitShortcut={onSubmit} fontSize={settings.fontSize} tabSize={settings.tabSize ?? (text.trim() === "" ? (python ? 4 : 2) : indentOf(text))} />
      </Suspense>
    </div>
  );
}

function Changes({ files, start, paths }: { readonly files: WebFiles; readonly start: WebFiles; readonly paths: readonly string[] }) {
  if (paths.length === 0) return <p className="ln-faint sto-none">Nothing changed yet.</p>;
  return (
    <div className="pr-diffs" tabIndex={0} role="region" aria-label="What you changed">
      {paths.map((path) => (
        <section key={path}>
          <h3>{path}</h3>
          <Diff before={start[path] ?? ""} after={files[path]!} />
        </section>
      ))}
    </div>
  );
}
function Diff({ before, after }: { readonly before: string; readonly after: string }) {
  const lines = useMemo(() => lineDiff(before, after), [before, after]);
  return (
    <pre data-content>
      {lines.map((l, i) => (
        <span key={i} className={l.kind === "+" ? "pr-add" : l.kind === "-" ? "pr-cut" : undefined}>
          {`${l.kind} ${l.text}\n`}
        </span>
      ))}
    </pre>
  );
}

function Points({ run, say, sending, queue, error, onEnd }: { readonly run: Run; readonly say: ReturnType<typeof sayer>; readonly sending: boolean; readonly queue: string; readonly error: unknown; readonly onEnd: () => void }) {
  const waits = run.submissions.some((s) => s.points === null);
  const last = run.submissions.find((s) => s.points !== null);
  const top = run.best ?? run.lateBest;
  return (
    <div className="pr-points">
      {error !== null && !sending ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {error instanceof ApiError && error.code === "limit_reached" ? "This run has had all the submissions it may." : error instanceof ApiError && error.status === 429 ? "Too many submissions in a short while. Wait a little, then submit again." : error instanceof ApiError && error.code === "changed_elsewhere" ? "Choose which files to keep first, then submit." : "That was not sent. Your files are safe: submit again."}
        </p>
      ) : null}
      {sending || waits ? (
        <p className="sto-sum" role="status">
          Your code is with the judge, all {run.checks.filter((c) => c.shown).length + run.hiddenChecks} checks.{waits && !sending ? queue : ""} You can go on meanwhile.
        </p>
      ) : null}
      {last === undefined ? (
        sending || waits ? null : (
          <p className="ln-faint">Submit does {run.hiddenChecks} hidden checks too, and gives points. Submit early: a half answer has some, and your best one stays.</p>
        )
      ) : (
        <>
          <div className="pr-score">
            <b className={pointsTone(last.points!)}>{last.points}</b>
            <span className="ln-grow">
              <b>of 100 points</b>
              <small>
                Best {top}
                {last.late ? ", after time" : ""}
              </small>
            </span>
            {last.points === 100 && run.state !== "over" ? (
              <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" onClick={onEnd}>
                Finish
              </button>
            ) : null}
          </div>
          <Groups groups={run.groups} checks={run.checks} submission={last} say={say} />
        </>
      )}
    </div>
  );
}

/** The author's hints, a step at a time; how many were opened is kept for this visit alone. */
function Hints({ run }: { readonly run: Run }) {
  const [open, setOpen] = useState<Readonly<Record<number, number>>>({});
  return (
    <div className="pr-hints" lang={langOf(run.textLanguage)}>
      {run.hints.map((h, i) => {
        const n = open[i] ?? 0;
        return (
          <section key={i}>
            <h3 data-content>{h.title}</h3>
            {h.steps.slice(0, n).map((step, k) => (
              <div key={k} data-content>
                <Markdown source={step} />
              </div>
            ))}
            {n < h.steps.length ? (
              <button type="button" className="ln-btn ln-btn-sm" onClick={() => setOpen({ ...open, [i]: n + 1 })}>
                <Lightbulb aria-hidden="true" />
                {n === 0 ? "Show a hint" : "One more hint"}
              </button>
            ) : null}
          </section>
        );
      })}
      <p className="ln-faint">Written by us. They cost nothing.</p>
    </div>
  );
}
