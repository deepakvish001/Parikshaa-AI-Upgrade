import { useEffect, useState } from "react";
import { askForDay, dayNames, type TideDay } from "./server";
import TideTable from "./tide-table";

export default function TidePage() {
  const [day, setDay] = useState(0);
  const [table, setTable] = useState<TideDay | null>(null);

  useEffect(() => {
    // The table is torn away at every step, and asked for again each time.
    setTable(null);
    askForDay(day).then(setTable);
  }, [day]);

  return (
    <>
      <section id="tides">
        {table === null ? (
          <p className="opening">Opening the tide book…</p>
        ) : (
          <>
            <h2>{table.name}</h2>
            <TideTable tides={table.tides} />
          </>
        )}
      </section>
      <p className="fetching" role="status"></p>
      <div className="days">
        <button type="button" disabled={day === 0} onClick={() => setDay(day - 1)}>Previous day</button>
        <button type="button" disabled={day === dayNames.length - 1} onClick={() => setDay(day + 1)}>Next day</button>
      </div>
    </>
  );
}
