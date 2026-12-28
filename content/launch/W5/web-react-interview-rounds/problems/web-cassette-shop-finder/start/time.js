// The page's clock, for practice. While it is stopped, setTimeout, setInterval and Date.now wait for the button.
(() => {
  const real = { set: window.setTimeout.bind(window), clear: window.clearTimeout.bind(window), now: Date.now.bind(Date) };
  const timers = new Map();
  let lastId = 0;
  let stoppedAt = null;
  let behind = 0; // how far the page's clock is behind the real one
  let moved = 0;
  let turn = Promise.resolve();

  const now = () => stoppedAt ?? real.now() - behind;

  function start(timer) {
    if (stoppedAt === null) timer.real = real.set(() => fire(timer), Math.max(0, timer.due - now()));
  }

  function fire(timer) {
    if (timer.every === null) timers.delete(timer.id);
    else {
      timer.due += timer.every;
      start(timer);
    }
    timer.work();
  }

  function add(work, ms, args, repeats) {
    const wait = Math.max(0, Number(ms) || 0);
    const timer = { id: ++lastId, work: () => work(...args), due: now() + wait, every: repeats ? Math.max(4, wait) : null };
    timers.set(timer.id, timer);
    start(timer);
    return timer.id;
  }

  function remove(id) {
    real.clear(timers.get(id)?.real);
    timers.delete(id);
  }

  window.setTimeout = (work, ms, ...args) => add(work, ms, args, false);
  window.setInterval = (work, ms, ...args) => add(work, ms, args, true);
  window.clearTimeout = window.clearInterval = remove;
  Date.now = now;

  const stop = document.getElementById("stop");
  const laters = [...document.querySelectorAll(".later")];
  const says = document.getElementById("clock");

  function tell() {
    for (const later of laters) later.disabled = stoppedAt === null;
    says.textContent = stoppedAt === null ? "The clock runs" : `Stopped, moved on by ${moved} ms`;
  }

  /** The page gets time to draw what the last timer changed, and to start new ones. */
  async function pageDraws() {
    for (let i = 0; i < 3; i += 1) await new Promise((done) => real.set(done, 4));
  }

  async function moveOn(ms) {
    await pageDraws();
    if (stoppedAt === null) return;
    const until = stoppedAt + ms;
    for (;;) {
      const next = [...timers.values()].filter((timer) => timer.due <= until).sort((a, b) => a.due - b.due || a.id - b.id)[0];
      if (next === undefined) break;
      stoppedAt = Math.max(stoppedAt, next.due);
      fire(next);
      await pageDraws();
      if (stoppedAt === null) return;
    }
    stoppedAt = until;
    moved += ms;
    tell();
  }

  stop.addEventListener("change", () => {
    if (stop.checked) {
      stoppedAt = now();
      moved = 0;
      for (const timer of timers.values()) real.clear(timer.real);
    } else {
      behind = real.now() - stoppedAt;
      stoppedAt = null;
      for (const timer of timers.values()) start(timer);
    }
    tell();
  });
  for (const later of laters) {
    // The focus stays where it is in the page.
    later.addEventListener("mousedown", (event) => event.preventDefault());
    later.addEventListener("click", () => {
      turn = turn.then(() => moveOn(Number(later.value)));
    });
  }
  stop.checked = false;
  tell();
})();
