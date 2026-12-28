import { Suspense, use, useState, useTransition } from "react";
import { askForDay, dayNames, type TideDay } from "./server";
import TideTable from "./tide-table";

// One promise for each day, kept as long as the page is open.
const asked = new Map<number, Promise<TideDay>>();

function tidesOf(day: number): Promise<TideDay> {
  const known = asked.get(day);
  if (known) return known;
  const answer = askForDay(day);
  asked.set(day, answer);
  return answer;
}

function DaySheet({ day }: { day: number }) {
  const { name, tides } = use(tidesOf(day));
  return (
    <>
      <h2>{name}</h2>
      <TideTable tides={tides} />
    </>
  );
}

export default function TidePage() {
  const [wanted, setWanted] = useState(0); // the buttons follow this day at once
  const [shown, setShown] = useState(0); // the sheet follows when its data is there
  const [waiting, startTransition] = useTransition();

  function go(day: number) {
    setWanted(day);
    startTransition(() => setShown(day));
  }

  return (
    <>
      <section id="tides" aria-busy={waiting}>
        <Suspense fallback={<p className="opening">Opening the tide book…</p>}>
          <DaySheet day={shown} />
        </Suspense>
      </section>
      <p className="fetching" role="status">{waiting && `Fetching ${dayNames[wanted]}…`}</p>
      <div className="days">
        <button type="button" disabled={wanted === 0} onClick={() => go(wanted - 1)}>Previous day</button>
        <button type="button" disabled={wanted === dayNames.length - 1} onClick={() => go(wanted + 1)}>Next day</button>
      </div>
    </>
  );
}
