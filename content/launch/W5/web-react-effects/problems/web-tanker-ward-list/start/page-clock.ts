/**
 * This page has a clock of its own, and it stands still. A button with `data-later` moves it on by that many
 * milliseconds, and every setInterval, setTimeout and Date of the page goes with it.
 */
let now = new Date(2026, 4, 12, 6, 10, 0).getTime();
let lastId = 0;
const timers = new Map<number, { at: number; every: number | null; job: () => void }>();

const add = (job: () => void, ms: number, repeats: boolean) => {
  const wait = Math.max(1, Number(ms) || 0);
  timers.set(++lastId, { at: now + wait, every: repeats ? wait : null, job });
  return lastId;
};
const remove = (id?: number) => void timers.delete(Number(id));
window.setInterval = ((job: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => add(() => job(...a), ms, true)) as typeof window.setInterval;
window.setTimeout = ((job: (...a: unknown[]) => void, ms = 0, ...a: unknown[]) => add(() => job(...a), ms, false)) as typeof window.setTimeout;
window.clearInterval = remove;
window.clearTimeout = remove;

const RealDate = Date;
window.Date = class extends RealDate {
  constructor(...given: [] | [number | string | Date]) {
    super(...((given.length === 0 ? [now] : given) as [number]));
  }
  static now() {
    return now;
  }
} as DateConstructor;

/** A short rest, long enough for React to draw. */
async function rest() {
  for (let turn = 0; turn < 12; turn++) {
    await new Promise<void>((done) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = () => {
        port1.close();
        done();
      };
      port2.postMessage(null);
    });
  }
}

const face = document.getElementById("clock")!;
function show() {
  const time = new RealDate(now);
  const two = (n: number) => String(n).padStart(2, "0");
  const half = time.getMilliseconds() === 0 ? "" : ".5";
  face.textContent = `${time.getHours() % 12 || 12}:${two(time.getMinutes())}:${two(time.getSeconds())}${half} ${time.getHours() < 12 ? "am" : "pm"}`;
}

/** One timer after another, with a rest after each, so that the page is drawn in between as on a real clock. */
async function moveOn(ms: number) {
  const end = now + ms;
  await rest();
  for (;;) {
    const next = [...timers].filter(([, t]) => t.at <= end).sort(([a, s], [b, t]) => s.at - t.at || a - b)[0];
    if (next === undefined) break;
    const [id, timer] = next;
    now = timer.at;
    if (timer.every === null) timers.delete(id);
    else timer.at += timer.every;
    timer.job();
    await rest();
  }
  now = end;
  show();
}

let work = Promise.resolve();
document.addEventListener("click", (event) => {
  const button = (event.target as Element).closest<HTMLElement>("[data-later]");
  if (button !== null) work = work.then(() => moveOn(Number(button.dataset.later)));
});

export {};
