import { useMemo } from "react";
import { Check, X } from "lucide-react";
import { highlight, type Line } from "@parikshaa/brand/highlight";
import "./code-lines.css";

/**
 * Code whose lines are buttons: press the one you mean (Work with AI's drills and the code to read). Numbers and colours
 * as Learn's code has them; without `onPick` it is only read.
 */
export type Family = NonNullable<Parameters<typeof highlight>[1]>;
const pieces = (line: Line) => line.map((p, i) => (typeof p === "string" ? p : <span key={i} className={`md-${p[0]}`}>{p[1]}</span>));

export function CodeLines({ code, family, label, right, wrong = [], onPick }: { readonly code: string; readonly family: Family; readonly label: string; readonly right?: number | null; readonly wrong?: readonly number[]; readonly onPick?: ((line: number) => void) | undefined }) {
  const lines = useMemo(() => highlight(code, family), [code, family]);
  const mark = (n: number) => (right === n ? "right" : wrong.includes(n) ? "wrong" : null);
  const face = (line: Line, n: number) => (
    <>
      <i>
        {onPick === undefined ? null : <span className="ln-sr">Line</span>} {n}
      </i>{" "}
      <code>{line.length === 0 ? " " : pieces(line)}</code>
      {mark(n) === "right" ? <Check aria-hidden="true" /> : mark(n) === "wrong" ? <X aria-hidden="true" /> : null}
      {mark(n) === null ? null : <span className="ln-sr">{mark(n) === "right" ? " (right)" : " (not this one)"}</span>}
    </>
  );
  return (
    <div className="cl-code" role="group" aria-label={label} tabIndex={onPick === undefined ? 0 : undefined}>
      {lines.map((line, i) => {
        const n = i + 1;
        const m = mark(n);
        const className = m === null ? "cl-line" : `cl-line cl-${m}`;
        return onPick === undefined ? (
          <div key={n} className={className}>
            {face(line, n)}
          </div>
        ) : (
          <button key={n} type="button" className={className} onClick={() => onPick(n)}>
            {face(line, n)}
          </button>
        );
      })}
    </div>
  );
}
