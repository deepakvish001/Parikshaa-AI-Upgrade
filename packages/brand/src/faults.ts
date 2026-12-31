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
