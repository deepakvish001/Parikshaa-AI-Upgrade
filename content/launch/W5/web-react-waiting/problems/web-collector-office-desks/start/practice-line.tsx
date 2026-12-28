import { useSyncExternalStore } from "react";
import { desks, practiceLine, type Outcome } from "./server";

const outcomes: Record<Outcome, string> = { well: "well", error: "with an error", broken: "with a broken paper" };

export default function PracticeLine() {
  const waiting = useSyncExternalStore(practiceLine.watch, practiceLine.waiting);
  return (
    <aside className="line" aria-label="Practice line">
      <header>
        <h2>Practice line</h2>
        <p>Not part of the page. It holds every answer. Choose how each desk will answer.</p>
      </header>
      {desks.map((desk) => (
        <label key={desk.id}>
          {desk.name} answers
          <select defaultValue={practiceLine.outcomes[desk.id]} onChange={(event) => practiceLine.setOutcome(desk.id, event.target.value as Outcome)}>
            {Object.entries(outcomes).map(([value, words]) => <option key={value} value={value}>{words}</option>)}
          </select>
        </label>
      ))}
      <footer>
        <button type="button" onClick={() => practiceLine.letThrough()}>Let the answers through</button>
        <p id="line">{waiting}</p>
      </footer>
    </aside>
  );
}
