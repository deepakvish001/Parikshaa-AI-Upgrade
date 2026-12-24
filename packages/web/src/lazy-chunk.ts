import { createElement, lazy as reactLazy, useState, type ComponentProps, type ComponentType } from "react";

/**
 * A part of the site that comes in a file of its own, asked for again when it does not come: twice, a little later each
 * time (its style sheet too: the build's preload helper replaces one that failed). After that its reading fails, and the
 * nearest `Broken` (Broken.tsx) says so with a Reload button; nothing here reloads by itself. In the site's first
 * download, so it is small.
 */
export const tried = <T>(get: () => Promise<T>, waits = [600, 2000]): Promise<T> =>
  get().catch((error: unknown) => {
    if (waits.length === 0) throw error;
    return new Promise((done) => setTimeout(done, waits[0])).then(() => tried(get, waits.slice(1)));
  });

/** How long a part that was lost stays lost for whoever asks right after; then it may be asked for anew. */
export const LOST_MS = 3000;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = ComponentType<any>;

/**
 * React's `lazy`, which keeps a failure for as long as the page is open, made anew when the part is next drawn
 * `LOST_MS` or more after its loss was shown: opened again, it is asked for again. Never before it was shown: React asks
 * a second time for what it was waiting for, however late (a tab in the background), and would never hear that it is
 * lost. `instead`: drawn in its place, rather than failing.
 */
export function renewed<T extends Any>(load: () => Promise<{ default: T }>, instead?: T): ComponentType<ComponentProps<T>> {
  let lost = false;
  let shownAt = 0;
  const make = () =>
    reactLazy(() =>
      load().catch((error: unknown) => {
        lost = true;
        if (instead === undefined) throw error;
        return { default: instead };
      }),
    );
  let later = make();
  const pick = () => {
    if (lost && shownAt === 0) shownAt = Date.now();
    else if (lost && Date.now() - shownAt >= LOST_MS) {
      lost = false;
      shownAt = 0;
      later = make();
    }
    return later as Any;
  };
  return function Part(props) {
    // Settled for as long as it is drawn.
    const [Here] = useState(pick);
    return createElement(Here, props);
  };
}

/** `renewed`, tried again. */
export const lazy = <T extends Any>(get: () => Promise<{ default: T }>, instead?: T): ComponentType<ComponentProps<T>> => renewed(() => tried(get), instead);
