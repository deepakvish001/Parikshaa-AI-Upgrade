import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Box, Tag } from "../box.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { PageHead } from "../page-head.tsx";
import { Cells } from "./Cells.tsx";
import { draftKey, firstCells, readDraft, writeDraft, type Cell } from "./draft.ts";
import type { Notebook } from "./notebooks.ts";
import { canRunIn, PythonBar } from "./PythonBar.tsx";
import { DataList, Variables } from "./side.tsx";
import { useKernel } from "./use-kernel.ts";
import "./notebook.css";

/**
 * A free notebook in Labs (docs/learn/DATA-LABS.md DL1): cells of Python over a table of ours, run in this browser.
 * Nothing of it goes to the server; the learner's cells are kept on this device (draft.ts).
 */
export function NotebookPage({ notebook, learner }: { readonly notebook: Notebook; readonly learner: string | null }) {
  const { site } = useLearn();
  const key = draftKey(site, learner, notebook.id);
  const own = useMemo(() => firstCells(notebook), [notebook]);
  const [cells, setCells] = useState<readonly Cell[]>(() => readDraft(key, notebook) ?? own);
  const [kept, setKept] = useState(true);
  const data = useMemo(() => [notebook.data], [notebook]);
  const kernel = useKernel(data);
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
  const runFirst = () => kernel.run(now.current.filter((c) => firstIds.includes(c.id)));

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
      <div ref={kernel.holder} className="nb-frame" />
      <PythonBar kernel={kernel} begin={() => kernel.start(runFirst)} runAll={() => kernel.run(cells)} readAgain={runFirst} />
      <div className="vk-two">
        <Cells layout={notebook.parts} own={own} cells={cells} change={change} kernel={kernel} canRun={canRunIn(kernel.state)}>
          <p className="nb-kept">{kept ? "Your cells are kept on this device until you sign out. What they made is not." : "This browser keeps nothing: your cells last as long as this page."}</p>
        </Cells>
        <aside className="vk-stack">
          <Box title="Variables" id="nb-vars">
            <Variables of={kernel.variables} />
          </Box>
          <Box title={notebook.data.name} id="nb-data" sub={`${notebook.data.rows.toLocaleString("en-IN")} rows, ${notebook.data.columns.length} columns`}>
            <DataList columns={notebook.data.columns} note={notebook.data.note} />
          </Box>
        </aside>
      </div>
    </div>
  );
}
