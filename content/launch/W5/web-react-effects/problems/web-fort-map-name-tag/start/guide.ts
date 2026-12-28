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

// The camera sees the map right after each change, before anything else can correct it.
let bad = 0;
let last: { gate: string; left: number; top: number } | null = null;

function lookAt(root: Element): string | null {
  const map = root.querySelector(".map");
  const here = root.querySelector<HTMLElement>(".gate.here")?.dataset.name;
  if (map === null || here === undefined) return null;
  const tag = map.querySelector(".tag");
  if (tag === null || !tag.textContent.includes(here) || !tag.checkVisibility({ visibilityProperty: true, opacityProperty: true })) {
    last = null;
    return `${here}: the tag was missing.`;
  }
  const [m, t] = [map.getBoundingClientRect(), tag.getBoundingClientRect()];
  const before = last;
  last = { gate: here, left: t.left - m.left, top: t.top - m.top };
  if (t.left < m.left - 1 || t.right > m.right + 1 || t.top < m.top - 1 || t.bottom > m.bottom + 1) return `${here}: the tag stuck out of the map.`;
  if (before?.gate === here && Math.hypot(last.left - before.left, last.top - before.top) > 1) return `${here}: the tag jumped after it was shown.`;
  return null;
}

const root = document.querySelector("#root")!;
new MutationObserver(() => {
  const reason = lookAt(root);
  if (reason === null) return;
  bad += 1;
  document.querySelector("#bad")!.textContent = `Bad pictures: ${bad}`;
  document.querySelector("#reason")!.textContent = reason;
  document.querySelector(".camera")!.classList.add("spoiled");
}).observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
