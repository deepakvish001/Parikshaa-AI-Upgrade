import { useCallback, useSyncExternalStore } from "react";

/** Sent on the window when the address changed in place: LearnApp's `go`, and `useAddress` below. The browser's own Back says `popstate`. */
export const MOVED = "parikshaa:moved";

const watch = (told: () => void) => {
  window.addEventListener("popstate", told);
  window.addEventListener(MOVED, told);
  return () => {
    window.removeEventListener("popstate", told);
    window.removeEventListener(MOVED, told);
  };
};
const read = () => window.location.search;

/** The address with some of its parameters changed (null takes one away), from the page's own address on. */
export function withQuery(search: string, change: Readonly<Record<string, string | null>>): string {
  const query = new URLSearchParams(search);
  for (const [name, value] of Object.entries(change)) {
    if (value === null || value === "") query.delete(name);
    else query.set(name, value);
  }
  const rest = query.toString();
  return rest === "" ? "" : `?${rest}`;
}

/**
 * The page's query, and a way to change it in place: what a page keeps in its address (the folder that is open, a search)
 * without being another page. `step`: a step in the history, for Back to undo; without it, none.
 */
export function useAddress(): readonly [URLSearchParams, (change: Readonly<Record<string, string | null>>, step?: boolean) => void] {
  const search = useSyncExternalStore(watch, read, () => "");
  const change = useCallback((next: Readonly<Record<string, string | null>>, step = false) => {
    const url = `${window.location.pathname}${withQuery(window.location.search, next)}${window.location.hash}`;
    if (url === `${window.location.pathname}${window.location.search}${window.location.hash}`) return;
    window.history[step ? "pushState" : "replaceState"](step ? null : window.history.state, "", url);
    window.dispatchEvent(new Event(MOVED));
  }, []);
  return [new URLSearchParams(search), change];
}
