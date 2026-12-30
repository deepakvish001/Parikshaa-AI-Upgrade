import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import type { EditorView } from "@codemirror/view";
import { Play, Plus, RotateCcw, Trash2, Undo2 } from "lucide-react";
import { lazyEditor } from "../CodeRun.tsx";
import { useLearn } from "../context.tsx";
import { CellOutput } from "./CellOutput.tsx";
import { MAX_CELLS, MAX_SOURCE, type Cell } from "./draft.ts";
import type { CellRun, useKernel } from "./use-kernel.ts";
import "./notebook.css";

/**
 * The cells of a notebook, under the headings its parts have: the free one (NotebookPage.tsx) and a lab's
 * (../labs/LabWork.tsx). What they hold is the page's; what they made is the kernel's.
 */
const editorChunk = lazyEditor(() => import("../../components/CodeEditor.tsx"));

export type Layout = { readonly kind: "words"; readonly title: string; readonly line: string } | { readonly kind: "code"; readonly id: string };

export function Cells({
  layout,
  own,
  cells,
  change,
  kernel,
  canRun,
  lang,
  headOf,
  onEnter,
  children,
}: {
  readonly layout: readonly Layout[];
  /** The notebook's own cells, as they come. */
  readonly own: readonly Cell[];
  readonly cells: readonly Cell[];
  readonly change: (cells: readonly Cell[]) => void;
  readonly kernel: ReturnType<typeof useKernel>;
  readonly canRun: boolean;
  /** The language of its headings, where it is not the page's. */
  readonly lang?: string | undefined;
  /** What stands over a cell. */
  readonly headOf?: (id: string) => ReactNode;
  /** The learner went into one of the notebook's own cells. */
  readonly onEnter?: (id: string) => void;
  readonly children?: ReactNode;
}) {
  const { theme } = useLearn();
  const { runs, run, forget } = kernel;
  const [taken, setTaken] = useState<{ readonly cell: Cell; readonly at: number } | null>(null);
  const [heard, setHeard] = useState("");
  const [CodeEditor] = useState(editorChunk);
  const editors = useRef(new Map<string, EditorView>());
  const now = useRef(cells);
  now.current = cells;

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
    const first = own.find((c) => c.id === cell.id);
    const made = runs[cell.id];
    const name = nameOf(index);
    return (
      <section key={cell.id} className={`nb-cell${made?.state === "running" ? " nb-now" : ""}`} aria-label={`Cell ${index + 1}`} data-cell={cell.id} onFocus={first === undefined ? undefined : () => onEnter?.(cell.id)}>
        <div className="nb-gutter">
          <span className="nb-n">
            <span aria-hidden="true">{made?.state === "running" ? "[*]" : made?.state === "waiting" ? "[…]" : made?.n === undefined || made.n === null ? "[ ]" : `[${made.n}]`}</span>
          </span>
          <button type="button" className="nb-run" disabled={!canRun || made?.state === "running" || made?.state === "waiting" || cell.source.trim() === ""} onClick={() => runCell(cell.id)} aria-label={`Run ${name}`} title="Run (Ctrl Enter), or run and go on (Shift Enter)">
            <Play aria-hidden="true" />
          </button>
        </div>
        <div className="nb-body">
          {first === undefined ? null : headOf?.(cell.id)}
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
            {first !== undefined && first.source !== cell.source ? (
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
    <div className="nb-cells">
      <p className="ln-sr" role="status">
        {heard}
      </p>
      {layout.map((part, i) =>
        part.kind === "words" ? (
          <div key={i} className="nb-words" lang={lang} {...(lang === undefined ? {} : { "data-content": "" })}>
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
      {children}
    </div>
  );
}
