import { useState } from "react";
import GoTo from "./go-to";
import ResultRow from "./result-row";
import { divisions, results } from "./results";

export default function RollList() {
  const [division, setDivision] = useState("All");
  const shown = division === "All" ? results : results.filter((result) => result.division === division);

  return (
    <div className="sheet">
      <div className="tools">
        <GoTo rows={shown} />
        <label>
          Division
          <select value={division} onChange={(event) => setDivision(event.target.value)}>
            <option>All</option>
            {divisions.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className="count" id="count" aria-live="polite">{shown.length} results</p>
      <div id="list" role="list" aria-label="Results" tabIndex={0}>
        <div id="sheet">
          {shown.map((result) => (
            <ResultRow key={result.roll} result={result} />
          ))}
        </div>
        {shown.length === 0 && <p className="none">Nobody is in this list</p>}
      </div>
    </div>
  );
}
