import { useSyncExternalStore } from "react";

// For practice only: it counts how often the map's file is fetched, and can hold it back.
let line = { hold: false, fetched: 0 };
let held: (() => void)[] = [];
const listeners = new Set<() => void>();

function change(next: typeof line) {
  line = next;
  listeners.forEach((tell) => tell());
}

function letThrough(hold: boolean) {
  const all = held;
  held = [];
  change({ ...line, hold });
  all.forEach((go) => go());
}

/** Resolves when the file may go to the page. */
export function turn(): Promise<void> {
  // The count is shown a moment later: a page may ask while it is being drawn.
  queueMicrotask(() => change({ ...line, fetched: line.fetched + 1 }));
  return new Promise((go) => {
    if (line.hold) held.push(go);
    else setTimeout(go, 250);
  });
}

export default function PracticeLine() {
  const { hold, fetched } = useSyncExternalStore(
    (tell) => { listeners.add(tell); return () => listeners.delete(tell); },
    () => line,
  );

  return (
    <aside className="practice" aria-label="Practice line">
      <strong>Practice line</strong>
      <label>
        <input type="checkbox" checked={hold} onChange={(event) => letThrough(event.target.checked)} />
        Hold the map
      </label>
      <button type="button" onClick={() => letThrough(line.hold)}>Let it through</button>
      <span id="fetched">Map fetched: {fetched}</span>
    </aside>
  );
}
