import { useMemo, useRef, useState } from "react";
import GoTo from "./go-to";
import ResultRow from "./result-row";
import { divisions, results } from "./results";

const ROW = 40;
/** Rows that the taller box, 400 px, can show: ten whole ones, or nine and two halves. */
const SCREEN = 11;
/** A few more above and below, so that a quick finger finds no gap. */
const SPARE = 4;

export default function RollList() {
  const [division, setDivision] = useState("All");
  // How many rows are scrolled away above the box.
  const [above, setAbove] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => (division === "All" ? results : results.filter((result) => result.division === division)), [division]);
  const from = Math.max(0, above - SPARE);
  const rows = shown.slice(from, above + SCREEN + SPARE);

  function choose(name: string) {
    setDivision(name);
    setAbove(0);
    box.current!.scrollTop = 0;
  }

  return (
    <div className="sheet">
      <div className="tools">
        <GoTo rows={shown} />
        <label>
          Division
          <select value={division} onChange={(event) => choose(event.target.value)}>
            <option>All</option>
            {divisions.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className="count" id="count" aria-live="polite">{shown.length} results</p>
      <div id="list" role="list" aria-label="Results" tabIndex={0} ref={box} onScroll={(event) => setAbove(Math.floor(event.currentTarget.scrollTop / ROW))}>
        <div id="sheet" style={{ position: "relative", height: results.length * ROW }}>
          {rows.map((result, i) => (
            <ResultRow
              key={result.roll}
              result={result}
              style={{ position: "absolute", top: (from + i) * ROW, width: "100%" }}
              aria-posinset={from + i + 1}
              aria-setsize={shown.length}
            />
          ))}
        </div>
        {shown.length === 0 && <p className="none">Nobody is in this list</p>}
      </div>
    </div>
  );
}
