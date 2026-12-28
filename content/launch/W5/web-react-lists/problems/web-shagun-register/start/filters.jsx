import { useState } from "react";

export default function Filters() {
  // Nobody outside this file hears about these three.
  const [search, setSearch] = useState("");
  const [side, setSide] = useState("All");
  const [onlyOpen, setOnlyOpen] = useState(false);

  return (
    <div className="filters" role="group" aria-label="Filters">
      <label>
        Name
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      <label>
        Side
        <select value={side} onChange={(event) => setSide(event.target.value)}>
          <option>All</option>
          <option>Bride</option>
          <option>Groom</option>
        </select>
      </label>
      <label className="only">
        <input type="checkbox" checked={onlyOpen} onChange={(event) => setOnlyOpen(event.target.checked)} />
        Only not thanked yet
      </label>
    </div>
  );
}
