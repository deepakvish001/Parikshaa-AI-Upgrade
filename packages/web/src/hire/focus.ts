import { useEffect, useRef, type RefObject } from "react";

/**
 * When what was done takes away the very button that did it, the focus would fall to the top of the page, for the
 * keyboard and a screen reader alike. This puts it where the outcome is instead: on `to`, each time `changed` becomes
 * another value (never as the page opens), and only if nothing else has taken it.
 */
export function useFocusAfter(changed: unknown, to: RefObject<HTMLElement | null>, inside?: string): void {
  const was = useRef(changed);
  useEffect(() => {
    if (was.current === changed) return;
    was.current = changed;
    if (document.activeElement !== null && document.activeElement !== document.body) return;
    (inside === undefined ? to.current : to.current?.querySelector<HTMLElement>(inside))?.focus({ preventScroll: true });
  }, [changed, to, inside]);
}
