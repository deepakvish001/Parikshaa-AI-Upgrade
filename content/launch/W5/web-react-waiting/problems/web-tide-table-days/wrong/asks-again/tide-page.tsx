import { useEffect, useState } from "react";
import { askForDay, dayNames, type TideDay } from "./server";
import TideTable from "./tide-table";

export default function TidePage() {
  const [day, setDay] = useState(0);
  const [table, setTable] = useState<TideDay | null>(null);

  useEffect(() => {
    let wanted = true;
    askForDay(day).then((answer) => {
      if (wanted) setTable(answer);
    });
    return () => { wanted = false; };
  }, [day]);

  const busy = table !== null && table.name !== dayNames[day];
  return (
    <>
      <section id="tides" aria-busy={busy ? "true" : undefined}>
        {table ? <><h2>{table.name}</h2><TideTable tides={table.tides} /></> : <p className="opening">Opening the tide book…</p>}
      </section>
      {busy && <p className="fetching" role="status">Fetching {dayNames[day]}…</p>}
      <div className="days">
        <button type="button" disabled={day < 1} onClick={() => setDay((d) => d - 1)}>Previous day</button>
        <button type="button" disabled={day > 3} onClick={() => setDay((d) => d + 1)}>Next day</button>
      </div>
    </>
  );
}
