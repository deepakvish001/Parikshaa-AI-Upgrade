import { type Gate, gates } from "./fort";

// The guide walks outside React. Their news comes over a channel, not from a click.
const channel = new MessageChannel();
const listeners = new Set<(gate: Gate) => void>();

export function onArrive(listener: (gate: Gate) => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
channel.port1.onmessage = (event: MessageEvent<string>) => {
  const gate = gates.find((one) => one.id === event.data);
  if (gate !== undefined) for (const listener of listeners) listener(gate);
};
document.querySelector(".walk")!.addEventListener("click", (event) => {
  const button = (event.target as Element).closest<HTMLElement>("[data-gate]");
  if (button !== null) channel.port2.postMessage(button.dataset.gate);
});

// The camera judges what is painted. It looks right after each change of the map. A bad look is forgiven only if the
// browser corrects it in the step before that very paint: in a ResizeObserver or an animation frame that was asked for in time.
interface Look {
  gate: string;
  left: number;
  top: number;
  reason: string | null;
}

let step = 0;
/** The first look at a new gate, not painted yet. `step` tells what was asked for before it. */
let fresh: { look: Look; step: number } | null = null;
let last: Look | null = null;
let bad = 0;

const root = document.querySelector("#root")!;
const changes = new MutationObserver(() => look(false));
const realFrame = window.requestAnimationFrame.bind(window);

function see(): Look | null {
  const map = root.querySelector(".map");
  const here = root.querySelector<HTMLElement>(".gate.here")?.dataset.name;
  if (map === null || here === undefined) return null;
  const tag = map.querySelector(".tag");
  if (tag === null || !tag.textContent.includes(here) || !tag.checkVisibility({ visibilityProperty: true, opacityProperty: true })) {
    return { gate: here, left: -1, top: -1, reason: "the tag was missing" };
  }
  const [m, t] = [map.getBoundingClientRect(), tag.getBoundingClientRect()];
  const out = t.left < m.left - 1 || t.right > m.right + 1 || t.top < m.top - 1 || t.bottom > m.bottom + 1;
  return { gate: here, left: t.left - m.left, top: t.top - m.top, reason: out ? "the tag stuck out of the map" : null };
}

function count({ gate }: Look, reason: string) {
  bad += 1;
  document.querySelector("#bad")!.textContent = `Bad pictures: ${bad}`;
  document.querySelector("#reason")!.textContent = `${gate}: ${reason}.`;
  document.querySelector(".camera")!.classList.add("spoiled");
}

/** The first look counts from now on: it was painted, or something changed it that comes after the paint. */
function settle() {
  if (fresh?.look.reason) count(fresh.look, fresh.look.reason);
  fresh = null;
}

function look(beforePaint: boolean) {
  const now = see();
  if (now === null) return;
  if (last?.gate !== now.gate) {
    settle();
    const first = (fresh = { look: now, step: ++step });
    // A message sent in an animation frame arrives after the paint of that frame.
    realFrame(() => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = () => {
        port1.close();
        if (fresh === first) settle();
      };
      port2.postMessage(null);
    });
  } else if (beforePaint && fresh !== null) {
    fresh.look = now;
  } else {
    settle();
    if (now.reason !== null) count(now, now.reason);
    else if (Math.hypot(now.left - last.left, now.top - last.top) > 1) count(now, "the tag jumped after it was shown");
  }
  last = now;
}

/** Runs a job of the step before the paint, then looks at what it changed. */
function inFrame(askedAt: number, job: () => void) {
  if (changes.takeRecords().length > 0) look(false);
  job();
  if (changes.takeRecords().length > 0) look(fresh !== null && askedAt <= fresh.step);
}
window.requestAnimationFrame = (job) => {
  const askedAt = step;
  return realFrame((time) => inFrame(askedAt, () => job(time)));
};
window.ResizeObserver = class extends ResizeObserver {
  constructor(job: ResizeObserverCallback) {
    const asked = new WeakMap<Element, number>();
    super((entries, observer) => inFrame(Math.min(...entries.map((entry) => asked.get(entry.target) ?? Infinity)), () => job(entries, observer)));
    this.#asked = asked;
  }
  #asked: WeakMap<Element, number>;
  override observe(target: Element, options?: ResizeObserverOptions) {
    this.#asked.set(target, step);
    super.observe(target, options);
  }
};

changes.observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
