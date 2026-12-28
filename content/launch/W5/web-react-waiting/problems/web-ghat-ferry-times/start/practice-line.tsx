import { useSyncExternalStore } from "react";

// For practice only: it can hold the office's answers and let them through in any order.
interface Ticket {
  id: number;
  ghat: string;
  answer: (good: boolean) => void;
}

let line: { hold: boolean; held: readonly Ticket[]; through: number } = { hold: false, held: [], through: 0 };
let lastId = 0;
const listeners = new Set<() => void>();

function change(next: typeof line) {
  line = next;
  listeners.forEach((tell) => tell());
}

/** Counted only when the page has had its turn with the answers. */
function count(answers: number) {
  setTimeout(() => change({ ...line, through: line.through + answers }), 0);
}

function letGo(ticket: Ticket | undefined, good: boolean) {
  if (ticket === undefined) return;
  change({ ...line, held: line.held.filter((one) => one !== ticket) });
  ticket.answer(good);
  count(1);
}

function setHold(hold: boolean) {
  const all = line.held;
  change({ ...line, hold, held: [] });
  all.forEach((ticket) => ticket.answer(true));
  count(all.length);
}

/** Resolves when an answer may go to the page. A question that was called off keeps its place in the line. */
export function turn(ghat: string, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const callOff = () => reject(new DOMException("The question was called off", "AbortError"));
    if (signal?.aborted) return callOff();
    signal?.addEventListener("abort", callOff, { once: true });
    const answer = (good: boolean) => (good ? resolve() : reject(new Error(`No answer for ${ghat}`)));
    if (!line.hold) return void setTimeout(() => answer(true), 250);
    change({ ...line, held: [...line.held, { id: ++lastId, ghat, answer }] });
  });
}

export default function PracticeLine() {
  const { hold, held, through } = useSyncExternalStore(
    (tell) => { listeners.add(tell); return () => listeners.delete(tell); },
    () => line,
  );

  return (
    <aside className="practice" aria-label="Practice line">
      <strong>Practice line</strong>
      <label>
        <input type="checkbox" checked={hold} onChange={(event) => setHold(event.target.checked)} />
        Hold the answers
      </label>
      <div>
        <button type="button" onClick={() => letGo(line.held[0], true)}>Oldest through</button>
        <button type="button" onClick={() => letGo(line.held[0], false)}>Oldest fails</button>
        <button type="button" onClick={() => letGo(line.held.at(-1), true)}>Newest through</button>
        <button type="button" onClick={() => letGo(line.held.at(-1), false)}>Newest fails</button>
      </div>
      <p id="through">Let through: {through}</p>
      <p>Held, oldest first: {held.length}</p>
      <ol>{held.map((ticket) => <li key={ticket.id}>{ticket.ghat}</li>)}</ol>
    </aside>
  );
}
