import { useState } from "react";
import LotTable, { type Column, type Sort } from "./lot-table";
import { lots, villages, type Lot } from "./lots";

function compare(a: Lot, b: Lot, column: Column) {
  return column === "village" ? a.village.localeCompare(b.village) : a[column] - b[column];
}

const count = (n: number) => `${n} ${n === 1 ? "lot" : "lots"}`;

export default function Register() {
  const [village, setVillage] = useState("");
  const [farmer, setFarmer] = useState("");
  const [unsoldOnly, setUnsoldOnly] = useState(false);
  const [sort, setSort] = useState<Sort | null>(null);
  const [size, setSize] = useState(10);
  const [first, setFirst] = useState(0); // the place in the list of the page's first lot
  const [ticked, setTicked] = useState<ReadonlySet<number>>(new Set());

  const name = farmer.trim().toLowerCase();
  const list = lots.filter(
    (lot) => (village === "" || lot.village === village) && lot.farmer.toLowerCase().includes(name) && !(unsoldOnly && lot.sold),
  );
  if (sort) list.sort((a, b) => compare(a, b, sort.column) * (sort.down ? -1 : 1));

  const page = list.slice(first, first + size);
  const atStart = first === 0;
  const atEnd = first + size >= list.length;

  const chosen = lots.filter((lot) => ticked.has(lot.no));
  const bales = chosen.reduce((sum, lot) => sum + lot.bales, 0);

  function changeSort(column: Column) {
    if (sort?.column !== column) setSort({ column, down: false });
    else setSort(sort.down ? null : { column, down: true });
    setFirst(0);
  }

  function changeSize(next: number) {
    setSize(next);
    setFirst(first - (first % next));
  }

  function tick(some: readonly Lot[], on: boolean) {
    const next = new Set(some.length === 1 ? ticked : []);
    for (const lot of some) {
      if (on) next.add(lot.no);
      else next.delete(lot.no);
    }
    setTicked(next);
  }

  return (
    <>
      <div className="filters">
        <label>
          Village
          <select value={village} onChange={(event) => { setVillage(event.target.value); setFirst(0); }}>
            <option value="">All villages</option>
            {villages.map((village) => <option key={village}>{village}</option>)}
          </select>
        </label>
        <label>
          Farmer
          <input autoComplete="off" value={farmer} onChange={(event) => { setFarmer(event.target.value); setFirst(0); }} />
        </label>
        <label className="only">
          <input type="checkbox" checked={unsoldOnly} onChange={(event) => { setUnsoldOnly(event.target.checked); setFirst(0); }} />
          Unsold only
        </label>
        <label>
          Lots a page
          <select value={size} onChange={(event) => changeSize(Number(event.target.value))}>
            <option>5</option>
            <option>10</option>
            <option>20</option>
          </select>
        </label>
      </div>
      <div className="truck">
        <p id="chosen">{chosen.length === 0 ? "Nothing chosen" : `${count(chosen.length)} chosen, ${bales} bales`}</p>
        <button type="button" onClick={() => setTicked(new Set())}>Clear the ticks</button>
      </div>
      <LotTable lots={page} sort={sort} ticked={ticked} onSort={changeSort} onTick={tick} />
      <nav className="pages" aria-label="Pages">
        <button type="button" aria-disabled={atStart} onClick={() => !atStart && setFirst(first - size)}>Previous</button>
        <p id="range">
          {list.length === 0 ? "No lots found" : `${first + 1} to ${first + page.length} of ${count(list.length)}`}
        </p>
        <button type="button" aria-disabled={atEnd} onClick={() => !atEnd && setFirst(first + size)}>Next</button>
      </nav>
    </>
  );
}
