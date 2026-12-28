// How long a message stays, in milliseconds.
const SHOW_MS = 8000;

// The button "5 seconds later" moves the clock of this page on, so that nobody has to wait. A real page does not have this part.
// Timeouts, intervals, Date and performance.now() work as always; after a press it is 5 seconds later for all of them.
{
  const realSet = window.setTimeout.bind(window);
  const realClear = window.clearTimeout.bind(window);
  const realNow = performance.now.bind(performance);
  const RealDate = Date;
  const later = document.querySelector("#later");
  const waiting = new Map();
  let moved = 0;
  let last = 0;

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
    last += 1;
    waiting.set(last, one);
    start(last, one);
    return last;
  };

  window.setTimeout = (run, ms, ...args) => add({ run, args, due: now() + (Number(ms) || 0) });
  window.setInterval = (run, ms, ...args) => {
    const every = Math.max(4, Number(ms) || 0);
    return add({ run, args, every, due: now() + every });
  };
  window.clearTimeout = window.clearInterval = (id) => {
    realClear(waiting.get(id)?.real);
    waiting.delete(id);
  };

  // A press here does not take the focus away from where it is.
  later.addEventListener("mousedown", (event) => event.preventDefault());
  later.addEventListener("click", () => {
    moved += 5000;
    const end = now();
    // Whatever is due by now comes at once, the earliest first.
    for (;;) {
      const [next] = [...waiting].filter(([, one]) => one.due <= end).sort(([, a], [, b]) => a.due - b.due);
      if (next === undefined) break;
      fire(next[0]);
    }
    for (const [id, one] of waiting) {
      realClear(one.real);
      start(id, one);
    }
  });
}
