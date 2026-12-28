import { lazy, Suspense, useState } from "react";
import { fetchMap } from "./map-file";

// Outside the component: one map for the whole life of the page.
const TrailMap = lazy(fetchMap);

const days = [
  { day: "Day 1", from: "Village to Pine Camp", about: "9 km through the forest" },
  { day: "Day 2", from: "Pine Camp to Lake Camp", about: "8 km beside the stream" },
  { day: "Day 3", from: "Over Ridge Camp to the pass", about: "10 km, start before sunrise" },
];

export default function TrekPage() {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");

  return (
    <Suspense fallback={<main className="trek"><p role="status">Unrolling the map…</p></main>}>
    <main className="trek">
      <section>
        <h2>The days</h2>
        <ol className="days">
          {days.map((one) => (
            <li key={one.day}><strong>{one.day}: {one.from}</strong> <span>{one.about}</span></li>
          ))}
        </ol>
      </section>
      <div className="side">
        <div className="notes">
          <label htmlFor="notes">My notes</label>
          <textarea id="notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
        </div>
        <button className="open-map" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close the map" : "Open the map"}
        </button>
        {open && (
          <section className="drawer" aria-label="Map">
            <TrailMap />
          </section>
        )}
      </div>
    </main>
    </Suspense>
  );
}
