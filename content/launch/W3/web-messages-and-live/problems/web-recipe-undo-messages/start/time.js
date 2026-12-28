// How long a message stays, in milliseconds.
const SHOW_MS = 8000;

// The button "5 seconds later" moves the clock of this page on, so that nobody has to wait. Read only; a real page has no such part.
// setTimeout, setInterval, Date and performance.now() work as always; after a press it is 5 seconds later for all of them.
{
  const STEP = 5000;
  const realSet = window.setTimeout.bind(window);
  const realClear = window.clearTimeout.bind(window);
  const realNow = performance.now.bind(performance);
  const RealDate = Date;
  const waiting = new Map();
  const turn = new MessageChannel();
  let moved = 0; // how far the clock has been moved on, in all
  let left = 0; // how much of the last presses is still to come
  let pressed = 0;
  let lastId = 0;

  const now = () => realNow() + moved;
  performance.now = now;
  window.Date = class extends RealDate {
    constructor(...parts) {
      super(...(parts.length === 0 ? [RealDate.now() + moved] : parts));
    }
    static now() {
      return RealDate.now() + moved;
    }
  };

  const start = (id, one) => {
    realClear(one.real);
    one.real = realSet(() => fire(id), Math.max(0, one.due - now()));
  };
  const fire = (id) => {
    const one = waiting.get(id);
    if (one === undefined) return;
    realClear(one.real);
    if (one.every === undefined) waiting.delete(id);
    else {
      one.due += one.every;
      start(id, one);
    }
    one.run(...one.args);
  };
  const add = (one) => {
    lastId += 1;
    waiting.set(lastId, one);
    start(lastId, one);
    return lastId;
  };

  window.setTimeout = (run, ms, ...args) => add({ run, args, due: now() + Math.max(0, Number(ms) || 0) });
  window.setInterval = (run, ms, ...args) => {
    const every = Math.max(4, Number(ms) || 0);
    return add({ run, args, every, due: now() + every });
  };
  window.clearTimeout = window.clearInterval = (id) => {
    realClear(waiting.get(id)?.real);
    waiting.delete(id);
  };
  AbortSignal.timeout = (ms) => {
    const control = new AbortController();
    window.setTimeout(() => control.abort(new DOMException("The time is over", "TimeoutError")), ms);
    return control.signal;
  };

  // One timer after the other, the earliest first, each in a turn of its own: so a promise it settles is heard before the next one.
  turn.port1.onmessage = () => {
    const [next] = [...waiting].sort(([, a], [, b]) => a.due - b.due);
    const gap = next === undefined ? Infinity : Math.max(0, next[1].due - now());
    if (gap <= left) {
      moved += gap;
      left -= gap;
      turn.port2.postMessage(0);
      fire(next[0]);
      return;
    }
    moved += left;
    left = 0;
    for (const [id, one] of waiting) start(id, one);
    document.querySelector("#moved").textContent = `Moved on by ${(pressed * STEP) / 1000} s`;
  };

  const later = document.querySelector("#later");
  // A press here does not take the focus away from where it is.
  later.addEventListener("mousedown", (event) => event.preventDefault());
  later.addEventListener("click", () => {
    pressed += 1;
    if (left === 0) turn.port2.postMessage(0);
    left += STEP;
  });
}
