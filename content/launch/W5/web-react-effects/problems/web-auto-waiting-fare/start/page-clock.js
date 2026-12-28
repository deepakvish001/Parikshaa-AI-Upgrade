/**
 * This page has a clock of its own, and it stands still. A button with `data-later` moves it on by that many
 * milliseconds, and every setInterval, setTimeout and Date of the page goes with it.
 */
let now = new Date(2026, 0, 12, 21, 0, 0).getTime();
let lastId = 0;
const timers = new Map();

const add = (job, ms, repeats) => {
  const wait = Math.max(1, Number(ms) || 0);
  timers.set(++lastId, { at: now + wait, every: repeats ? wait : null, job });
  return lastId;
};
const remove = (id) => void timers.delete(Number(id));
window.setInterval = (job, ms = 0, ...a) => add(() => job(...a), ms, true);
window.setTimeout = (job, ms = 0, ...a) => add(() => job(...a), ms, false);
window.clearInterval = remove;
window.clearTimeout = remove;

const RealDate = Date;
window.Date = class extends RealDate {
  constructor(...given) {
    super(...(given.length === 0 ? [now] : given));
  }
  static now() {
    return now;
  }
};

/** A short rest, long enough for React to draw. */
async function rest() {
  for (let turn = 0; turn < 6; turn++) {
    await new Promise((done) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = () => {
        port1.close();
        done();
      };
      port2.postMessage(null);
    });
  }
}

const face = document.getElementById("clock");
function show() {
  const time = new RealDate(now);
  const minutes = String(time.getMinutes()).padStart(2, "0");
  face.textContent = `${time.getHours() % 12 || 12}:${minutes} ${time.getHours() < 12 ? "am" : "pm"}`;
}

/** One timer after another, with a rest after each, so that the page is drawn in between as on a real clock. */
async function moveOn(ms) {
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
  const button = event.target.closest("[data-later]");
  if (button !== null) work = work.then(() => moveOn(Number(button.dataset.later)));
});
