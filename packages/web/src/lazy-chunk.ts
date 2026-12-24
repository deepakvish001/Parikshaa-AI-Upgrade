import { lazy as reactLazy, type ComponentType, type LazyExoticComponent } from "react";

/**
 * A part of the site that comes in a file of its own, asked for again when it does not come: twice, a little later each
 * time (its style sheet too: the build's preload helper replaces one that failed). After that its reading fails for good,
 * and the nearest `Broken` (Broken.tsx) says so with a Reload button; nothing here reloads by itself. In the site's
 * first download, so it is small.
 */
export const tried = <T>(get: () => Promise<T>, waits = [600, 2000]): Promise<T> =>
  get().catch((error: unknown) => {
    if (waits.length === 0) throw error;
    return new Promise((done) => setTimeout(done, waits[0])).then(() => tried(get, waits.slice(1)));
  });

/** React's `lazy`, tried again. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const lazy = <T extends ComponentType<any>>(get: () => Promise<{ default: T }>): LazyExoticComponent<T> => reactLazy(() => tried(get));
