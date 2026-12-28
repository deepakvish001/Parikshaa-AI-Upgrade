import { useSyncExternalStore } from "react";

// For practice only: it can hold the office's answers, so that you see the page while it waits.
let line = { hold: false, waiting: 0 };
let held: (() => void)[] = [];
const listeners = new Set<() => void>();

function change(next: typeof line) {
  line = next;
  listeners.forEach((tell) => tell());
}

function letThrough(hold: boolean) {
  const all = held;
  held = [];
  change({ hold, waiting: 0 });
  all.forEach((go) => go());
}

/** Resolves when an answer may go to the page. */
export function turn(): Promise<void> {
  return new Promise((go) => {
    if (!line.hold) return void setTimeout(go, 250);
    held.push(go);
    change({ ...line, waiting: held.length });
  });
}

export default function PracticeLine() {
  const { hold, waiting } = useSyncExternalStore(
    (tell) => { listeners.add(tell); return () => listeners.delete(tell); },
    () => line,
  );

  return (
    <aside className="practice" aria-label="Practice line">
      <strong>Practice line</strong>
      <label>
        <input type="checkbox" checked={hold} onChange={(event) => letThrough(event.target.checked)} />
        Hold the answers
      </label>
      <button type="button" onClick={() => letThrough(line.hold)}>Let them through</button>
      <span>Held: {waiting}</span>
    </aside>
  );
}
