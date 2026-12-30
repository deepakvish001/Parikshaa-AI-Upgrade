// The clock of the site. It is finished. It stands still until POST /clock moves it, so nobody has to wait ten minutes.
let time = Date.parse("2026-12-05T04:30:00Z");
const timers = new Set(); // { at, ms, work }

/** Calls `work` each time `ms` milliseconds have passed, until you call the function you get back. */
export function every(ms, work) {
  const timer = { at: time + ms, ms, work };
  timers.add(timer);
  return () => void timers.delete(timer);
}

/** Moves the clock, and calls whatever comes due on the way, in the order of its time. */
export function move(ms) {
  const end = time + ms;
  for (;;) {
    let next;
    for (const timer of timers) if (timer.at <= end && (next === undefined || timer.at < next.at)) next = timer;
    if (next === undefined) break;
    time = next.at;
    next.at += next.ms;
    next.work();
  }
  time = end;
}
