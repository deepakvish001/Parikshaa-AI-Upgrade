import { useSyncExternalStore } from "react";
import { newGift } from "./server";

// For practice only: it can hold the answers, let them fail, and bring a new gift.
type Answer = (good: boolean) => void;

let line: { hold: boolean; asked: number; held: readonly Answer[] } = { hold: false, asked: 0, held: [] };
const listeners = new Set<() => void>();

function change(next: typeof line) {
  line = next;
  listeners.forEach((tell) => tell());
}

function letGo(good: boolean, hold = line.hold) {
  const all = line.held;
  change({ ...line, hold, held: [] });
  all.forEach((answer) => answer(good));
}

/** Resolves when an answer may go to the page. */
export function turn(): Promise<void> {
  return new Promise((resolve, reject) => {
    const answer: Answer = (good) => (good ? resolve() : reject(new Error("The office did not answer")));
    if (!line.hold) setTimeout(() => answer(true), 250);
    change({ ...line, asked: line.asked + 1, held: line.hold ? [...line.held, answer] : line.held });
  });
}

export default function PracticeLine() {
  const { hold, asked } = useSyncExternalStore(
    (tell) => { listeners.add(tell); return () => listeners.delete(tell); },
    () => line,
  );

  return (
    <aside className="practice" aria-label="Practice line">
      <strong>Practice line</strong>
      <label>
        <input type="checkbox" checked={hold} onChange={(event) => letGo(true, event.target.checked)} />
        Hold the answers
      </label>
      <button type="button" onClick={() => letGo(true)}>Let it through</button>
      <button type="button" onClick={() => letGo(false)}>Let it fail</button>
      <button type="button" onClick={newGift}>A new gift comes in</button>
      <span id="asked">Pages asked for: {asked}</span>
    </aside>
  );
}
