// A small model of a screen reader, so that you can see what is heard. A real page has no such file.
//
// It listens to live regions only: role="status", "alert" or "log", <output>, and aria-live="polite" or "assertive".
// It must know a region before it can hear it. So a region that comes together with its words is silent.
// Then it says each line of text that is added or changed in the region. Nothing changed: nothing is said.

const LIVE = '[role="status"], [role="alert"], [role="log"], output, [aria-live]';
const heard = document.querySelector<HTMLOListElement>("#heard")!;

const words = (text: string | null): string => (text ?? "").replace(/[\s\u200b]+/g, " ").trim();
const regionsNow = (): Set<Element> =>
  new Set([...document.querySelectorAll(LIVE)].filter((el) => el.getAttribute("aria-live") !== "off" && el.checkVisibility()));

let known = regionsNow();

/** The element that holds the whole line: a word in <strong> or <span> is a part of the line around it. */
function lineOf(node: Node, region: Element): Element {
  let at = node instanceof Element ? node : (node.parentElement ?? region);
  while (at !== region && at.parentElement !== null && getComputedStyle(at).display === "inline") at = at.parentElement;
  return at;
}

new MutationObserver((records) => {
  const lines = new Set<Element>();
  for (const record of records) {
    const place = record.target instanceof Element ? record.target : record.target.parentElement;
    const region = place?.closest(LIVE);
    if (region == null || !known.has(region) || !region.isConnected) continue;
    if (record.type === "characterData" && record.oldValue !== record.target.nodeValue) lines.add(lineOf(record.target, region));
    // A word taken out of a line changes the line. A whole element taken out is not said.
    if ([...record.removedNodes].some((node) => node instanceof Text)) lines.add(lineOf(record.target, region));
    for (const node of record.addedNodes) if (region.contains(node)) lines.add(lineOf(node, region));
  }
  for (const line of lines) {
    const text = words(line.textContent);
    if (text === "" || [...lines].some((other) => other !== line && other.contains(line))) continue;
    const item = document.createElement("li");
    item.textContent = text;
    heard.append(item);
  }
  known = regionsNow();
}).observe(document.body, { subtree: true, childList: true, characterData: true, characterDataOldValue: true, attributes: true });
