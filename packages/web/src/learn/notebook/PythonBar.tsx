import { ArrowRight, CircleAlert, FastForward, RotateCcw, Square } from "lucide-react";
import { Bar } from "../box.tsx";
import { FIRST_BYTES, type KernelState } from "./kernel.ts";
import type { useKernel } from "./use-kernel.ts";

/** Python's own line over a notebook: getting it, whether it runs, Stop, Run all, Restart, and what to do when it started again. */
const FAILED = {
  network: "Python did not come: check your connection and try again.",
  missing: "The notebook is not ready on this site yet. Your code is safe here.",
  browser: "This browser could not run Python. Try a newer Chrome, Edge, Firefox or Safari, best on a laptop.",
} as const;
const MB = Math.round(FIRST_BYTES / 1e6);

const says = (state: KernelState): string => {
  switch (state.at) {
    case "loading":
      return `Getting Python: ${Math.round(state.part * 100)}%`;
    case "starting":
      return "Starting Python…";
    case "fetching":
      return state.what === "charts" ? "Getting what draws charts…" : "Getting scikit-learn, 19 MB the first time…";
    case "running":
      return "Running…";
    case "ready":
      return "Python is ready";
    case "failed":
      return "Python is not running";
  }
};

/** Whether a cell may be run now. */
export const canRunIn = (state: KernelState | null): boolean => state !== null && state.at !== "failed" && state.at !== "loading" && state.at !== "starting";

export function PythonBar({ kernel, begin, runAll, readAgain }: { readonly kernel: ReturnType<typeof useKernel>; readonly begin: () => void; readonly runAll: () => void; readonly readAgain: () => void }) {
  const { state, lost, restart } = kernel;
  const failed = state?.at === "failed" ? state.why : null;
  const up = state !== null && state.at !== "failed";
  const running = state?.at === "running" || state?.at === "fetching";
  const canRun = canRunIn(state);
  return (
    <>
      <div className="nb-bar" role="group" aria-label="Python">
        {!up ? (
          <>
            <button type="button" className="ln-btn ln-btn-pri" onClick={begin} disabled={failed === "missing"}>
              {state === null ? "Start Python" : "Try again"}
              <ArrowRight aria-hidden="true" />
            </button>
            {failed === null ? (
              <span className="nb-say">{`Runs in your browser. The first start downloads ${MB} MB, best on Wi-Fi.`}</span>
            ) : (
              <span className="nb-say nb-bad" role="alert">
                <CircleAlert aria-hidden="true" />
                {FAILED[failed]}
              </span>
            )}
          </>
        ) : (
          <>
            <span className="nb-say" role="status">
              <i className={`nb-dot nb-${state.at}`} aria-hidden="true" />
              {says(state)}
            </span>
            {state.at === "loading" ? <Bar done={state.part} of={1} className="nb-part" /> : null}
            <span className="ln-grow" />
            {running ? (
              <button type="button" className="ln-btn ln-btn-sm" onClick={restart}>
                <Square aria-hidden="true" />
                Stop
              </button>
            ) : (
              <button type="button" className="ln-btn ln-btn-sm" onClick={runAll} disabled={!canRun}>
                <FastForward aria-hidden="true" />
                Run all
              </button>
            )}
            <button type="button" className="ln-btn ln-btn-sm" onClick={restart} disabled={!canRun || running}>
              <RotateCcw aria-hidden="true" />
              Restart
            </button>
          </>
        )}
      </div>
      {lost !== null && up ? (
        <div className="nb-lost" role="status">
          <CircleAlert aria-hidden="true" />
          <p>{lost === "asked" ? "Python started again, so its variables are gone. Your code is all here." : "Python stopped and started again, so its variables are gone. Your code is all here."}</p>
          <button type="button" className="ln-btn ln-btn-sm" onClick={readAgain} disabled={!canRun}>
            Read the table again
          </button>
        </div>
      ) : null}
    </>
  );
}
