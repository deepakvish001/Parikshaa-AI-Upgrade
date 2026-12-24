/** How deep the fade is, in px. */
export const EDGE_FADE = 40;

/**
 * A box that scrolls fades at each edge that hides more, and says which: `data-more="start"`, `"end"` or
 * `"start end"`, and nothing while all of it shows. A ref (`<div ref={moreEdges}>`): kept true as the box scrolls, as
 * it or a child changes size, and as children come and go.
 */
export function moreEdges(box: HTMLElement | null): (() => void) | undefined {
  if (box === null) return undefined;
  const measure = () => {
    const across = box.scrollWidth - box.clientWidth > 1;
    const [at, seen, whole] = across ? [Math.abs(box.scrollLeft), box.clientWidth, box.scrollWidth] : [box.scrollTop, box.clientHeight, box.scrollHeight];
    const more = [at > 1 ? "start" : "", at + seen < whole - 1 ? "end" : ""].filter((edge) => edge !== "").join(" ");
    if (box.dataset["more"] === more) return;
    box.dataset["more"] = more;
    const depth = (edge: string) => (more.includes(edge) ? EDGE_FADE : 0);
    box.style.maskImage = more === "" ? "" : `linear-gradient(${across ? "to right" : "to bottom"}, transparent, #000 ${depth("start")}px, #000 calc(100% - ${depth("end")}px), transparent)`;
  };
  const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
  const watch = () => {
    sizes?.disconnect();
    for (const el of [box, ...box.children]) sizes?.observe(el);
    measure();
  };
  const children = new MutationObserver(watch);
  children.observe(box, { childList: true });
  box.addEventListener("scroll", measure, { passive: true });
  watch();
  return () => {
    sizes?.disconnect();
    children.disconnect();
    box.removeEventListener("scroll", measure);
  };
}
