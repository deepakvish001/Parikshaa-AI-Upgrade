import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { EditorView } from "@codemirror/view";
import { ArrowLeft, ArrowRight, CircleAlert, FastForward, Play, Plus, RotateCcw, Square, Trash2, Undo2 } from "lucide-react";
import { Bar, Box, Tag } from "../box.tsx";
import { lazyEditor } from "../CodeRun.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { PageHead } from "../page-head.tsx";
import { CellOutput } from "./CellOutput.tsx";
import { draftKey, firstCells, MAX_CELLS, MAX_SOURCE, readDraft, writeDraft, type Cell } from "./draft.ts";
import { FIRST_BYTES, type KernelState } from "./kernel.ts";
import type { Notebook } from "./notebooks.ts";
import { useKernel, type CellRun } from "./use-kernel.ts";
import "./notebook.css";

/**
 * A notebook in Labs (docs/learn/mock-v7 `#nb-mandi`; docs/learn/DATA-LABS.md DL1): cells of Python over a table of ours,
 * run in this browser. Nothing of it goes to the server; the learner's cells are kept on this device (draft.ts).
 */
const editorChunk = lazyEditor(() => import("../../components/CodeEditor.tsx"));
const FAILED = {
  network: "Python did not come: check your connection and try again.",
  missing: "The notebook is not ready on this site yet. Your code is safe here.",
  browser: "This browser could not run Python. Try a newer Chrome, Edge, Firefox or Safari, best on a laptop.",
} as const;
const MB = Math.round(FIRST_BYTES / 1e6);

const says = (state: KernelState): string => {
  switch (state.at) {
    case "loading":
      return `Getting Python: ${Math.round(state.part * 100)}%`;
    case "starting":
      return "Starting Python…";
    case "charts":
      return "Getting what draws charts…";
    case "running":
      return "Running…";
    case "ready":
      return "Python is ready";
    case "failed":
      return "Python is not running";
  }
};

export function NotebookPage({ notebook, learner }: { readonly notebook: Notebook; readonly learner: string | null }) {
  const { site, theme } = useLearn();
  const key = draftKey(site, learner, notebook.id);
  const [cells, setCells] = useState<readonly Cell[]>(() => readDraft(key, notebook) ?? firstCells(notebook));
  const [kept, setKept] = useState(true);
  const [taken, setTaken] = useState<{ readonly cell: Cell; readonly at: number } | null>(null);
  const [heard, setHeard] = useState("");
  const data = useMemo(() => [notebook.data], [notebook]);
  const { holder, state, runs, variables, lost, start, run, restart, forget } = useKernel(data);
  const [CodeEditor] = useState(editorChunk);
  const editors = useRef(new Map<string, EditorView>());
  const now = useRef(cells);
  now.current = cells;

  const change = useCallback(
    (next: readonly Cell[]) => {
      now.current = next;
      setCells(next);
      setKept(writeDraft(key, next));
    },
    [key],
  );
  const firstIds = notebook.parts.flatMap((p) => (p.kind === "code" && p.first === true ? [p.id] : []));
  const runFirst = () => run(now.current.filter((c) => firstIds.includes(c.id)));
  const begin = () => start(runFirst);
  const failed = state?.at === "failed" ? state.why : null;
  const up = state !== null && state.at !== "failed";
  const running = state?.at === "running" || state?.at === "charts";
  const canRun = up && state.at !== "loading" && state.at !== "starting";

  const runCell = (id: string) => {
    const cell = now.current.find((c) => c.id === id);
    if (cell !== undefined && canRun) run([cell]);
  };
  const runOn = (id: string) => {
    runCell(id);
    const at = now.current.findIndex((c) => c.id === id);
    const next = now.current[at + 1];
    if (next !== undefined) editors.current.get(next.id)?.focus();
  };
  const fresh = useRef<string | null>(null);
  const add = (after: string) => {
    const at = cells.findIndex((c) => c.id === after);
    const own = cells[at]!.after ?? cells[at]!.id;
    const id = `c-${crypto.randomUUID().slice(0, 8)}`;
    fresh.current = id;
    setTaken(null);
    change([...cells.slice(0, at + 1), { id, source: "", after: own }, ...cells.slice(at + 1)]);
  };
  const remove = (id: string) => {
    const at = cells.findIndex((c) => c.id === id);
    if (cells[at]!.source.trim() !== "") setTaken({ cell: cells[at]!, at });
    forget(id);
    change(cells.filter((c) => c.id !== id));
    editors.current.get(cells[at - 1]!.id)?.focus();
  };
  const bringBack = () => {
    if (taken === null) return;
    change([...cells.slice(0, taken.at), taken.cell, ...cells.slice(taken.at)]);
    fresh.current = taken.cell.id;
    setTaken(null);
  };

  // A screen reader hears that a cell is over; what it made is under it.
  const over = Object.values(runs).reduce<CellRun | null>((last, r) => (r.state === "done" && r.n !== null && (last === null || r.n > last.n!) ? r : last), null);
  const overN = over?.n ?? null;
  const overFine = over?.ran?.fine ?? true;
  useEffect(() => {
    if (overN !== null) setHeard(overFine ? `Run ${overN} finished` : `Run ${overN} stopped with an error`);
  }, [overN, overFine]);

  const nameOf = (index: number) => `cell ${index + 1}`;
  const cellAt = (cell: Cell) => {
    const index = cells.indexOf(cell);
    const first = notebook.parts.find((p) => p.kind === "code" && p.id === cell.id);
    const made = runs[cell.id];
    const name = nameOf(index);
    return (
      <section key={cell.id} className={`nb-cell${made?.state === "running" ? " nb-now" : ""}`} aria-label={`Cell ${index + 1}`}>
        <div className="nb-gutter">
          <span className="nb-n">
            <span aria-hidden="true">{made?.state === "running" ? "[*]" : made?.state === "waiting" ? "[…]" : made?.n === undefined || made.n === null ? "[ ]" : `[${made.n}]`}</span>
          </span>
          <button type="button" className="nb-run" disabled={!canRun || made?.state === "running" || made?.state === "waiting" || cell.source.trim() === ""} onClick={() => runCell(cell.id)} aria-label={`Run ${name}`} title="Run (Ctrl Enter), or run and go on (Shift Enter)">
            <Play aria-hidden="true" />
          </button>
        </div>
        <div className="nb-body">
          <div className="nb-editor">
            <Suspense fallback={<pre className="nb-text nb-wait">{cell.source}</pre>}>
              <CodeEditor
                value={cell.source}
                language="python"
                label={`Code of ${name}`}
                disabled={false}
                dark={theme === "dark"}
                tabSize={4}
                onChange={(text) => change(now.current.map((c) => (c.id === cell.id ? { ...c, source: text.slice(0, MAX_SOURCE) } : c)))}
                onRunShortcut={() => runCell(cell.id)}
                onRunNextShortcut={() => runOn(cell.id)}
                onReady={(view) => {
                  if (view === null) editors.current.delete(cell.id);
                  else {
                    editors.current.set(cell.id, view);
                    if (fresh.current === cell.id) {
                      fresh.current = null;
                      view.focus();
                    }
                  }
                }}
              />
            </Suspense>
          </div>
          {made === undefined || (made.outputs.length === 0 && made.ran?.stopped === undefined) ? null : (
            <div className={`nb-out${made.state === "waiting" ? " nb-old" : ""}`}>
              {made.outputs.map((output, i) => (
                <CellOutput key={i} output={output} title={name} />
              ))}
              {made.ran?.stopped === undefined ? null : <p className="nb-note">{made.ran.stopped === "asked" ? "You stopped this cell." : "Python stopped here, perhaps out of memory."}</p>}
            </div>
          )}
          <div className="nb-tools">
            <button type="button" disabled={cells.length >= MAX_CELLS} onClick={() => add(cell.id)}>
              <Plus aria-hidden="true" />
              Add a cell
            </button>
            {first?.kind === "code" && first.source !== cell.source ? (
              <button type="button" onClick={() => change(cells.map((c) => (c.id === cell.id ? { ...c, source: first.source } : c)))}>
                <RotateCcw aria-hidden="true" />
                First version
              </button>
            ) : null}
            {cell.after === undefined ? null : (
              <button type="button" onClick={() => remove(cell.id)} disabled={made?.state === "running"} aria-label={`Delete ${name}`}>
                <Trash2 aria-hidden="true" />
                Delete
              </button>
            )}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="vk-stack nb-page">
      <PageHead
        title={notebook.title}
        sub={notebook.line}
        eyebrow={
          <ScreenLink to="labs" className="nb-back">
            <ArrowLeft aria-hidden="true" />
            Labs
          </ScreenLink>
        }
      >
        <Tag tone="green">{notebook.subject}</Tag>
        <Tag tone="green">{notebook.level}</Tag>
      </PageHead>
      <div ref={holder} className="nb-frame" />
      <p className="ln-sr" role="status">
        {heard}
      </p>
      <div className="nb-bar" role="group" aria-label="Python">
        {!up ? (
          <>
            <button type="button" className="ln-btn ln-btn-pri" onClick={begin} disabled={failed === "missing"}>
              {state === null ? "Start Python" : "Try again"}
              <ArrowRight aria-hidden="true" />
            </button>
            {failed === null ? (
              <span className="nb-say">{`Runs in your browser. The first start downloads ${MB} MB, best on Wi-Fi.`}</span>
            ) : (
              <span className="nb-say nb-bad" role="alert">
                <CircleAlert aria-hidden="true" />
                {FAILED[failed]}
              </span>
            )}
          </>
        ) : (
          <>
            <span className="nb-say" role="status">
              <i className={`nb-dot nb-${state.at}`} aria-hidden="true" />
              {says(state)}
            </span>
            {state.at === "loading" ? <Bar done={state.part} of={1} className="nb-part" /> : null}
            <span className="ln-grow" />
            {running ? (
              <button type="button" className="ln-btn ln-btn-sm" onClick={restart}>
                <Square aria-hidden="true" />
                Stop
              </button>
            ) : (
              <button type="button" className="ln-btn ln-btn-sm" onClick={() => run(cells)} disabled={!canRun}>
                <FastForward aria-hidden="true" />
                Run all
              </button>
            )}
            <button type="button" className="ln-btn ln-btn-sm" onClick={restart} disabled={!canRun || running}>
              <RotateCcw aria-hidden="true" />
              Restart
            </button>
          </>
        )}
      </div>
      {lost !== null && up ? (
        <div className="nb-lost" role="status">
          <CircleAlert aria-hidden="true" />
          <p>{lost === "asked" ? "Python started again, so its variables are gone. Your code is all here." : "Python stopped and started again, so its variables are gone. Your code is all here."}</p>
          <button type="button" className="ln-btn ln-btn-sm" onClick={runFirst} disabled={!canRun}>
            Read the table again
          </button>
        </div>
      ) : null}
      <div className="vk-two">
        <div className="nb-cells">
          {notebook.parts.map((part, i) =>
            part.kind === "words" ? (
              <div key={i} className="nb-words">
                <h2>{part.title}</h2>
                <p>{part.line}</p>
              </div>
            ) : (
              cells.filter((c) => (c.after ?? c.id) === part.id).map(cellAt)
            ),
          )}
          {taken === null ? null : (
            <div className="nb-lost" role="status">
              <p>Cell deleted.</p>
              <button type="button" className="ln-btn ln-btn-sm" onClick={bringBack}>
                <Undo2 aria-hidden="true" />
                Undo
              </button>
            </div>
          )}
          <p className="nb-kept">{kept ? "Your cells are kept on this device until you sign out. What they made is not." : "This browser keeps nothing: your cells last as long as this page."}</p>
        </div>
        <aside className="vk-stack">
          <Box title="Variables" id="nb-vars">
            {variables.length === 0 ? (
              <p className="nb-kept">Run a cell and what it made shows up here.</p>
            ) : (
              <dl className="nb-list" data-content>
                {variables.map((v) => (
                  <div key={v.name}>
                    <dt>
                      <code>{v.name}</code>
                    </dt>
                    <dd>
                      {v.type}
                      {v.shape === "" ? null : <small>{v.shape}</small>}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Box>
          <Box title={notebook.data.name} id="nb-data" sub={`${notebook.data.rows.toLocaleString("en-IN")} rows, ${notebook.data.columns.length} columns`}>
            <dl className="nb-list">
              {notebook.data.columns.map(([name, what]) => (
                <div key={name}>
                  <dt>
                    <code>{name}</code>
                  </dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <p className="nb-kept">{notebook.data.note}</p>
          </Box>
        </aside>
      </div>
    </div>
  );
}
