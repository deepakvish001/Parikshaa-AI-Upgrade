/**
 * A page's own faults, told to our server (fault-report.ts, loaded only when there is one to tell). In every page's
 * first download, so it is no more than this: what listens, and what a boundary that caught one calls.
 */
let tell: (error: unknown) => void = () => undefined;

/** `load`: the reporter, asked for by the page's own entry, so that the build cuts no file of its own for the asking. */
export function watchFaults(app: "web" | "console", load: () => Promise<typeof import("./fault-report.ts")>): void {
  tell = (error) => void load().then((m) => m.report(app, error)).catch(() => undefined);
  addEventListener("error", (event) => tell(event.error));
  addEventListener("unhandledrejection", (event) => tell(event.reason));
}

/** For an error boundary: React hands it the error, and the window never hears of it. */
export const fault = (error: unknown): void => tell(error);

/**
 * Sentry's SDK for this page (watch.ts), once the page is drawn and has nothing better to do; a fault from then on goes
 * by it. Until then, where the server has it off, or where it does not come, as above.
 */
export function watchPage(app: "web" | "console", load: () => Promise<typeof import("./watch.ts")>): void {
  const begin = () =>
    void load()
      .then((m) => m.start(app))
      .then((by) => {
        if (by !== null) tell = by;
      })
      .catch(() => undefined);
  const soon = () => (typeof requestIdleCallback === "function" ? requestIdleCallback(begin, { timeout: 5000 }) : setTimeout(begin, 2000));
  if (document.readyState === "complete") soon();
  else addEventListener("load", soon, { once: true });
}
